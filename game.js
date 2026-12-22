var Yg=Object.defineProperty;var ba=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var $g=(n,t)=>{for(var e in t)Yg(n,e,{get:t[e],enumerable:!0})};function Kg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wp(){let n=Wr("canvas");return n.style.display="block",n}function Ba(...n){let t="THREE."+n.shift();Xr?Xr("log",t,...n):console.log(t,...n)}function Xp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=Xp(n);let t="THREE."+n.shift();if(Xr)Xr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Xp(n);let t="THREE."+n.shift();if(Xr)Xr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ys(...n){let t=n.join(" ");t in Tf||(Tf[t]=!0,kt(...n))}function qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Au(n,t){return(n%t+t)%t}function Jg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function jg(n,t,e){return n!==t?(e-n)/(t-n):0}function Fa(n,t,e){return(1-e)*n+e*t}function Qg(n,t,e,i){return Fa(n,t,1-Math.exp(-e*i))}function tx(n,t=1){return t-Math.abs(Au(n,t*2)-t)}function ex(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function nx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ix(n,t){return n+Math.floor(Math.random()*(t-n+1))}function sx(n,t){return n+Math.random()*(t-n)}function rx(n){return n*(.5-Math.random())}function ax(n){n!==void 0&&(Af=n);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ox(n){return n*Ua}function lx(n){return n*Zs}function cx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function hx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ru(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ux(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Iu(n,t){if(t.constructor===Float32Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function dx(){let n={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zn]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}function wh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Lh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ws.fromArray(n,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=i.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function zf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Fi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Rx(n,t,e,i,s,r,a,o){let l;if(t.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;sl.copy(o),sl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,tl),n.getVertexPosition(l,el),n.getVertexPosition(c,nl);let h=Rx(n,t,e,i,tl,el,nl,Gf);if(h){let u=new B;Ts.getBarycoord(Gf,tl,el,nl,u),s&&(h.uv=Ts.getInterpolatedAttribute(s,o,l,c,u,new Jt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,o,l,c,u,new Jt)),a&&(h.normal=Ts.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Ts.getNormal(tl,el,nl,d.normal),h.face=d,h.barycoord=u}return h}function hl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Rl.fromBufferAttribute(o,s),Cl.fromBufferAttribute(o,r),e.distanceSqToSegment(Rl,Cl,kh,jf)>i)return;kh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(kh);if(!(c<t.near||c>t.far))return{distance:c,point:jf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function np(n,t,e,i,s,r,a){let o=$h.distanceSqToPoint(n);if(o<e){let l=new B;$h.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ip(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function ip(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}function bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Fx(n){function t(s,r){return n[s]-n[r]}let e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function sp(n,t,e){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=n[o+l]}return s}function Ox(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}function Zp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function zx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Zp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function rp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ap(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function kx(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return ja;case"quaternion":return Pi;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Hx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=kx(n.type);if(n.times===void 0){let i=[],s=[];Ox(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),Da(n.settings)&&(e.settings={inTangents:bs(n.settings.inTangents,Float32Array),outTangents:bs(n.settings.outTangents,Float32Array)}),e}function op(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Du(n,t,e,i){let s=Zx(i);switch(e){case yu:return n*t;case Kl:return n*t/s.components*s.byteLength;case Zl:return n*t/s.components*s.byteLength;case Ui:return n*t*2/s.components*s.byteLength;case Jl:return n*t*2/s.components*s.byteLength;case Mu:return n*t*3/s.components*s.byteLength;case Zn:return n*t*4/s.components*s.byteLength;case jl:return n*t*4/s.components*s.byteLength;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(n,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(n,8)*Math.max(t,8)/2;case ic:case sc:case ac:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rc:case ho:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ec:case wc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uo:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zx(n){switch(n){case vn:case mu:return{byteLength:1,components:1};case oa:case gu:case Si:return{byteLength:2,components:1};case Yl:case $l:return{byteLength:2,components:4};case vi:case ql:case oi:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var dp,eu,fp,so,Gl,ia,Ni,un,ve,sr,sa,nu,iu,su,pp,rr,mp,gp,xp,_p,yp,Mp,vp,Sp,ru,au,Ep,wp,bp,Tp,Ap,Rp,Cp,Ip,Pp,xl,_l,yl,Hr,Ml,vl,Sl,El,ro,Lp,Np,Di,ou,lu,cu,hu,uu,du,fu,Vh,Dp,pu,ar,ra,Vl,Wl,yn,En,Gr,je,Xl,or,Ge,aa,ui,vn,mu,gu,oa,ql,vi,oi,Si,Yl,$l,lr,xu,_u,yu,Mu,Zn,ts,us,Kl,Zl,Ui,Jl,jl,ao,oo,lo,co,Ql,tc,ec,nc,ic,sc,rc,ac,oc,ho,lc,cc,hc,uc,dc,fc,pc,mc,gc,xc,_c,yc,Mc,vc,Sc,Ec,wc,bc,Tc,Ac,uo,Rc,$s,Ks,ml,Wh,Xh,qh,Yh,Up,vu,fo,la,Fp,ca,Op,Hn,Le,zn,Oa,Ce,gl,Bp,zp,kp,Hp,Su,Gp,Vp,Eu,wu,bu,Tu,hi,Vr,Tf,Xr,Yp,Ai,Rn,Af,Ua,Zs,cr,Jt,Me,B,yh,Rf,te,Mh,Cf,If,de,Tr,wl,fx,qr,px,Sh,hn,Te,bl,ri,za,Tl,$t,Ar,xi,mx,gx,Ms,Wo,ii,Pf,Lf,Mn,ka,xx,Nf,Rr,Yi,Xo,Ta,_x,yx,Df,Uf,Ff,Of,Mx,Cr,Eh,Ve,Zt,vx,Yr,$p,vs,qo,ot,Cn,Ha,Js,_i,$i,bh,Ki,Ir,Pr,Bf,Th,Ah,Rh,Ch,Ih,Ph,Ts,ai,Zi,yi,Yo,Lr,Nr,Dr,Ss,Es,Vs,Aa,$o,Ko,Ws,nn,Zo,Sx,Qt,Ga,Va,Ht,Ex,Ra,Nh,Yn,wx,ci,Dh,Ur,si,Ca,_n,ne,$r,Bn,Kr,Uh,bx,Tx,Mi,Ax,In,Ji,Fh,Jo,jo,js,Xe,kf,Xs,Qo,Hf,tl,el,nl,Oh,il,Gf,sl,Bt,Ia,Vf,Wf,Cx,Xf,al,Bh,qf,zh,Wa,Zr,Ri,Yf,Ix,Xa,es,Fr,$f,ol,Kf,Px,Pa,La,Qe,qs,Lx,ll,As,Zf,Al,Jr,Rl,Cl,Jf,Na,cl,kh,jf,Qs,Qf,tp,qa,Ya,jr,ep,$h,ul,dl,tr,$a,Pn,ns,Ka,Za,Ae,Ja,Ne,Rs,Il,Ci,wn,Cs,Kp,Dx,Ux,$n,Pl,is,kn,ss,pe,Ll,Nl,Ii,Dl,Ul,Fl,Ol,Kn,rs,ja,as,Bl,Pi,os,ls,Qr,Ti,zl,Jp,Li,ji,Kh,ta,Or,kl,Qa,er,nr,Hh,lp,cp,ea,fl,pl,bi,to,ws,hp,up,cn,Zh,eo,Jh,no,ir,jh,cs,hs,Gh,io,Br,zr,na,Hl,Lu,Gx,Nu,Vx,Wx,Xx,qx,Yx,$x,Kx,Qh,Ue,WE,tu,Uu=ba(()=>{dp=0,eu=1,fp=2,so=1,Gl=2,ia=3,Ni=0,un=1,ve=2,sr=0,sa=1,nu=2,iu=3,su=4,pp=5,rr=100,mp=101,gp=102,xp=103,_p=104,yp=200,Mp=201,vp=202,Sp=203,ru=204,au=205,Ep=206,wp=207,bp=208,Tp=209,Ap=210,Rp=211,Cp=212,Ip=213,Pp=214,xl=0,_l=1,yl=2,Hr=3,Ml=4,vl=5,Sl=6,El=7,ro=0,Lp=1,Np=2,Di=0,ou=1,lu=2,cu=3,hu=4,uu=5,du=6,fu=7,Vh="attached",Dp="detached",pu=300,ar=301,ra=302,Vl=303,Wl=304,yn=1e3,En=1001,Gr=1002,je=1003,Xl=1004,or=1005,Ge=1006,aa=1007,ui=1008,vn=1009,mu=1010,gu=1011,oa=1012,ql=1013,vi=1014,oi=1015,Si=1016,Yl=1017,$l=1018,lr=1020,xu=35902,_u=35899,yu=1021,Mu=1022,Zn=1023,ts=1026,us=1027,Kl=1028,Zl=1029,Ui=1030,Jl=1031,jl=1033,ao=33776,oo=33777,lo=33778,co=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,ho=37490,lc=37491,cc=37808,hc=37809,uc=37810,dc=37811,fc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,yc=37818,Mc=37819,vc=37820,Sc=37821,Ec=36492,wc=36494,bc=36495,Tc=36283,Ac=36284,uo=36285,Rc=36286,$s=2300,Ks=2301,ml=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402,Up=2500,vu=0,fo=1,la=2,Fp=3200,ca=0,Op=1,Hn="",Le="srgb",zn="srgb-linear",Oa="linear",Ce="srgb",gl=7680,Bp=519,zp=512,kp=513,Hp=514,Su=515,Gp=516,Vp=517,Eu=518,wu=519,bu=35044,Tu="300 es",hi=2e3,Vr=2001;Tf={},Xr=null;Yp={[xl]:xl,[yl]:Sl,[Ml]:Ml,[Hr]:vl,[_l]:_l,[Sl]:yl,[El]:El,[vl]:Hr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,Ua=Math.PI/180,Zs=180/Math.PI;cr={DEG2RAD:Ua,RAD2DEG:Zs,generateUUID:Fi,clamp:xe,euclideanModulo:Au,mapLinear:Jg,inverseLerp:jg,lerp:Fa,damp:Qg,pingpong:tx,smoothstep:ex,smootherstep:nx,randInt:ix,randFloat:sx,randFloatSpread:rx,seededRandom:ax,degToRad:ox,radToDeg:lx,isPowerOfTwo:cx,ceilPowerOfTwo:hx,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:ux,normalize:Iu,denormalize:Cu},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new B,Rf=new Me,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=s[0],g=s[3],m=s[6],_=s[1],M=s[4],v=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+l*S,r[3]=a*g+o*M+l*E,r[6]=a*m+o*v+l*x,r[1]=c*y+h*_+u*S,r[4]=c*g+h*M+u*E,r[7]=c*m+h*v+u*x,r[2]=d*y+f*_+p*S,r[5]=d*g+f*M+p*E,r[8]=d*m+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mh=new te,Cf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de=dx();wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=Wr("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qi(e[i]/255)*255):e[i]=Qi(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fx=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vh(s[a].image)):r.push(vh(s[a]))}else r=vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};px=0,Sh=new B,hn=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=En,s=En,r=Ge,a=ui,o=Zn,l=vn,c=n.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Fi(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=pu;hn.DEFAULT_ANISOTROPY=1;Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,S=(m+1)/2,E=(h+d)/4,x=(u+y)/4,w=(p+g)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},za=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Tl=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},$t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mx,t,gx)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ms.crossVectors(i,ii),Ms.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ms.crossVectors(i,ii)),Ms.normalize(),Wo.crossVectors(ii,Ms),s[0]=Ms.x,s[4]=Wo.x,s[8]=ii.x,s[1]=Ms.y,s[5]=Wo.y,s[9]=ii.y,s[2]=Ms.z,s[6]=Wo.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],g=i[10],m=i[14],_=i[3],M=i[7],v=i[11],S=i[15],E=s[0],x=s[4],w=s[8],P=s[12],T=s[1],C=s[5],R=s[9],N=s[13],b=s[2],D=s[6],F=s[10],O=s[14],V=s[3],G=s[7],Y=s[11],J=s[15];return r[0]=a*E+o*T+l*b+c*V,r[4]=a*x+o*C+l*D+c*G,r[8]=a*w+o*R+l*F+c*Y,r[12]=a*P+o*N+l*O+c*J,r[1]=h*E+u*T+d*b+f*V,r[5]=h*x+u*C+d*D+f*G,r[9]=h*w+u*R+d*F+f*Y,r[13]=h*P+u*N+d*O+f*J,r[2]=p*E+y*T+g*b+m*V,r[6]=p*x+y*C+g*D+m*G,r[10]=p*w+y*R+g*F+m*Y,r[14]=p*P+y*N+g*O+m*J,r[3]=_*E+M*T+v*b+S*V,r[7]=_*x+M*C+v*D+S*G,r[11]=_*w+M*R+v*F+S*Y,r[15]=_*P+M*N+v*O+S*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15],_=l*f-c*d,M=o*f-c*u,v=o*d-l*u,S=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return e*(y*_-g*M+m*v)-i*(p*_-g*S+m*E)+s*(p*M-y*S+m*x)-r*(p*v-y*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],_=e*o-i*a,M=e*l-s*a,v=e*c-r*a,S=i*l-s*o,E=i*c-r*o,x=s*c-r*l,w=h*y-u*p,P=h*g-d*p,T=h*m-f*p,C=u*g-d*y,R=u*m-f*y,N=d*m-f*g,b=_*N-M*R+v*C+S*T-E*P+x*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/b;return t[0]=(o*N-l*R+c*C)*D,t[1]=(s*R-i*N-r*C)*D,t[2]=(y*x-g*E+m*S)*D,t[3]=(d*E-u*x-f*S)*D,t[4]=(l*T-a*N-c*P)*D,t[5]=(e*N-s*T+r*P)*D,t[6]=(g*v-p*x-m*M)*D,t[7]=(h*x-d*v+f*M)*D,t[8]=(a*R-o*T+c*w)*D,t[9]=(i*T-e*R-r*w)*D,t[10]=(p*E-y*v+m*_)*D,t[11]=(u*v-h*E-f*_)*D,t[12]=(o*P-a*C-l*w)*D,t[13]=(e*C-i*P+s*w)*D,t[14]=(y*M-p*S-g*_)*D,t[15]=(h*S-u*M+d*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,_=l*c,M=l*h,v=l*u,S=i.x,E=i.y,x=i.z;return s[0]=(1-(y+m))*S,s[1]=(f+v)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+M)*x,s[9]=(g-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===hi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ar=new B,xi=new $t,mx=new B(0,0,0),gx=new B(1,1,1),Ms=new B,Wo=new B,ii=new B,Pf=new $t,Lf=new Me,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,Nf=new B,Rr=new Me,Yi=new $t,Xo=new B,Ta=new B,_x=new B,yx=new Me,Df=new B(1,0,0),Uf=new B(0,1,0),Ff=new B(0,0,1),Of={type:"added"},Mx={type:"removed"},Cr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ve=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Mn,i=new Me,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new te}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ta,Xo,this.up):Yi.lookAt(Xo,Ta,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mx),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,_x),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,yx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new B(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Zt=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},vx={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},qo={h:0,s:0,l:0};ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Au(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=$p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return de.workingToColorSpace(Cn.copy(this),t),Math.round(xe(Cn.r*255,0,255))*65536+Math.round(xe(Cn.g*255,0,255))*256+Math.round(xe(Cn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Le){de.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(qo);let i=Fa(vs.h,qo.h,e),s=Fa(vs.s,qo.s,e),r=Fa(vs.l,qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new ot;ot.NAMES=$p;Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new B,$i=new B,bh=new B,Ki=new B,Ir=new B,Pr=new B,Bf=new B,Th=new B,Ah=new B,Rh=new B,Ch=new Te,Ih=new Te,Ph=new Te,Ts=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),$i.subVectors(i,e),bh.subVectors(t,e);let a=_i.dot(_i),o=_i.dot($i),l=_i.dot(bh),c=$i.dot($i),h=$i.dot(bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,i),Ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ih,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),$i.subVectors(t,e),_i.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,i),Pr.subVectors(r,i),Th.subVectors(t,i);let l=Ir.dot(Th),c=Pr.dot(Th);if(l<=0&&c<=0)return e.copy(i);Ah.subVectors(t,s);let h=Ir.dot(Ah),u=Pr.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ir,a);Rh.subVectors(t,r);let f=Ir.dot(Rh),p=Pr.dot(Rh);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Pr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Bf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Bf,o);let m=1/(g+y+d);return a=y*m,o=d*m,e.copy(i).addScaledVector(Ir,a).addScaledVector(Pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),$o.subVectors(this.max,Aa),Lr.subVectors(t.a,Aa),Nr.subVectors(t.b,Aa),Dr.subVectors(t.c,Aa),Ss.subVectors(Nr,Lr),Es.subVectors(Dr,Nr),Vs.subVectors(Lr,Dr);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Vs.z,Vs.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Vs.z,0,-Vs.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Vs.y,Vs.x,0];return!Lh(e,Lr,Nr,Dr,$o)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,Lr,Nr,Dr,$o))?!1:(Ko.crossVectors(Ss,Es),e=[Ko.x,Ko.y,Ko.z],Lh(e,Lr,Nr,Dr,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new B,new B,new B,new B,new B,new B,new B,new B],yi=new B,Yo=new ai,Lr=new B,Nr=new B,Dr=new B,Ss=new B,Es=new B,Vs=new B,Aa=new B,$o=new B,Ko=new B,Ws=new B;nn=new B,Zo=new Jt,Sx=0,Qt=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}},Ga=class extends Qt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Va=class extends Qt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ht=class extends Qt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ex=new ai,Ra=new B,Nh=new B,Yn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ex.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ra,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Nh)),this.expandByPoint(Ra.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wx=0,ci=new $t,Dh=new Ve,Ur=new B,si=new ai,Ca=new ai,_n=new B,ne=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kg(t)?Va:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(si.min,Ca.min),si.expandByPoint(_n),_n.addVectors(si.max,Ca.max),si.expandByPoint(_n)):(si.expandByPoint(Ca.min),si.expandByPoint(Ca.max))}si.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(t,c),_n.add(Ur)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;let h=new B,u=new B,d=new B,f=new Jt,p=new Jt,y=new Jt,g=new B,m=new B;function _(P,T,C){c[P]=c[T]=c[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let R=1/(p.x*y.y-y.x*p.y);isFinite(R)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(R),o[P].add(g),o[T].add(g),o[C].add(g),l[P].add(m),l[T].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,T=M.length;P<T;++P){let C=M[P],R=C.start,N=C.count;for(let b=R,D=R+N;b<D;b+=3)_(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let v=new B,S=new B,E=new B,x=new B;function w(P){E.fromBufferAttribute(s,P),x.copy(E);let T=o[P];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(x,T);let R=S.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,T=i.count;P<T;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Bn=new B,Kr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}},Uh=new B,bx=new B,Tx=new te,Mi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uh.subVectors(i,e).cross(bx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tx.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ax=0,In=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=sa,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ji=new B,Fh=new B,Jo=new B,jo=new B,js=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fh.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jo),o=jo.dot(this.direction),l=-jo.dot(Jo),c=jo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(Jo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,M=i.z-a.z,v=Math.abs(l),S=Math.abs(c),E=Math.abs(h),x,w,P,T,C,R,N,b,D,F,O,V;if(v>=S&&v>=E?(P=l,R=u,D=p,V=m,l>=0?(x=c,w=h,T=d,C=f,N=y,b=g,F=_,O=M):(x=h,w=c,T=f,C=d,N=g,b=y,F=M,O=_)):S>=E?(P=c,R=d,D=y,V=_,c>=0?(x=h,w=l,T=f,C=u,N=g,b=p,F=M,O=m):(x=l,w=h,T=u,C=f,N=p,b=g,F=m,O=M)):(P=h,R=f,D=g,V=M,h>=0?(x=l,w=c,T=u,C=d,N=p,b=y,F=m,O=_):(x=c,w=l,T=d,C=u,N=y,b=p,F=_,O=m)),P===0)return null;let G=x/P,Y=w/P,J=1/P,dt=T-G*R,It=C-Y*R,K=N-G*D,ct=b-Y*D,Mt=F-G*V,Rt=O-Y*V,ut=Mt*ct-Rt*K,it=dt*Rt-It*Mt,Lt=K*It-ct*dt;if(s){if(ut<0||it<0||Lt<0)return null}else if((ut<0||it<0||Lt<0)&&(ut>0||it>0||Lt>0))return null;let ht=ut+it+Lt;if(ht===0)return null;let bt=J*(ut*R+it*D+Lt*V);return(ht>0?bt<0:bt>0)?null:this.at(bt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kf=new $t,Xs=new js,Qo=new Yn,Hf=new B,tl=new B,el=new B,nl=new B,Oh=new B,il=new B,Gf=new B,sl=new B,Bt=class extends Ve{constructor(t=new ne,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oh.fromBufferAttribute(u,t),a?il.addScaledVector(Oh,h):il.addScaledVector(Oh.sub(e),h))}e.add(il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Qo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Qo,Hf)===null||Xs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=M;v<S;v+=3){let E=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=rl(this,m,t,i,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=rl(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=M;v<S;v+=3){let E=v,x=v+1,w=v+2;s=rl(this,m,t,i,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let _=g,M=g+1,v=g+2;s=rl(this,a,t,i,c,h,u,_,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Ia=new Te,Vf=new Te,Wf=new Te,Cx=new Te,Xf=new $t,al=new B,Bh=new Yn,qf=new $t,zh=new js,Wa=class extends Bt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,al),this.boundingSphere.expandByPoint(al)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&(qf.copy(s).invert(),zh.copy(t.ray).applyMatrix4(qf),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,t),Wf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Wf.getComponent(r);if(a!==0){let o=Vf.getComponent(r);Xf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Cx.copy(Ia).applyMatrix4(Xf),a)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends Ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=je,h=je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new $t,Ix=new $t,Xa=class n{constructor(t=[],e=[]){this.uuid=Fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ix;Yf.multiplyMatrices(o,e[r]),Yf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ri(e,t,t,Zn,oi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new Zr),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},es=class extends Qt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new $t,$f=new $t,ol=[],Kf=new ai,Px=new $t,Pa=new Bt,La=new Yn,Qe=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),Kf.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),La.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),$f.multiplyMatrices(i,Fr),Pa.matrixWorld=$f,Pa.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Kl,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new Yn,Lx=new Jt(.5,.5),ll=new B,As=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],_=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-p,S-_).normalize(),s[1].setComponents(c+a,f+h,m+p,S+_).normalize(),s[2].setComponents(c+o,f+u,m+y,S+M).normalize(),s[3].setComponents(c-o,f-u,m-y,S-M).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,S-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-v).normalize(),e===hi)s[5].setComponents(c+l,f+d,m+g,S+v).normalize();else if(e===Vr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=Lx.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new $t,Al=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new As),i[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Jr=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Rl=new B,Cl=new B,Jf=new $t,Na=new js,cl=new Yn,kh=new B,jf=new B,Qs=class extends Ve{constructor(t=new ne,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Rl.fromBufferAttribute(e,s-1),Cl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Rl.distanceTo(Cl);t.setAttribute("lineDistance",new Ht(i,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Jf.copy(s).invert(),Na.copy(t.ray).applyMatrix4(Jf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=h.getX(y),_=h.getX(y+1),M=hl(this,t,Na,l,m,_,y);M&&e.push(M)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=hl(this,t,Na,l,y,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=hl(this,t,Na,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=hl(this,t,Na,l,p-1,f,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Qf=new B,tp=new B,qa=class extends Qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Qf.fromBufferAttribute(e,s),tp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qf.distanceTo(tp);t.setAttribute("lineDistance",new Ht(i,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends Qs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ep=new $t,$h=new js,ul=new Yn,dl=new B,tr=class extends Ve{constructor(t=new ne,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;ep.copy(s).invert(),$h.copy(t.ray).applyMatrix4(ep);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);dl.fromBufferAttribute(u,g),np(dl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)dl.fromBufferAttribute(u,p),np(dl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$a=class extends hn{constructor(t=[],e=ar,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends hn{constructor(t,e,i=vi,s,r,a,o=je,l=je,c,h=ts,u=1){if(h!==ts&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends ns{constructor(t,e=vi,i=ar,s,r,a=je,o=je,l,c=ts){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ae=class n extends ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(y,g,m,_,M,v,S,E,x,w,P){let T=v/x,C=S/w,R=v/2,N=S/2,b=E/2,D=x+1,F=w+1,O=0,V=0,G=new B;for(let Y=0;Y<F;Y++){let J=Y*C-N;for(let dt=0;dt<D;dt++){let It=dt*T-R;G[y]=It*_,G[g]=J*M,G[m]=b,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(dt/x),u.push(1-Y/w),O+=1}}for(let Y=0;Y<w;Y++)for(let J=0;J<x;J++){let dt=d+J+D*Y,It=d+J+D*(Y+1),K=d+(J+1)+D*(Y+1),ct=d+(J+1)+D*Y;l.push(dt,It,ct),l.push(It,K,ct),V+=6}o.addGroup(f,V,P),f+=V,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ja=class n extends ne{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class n extends ne{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function _(){let v=new B,S=new B,E=0,x=(e-t)/i;for(let w=0;w<=r;w++){let P=[],T=w/r,C=T*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,b=N*l+o,D=Math.sin(b),F=Math.cos(b);S.x=C*D,S.y=-T*i+g,S.z=C*F,u.push(S.x,S.y,S.z),v.set(D,x,F).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-T),P.push(p++)}y.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let T=y[P][w],C=y[P+1][w],R=y[P+1][w+1],N=y[P][w+1];(t>0||P!==0)&&(h.push(T,C,N),E+=3),(e>0||P!==r-1)&&(h.push(C,R,N),E+=3)}c.addGroup(m,E,0),m+=E}function M(v){let S=p,E=new Jt,x=new B,w=0,P=v===!0?t:e,T=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let b=R/s*l+o,D=Math.cos(b),F=Math.sin(b);x.x=P*F,x.y=g*T,x.z=P*D,u.push(x.x,x.y,x.z),d.push(0,T,0),E.x=D*.5+.5,E.y=F*.5*T+.5,f.push(E.x,E.y),p++}for(let R=0;R<s;R++){let N=S+R,b=C+R;v===!0?h.push(b,b+1,N):h.push(b+1,b,N),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class n extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Il=class n extends ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new B,v=new B,S=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],v),f(e[E+2],S),l(M,v,S,_)}function l(_,M,v,S){let E=S+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let P=_.clone().lerp(v,w/E),T=M.clone().lerp(v,w/E),C=E-w;for(let R=0;R<=C;R++)R===0&&w===E?x[w][R]=P:x[w][R]=P.clone().lerp(T,R/C)}for(let w=0;w<E;w++)for(let P=0;P<2*(E-w)-1;P++){let T=Math.floor(P/2);P%2===0?(d(x[w][T+1]),d(x[w+1][T]),d(x[w][T])):(d(x[w][T+1]),d(x[w+1][T+1]),d(x[w+1][T]))}}function c(_){let M=new B;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new B;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],S=a[_+4],E=Math.max(M,v,S),x=Math.min(M,v,S);E>.9&&x<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let _=new B,M=new B,v=new B,S=new B,E=new Jt,x=new Jt,w=new Jt;for(let P=0,T=0;P<r.length;P+=9,T+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),E.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(_).add(M).add(v).divideScalar(3);let C=g(S);y(E,T+0,_,C),y(x,T+2,M,C),y(w,T+4,v,C)}}function y(_,M,v,S){S<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ci=class n extends Il{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},wn=class n extends ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let M=0;M<c;M++){let v=M*u-r;p.push(v,-_,0),y.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),E=_+1+c*m;f.push(M,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Cs=class n extends ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,f=[],p=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],M=m/i,v=a+M*o,S=t*Math.cos(v),E=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let P=w/e,T=s+P*r;u.x=-E*Math.cos(T),u.y=S,u.z=E*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(P+x,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let M=h[m][_+1],v=h[m][_],S=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&f.push(M,v,E),(m!==i-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Kp={clone:hr,merge:Ln},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Nx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pl=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},is=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kn=class extends is{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ss=class extends In{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pe=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ii=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends Ii{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-i;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*i-e;break;case Yh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,_=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*y+.5*p,v=f*g-f*y;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[c+S]+M*a[l+S]+v*a[u+S];return r}},Ul=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fl=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends Ii{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,_=u[m],M=u[m+1],v=t*d+p*2,S=h[v],E=h[v+1],x=zx(i,e,_,S,s);r[p]=Zp(x,y,M,E,g)}return r}};Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Da(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case Ks:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Da(this.settings)&&(rp(this.settings.inTangents,t),rp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Da(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ks;rs=class extends Kn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=$s;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;ja=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="color";as=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};as.prototype.ValueTypeName="number";Bl=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Me.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pi=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;os=class extends Kn{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=$s;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;ls=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};ls.prototype.ValueTypeName="vector";Qr=class{constructor(t="",e=-1,i=[],s=Up){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(Hx(i[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(Kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Fx(l);l=sp(l,1,h),c=sp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new as(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,s=t.length;i!==s;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};Ti={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(op(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!op(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};zl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new zl,Li=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";ji={},Kh=class extends Error{constructor(t,e){super(t),this.response=e}},ta=class extends Li{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ti.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ji[t]!==void 0){ji[t].push({onLoad:e,onProgress:i,onError:s});return}ji[t]=[],ji[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{y+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let E=0,x=h.length;E<x;E++){let w=h[E];w.onProgress&&w.onProgress(S)}m.enqueue(v),_()}},M=>{m.error(M)})}}});return new Response(g)}else throw new Kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ti.add(`file:${t}`,c);let h=ji[t];delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Or=new WeakMap,kl=class extends Li{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ti.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Or.get(a);u===void 0&&(u=[],Or.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Wr("img");function l(){h(),e&&e(this);let u=Or.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Or.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ti.remove(`image:${t}`);let d=Or.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ti.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Qa=class extends Li{constructor(t){super(t)}load(t,e,i,s){let r=new hn,a=new kl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},er=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nr=class extends er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hh=new $t,lp=new B,cp=new B,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new B,pl=new Me,bi=new B,to=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(fl,pl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new B,hp=new Jt,up=new Jt,cn=class extends to{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zh=class extends ea{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Zs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},eo=class extends er{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Jh=class extends ea{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends er{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ir=class extends to{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends ea{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},hs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Gh=new WeakMap,io=class extends Li{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ti.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Gh.has(a)===!0?(s&&s(Gh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Gh.set(l,c),Ti.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ti.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Br=-90,zr=1,na=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new cn(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new cn(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new cn(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new cn(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new cn(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Hl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lu="\\[\\]\\.:\\/",Gx=new RegExp("["+Lu+"]","g"),Nu="[^"+Lu+"]",Vx="[^"+Lu.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Xx=/(WCOD+)?/.source.replace("WCOD",Vx),qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),Yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),$x=new RegExp("^"+Wx+Xx+qx+Yx+"$"),Kx=["material","materials","bones","map"],Qh=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Qh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];WE=new Float32Array(1),tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function ym(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function t_(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function UM(n,t,e,i,s,r){let a=new ot(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(_){let M=!1,v=f(_);v===null?g(a,o):v&&v.isColor&&(g(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new Bt(new Ae(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:hr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DM.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mm),c.material.toneMapped=de.getTransfer(v.colorSpace)!==Ce,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Bt(new wn(2,2),new $n({name:"BackgroundMaterial",uniforms:hr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=de.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(Ic,Pu(n)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:y,dispose:m}}function FM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,R,N,b,D){let F=!1,O=u(C,b,N,R);r!==O&&(r=O,c(r.object)),F=f(C,b,N,D),F&&p(C,b,N,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(C,R,N,b),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,R,N,b){let D=b.wireframe===!0,F=i[R.id];F===void 0&&(F={},i[R.id]=F);let O=C.isInstancedMesh===!0?C.id:0,V=F[O];V===void 0&&(V={},F[O]=V);let G=V[N.id];G===void 0&&(G={},V[N.id]=G);let Y=G[D];return Y===void 0&&(Y=d(l()),G[D]=Y),Y}function d(C){let R=[],N=[],b=[];for(let D=0;D<e;D++)R[D]=0,N[D]=0,b[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:b,object:C,attributes:{},index:null}}function f(C,R,N,b){let D=r.attributes,F=R.attributes,O=0,V=N.getAttributes();for(let G in V)if(V[G].location>=0){let J=D[G],dt=F[G];if(dt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor)),J===void 0||J.attribute!==dt||dt&&J.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function p(C,R,N,b){let D={},F=R.attributes,O=0,V=N.getAttributes();for(let G in V)if(V[G].location>=0){let J=F[G];J===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let dt={};dt.attribute=J,J&&J.data&&(dt.data=J.data),D[G]=dt,O++}r.attributes=D,r.attributesNum=O,r.index=b}function y(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function g(C){m(C,0)}function m(C,R){let N=r.newAttributes,b=r.enabledAttributes,D=r.attributeDivisors;N[C]=1,b[C]===0&&(n.enableVertexAttribArray(C),b[C]=1),D[C]!==R&&(n.vertexAttribDivisor(C,R),D[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,b=R.length;N<b;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function M(C,R,N,b,D,F,O){O===!0?n.vertexAttribIPointer(C,R,N,D,F):n.vertexAttribPointer(C,R,N,b,D,F)}function v(C,R,N,b){y();let D=b.attributes,F=N.getAttributes(),O=R.defaultAttributeValues;for(let V in F){let G=F[V];if(G.location>=0){let Y=D[V];if(Y===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let J=Y.normalized,dt=Y.itemSize,It=t.get(Y);if(It===void 0)continue;let K=It.buffer,ct=It.type,Mt=It.bytesPerElement,Rt=ct===n.INT||ct===n.UNSIGNED_INT||Y.gpuType===ql;if(Y.isInterleavedBufferAttribute){let ut=Y.data,it=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Lt=Y.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,ut.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ht=0;ht<G.locationSize;ht++)M(G.location+ht,dt/G.locationSize,ct,J,it*Mt,(Lt+dt/G.locationSize*ht)*Mt,Rt)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,Y.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ut=0;ut<G.locationSize;ut++)M(G.location+ut,dt/G.locationSize,ct,J,dt*Mt,dt/G.locationSize*ut*Mt,Rt)}}else if(O!==void 0){let J=O[V];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(G.location,J);break;case 3:n.vertexAttrib3fv(G.location,J);break;case 4:n.vertexAttrib4fv(G.location,J);break;default:n.vertexAttrib1fv(G.location,J)}}}}_()}function S(){P();for(let C in i){let R=i[C];for(let N in R){let b=R[N];for(let D in b){let F=b[D];for(let O in F)h(F[O].object),delete F[O];delete b[D]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let b=R[N];for(let D in b){let F=b[D];for(let O in F)h(F[O].object),delete F[O];delete b[D]}}delete i[C.id]}function x(C){for(let R in i){let N=i[R];for(let b in N){let D=N[b];if(D[C.id]===void 0)continue;let F=D[C.id];for(let O in F)h(F[O].object),delete F[O];delete D[C.id]}}}function w(C){for(let R in i){let N=i[R],b=C.isInstancedMesh===!0?C.id:0,D=N[b];if(D!==void 0){for(let F in D){let O=D[F];for(let V in O)h(O[V].object),delete O[V];delete D[F]}delete N[b],Object.keys(N).length===0&&delete i[R]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function OM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function BM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Zn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==oi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:E}}function zM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,M=_*4,v=m.clippingState||null;l.value=v,v=h(p,d,M,f);for(let S=0;S!==M;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Qp(n,t,e){return new go(n,{minFilter:ui,generateMipmaps:t,type:Si,colorSpace:zn,depthBuffer:e})}function xo(n,t,e){return new $n({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:un,blending:sr,depthTest:!1,depthWrite:!1})}function XM(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function qM(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function YM(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HM}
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
	`)}function tm(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $M(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vl||f===Wl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new go(p.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vl||f===Wl,y=f===ar||f===ra;if(p||y){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ua(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new ua(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Vl?d.mapping=ar:f===Wl&&(d.mapping=ra),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function KM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("WebGLRenderer: "+i+" extension not supported."),s}}}function ZM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.array.length:g.array.length/3-1,M=g.count>=65535?Va:Ga,v=new M(Math.ceil(_/3)*6,1),S=v.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,P=0;w<_;w+=3){let T=x[w+0],C=x[w+1],R=x[w+2];S[P++]=T,S[P++]=C,S[P++]=C,S[P++]=R,S[P++]=R,S[P++]=T}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let P=x+0,T=x+1,C=x+2;S[w++]=P,S[w++]=T,S[w++]=T,S[w++]=C,S[w++]=C,S[w++]=P}}v.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function JM(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function QM(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),y===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*u),x=new za(E,v,S,u);x.type=oi,x.needsUpdate=!0;let w=M*4;for(let T=0;T<u;T++){let C=g[T],R=m[T],N=_[T],b=v*S*4*T;for(let D=0;D<C.count;D++){let F=D*w;f===!0&&(s.fromBufferAttribute(C,D),E[b+F+0]=s.x,E[b+F+1]=s.y,E[b+F+2]=s.z,E[b+F+3]=0),p===!0&&(s.fromBufferAttribute(R,D),E[b+F+4]=s.x,E[b+F+5]=s.y,E[b+F+6]=s.z,E[b+F+7]=0),y===!0&&(s.fromBufferAttribute(N,D),E[b+F+8]=s.x,E[b+F+9]=s.y,E[b+F+10]=s.z,E[b+F+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Jt(v,S)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function nv(n,t,e,i,s,r){let a=new ri(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ne;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),f=new ir(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,_=null,M=[],v=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let x=0;x<M.length;x++){let w=M[x];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let E=a.width,x=a.height;M.length>0&&o===null&&(o=new ri(E,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new ri(E,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ns(E,x),r===!0&&(c.format=us,c.type=lr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let T=M[P];T.setSize&&T.setSize(E,x),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,E){if(g||S.toneMapping===Di&&M.length===0)return!1;if(_=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(S,E){S.toneMapping=m,g=!0;let x=a,w=o;for(let P=0;P<M.length;P++){let T=M[P];T.enabled!==!1&&(T.render(S,w,x,E),T.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,u.defines={},de.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let P=ev[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function da(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nc(n,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;am.set(i),n.uniformMatrix2fv(this.addr,!1,am),fn(e,i)}}function lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;rm.set(i),n.uniformMatrix3fv(this.addr,!1,rm),fn(e,i)}}function cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;sm.set(i),n.uniformMatrix4fv(this.addr,!1,sm),fn(e,i)}}function hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function pv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function Dc(n){return n.version===0&&(n.compareFunction=wu,n.needsUpdate=!0),n}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc(wm):r=Em,e.setTexture2D(t||r,s)}function yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Am,s)}function Mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(bm):r=Rm,e.setTextureCube(t||r,s)}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Tm,s)}function Sv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return av;case 35674:return ov;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return vv}}function Ev(n,t){n.uniform1fv(this.addr,t)}function wv(n,t){let e=da(t,this.size,2);n.uniform2fv(this.addr,e)}function bv(n,t){let e=da(t,this.size,3);n.uniform3fv(this.addr,e)}function Tv(n,t){let e=da(t,this.size,4);n.uniform4fv(this.addr,e)}function Av(n,t){let e=da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Rv(n,t){let e=da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cv(n,t){let e=da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Iv(n,t){n.uniform1iv(this.addr,t)}function Pv(n,t){n.uniform2iv(this.addr,t)}function Lv(n,t){n.uniform3iv(this.addr,t)}function Nv(n,t){n.uniform4iv(this.addr,t)}function Dv(n,t){n.uniform1uiv(this.addr,t)}function Uv(n,t){n.uniform2uiv(this.addr,t)}function Fv(n,t){n.uniform3uiv(this.addr,t)}function Ov(n,t){n.uniform4uiv(this.addr,t)}function Bv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dc(wm):a=Em;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Am,r[a])}function kv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dc(bm):a=Rm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Tm,r[a])}function Gv(n){switch(n){case 5126:return Ev;case 35664:return wv;case 35665:return bv;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Nv;case 5125:return Dv;case 36294:return Uv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}function om(n,t){n.seq.push(t),n.map[t.id]=t}function Vv(n,t,e){let i=n.name,s=i.length;for(Fu.lastIndex=0;;){let r=Fu.exec(i),a=Fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){om(e,c===void 0?new Bu(o,n,t):new zu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ku(o),om(e,u)),e=u}}}function lm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function qv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Yv(n){de._getMatrix(cm,de.workingColorSpace,n);let t=`mat3( ${cm.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qv(n.getShaderSource(t),o)}else return r}function $v(n,t){let e=Yv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Zv(n,t){let e=Kv[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Jv(){de.getLuminanceCoefficients(Pc);let n=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Qv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mo(n){return n!==""}function um(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Hu(n){return n.replace(e1,n1)}function n1(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}function fm(n){return n.replace(i1,s1)}function s1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function a1(n){return r1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function l1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function h1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":c1[n.combine]||"ENVMAP_BLENDING_NONE"}function u1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),u=h1(e),d=jv(e),f=Qv(r),p=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(y=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?he.tonemapping_pars_fragment:"",e.toneMapping!==Di?Zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=Hu(a),a=um(a,e),a=dm(a,e),o=Hu(o),o=um(o,e),o=dm(o,e),a=fm(a),o=fm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,M=m+g+o,v=lm(s,s.VERTEX_SHADER,_),S=lm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(S)||"",b=C.trim(),D=R.trim(),F=N.trim(),O=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,S);else{let G=hm(s,v,"vertex"),Y=hm(s,S,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+G+`
`+Y)}else b!==""?kt("WebGLProgram: Program Info Log:",b):(D===""||F==="")&&(V=!1);V&&(T.diagnostics={runnable:O,programLog:b,vertexShader:{log:D,prefix:y},fragmentShader:{log:F,prefix:g}})}s.deleteShader(v),s.deleteShader(S),x=new ha(s,p),w=t1(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Wv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}function f1(n){return n===Ui||n===ho||n===uo}function p1(n,t,e,i,s,r){let a=new ka,o=new Gu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,P,T,C,R){let N=T.fog,b=C.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||D,F),V=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Y=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,J=Y!==void 0?Y.length:0,dt=0;b.morphAttributes.position!==void 0&&(dt=1),b.morphAttributes.normal!==void 0&&(dt=2),b.morphAttributes.color!==void 0&&(dt=3);let It,K,ct,Mt;if(V){let Tt=Bi[V];It=Tt.vertexShader,K=Tt.fragmentShader}else{It=x.vertexShader,K=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Pe=o.getFragmentShaderStage(x);o.update(x,Tt,Pe),ct=Tt.id,Mt=Pe.id}let Rt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),it=C.isInstancedMesh===!0,Lt=C.isBatchedMesh===!0,ht=!!x.map,bt=!!x.matcap,mt=!!O,wt=mt&&O.isPMREMTexture===!0,Xt=!!x.aoMap,ae=!!x.lightMap,ie=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,Re=!!x.displacementMap,oe=!!x.emissiveMap,He=!!x.metalnessMap,se=!!x.roughnessMap,ue=x.anisotropy>0,k=x.clearcoat>0,re=x.diffuseRoughness>0,Yt=x.dispersion>0,Kt=x.retroreflectivity>0,at=x.iridescence>0,ge=x.sheen>0,nt=x.transmission>0,Wt=ue&&!!x.anisotropyMap,U=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,st=re&&!!x.diffuseRoughnessMap,j=at&&!!x.iridescenceMap,gt=at&&!!x.iridescenceThicknessMap,St=ge&&!!x.sheenColorMap,Q=ge&&!!x.sheenRoughnessMap,tt=!!x.specularMap,_t=!!x.specularColorMap,z=!!x.specularIntensityMap,et=nt&&!!x.transmissionMap,Z=nt&&!!x.thicknessMap,yt=!!x.gradientMap,ft=!!x.alphaMap,xt=x.alphaTest>0,Vt=!!x.alphaHash,ce=!!x.extensions,lt=Di;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let qt=wt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,le={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:K,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Lt,batchingColor:Lt&&C._colorsTexture!==null,instancing:it,instancingColor:it&&C.instanceColor!==null,instancingMorph:it&&C.morphTexture!==null,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:bt,envMap:mt,envMapMode:mt&&O.mapping,envMapPMREM:wt,envMapMaxLod:wt?qt.length-1:null,envMapSize:wt?qt[0].width:null,aoMap:Xt,lightMap:ae,bumpMap:ie,normalMap:Dt,displacementMap:Re,emissiveMap:oe,normalMapObjectSpace:Dt&&x.normalMapType===Op,normalMapTangentSpace:Dt&&x.normalMapType===ca,packedNormalMap:Dt&&x.normalMapType===ca&&f1(x.normalMap.format),metalnessMap:He,roughnessMap:se,anisotropy:ue,anisotropyMap:Wt,clearcoat:k,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:re,diffuseRoughnessMap:st,dispersion:Yt,retroreflection:Kt,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:gt,sheen:ge,sheenColorMap:St,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:_t,specularIntensityMap:z,transmission:nt,transmissionMap:et,thicknessMap:Z,gradientMap:yt,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:Vt,combine:x.combine,mapUv:ht&&f(x.map.channel),aoMapUv:Xt&&f(x.aoMap.channel),lightMapUv:ae&&f(x.lightMap.channel),bumpMapUv:ie&&f(x.bumpMap.channel),normalMapUv:Dt&&f(x.normalMap.channel),displacementMapUv:Re&&f(x.displacementMap.channel),emissiveMapUv:oe&&f(x.emissiveMap.channel),metalnessMapUv:He&&f(x.metalnessMap.channel),roughnessMapUv:se&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:U&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Dt||ue),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!b.attributes.uv&&(ht||ft),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ve,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],P;if(w){let T=Bi[w];P=Kp.clone(T.uniforms)}else P=x.uniforms;return P}function M(x,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new u1(n,w,x,s),c.push(P),h.set(w,P)),P}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:E}}function m1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function g1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function mm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function l(d,f,p,y,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(d,f,p,y,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,y,g,m){let _=o(d,f,p,y,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||g1),i.length>1&&i.sort(f||mm),s.length>1&&s.sort(f||mm)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function x1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new gm,n.set(i,[a])):s>=r.length?(a=new gm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ot};break;case"SpotLight":e={position:new B,direction:new B,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function y1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function v1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S1(n){let t=new _1,e=y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new $t,a=new $t;function o(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,_=0,M=0,v=0,S=0,E=0,x=0,w=0,P=0,T=0;c.sort(v1);for(let R=0,N=c.length;R<N;R++){let b=c[R],D=b.color,F=b.intensity,O=b.distance,V=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ui?V=b.shadow.map.texture:V=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],F);T++}else if(b.isSunLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,J=e.get(b);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=V;let dt=Y.getViewportCount();for(let It=0;It<dt;It++)i.sunShadowMatrix[y+It]=Y.getMatrix(It),i.sunShadowCascade[y+It]=Y._cascadeData[It];y+=dt,p++}i.sun[f]=G,f++}else if(b.isDirectionalLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Y=b.shadow,J=e.get(b);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=b.shadow.matrix,S++}i.directional[g]=G,g++}else if(b.isSpotLight){let G=t.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(D).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[_]=G;let Y=b.shadow;if(b.map&&(i.spotLightMap[w]=b.map,w++,Y.updateMatrices(b),b.castShadow&&P++),i.spotLightMatrix[_]=Y.matrix,b.castShadow){let J=e.get(b);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=V,x++}_++}else if(b.isRectAreaLight){let G=t.get(b);G.color.copy(D).multiplyScalar(F),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[M]=G,M++}else if(b.isPointLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let Y=b.shadow,J=e.get(b);J.shadowIntensity=Y.intensity,J.shadowBias=Y.bias,J.shadowNormalBias=Y.normalBias,J.shadowRadius=Y.radius,J.shadowMapSize=Y.mapSize,J.shadowCameraNear=Y.camera.near,J.shadowCameraFar=Y.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=b.shadow.matrix,E++}i.point[m]=G,m++}else if(b.isHemisphereLight){let G=t.get(b);G.skyColor.copy(b.color).multiplyScalar(F),G.groundColor.copy(b.groundColor).multiplyScalar(F),i.hemi[v]=G,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==M||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=M,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=T,i.version=M1++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let v=c[_];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function xm(n){let t=new S1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xm(n),t.set(s,[o])):r>=a.length?(o=new xm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function R1(n,t,e){let i=new As,s=new Jt,r=new Jt,a=new Te,o=new Ll,l=new Nl,c={},h=e.maxTextureSize,u={[Ni]:un,[un]:Ni,[ve]:ve},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:w1,fragmentShader:b1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Bt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let m=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Gl&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let P=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(sr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(D=>D.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,D=E.length;b<D;b++){let F=E[b],O=F.shadow;if(O===void 0){kt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ia){if(F.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ri(s.x,s.y,{format:Ui,type:Si,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new ns(s.x,s.y,oi),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=ts,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je}else F.isPointLight?(O.map=new go(s.x),O.map.depthTexture=new Ka(s.x,vi)):(O.map=new ri(s.x,s.y),O.map.depthTexture=new ns(s.x,s.y,vi)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=ts,this.type===so?(O.map.depthTexture.compareFunction=G?Eu:Su,O.map.depthTexture.minFilter=Ge,O.map.depthTexture.magFilter=Ge):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,w);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let dt=0;dt<Y;dt++){let It=O.getCamera(dt);if(F.isPointLight){let K=O.camera,ct=O.matrix,Mt=F.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),po.setFromMatrixPosition(F.matrixWorld),K.position.copy(po),Ou.copy(K.position),Ou.add(T1[dt]),K.up.copy(A1[dt]),K.lookAt(Ou),K.updateMatrixWorld(),ct.makeTranslation(-po.x,-po.y,-po.z),_m.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(_m,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(dt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a)}i=O.getFrustum(dt),v(x,w,It,F,J,this.type)}O.isPointLightShadow!==!0&&this.type===ia&&_(O,w),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,T,C)};function _(E,x){let w=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ri(s.x,s.y,{format:Ui,type:Si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,f,y,null)}function M(E,x,w,P){let T=null,C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=T.uuid,N=x.uuid,b=c[R];b===void 0&&(b={},c[R]=b);let D=b[N];D===void 0&&(D=T.clone(),b[N]=D,x.addEventListener("dispose",S)),T=D}if(T.visible=x.visible,T.wireframe=x.wireframe,P===ia?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=n.properties.get(T);R.light=w}return T}function v(E,x,w,P,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===ia)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let b=t.update(E),D=E.material;if(Array.isArray(D)){let F=b.groups;for(let O=0,V=F.length;O<V;O++){let G=F[O],Y=D[G.materialIndex];if(Y&&Y.visible){let J=M(E,Y,P,C);E.onBeforeShadow(n,E,x,w,b,J,G),n.renderBufferDirect(w,null,b,J,E,G),E.onAfterShadow(n,E,x,w,b,J,G)}}}else if(D.visible){let F=M(E,D,P,C);E.onBeforeShadow(n,E,x,w,b,F,null),n.renderBufferDirect(w,null,b,F,E,null),E.onAfterShadow(n,E,x,w,b,F,null)}}let N=E.children;for(let b=0,D=N.length;b<D;b++)v(N[b],x,w,P,T,C)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let P=c[w],T=E.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function C1(n,t){function e(){let z=!1,et=new Te,Z=null,yt=new Te(0,0,0,0);return{setMask:function(ft){Z!==ft&&!z&&(n.colorMask(ft,ft,ft,ft),Z=ft)},setLocked:function(ft){z=ft},setClear:function(ft,xt,Vt,ce,lt){lt===!0&&(ft*=ce,xt*=ce,Vt*=ce),et.set(ft,xt,Vt,ce),yt.equals(et)===!1&&(n.clearColor(ft,xt,Vt,ce),yt.copy(et))},reset:function(){z=!1,Z=null,yt.set(-1,0,0,0)}}}function i(){let z=!1,et=!1,Z=null,yt=null,ft=null;return{setReversed:function(xt){if(et!==xt){let Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),et=xt;let ce=ft;ft=null,this.setClear(ce)}},getReversed:function(){return et},setTest:function(xt){xt?ut(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!z&&(n.depthMask(xt),Z=xt)},setFunc:function(xt){if(et&&(xt=Yp[xt]),yt!==xt){switch(xt){case xl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=xt}},setLocked:function(xt){z=xt},setClear:function(xt){ft!==xt&&(ft=xt,et&&(xt=1-xt),n.clearDepth(xt))},reset:function(){z=!1,Z=null,yt=null,ft=null,et=!1}}}function s(){let z=!1,et=null,Z=null,yt=null,ft=null,xt=null,Vt=null,ce=null,lt=null;return{setTest:function(qt){z||(qt?ut(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(qt){et!==qt&&!z&&(n.stencilMask(qt),et=qt)},setFunc:function(qt,le,Tt){(Z!==qt||yt!==le||ft!==Tt)&&(n.stencilFunc(qt,le,Tt),Z=qt,yt=le,ft=Tt)},setOp:function(qt,le,Tt){(xt!==qt||Vt!==le||ce!==Tt)&&(n.stencilOp(qt,le,Tt),xt=qt,Vt=le,ce=Tt)},setLocked:function(qt){z=qt},setClear:function(qt){lt!==qt&&(n.clearStencil(qt),lt=qt)},reset:function(){z=!1,et=null,Z=null,yt=null,ft=null,xt=null,Vt=null,ce=null,lt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,S=null,E=null,x=null,w=new ot(0,0,0),P=0,T=!1,C=null,R=null,N=null,b=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let Y=null,J={},dt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),K=new Te().fromArray(dt),ct=new Te().fromArray(It);function Mt(z,et,Z,yt){let ft=new Uint8Array(4),xt=n.createTexture();n.bindTexture(z,xt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<Z;Vt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(et+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return xt}let Rt={};Rt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(Hr),ie(!1),Dt(eu),ut(n.CULL_FACE),Xt(sr);function ut(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function it(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Lt(z,et){return d[z]!==et?(n.bindFramebuffer(z,et),d[z]=et,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function ht(z,et){let Z=p,yt=!1;if(z){Z=f.get(et),Z===void 0&&(Z=[],f.set(et,Z));let ft=z.textures;if(Z.length!==ft.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Vt=ft.length;xt<Vt;xt++)Z[xt]=n.COLOR_ATTACHMENT0+xt;Z.length=ft.length,yt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,yt=!0);yt&&n.drawBuffers(Z)}function bt(z){return y!==z?(n.useProgram(z),y=z,!0):!1}let mt={[rr]:n.FUNC_ADD,[mp]:n.FUNC_SUBTRACT,[gp]:n.FUNC_REVERSE_SUBTRACT};mt[xp]=n.MIN,mt[_p]=n.MAX;let wt={[yp]:n.ZERO,[Mp]:n.ONE,[vp]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[Ep]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[Tp]:n.ONE_MINUS_DST_COLOR,[wp]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Cp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Pp]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(z,et,Z,yt,ft,xt,Vt,ce,lt,qt){if(z===sr){g===!0&&(it(n.BLEND),g=!1);return}if(g===!1&&(ut(n.BLEND),g=!0),z!==pp){if(z!==m||qt!==T){if((_!==rr||S!==rr)&&(n.blendEquation(n.FUNC_ADD),_=rr,S=rr),qt)switch(z){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nu:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",z);break}else switch(z){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",z);break}M=null,v=null,E=null,x=null,w.set(0,0,0),P=0,m=z,T=qt}return}ft=ft||et,xt=xt||Z,Vt=Vt||yt,(et!==_||ft!==S)&&(n.blendEquationSeparate(mt[et],mt[ft]),_=et,S=ft),(Z!==M||yt!==v||xt!==E||Vt!==x)&&(n.blendFuncSeparate(wt[Z],wt[yt],wt[xt],wt[Vt]),M=Z,v=yt,E=xt,x=Vt),(ce.equals(w)===!1||lt!==P)&&(n.blendColor(ce.r,ce.g,ce.b,lt),w.copy(ce),P=lt),m=z,T=!1}function ae(z,et){z.side===ve?it(n.CULL_FACE):ut(n.CULL_FACE);let Z=z.side===un;et&&(Z=!Z),ie(Z),z.blending===sa&&z.transparent===!1?Xt(sr):Xt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let yt=z.stencilWrite;o.setTest(yt),yt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){C!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),C=z)}function Dt(z){z!==dp?(ut(n.CULL_FACE),z!==R&&(z===eu?n.cullFace(n.BACK):z===fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),R=z}function Re(z){z!==N&&(O&&n.lineWidth(z),N=z)}function oe(z,et,Z){z?(ut(n.POLYGON_OFFSET_FILL),(b!==et||D!==Z)&&(b=et,D=Z,a.getReversed()&&(et=-et,Z=-Z),n.polygonOffset(et,Z))):it(n.POLYGON_OFFSET_FILL)}function He(z){z?ut(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function se(z){z===void 0&&(z=n.TEXTURE0+F-1),Y!==z&&(n.activeTexture(z),Y=z)}function ue(z,et,Z){Z===void 0&&(Y===null?Z=n.TEXTURE0+F-1:Z=Y);let yt=J[Z];yt===void 0&&(yt={type:void 0,texture:void 0},J[Z]=yt),(yt.type!==z||yt.texture!==et)&&(Y!==Z&&(n.activeTexture(Z),Y=Z),n.bindTexture(z,et||Rt[z]),yt.type=z,yt.texture=et)}function k(){let z=J[Y];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function Kt(){try{n.texSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function at(){try{n.texSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function ge(){try{n.compressedTexSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function Wt(){try{n.texStorage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function U(){try{n.texStorage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function A(){try{n.texImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function W(){try{n.texImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function st(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function j(z,et){u[z]!==et&&(n.pixelStorei(z,et),u[z]=et)}function gt(z){K.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function St(z){ct.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ct.copy(z))}function Q(z,et){let Z=c.get(et);Z===void 0&&(Z=new WeakMap,c.set(et,Z));let yt=Z.get(z);yt===void 0&&(yt=n.getUniformBlockIndex(et,z.name),n.uniformBlockBinding(et,yt,yt),Z.set(z,yt))}function tt(z,et,Z){let ft=c.get(et).get(z);l[ft]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,Z),l[ft]=Z)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,J={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,_=null,M=null,v=null,S=null,E=null,x=null,w=new ot(0,0,0),P=0,T=!1,C=null,R=null,N=null,b=null,D=null,K.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:it,bindFramebuffer:Lt,drawBuffers:ht,useProgram:bt,setBlending:Xt,setMaterial:ae,setFlipSided:ie,setCullFace:Dt,setLineWidth:Re,setPolygonOffset:oe,setScissorTest:He,activeTexture:se,bindTexture:ue,unbindTexture:k,compressedTexImage2D:re,compressedTexImage3D:Yt,texImage2D:A,texImage3D:W,pixelStorei:j,getParameter:st,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Wt,texStorage3D:U,texSubImage2D:Kt,texSubImage3D:at,compressedTexSubImage2D:ge,compressedTexSubImage3D:nt,scissor:gt,viewport:St,reset:_t}}function I1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,A){return g?new OffscreenCanvas(U,A):Wr("canvas")}function _(U,A,W){let st=1,j=Wt(U);if((j.width>W||j.height>W)&&(st=W/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let gt=Math.floor(st*j.width),St=Math.floor(st*j.height);d===void 0&&(d=m(gt,St));let Q=A?m(gt,St):d;return Q.width=gt,Q.height=St,Q.getContext("2d").drawImage(U,0,0,gt,St),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+gt+"x"+St+")."),Q}else return"data"in U&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),U;return U}function M(U){return U.generateMipmaps}function v(U){n.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(U,A,W,st,j,gt=!1){if(U!==null){if(n[U]!==void 0)return n[U];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let St;st&&(St=t.get("EXT_texture_norm16"),St||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&St&&(Q=St.R16_EXT),W===n.SHORT&&St&&(Q=St.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),A===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&St&&(Q=St.RG16_EXT),W===n.SHORT&&St&&(Q=St.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&St&&(Q=St.RGB16_EXT),W===n.SHORT&&St&&(Q=St.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),A===n.RGBA){let tt=gt?Oa:de.getTransfer(j);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=tt===Ce?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&St&&(Q=St.RGBA16_EXT),W===n.SHORT&&St&&(Q=St.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(U,A){let W;return U?A===null||A===vi||A===lr?W=n.DEPTH24_STENCIL8:A===oi?W=n.DEPTH32F_STENCIL8:A===oa&&(W=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===lr?W=n.DEPTH_COMPONENT24:A===oi?W=n.DEPTH_COMPONENT32F:A===oa&&(W=n.DEPTH_COMPONENT16),W}function w(U,A){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==je&&U.minFilter!==Ge?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function P(U){let A=new WeakRef(U);i.get(U).__ref=A,p.add(A),y.register(U,A,A)}function T(U){let A=i.get(U).__ref;A!==void 0&&(p.delete(A),y.unregister(A))}function C(U){N(U.target)}function R(U){b(U.target)}function N(U){U.removeEventListener("dispose",C),T(U),F(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function b(U){U.removeEventListener("dispose",R),T(U),V(U)}function D(){for(let U of p){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?b(A):N(A))}p.clear(),u.clear()}function F(U){let A=i.get(U);if(A.__webglInit===void 0)return;let W=U.source,st=f.get(W);if(st){let j=st[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(U),Object.keys(st).length===0&&f.delete(W)}i.remove(U)}function O(U){let A=i.get(U);n.deleteTexture(A.__webglTexture);let W=U.source,st=f.get(W);delete st[A.__cacheKey],a.memory.textures--}function V(U){let A=i.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=U.depthTexture;if(W&&W.renderTarget===U&&N(W),U.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let gt=0;gt<A.__webglFramebuffer[j].length;gt++)n.deleteFramebuffer(A.__webglFramebuffer[j][gt]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=U.textures;for(let j=0,gt=st.length;j<gt;j++){let St=i.get(st[j]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(st[j])}i.remove(U)}let G=0;function Y(){G=0}function J(){return G}function dt(U){G=U}function It(){let U=G;return U>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,U}function K(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function ct(U,A){let W=i.get(U);if(U.isVideoTexture&&ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let st=U.image;if(st===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(W,U,A);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function Mt(U,A){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){ae(W,U,A);return}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function Rt(U,A){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){ae(W,U,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function ut(U,A){let W=i.get(U);if(U.version>0&&W.__version!==U.version){ie(W,U,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let it={[yn]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[Gr]:n.MIRRORED_REPEAT},Lt={[je]:n.NEAREST,[Xl]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[aa]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},ht={[zp]:n.NEVER,[wu]:n.ALWAYS,[kp]:n.LESS,[Su]:n.LEQUAL,[Hp]:n.EQUAL,[Eu]:n.GEQUAL,[Gp]:n.GREATER,[Vp]:n.NOTEQUAL};function bt(U,A){if(A.type===oi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ge||A.magFilter===aa||A.magFilter===or||A.magFilter===ui||A.minFilter===Ge||A.minFilter===aa||A.minFilter===or||A.minFilter===ui)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,it[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,it[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,it[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Lt[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Lt[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===je||A.minFilter!==or&&A.minFilter!==ui||A.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function mt(U,A){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",C),P(A));let st=A.source,j=f.get(st);j===void 0&&(j={},f.set(st,j));let gt=K(A);if(gt!==U.__cacheKey){j[gt]===void 0&&(j[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),j[gt].usedTimes++;let St=j[U.__cacheKey];St!==void 0&&(j[U.__cacheKey].usedTimes--,St.usedTimes===0&&O(A)),U.__cacheKey=gt,U.__webglTexture=j[gt].texture}return W}function wt(U,A,W){return Math.floor(Math.floor(U/W)/A)}function Xt(U,A,W,st){let gt=U.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,st,A.data);else{gt.sort((z,et)=>z.start-et.start);let St=0;for(let z=1;z<gt.length;z++){let et=gt[St],Z=gt[z],yt=et.start+et.count,ft=wt(Z.start,A.width,4),xt=wt(et.start,A.width,4);Z.start<=yt+1&&ft===xt&&wt(Z.start+Z.count-1,A.width,4)===ft?et.count=Math.max(et.count,Z.start+Z.count-et.start):(++St,gt[St]=Z)}gt.length=St+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let z=0,et=gt.length;z<et;z++){let Z=gt[z],yt=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),xt=yt%A.width,Vt=Math.floor(yt/A.width),ce=ft,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,xt,Vt,ce,lt,W,st,A.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ae(U,A,W){let st=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=n.TEXTURE_3D);let j=mt(U,A),gt=A.source;e.bindTexture(st,U.__webglTexture,n.TEXTURE0+W);let St=i.get(gt);if(gt.version!==St.__version||j===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let lt=de.getPrimaries(de.workingColorSpace),qt=A.colorSpace===Hn?null:de.getPrimaries(A.colorSpace),le=A.colorSpace===Hn||lt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=_(A.image,!1,s.maxTextureSize);tt=nt(A,tt);let _t=r.convert(A.format,A.colorSpace),z=r.convert(A.type),et=E(A.internalFormat,_t,z,A.normalized,A.colorSpace,A.isVideoTexture);bt(st,A);let Z,yt=A.mipmaps,ft=A.isVideoTexture!==!0,xt=St.__version===void 0||j===!0,Vt=gt.dataReady,ce=w(A,tt);if(A.isDepthTexture)et=x(A.format===us,A.type),xt&&(ft?e.texStorage2D(n.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,_t,z,null));else if(A.isDataTexture)if(yt.length>0){ft&&xt&&e.texStorage2D(n.TEXTURE_2D,ce,et,yt[0].width,yt[0].height);for(let lt=0,qt=yt.length;lt<qt;lt++)Z=yt[lt],ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Z.width,Z.height,_t,z,Z.data):e.texImage2D(n.TEXTURE_2D,lt,et,Z.width,Z.height,0,_t,z,Z.data);A.generateMipmaps=!1}else ft?(xt&&e.texStorage2D(n.TEXTURE_2D,ce,et,tt.width,tt.height),Vt&&Xt(A,tt,_t,z)):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,_t,z,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,et,yt[0].width,yt[0].height,tt.depth);for(let lt=0,qt=yt.length;lt<qt;lt++)if(Z=yt[lt],A.format!==Zn)if(_t!==null)if(ft){if(Vt)if(A.layerUpdates.size>0){let le=Du(Z.width,Z.height,A.format,A.type);for(let Tt of A.layerUpdates){let Pe=Z.data.subarray(Tt*le/Z.data.BYTES_PER_ELEMENT,(Tt+1)*le/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Tt,Z.width,Z.height,1,_t,Pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,tt.depth,_t,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,et,Z.width,Z.height,tt.depth,0,Z.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,tt.depth,_t,z,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,et,Z.width,Z.height,tt.depth,0,_t,z,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ft&&xt&&e.texStorage2D(n.TEXTURE_2D,ce,et,yt[0].width,yt[0].height);for(let lt=0,qt=yt.length;lt<qt;lt++)Z=yt[lt],A.format!==Zn?_t!==null?ft?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,Z.width,Z.height,_t,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,et,Z.width,Z.height,0,Z.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,Z.width,Z.height,_t,z,Z.data):e.texImage2D(n.TEXTURE_2D,lt,et,Z.width,Z.height,0,_t,z,Z.data)}else if(A.isDataArrayTexture)if(ft){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,et,tt.width,tt.height,tt.depth),Vt)if(A.layerUpdates.size>0){let lt=Du(tt.width,tt.height,A.format,A.type);for(let qt of A.layerUpdates){let le=tt.data.subarray(qt*lt/tt.data.BYTES_PER_ELEMENT,(qt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qt,tt.width,tt.height,1,_t,z,le)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,_t,z,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,_t,z,tt.data);else if(A.isData3DTexture)ft?(xt&&e.texStorage3D(n.TEXTURE_3D,ce,et,tt.width,tt.height,tt.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,_t,z,tt.data)):e.texImage3D(n.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,_t,z,tt.data);else if(A.isFramebufferTexture){if(xt)if(ft)e.texStorage2D(n.TEXTURE_2D,ce,et,tt.width,tt.height);else{let lt=tt.width,qt=tt.height;for(let le=0;le<ce;le++)e.texImage2D(n.TEXTURE_2D,le,et,lt,qt,0,_t,z,null),lt>>=1,qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let lt=n.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),tt.parentNode!==lt){lt.appendChild(tt),u.add(A),lt.onpaint=qt=>{let le=qt.changedElements;for(let Tt of u)le.includes(Tt.image)&&(Tt.needsUpdate=!0)},lt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let le=n.RGBA,Tt=n.RGBA,Pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,le,Tt,Pe,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(yt.length>0){if(ft&&xt){let lt=Wt(yt[0]);e.texStorage2D(n.TEXTURE_2D,ce,et,lt.width,lt.height)}for(let lt=0,qt=yt.length;lt<qt;lt++)Z=yt[lt],ft?Vt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,_t,z,Z):e.texImage2D(n.TEXTURE_2D,lt,et,_t,z,Z);A.generateMipmaps=!1}else if(ft){if(xt){let lt=Wt(tt);e.texStorage2D(n.TEXTURE_2D,ce,et,lt.width,lt.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,z,tt)}else e.texImage2D(n.TEXTURE_2D,0,et,_t,z,tt);M(A)&&A.mipmapsAutoUpdate===!0&&v(st),St.__version=gt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ie(U,A,W){if(A.image.length!==6)return;let st=mt(U,A),j=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);let gt=i.get(j);if(j.version!==gt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let St=de.getPrimaries(de.workingColorSpace),Q=A.colorSpace===Hn?null:de.getPrimaries(A.colorSpace),tt=A.colorSpace===Hn||St===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let _t=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,et=[];for(let Tt=0;Tt<6;Tt++)!_t&&!z?et[Tt]=_(A.image[Tt],!0,s.maxCubemapSize):et[Tt]=z?A.image[Tt].image:A.image[Tt],et[Tt]=nt(A,et[Tt]);let Z=et[0],yt=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),xt=E(A.internalFormat,yt,ft,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,ce=gt.__version===void 0||st===!0,lt=j.dataReady,qt=w(A,Z);bt(n.TEXTURE_CUBE_MAP,A);let le;if(A.isDepthTexture){if(xt=x(A.format===us,A.type),ce)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,Z.width,Z.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,Z.width,Z.height,0,yt,ft,null)}else if(_t){Vt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,xt,Z.width,Z.height);for(let Tt=0;Tt<6;Tt++){le=et[Tt].mipmaps;for(let Pe=0;Pe<le.length;Pe++){let gn=le[Pe];A.format!==Zn?yt!==null?Vt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,0,0,gn.width,gn.height,yt,gn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,xt,gn.width,gn.height,0,gn.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,0,0,gn.width,gn.height,yt,ft,gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe,xt,gn.width,gn.height,0,yt,ft,gn.data)}}}else{if(le=A.mipmaps,Vt&&ce){le.length>0&&qt++;let Tt=Wt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,xt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(z){Vt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,et[Tt].width,et[Tt].height,yt,ft,et[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,et[Tt].width,et[Tt].height,0,yt,ft,et[Tt].data);for(let Pe=0;Pe<le.length;Pe++){let _s=le[Pe].image[Tt].image;Vt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,0,0,_s.width,_s.height,yt,ft,_s.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,xt,_s.width,_s.height,0,yt,ft,_s.data)}}else{Vt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,yt,ft,et[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,yt,ft,et[Tt]);for(let Pe=0;Pe<le.length;Pe++){let gn=le[Pe];Vt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,0,0,yt,ft,gn.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Pe+1,xt,yt,ft,gn.image[Tt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),gt.__version=j.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Dt(U,A,W,st,j,gt){let St=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=E(W.internalFormat,St,Q,W.normalized,W.colorSpace),_t=i.get(A),z=i.get(W);if(z.__renderTarget=A,!_t.__hasExternalTextures){let et=Math.max(1,A.width>>gt),Z=Math.max(1,A.height>>gt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,gt,tt,et,Z,A.depth,0,St,Q,null):e.texImage2D(j,gt,tt,et,Z,0,St,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,j,z.__webglTexture,0,Kt(A)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,j,z.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(U,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){let st=A.depthTexture,j=st&&st.isDepthTexture?st.type:null,gt=x(A.stencilBuffer,j),St=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(A),gt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(A),gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,U)}else{let st=A.textures;for(let j=0;j<st.length;j++){let gt=st[j],St=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),tt=E(gt.internalFormat,St,Q,gt.normalized,gt.colorSpace);at(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt(A),tt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt(A),tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(U,A,W){let st=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(A.depthTexture);j.__renderTarget=A;let gt=st?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||gt.width!==A.width||gt.height!==A.height)&&(gt.width=A.width,gt.height=A.height,A.depthTexture.needsUpdate=!0),st?ut(A.depthTexture,0):ct(A.depthTexture,0);let St=j.__webglTexture,Q=Kt(A),tt=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,_t=A.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ts)at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,tt,St,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_t,tt,St,0);else if(A.depthTexture.format===us)at(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,tt,St,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_t,tt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(U){let A=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let st=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=st}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)oe(A.__webglFramebuffer[st],U,st);else U.texture.mipmaps.length>0?oe(A.__webglFramebuffer[0],U,0):oe(A.__webglFramebuffer,U,0);else if(W){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=n.createRenderbuffer(),Re(A.__webglDepthbuffer[st],U,!1);else{let j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,gt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Re(A.__webglDepthbuffer,U,!1);else{let j=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(U,A,W){let st=i.get(U);A!==void 0&&Dt(st.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&He(U)}function ue(U){let A=U.texture,W=i.get(U),st=i.get(A);U.addEventListener("dispose",R),P(U);let j=U.textures,gt=U.isWebGLCubeRenderTarget===!0,St=j.length>1;if(St||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=A.version,a.memory.textures++),gt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<A.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(St)for(let Q=0,tt=j.length;Q<tt;Q++){let _t=i.get(j[Q]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&at(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let tt=j[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let _t=r.convert(tt.format,tt.colorSpace),z=r.convert(tt.type),et=E(tt.internalFormat,_t,z,tt.normalized,tt.colorSpace,U.isXRRenderTarget===!0),Z=Kt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,et,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Re(W.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),bt(n.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Dt(W.__webglFramebuffer[Q][tt],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Dt(W.__webglFramebuffer[Q],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let Q=0,tt=j.length;Q<tt;Q++){let _t=j[Q],z=i.get(_t),et=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(et=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,z.__webglTexture),bt(et,_t),Dt(W.__webglFramebuffer,U,_t,n.COLOR_ATTACHMENT0+Q,et,0),M(_t)&&v(et)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Q=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),bt(Q,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Dt(W.__webglFramebuffer[tt],U,A,n.COLOR_ATTACHMENT0,Q,tt);else Dt(W.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,Q,0);M(A)?v(Q):A.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&He(U)}function k(U){let A=U.textures;for(let W=0,st=A.length;W<st;W++){let j=A[W];if(M(j)&&j.mipmapsAutoUpdate===!0){let gt=S(U),St=i.get(j).__webglTexture;e.bindTexture(gt,St),v(gt),e.unbindTexture()}}}let re=[];function Yt(U){if(U.samples>0){if(at(U)===!1){let A=U.textures,W=U.width,st=U.height,j=n.COLOR_BUFFER_BIT,gt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(U),Q=A.length>1;if(Q)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let z=i.get(A[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,W,st,0,0,W,st,j,n.NEAREST),l===!0&&(re.length=0,re.push(n.COLOR_ATTACHMENT0+_t),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&re.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);let z=i.get(A[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Kt(U){return Math.min(s.maxSamples,U.samples)}function at(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ge(U){let A=a.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function nt(U,A){let W=U.colorSpace,st=U.format,j=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==zn&&W!==Hn&&(de.getTransfer(W)===Ce?(st!==Zn||j!==vn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),A}function Wt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=Y,this.getTextureUnits=J,this.setTextureUnits=dt,this.setTexture2D=ct,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=ut,this.rebindTextures=se,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=at,this.dispose=D}function P1(n,t){function e(i,s=Hn){let r,a=de.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===Mu)return n.RGB;if(i===Zn)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===Kl)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===ao||i===oo||i===lo||i===co)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===ho||i===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ic||i===sc)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ac)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ho)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc||i===Mc||i===vc||i===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===wc||i===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tc||i===Ac||i===uo||i===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function U1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Pu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,v=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F1(n,t,e,i){let s={},r={};function a(_,M){let v=M.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,M){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let S=M.program;i.updateUBOMapping(_,S);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let M=n.createBuffer(),v=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,x=v.length;E<x;E++){let w=v[E];if(Array.isArray(w))for(let P=0,T=w.length;P<T;P++)h(w[P],E,P,S);else h(w,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,M,v,S){if(d(_,M,v,S)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let T=x[P],C=y(T,!0);u(T,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function d(_,M,v,S){let E=_.value,x=M+"_"+v;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let w=S[x],P=!1;for(let T=0;T<E.length;T++)f(E[T],w,T)===!0&&(P=!0);return P}return f(E,S,x)}function f(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let S=M[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let M=_.uniforms,v=0,S=16;for(let x=0,w=M.length;x<w;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,C=P.length;T<C;T++){let R=P[T],N=Array.isArray(R.value)?R.value:[R.value],b=Array.isArray(M[x])||Array.isArray(R.value),D=v;for(let O=0,V=N.length;O<V;O++){let G=N[O],Y=y(G,b),J=v%S,dt=J%Y.boundary,It=J+dt;v+=dt,It!==0&&S-It<Y.storage&&(v+=S-It),O===0&&(D=v),v+=Y.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((v-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let E=v%S;return E>0&&(v+=S-E),_.__size=v,_.__cache={},this}function y(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let M=_.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}function B1(){return Oi===null&&(Oi=new Ri(O1,16,16,Ui,Si),Oi.name="DFG_LUT",Oi.minFilter=Ge,Oi.magFilter=Ge,Oi.wrapS=En,Oi.wrapT=En,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,y_,M_,v_,S_,E_,w_,b_,T_,A_,R_,C_,I_,P_,L_,N_,D_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,Y_,$_,K_,Z_,J_,j_,Q_,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,yy,My,vy,Sy,Ey,wy,by,Ty,Ay,Ry,Cy,Iy,Py,Ly,Ny,Dy,Uy,Fy,Oy,By,zy,ky,Hy,Gy,Vy,Wy,Xy,qy,Yy,$y,Ky,Zy,Jy,jy,Qy,tM,eM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,xM,_M,yM,MM,vM,SM,EM,wM,bM,TM,AM,RM,CM,IM,PM,LM,NM,he,At,Bi,Ic,DM,Mm,go,jp,kM,HM,vm,Sm,GM,VM,WM,ua,ev,Em,wm,bm,Tm,Am,Rm,nm,im,sm,rm,am,Bu,zu,ku,Fu,ha,Wv,Xv,cm,Kv,Pc,e1,i1,r1,o1,c1,d1,Gu,Vu,M1,w1,b1,T1,A1,_m,po,Ou,L1,N1,Wu,Xu,D1,Cm,O1,Oi,Lc,Jn=ba(()=>{Uu();Uu();e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n_=`#ifdef USE_ALPHAHASH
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
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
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
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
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
#endif`,h_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p_=`#ifdef USE_IRIDESCENCE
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
#endif`,m_=`#ifdef USE_BUMPMAP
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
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
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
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
#endif`,j_=`uniform sampler2D dfgLUT;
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
}`,Q_=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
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
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,by=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform float backgroundBlurriness;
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
}`,sM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
}`,lM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#define LAMBERT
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
}`,xM=`#define LAMBERT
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
}`,_M=`#define MATCAP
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
}`,yM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,SM=`#define PHONG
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
}`,EM=`#define PHONG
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
}`,wM=`#define STANDARD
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
}`,bM=`#define STANDARD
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
}`,TM=`#define TOON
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
}`,AM=`#define TOON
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
}`,RM=`uniform float size;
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
}`,CM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,PM=`uniform vec3 color;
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
}`,LM=`uniform float rotation;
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
}`,NM=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:e_,alphahash_pars_fragment:n_,alphamap_fragment:i_,alphamap_pars_fragment:s_,alphatest_fragment:r_,alphatest_pars_fragment:a_,aomap_fragment:o_,aomap_pars_fragment:l_,batching_pars_vertex:c_,batching_vertex:h_,begin_vertex:u_,beginnormal_vertex:d_,bsdfs:f_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:__,clipping_planes_vertex:y_,color_fragment:M_,color_pars_fragment:v_,color_pars_vertex:S_,color_vertex:E_,common:w_,defaultnormal_vertex:b_,displacementmap_pars_vertex:T_,displacementmap_vertex:A_,emissivemap_fragment:R_,emissivemap_pars_fragment:C_,colorspace_fragment:I_,colorspace_pars_fragment:P_,envmap_fragment:L_,envmap_common_pars_fragment:N_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:B_,fog_fragment:z_,fog_pars_fragment:k_,gradientmap_pars_fragment:H_,lightmap_pars_fragment:G_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:W_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:$_,lights_phong_fragment:K_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:j_,lights_fragment_begin:Q_,lights_fragment_maps:ty,lights_fragment_end:ey,lightprobes_pars_fragment:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:ry,logdepthbuf_vertex:ay,map_fragment:oy,map_pars_fragment:ly,map_particle_fragment:cy,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:dy,morphinstance_vertex:fy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:xy,normal_fragment_begin:_y,normal_fragment_maps:yy,normal_pars_fragment:My,normal_pars_vertex:vy,normal_vertex:Sy,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:by,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Ry,packing:Cy,premultiplied_alpha_fragment:Iy,project_vertex:Py,dithering_fragment:Ly,dithering_pars_fragment:Ny,roughnessmap_fragment:Dy,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:Oy,shadowmap_vertex:By,shadowmask_pars_fragment:zy,skinbase_vertex:ky,skinning_pars_vertex:Hy,skinning_vertex:Gy,skinnormal_vertex:Vy,specularmap_fragment:Wy,specularmap_pars_fragment:Xy,tonemapping_fragment:qy,tonemapping_pars_fragment:Yy,transmission_fragment:$y,transmission_pars_fragment:Ky,uv_pars_fragment:Zy,uv_pars_vertex:Jy,uv_vertex:jy,worldpos_vertex:Qy,background_vert:tM,background_frag:eM,backgroundCube_vert:nM,backgroundCube_frag:iM,cube_vert:sM,cube_frag:rM,depth_vert:aM,depth_frag:oM,distance_vert:lM,distance_frag:cM,equirect_vert:hM,equirect_frag:uM,linedashed_vert:dM,linedashed_frag:fM,meshbasic_vert:pM,meshbasic_frag:mM,meshlambert_vert:gM,meshlambert_frag:xM,meshmatcap_vert:_M,meshmatcap_frag:yM,meshnormal_vert:MM,meshnormal_frag:vM,meshphong_vert:SM,meshphong_frag:EM,meshphysical_vert:wM,meshphysical_frag:bM,meshtoon_vert:TM,meshtoon_frag:AM,points_vert:RM,points_frag:CM,shadow_vert:IM,shadow_frag:PM,sprite_vert:LM,sprite_frag:NM},At={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Bi={basic:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Ln([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Ln([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Ln([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ot(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Ln([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Ln([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Ln([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Ln([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Ln([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Ln([At.common,At.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Ln([At.lights,At.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Bi.physical={uniforms:Ln([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};Ic={r:0,b:0,g:0},DM=new $t,Mm=new te;Mm.set(-1,0,0,0,1,0,0,0,1);go=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:sr});r.uniforms.tEquirect.value=e;let a=new Bt(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Ge),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jp=256,kM=3,HM=20,vm=256,Sm=16,GM=3,VM=new B,WM=new ot,ua=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new Bt(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=VM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(WM));let g=new na(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jp,Ru(t))}_fromTexture(t,e){t.mapping===ar||t.mapping===ra?this._setSize(t.image.length===0?jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qp(t,!1,!1),i=Math.log2(t)-kM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ar||t.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=em()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=XM(),this._integrationMaterial=qM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-GM)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=YM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};ev={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};Em=new hn,wm=new ns(1,1),bm=new Ka(1),Tm=new za,Am=new Tl,Rm=new $a,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),am=new Float32Array(4);Bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sv(e.type)}},zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gv(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Fu=/(\w+)(\])?(\[|\.)?/g;ha=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};Wv=37297,Xv=0;cm=new te;Kv={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};Pc=new B;e1=/^[ \t]*#include +<([\w\d./]+)>/gm;i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;r1={[so]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};o1={[ra]:"ENVMAP_MODE_REFRACTION"};c1={[ro]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};d1=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vu(t),e.set(t,i)),i}},Vu=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};M1=0;w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`,T1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],A1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],_m=new $t,po=new B,Ou=new B;L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:L1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new Wu,m={},_=e.getContextAttributes(),M=null,v=null,S=[],E=[],x=new Jt,w=null,P=null,T=new cn;T.viewport=new Te;let C=new cn;C.viewport=new Te;let R=[T,C],N=new Hl,b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=S[K];return ct===void 0&&(ct=new Yr,S[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=S[K];return ct===void 0&&(ct=new Yr,S[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=S[K];return ct===void 0&&(ct=new Yr,S[K]=ct),ct.getHandSpace()};function F(K){let ct=E.indexOf(K.inputSource);if(ct===-1)return;let Mt=S[ct];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let K=0;K<S.length;K++){let ct=E[K];ct!==null&&(E[K]=null,S[K].disconnect(ct))}b=null,D=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?us:ts,Rt=_.stencil?lr:vi);let it={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ri(d.textureWidth,d.textureHeight,{format:Zn,type:vn,depthTexture:new ns(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ri(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(K){for(let ct=0;ct<K.removed.length;ct++){let Mt=K.removed[ct],Rt=E.indexOf(Mt);Rt>=0&&(E[Rt]=null,S[Rt].disconnect(Mt))}for(let ct=0;ct<K.added.length;ct++){let Mt=K.added[ct],Rt=E.indexOf(Mt);if(Rt===-1){for(let it=0;it<S.length;it++)if(it>=E.length){E.push(Mt),Rt=it;break}else if(E[it]===null){E[it]=Mt,Rt=it;break}if(Rt===-1)break}let ut=S[Rt];ut&&ut.connect(Mt)}}function G(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ct=K.near,Mt=K.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),N.near=C.near=T.near=ct,N.far=C.far=T.far=Mt,(b!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),b=N.near,D=N.far),N.layers.mask=K.layers.mask|6,T.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Rt=K.parent,ut=N.cameras;G(N,Rt);for(let it=0;it<ut.length;it++)G(ut[it],Rt);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,N,Rt)};function Y(K,ct,Mt){Mt===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let J=null;function dt(K,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Rt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let ht=0;ht<Mt.length;ht++){let bt=Mt[ht],mt=null;if(f!==null)mt=f.getViewport(bt);else{let Xt=u.getViewSubImage(d,bt);mt=Xt.viewport,ht===0&&(t.setRenderTargetTextures(v,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(v))}let wt=R[ht];wt===void 0&&(wt=new cn,wt.layers.enable(ht),wt.viewport=new Te,R[ht]=wt),wt.matrix.fromArray(bt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(bt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(mt.x,mt.y,mt.width,mt.height),ht===0&&(N.matrix.copy(wt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push(wt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let ht=u.getDepthInformation(Mt[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let ht=0;ht<Mt.length;ht++){let bt=Mt[ht].camera;if(bt){let mt=m[bt];mt||(mt=new Za,m[bt]=mt);let wt=u.getCameraImage(bt);mt.sourceTexture=wt}}}}for(let Mt=0;Mt<S.length;Mt++){let Rt=E[Mt],ut=S[Mt];Rt!==null&&ut!==void 0&&ut.update(Rt,ct,c||a)}J&&J(K,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),p=null}let It=new ym;It.setAnimationLoop(dt),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}},D1=new $t,Cm=new te;Cm.set(-1,0,0,0,1,0,0,0,1);O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;Lc=class{constructor(t={}){let{canvas:e=Wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,g=new Set([jl,Jl,Zl]),m=new Set([vn,vi,oa,lr,Yl,$l]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,E=null,x=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,R=null,N=null,b=null,D=null;this._outputColorSpace=Le;let F=0,O=0,V=null,G=-1,Y=null,J=new Te,dt=new Te,It=null,K=new ot(0),ct=0,Mt=e.width,Rt=e.height,ut=1,it=null,Lt=null,ht=new Te(0,0,Mt,Rt),bt=new Te(0,0,Mt,Rt),mt=!1,wt=new As,Xt=new Al,ae=!1,ie=!1,Dt=new $t,Re=new B,oe=new Te,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ue(){return V===null?ut:1}let k=i;function re(I,H){return e.getContext(I,H)}let Yt,Kt,at,ge,nt,Wt,U,A,W,st,j,gt,St,Q,tt,_t,z,et,Z,yt,ft,xt,Vt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){let H="webgl2";if(k=re(H,I),k===null)throw re(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(I){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),jt("WebGLRenderer: "+I.message),I}function ce(){Yt=new KM(k),Yt.init(),ft=new P1(k,Yt),Kt=new BM(k,Yt,t,ft),at=new C1(k,Yt),Kt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),N=k.createFramebuffer(),b=k.createFramebuffer(),D=k.createFramebuffer(),ge=new jM(k),nt=new m1,Wt=new I1(k,Yt,at,nt,Kt,ft,ge),U=new $M(T),A=new t_(k),xt=new FM(k,A),W=new ZM(k,A,ge,xt),st=new tv(k,W,A,xt,ge),et=new QM(k,Kt,Wt),tt=new zM(nt),j=new p1(T,U,Yt,Kt,xt,tt),gt=new U1(T,nt),St=new x1,Q=new E1(Yt),z=new UM(T,U,at,st,p,l),_t=new R1(T,st,Kt),Vt=new F1(k,ge,Kt,at),Z=new OM(k,Yt,ge),yt=new JM(k,Yt,ge),ge.programs=j.programs,T.capabilities=Kt,T.extensions=Yt,T.properties=nt,T.renderLists=St,T.shadowMap=_t,T.state=at,T.info=ge}y!==vn&&(P=new nv(y,e.width,e.height,o,s,r));let lt=new Xu(T,k);this.xr=lt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I!==void 0&&(ut=I,this.setSize(Mt,Rt,!1))},this.getSize=function(I){return I.set(Mt,Rt)},this.setSize=function(I,H,$=!0){if(lt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=I,Rt=H,e.width=Math.floor(I*ut),e.height=Math.floor(H*ut),$===!0&&(e.style.width=I+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(Mt*ut,Rt*ut).floor()},this.setDrawingBufferSize=function(I,H,$){Mt=I,Rt=H,ut=$,e.width=Math.floor(I*$),e.height=Math.floor(H*$),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(y===vn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(J)},this.getViewport=function(I){return I.copy(ht)},this.setViewport=function(I,H,$,X){I.isVector4?ht.set(I.x,I.y,I.z,I.w):ht.set(I,H,$,X),at.viewport(J.copy(ht).multiplyScalar(ue()).round())},this.getScissor=function(I){return I.copy(bt)},this.setScissor=function(I,H,$,X){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,H,$,X),at.scissor(dt.copy(bt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(I){at.setScissorTest(mt=I)},this.setOpaqueSort=function(I){it=I},this.setTransparentSort=function(I){Lt=I},this.getClearColor=function(I){return I.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,$=!0){let X=0;if(I){let q=!1;if(V!==null){let Et=V.texture.format;q=g.has(Et)}if(q){let Et=V.texture.type,Ut=m.has(Et),vt=z.getClearColor(),Ct=z.getClearAlpha(),zt=vt.r,ee=vt.g,_e=vt.b;Ut?(_[0]=zt,_[1]=ee,_[2]=_e,_[3]=Ct,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=zt,M[1]=ee,M[2]=_e,M[3]=Ct,k.clearBufferiv(k.COLOR,0,M))}else X|=k.COLOR_BUFFER_BIT}H&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),z.dispose(),St.dispose(),Q.dispose(),Wt.dispose(),nt.dispose(),U.dispose(),st.dispose(),W.dispose(),xt.dispose(),Vt.dispose(),j.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gf),lt.removeEventListener("sessionend",xf),ks.stop()};function qt(I){I.preventDefault(),Ba("WebGLRenderer: Context Lost."),C=!0}function le(){Ba("WebGLRenderer: Context Restored."),C=!1;let I=ge.autoReset,H=_t.enabled,$=_t.autoUpdate,X=_t.needsUpdate,q=_t.type;ce(),ge.autoReset=I,_t.enabled=H,_t.autoUpdate=$,_t.needsUpdate=X,_t.type=q}function Tt(I){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Pe(I){let H=I.target;H.removeEventListener("dispose",Pe),gn(H)}function gn(I){_s(I),nt.remove(I)}function _s(I){let H=nt.get(I).programs;H!==void 0&&(H.forEach(function($){j.releaseProgram($)}),I.isShaderMaterial&&j.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,$,X,q,Et){H===null&&(H=He);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=Wg(I,H,$,X,q);at.setMaterial(X,Ut);let Ct=$.index,zt=1;if(X.wireframe===!0){if(Ct=W.getWireframeAttribute($),Ct===void 0)return;zt=2}let ee=$.drawRange,_e=$.attributes.position,Ft=ee.start*zt,ye=(ee.start+ee.count)*zt;Et!==null&&(Ft=Math.max(Ft,Et.start*zt),ye=Math.min(ye,(Et.start+Et.count)*zt)),Ct!==null?(Ft=Math.max(Ft,0),ye=Math.min(ye,Ct.count)):_e!=null&&(Ft=Math.max(Ft,0),ye=Math.min(ye,_e.count));let en=ye-Ft;if(en<0||en===1/0)return;xt.setup(q,X,vt,$,Ct);let ze,De=Z;if(Ct!==null&&(ze=A.get(Ct),De=yt,De.setIndex(ze)),q.isMesh)X.wireframe===!0?(at.setLineWidth(X.wireframeLinewidth*ue()),De.setMode(k.LINES)):De.setMode(k.TRIANGLES);else if(q.isLine){let Tn=X.linewidth;Tn===void 0&&(Tn=1),at.setLineWidth(Tn*ue()),q.isLineSegments?De.setMode(k.LINES):q.isLineLoop?De.setMode(k.LINE_LOOP):De.setMode(k.LINE_STRIP)}else q.isPoints?De.setMode(k.POINTS):q.isSprite&&De.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))De.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Tn=q._multiDrawStarts,Ot=q._multiDrawCounts,On=q._multiDrawCount,be=Ct?A.get(Ct).bytesPerElement:1,Hs=nt.get(X).currentProgram.getUniforms();for(let An=0;An<On;An++)Hs.setValue(k,"_gl_DrawID",An),De.render(Tn[An]/be,Ot[An])}else if(q.isInstancedMesh)De.renderInstances(Ft,en,q.count);else if($.isInstancedBufferGeometry){let Tn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Tn);De.renderInstances(Ft,en,Ot)}else De.render(Ft,en)};function mf(I,H,$,X){R!==null&&I.isNodeMaterial&&R.setObject(X,I),ae===!0&&tt.setState(I,$,!1),I.transparent===!0&&I.side===ve&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,wa(I,H,X),I.side=Ni,I.needsUpdate=!0,wa(I,H,X),I.side=ve):wa(I,H,X)}this.compile=function(I,H,$=null){$===null&&($=I),R!==null&&R.renderStart(I,H,$),E=Q.get($),E.init(H),w.push(E),$.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),I!==$&&I.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),ie=this.localClippingEnabled,ae=tt.init(this.clippingPlanes,ie),ae===!0&&tt.setGlobalState(this.clippingPlanes,H),R!==null&&_t.render(E.state.shadowsArray,$,H);let X=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let vt=Et[Ut];mf(vt,$,H,q),X.add(vt)}else mf(Et,$,H,q),X.add(Et)}),E=w.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(I,H,$=null){let X=this.compile(I,H,$);return new Promise(q=>{function Et(){if(X.forEach(function(Ut){let Ct=nt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Ut)}),X.size===0){q(I);return}setTimeout(Et,10)}Yt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let xh=null;function Gg(I){xh&&xh(I)}function gf(){ks.stop()}function xf(){ks.start()}let ks=new ym;ks.setAnimationLoop(Gg),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(I){xh=I,lt.setAnimationLoop(I),I===null?ks.stop():ks.start()},lt.addEventListener("sessionstart",gf),lt.addEventListener("sessionend",xf),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,H);let $=lt.enabled===!0&&lt.isPresenting===!0,X=P!==null&&(V===null||$)&&P.begin(T,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,H,V),E=Q.get(I,w.length),E.init(H),E.state.textureUnits=Wt.getTextureUnits(),w.push(E),Dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Xt.setFromArrayCamera(H):wt.setFromProjectionMatrix(Dt,hi,H.reversedDepth),ie=this.localClippingEnabled,ae=tt.init(this.clippingPlanes,ie),S=St.get(I,x.length),S.init(),x.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&_h(Ut,H,-1/0,T.sortObjects)}_h(I,H,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(it,Lt),se=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,se&&z.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),ae===!0&&tt.beginShadows();let q=E.state.shadowsArray;if(_t.render(q,I,H),ae===!0&&tt.endShadows(),(X&&P.hasRenderPass())===!1){let Ut=S.opaque,vt=S.transmissive;if(E.setupLights(),H.isArrayCamera){let Ct=H.cameras;if(vt.length>0)for(let zt=0,ee=Ct.length;zt<ee;zt++){let _e=Ct[zt];yf(Ut,vt,I,_e)}se&&z.render(I);for(let zt=0,ee=Ct.length;zt<ee;zt++){let _e=Ct[zt];_f(S,I,_e,_e.viewport)}}else vt.length>0&&yf(Ut,vt,I,H),se&&z.render(I),_f(S,I,H)}V!==null&&O===0&&(Wt.updateMultisampleRenderTarget(V),Wt.updateRenderTargetMipmap(V)),X&&P.end(T),I.isScene===!0&&I.onAfterRender(T,I,H),xt.resetDefaultState(),G=-1,Y=null,w.pop(),w.length>0?(E=w[w.length-1],Wt.setTextureUnits(E.state.textureUnits),ae===!0&&tt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,R!==null&&R.renderEnd()};function _h(I,H,$,X){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let Ut=H.isArrayCamera?Xt:wt;if(!I.frustumCulled||I.intersectsFrustum(Ut)){X&&oe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Dt);let vt=st.update(I),Ct=I.material;Ct.visible&&S.push(I,vt,Ct,$,oe.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Ut=H.isArrayCamera?Xt:wt;if(!I.frustumCulled||I.intersectsFrustum(Ut)){let vt=st.update(I),Ct=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),oe.copy(I.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),oe.copy(vt.boundingSphere.center)),oe.applyMatrix4(I.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ct)){let zt=vt.groups;for(let ee=0,_e=zt.length;ee<_e;ee++){let Ft=zt[ee],ye=Ct[Ft.materialIndex];ye&&ye.visible&&S.push(I,vt,ye,$,oe.z,Ft,H)}}else Ct.visible&&S.push(I,vt,Ct,$,oe.z,null,H)}}}let Et=I.children;for(let Ut=0,vt=Et.length;Ut<vt;Ut++)_h(Et[Ut],H,$,X)}function _f(I,H,$,X){let{opaque:q,transmissive:Et,transparent:Ut}=I;E.setupLightsView($),ae===!0&&tt.setGlobalState(T.clippingPlanes,$),X&&at.viewport(J.copy(X)),q.length>0&&Go(q,H,$),Et.length>0&&Go(Et,H,$),Ut.length>0&&Go(Ut,H,$),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function yf(I,H,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Ft=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ri(1,1,{generateMipmaps:!0,type:Ft?Si:vn,minFilter:ui,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Et=E.state.transmissionRenderTarget[X.id],Ut=X.viewport||J;Et.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let vt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),zt=T.getActiveMipmapLevel();T.setRenderTarget(Et),T.getClearColor(K),ct=T.getClearAlpha(),ct<1&&T.setClearColor(16777215,.5),T.clear(),se&&z.render($);let ee=T.toneMapping;T.toneMapping=Di;let _e=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),ae===!0&&tt.setGlobalState(T.clippingPlanes,X),Go(I,$,X),Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ye=0,en=H.length;ye<en;ye++){let ze=H[ye],{object:De,geometry:Tn,material:Ot,group:On}=ze;if(Ot.side===ve&&De.layers.test(X.layers)){let be=Ot.side;Ot.side=un,Ot.needsUpdate=!0,Mf(De,$,X,Tn,Ot,On),Ot.side=be,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(Wt.updateMultisampleRenderTarget(Et),Wt.updateRenderTargetMipmap(Et))}T.setRenderTarget(vt,Ct,zt),T.setClearColor(K,ct),_e!==void 0&&(X.viewport=_e),T.toneMapping=ee}function Go(I,H,$){let X=H.isScene===!0?H.overrideMaterial:null;for(let q=0,Et=I.length;q<Et;q++){let Ut=I[q],{object:vt,geometry:Ct,group:zt}=Ut,ee=Ut.material;ee.allowOverride===!0&&X!==null&&(ee=X),vt.layers.test($.layers)&&Mf(vt,H,$,Ct,ee,zt)}}function Mf(I,H,$,X,q,Et){R!==null&&q.isNodeMaterial&&R.setObject(I,q),I.onBeforeRender(T,H,$,X,q,Et),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(T,H,$,X,I,Et),q.transparent===!0&&q.side===ve&&q.forceSinglePass===!1?(q.side=un,q.needsUpdate=!0,T.renderBufferDirect($,H,X,q,I,Et),q.side=Ni,q.needsUpdate=!0,T.renderBufferDirect($,H,X,q,I,Et),q.side=ve):T.renderBufferDirect($,H,X,q,I,Et),I.onAfterRender(T,H,$,X,q,Et)}function vf(I){let H=0;for(let $ of I)$.texture!==null&&H++;return H}function wa(I,H,$){H.isScene!==!0&&(H=He);let X=nt.get(I),q=E.state.lights,Et=E.state.shadowsArray,Ut=q.state.version,vt=j.getParameters(I,q.state,Et,H,$,E.state.lightProbeGridArray),Ct=j.getProgramCacheKey(vt),zt=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let ee=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=U.get(I.envMap||X.environment,ee),X.envMapRotation=X.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,zt===void 0&&(I.addEventListener("dispose",Pe),zt=new Map,X.programs=zt,X.programVariants=new Map);let _e=zt.get(Ct);if(_e!==void 0){if(X.currentProgram===_e&&X.lightsStateVersion===Ut)return Ef(I,vt),_e}else vt.uniforms=j.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,$,vt),I.onBeforeCompile(vt,T),_e=j.acquireProgram(vt,Ct),zt.set(Ct,_e),X.uniforms=vt.uniforms;let Ft=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),Ef(I,vt),X.needsLights=qg(I),X.lightsStateVersion=Ut,X.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.sunLights.value=q.state.sun,Ft.sunLightShadows.value=q.state.sunShadow,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.sunShadowMatrix.value=q.state.sunShadowMatrix,Ft.sunShadowCascade.value=q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=vf(E.state.lightProbeGridArray),X.currentProgram=_e,X.uniformsList=null,_e}function Vg(I,H,$,X,q){let Et=nt.get(I),Ut=Et.currentProgram.id+","+X+","+q,vt=Et.programVariants.get(Ut);return vt===void 0?(vt=wa(I,H,$),Et.programVariants.set(Ut,vt)):(Et.currentProgram=vt,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=q),vt}function Sf(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=ha.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function Ef(I,H){let $=nt.get(I);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Wg(I,H,$,X,q){H.isScene!==!0&&(H=He),Wt.resetTextureUnits();let Et=H.fog,Ut=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,vt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:de.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,zt=U.get(X.envMap||Ut,Ct),ee=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_e=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!$.morphAttributes.position,ye=!!$.morphAttributes.normal,en=!!$.morphAttributes.color,ze=Di;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ze=T.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Tn=De!==void 0?De.length:0,Ot=nt.get(X),On=E.state.lights;if(ae===!0&&(ie===!0||I!==Y)){let We=I===Y&&X.id===G;tt.setState(X,I,We)}let be=!1,Hs=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==On.state.version||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==zt||X.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==ee||Ot.vertexTangents!==_e||Ot.morphTargets!==Ft||Ot.morphNormals!==ye||Ot.morphColors!==en||Ot.morphTargetsCount!==Tn||Ot.numLightProbeGrids!==vf(E.state.lightProbeGridArray)?be=!0:(Ot.outputColorSpace!==vt||Ot.toneMapping!==ze)&&(Hs=!0):(be=!0,Ot.__version=X.version);let An=Ot.currentProgram;(be===!0||Hs===!0)&&(An=Hs===!0?Vg(X,H,q,vt,ze):wa(X,H,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,An,Ot));let Vo=!1,ys=!1,Gs=!1,Ee=An.getUniforms(),Sn=Ot.uniforms;if(at.useProgram(An.program)&&(Vo=!0,ys=!0,Gs=!0),X.id!==G&&(G=X.id,ys=!0),Vo||Y!==I){at.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ee.setValue(k,"projectionMatrix",I.projectionMatrix),Ee.setValue(k,"viewMatrix",I.matrixWorldInverse);let xn=Ee.map.cameraPosition;xn!==void 0&&xn.setValue(k,Re.setFromMatrixPosition(I.matrixWorld)),Kt.logarithmicDepthBuffer&&Ee.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,ys=!0,Gs=!0)}if(Ot.needsLights&&(On.state.sunShadowMap.length>0&&Ee.setValue(k,"sunShadowMap",On.state.sunShadowMap,Wt),On.state.directionalShadowMap.length>0&&Ee.setValue(k,"directionalShadowMap",On.state.directionalShadowMap,Wt),On.state.spotShadowMap.length>0&&Ee.setValue(k,"spotShadowMap",On.state.spotShadowMap,Wt),On.state.pointShadowMap.length>0&&Ee.setValue(k,"pointShadowMap",On.state.pointShadowMap,Wt)),q.isSkinnedMesh){Ee.setOptional(k,q,"bindMatrix"),Ee.setOptional(k,q,"bindMatrixInverse");let We=q.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ee.setValue(k,"boneTexture",We.boneTexture,Wt))}q.isBatchedMesh&&(Ee.setOptional(k,q,"batchingTexture"),Ee.setValue(k,"batchingTexture",q._matricesTexture,Wt),Ee.setOptional(k,q,"batchingIdTexture"),Ee.setValue(k,"batchingIdTexture",q._indirectTexture,Wt),Ee.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Ee.setValue(k,"batchingColorTexture",q._colorsTexture,Wt));let gi=$.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&et.update(q,$,An),(ys||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,Ee.setValue(k,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(Sn.envMapIntensity.value=H.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=B1()),ys){if(Ee.setValue(k,"toneMappingExposure",T.toneMappingExposure),Ot.needsLights&&Xg(Sn,Gs),Et&&X.fog===!0&&gt.refreshFogUniforms(Sn,Et),gt.refreshMaterialUniforms(Sn,X,ut,Rt,E.state.transmissionRenderTarget[I.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let We=v,xn=0;for(let qi of E.state.lightProbeGridArray)qi.texture!==null&&(We.textures[xn]=qi.texture,We.min[xn]=qi.boundingBox.min,We.max[xn]=qi.boundingBox.max,We.resolution[xn]=qi.resolution,xn++);for(let qi in We)We[qi].length=xn;Sn.probesSH.value=We.textures,Sn.probesMin.value=We.min,Sn.probesMax.value=We.max,Sn.probesResolution.value=We.resolution}ha.upload(k,Sf(Ot),Sn,Wt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ha.upload(k,Sf(Ot),Sn,Wt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(k,"center",q.center),Ee.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ee.setValue(k,"normalMatrix",q.normalMatrix),Ee.setValue(k,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let We=X.uniformsGroups;for(let xn=0,qi=We.length;xn<qi;xn++){let bf=We[xn];Vt.update(bf,An),Vt.bind(bf,An)}}return An}function Xg(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function qg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,H,$){let X=nt.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),nt.get(I.texture).__webglTexture=H,nt.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let $=nt.get(I);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,$=0){V=I,F=H,O=$;let X=null,q=!1,Et=!1;if(I){let vt=nt.get(I);if(vt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(k.FRAMEBUFFER,vt.__webglFramebuffer),J.copy(I.viewport),dt.copy(I.scissor),It=I.scissorTest,at.viewport(J),at.scissor(dt),at.setScissorTest(It),G=-1;return}else if(vt.__webglFramebuffer===void 0)Wt.setupRenderTarget(I);else if(vt.__hasExternalTextures)Wt.rebindTextures(I,nt.get(I.texture).__webglTexture,nt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ee=I.depthTexture;if(vt.__boundDepthTexture!==ee){if(ee!==null&&nt.has(ee)&&(I.width!==ee.image.width||I.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(I)}}let Ct=I.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Et=!0);let zt=nt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?X=zt[H][$]:X=zt[H],q=!0):I.samples>0&&Wt.useMultisampledRTT(I)===!1?X=nt.get(I).__webglMultisampledFramebuffer:Array.isArray(zt)?X=zt[$]:X=zt,J.copy(I.viewport),dt.copy(I.scissor),It=I.scissorTest}else J.copy(ht).multiplyScalar(ut).floor(),dt.copy(bt).multiplyScalar(ut).floor(),It=mt;if($!==0&&(X=N),at.bindFramebuffer(k.FRAMEBUFFER,X)&&at.drawBuffers(I,X),at.viewport(J),at.scissor(dt),at.setScissorTest(It),q){let vt=nt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,vt.__webglTexture,$)}else if(Et){let vt=H;for(let Ct=0;Ct<I.textures.length;Ct++){let zt=nt.get(I.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,zt.__webglTexture,$,vt)}}else if(I!==null&&$!==0){let vt=nt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,$)}G=-1};function wf(I){let H=nt.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=Kt.textureFormatReadable(I.format),H.__typeReadable=Kt.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,$,X,q,Et,Ut,vt=0){if(!(I&&I.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){at.bindFramebuffer(k.FRAMEBUFFER,Ct);try{let zt=I.textures[vt],ee=zt.format,_e=zt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let Ft=wf(zt);if(Ft.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-X&&$>=0&&$<=I.height-q&&k.readPixels(H,$,X,q,ft.convert(ee),ft.convert(_e),Et)}finally{let zt=V!==null?nt.get(V).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(I,H,$,X,q,Et,Ut,vt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(H>=0&&H<=I.width-X&&$>=0&&$<=I.height-q){at.bindFramebuffer(k.FRAMEBUFFER,Ct);let zt=I.textures[vt],ee=zt.format,_e=zt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let Ft=wf(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(H,$,X,q,ft.convert(ee),ft.convert(_e),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let en=V!==null?nt.get(V).__webglFramebuffer:null;at.bindFramebuffer(k.FRAMEBUFFER,en);let ze=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qp(k,ze,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ye),k.deleteSync(ze),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,$=0){let X=Math.pow(2,-$),q=Math.floor(I.image.width*X),Et=Math.floor(I.image.height*X),Ut=H!==null?H.x:0,vt=H!==null?H.y:0;Wt.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Ut,vt,q,Et),at.unbindTexture()},this.copyTextureToTexture=function(I,H,$=null,X=null,q=0,Et=0){let Ut,vt,Ct,zt,ee,_e,Ft,ye,en,ze=I.isCompressedTexture?I.mipmaps[Et]:I.image;if($!==null)Ut=$.max.x-$.min.x,vt=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,ee=$.min.y,_e=$.isBox3?$.min.z:0;else{let Ee=Math.pow(2,-q);Ut=Math.floor(ze.width*Ee),vt=Math.floor(ze.height*Ee),I.isDataArrayTexture?Ct=ze.depth:I.isData3DTexture?Ct=Math.floor(ze.depth*Ee):Ct=1,zt=0,ee=0,_e=0}X!==null?(Ft=X.x,ye=X.y,en=X.z):(Ft=0,ye=0,en=0);let De=ft.convert(H.format),Tn=ft.convert(H.type),Ot;H.isData3DTexture?(Wt.setTexture3D(H,0),Ot=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Wt.setTexture2DArray(H,0),Ot=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(H,0),Ot=k.TEXTURE_2D),at.activeTexture(k.TEXTURE0),at.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),at.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),at.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let On=at.getParameter(k.UNPACK_ROW_LENGTH),be=at.getParameter(k.UNPACK_IMAGE_HEIGHT),Hs=at.getParameter(k.UNPACK_SKIP_PIXELS),An=at.getParameter(k.UNPACK_SKIP_ROWS),Vo=at.getParameter(k.UNPACK_SKIP_IMAGES);at.pixelStorei(k.UNPACK_ROW_LENGTH,ze.width),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ze.height),at.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),at.pixelStorei(k.UNPACK_SKIP_ROWS,ee),at.pixelStorei(k.UNPACK_SKIP_IMAGES,_e);let ys=I.isDataArrayTexture||I.isData3DTexture,Gs=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let Ee=nt.get(I),Sn=nt.get(H),gi=nt.get(Ee.__renderTarget),We=nt.get(Sn.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,gi.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let xn=0;xn<Ct;xn++)ys&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(I).__webglTexture,q,_e+xn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(H).__webglTexture,Et,en+xn)),k.blitFramebuffer(zt,ee,zt+Ut,ee+vt,Ft,ye,Ft+Ut,ye+vt,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||nt.has(I)){let Ee=nt.get(I),Sn=nt.get(H);at.bindFramebuffer(k.READ_FRAMEBUFFER,b),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let gi=0;gi<Ct;gi++)ys?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.__webglTexture,q,_e+gi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,q),Gs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,Et,en+gi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,Et),q!==0?k.blitFramebuffer(zt,ee,zt+Ut,ee+vt,Ft,ye,Ft+Ut,ye+vt,k.COLOR_BUFFER_BIT,k.NEAREST):Gs?k.copyTexSubImage3D(Ot,Et,Ft,ye,en+gi,zt,ee,Ut,vt):k.copyTexSubImage2D(Ot,Et,Ft,ye,zt,ee,Ut,vt);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Gs?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Ot,Et,Ft,ye,en,Ut,vt,Ct,De,Tn,ze.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Ot,Et,Ft,ye,en,Ut,vt,Ct,De,ze.data):k.texSubImage3D(Ot,Et,Ft,ye,en,Ut,vt,Ct,De,Tn,ze):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,Ft,ye,Ut,vt,De,Tn,ze.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,Ft,ye,ze.width,ze.height,De,ze.data):k.texSubImage2D(k.TEXTURE_2D,Et,Ft,ye,Ut,vt,De,Tn,ze);at.pixelStorei(k.UNPACK_ROW_LENGTH,On),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),at.pixelStorei(k.UNPACK_SKIP_PIXELS,Hs),at.pixelStorei(k.UNPACK_SKIP_ROWS,An),at.pixelStorei(k.UNPACK_SKIP_IMAGES,Vo),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Ot),at.unbindTexture()},this.initRenderTarget=function(I){nt.get(I).__webglFramebuffer===void 0&&Wt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Wt.setTextureCube(I,0):I.isData3DTexture?Wt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Wt.setTexture2DArray(I,0):Wt.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){F=0,O=0,V=null,at.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}});function od(n,t){if(t===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===la||t===fo){let e=n.getIndex();if(e===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=e.count-2,s=[];if(t===la)for(let r=1;r<=i;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}var r0=ba(()=>{Jn()});function a0(n){let t=new Map,e=new Map,i=n.clone();return o0(n,i,function(s,r){t.set(r,s),e.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function o0(n,t,e){e(n,t);for(let i=0;i<n.children.length;i++)o0(n.children[i],t.children[i],e)}var l0=ba(()=>{Jn()});var p0={};$g(p0,{GLTFLoader:()=>ud});function uS(){let n={};return{get:function(t){return n[t]},add:function(t,e){n[t]=e},remove:function(t){delete n[t]},removeAll:function(){n={}}}}function Ye(n,t,e){let i=n.json.materials[t];return i.extensions&&i.extensions[e]?i.extensions[e]:null}function pS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ni})),n.DefaultMaterial}function gr(n,t,e){for(let i in e.extensions)n[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Gi(n,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(n.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function mS(n,t,e){let i=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(i){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function gS(n,t){if(n.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)n.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let i=0,s=e.length;i<s;i++)n.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xS(n){let t,e=n.extensions&&n.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+hd(e.attributes):t=n.indices+":"+hd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)t+=":"+hd(n.targets[i]);return t}function hd(n){let t="",e=Object.keys(n).sort();for(let i=0,s=e.length;i<s;i++)t+=e[i]+":"+n[e[i]]+";";return t}function Fd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _S(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function MS(n,t,e){let i=t.attributes,s=new ai;if(i.POSITION!==void 0){let o=e.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){let h=Fd(xa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=Fd(xa[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function d0(n,t,e){let i=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Ud[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(t.indices!==void 0&&!n.index){let a=e.getDependency("accessor",t.indices).then(function(o){n.setIndex(o)});s.push(a)}return de.workingColorSpace!==zn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${de.workingColorSpace}" not supported.`),Gi(n,t),MS(n,t,e),Promise.all(s).then(function(){return t.targets!==void 0?mS(n,t.targets,e):n})}var ud,fe,dd,fd,pd,md,gd,xd,_d,yd,Md,vd,Sd,Ed,wd,bd,Td,Ad,Rd,Hc,Cd,f0,bo,c0,Id,Pd,Ld,Nd,Gc,dS,Dd,fi,xa,h0,u0,ld,Ud,Ls,fS,cd,yS,Od,m0=ba(()=>{Jn();r0();l0();ud=class extends Li{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new md(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new Rd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new Hc(e,fe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Hc(e,fe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Cd(e)})}load(t,e,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=hs.extractUrlBase(t);a=hs.resolveURL(c,this.path)}else a=hs.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,s){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===f0){try{a[fe.KHR_BINARY_GLTF]=new Id(t)}catch(u){s&&s(u);return}r=JSON.parse(a[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Od(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case fe.KHR_MATERIALS_UNLIT:a[u]=new fd;break;case fe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Pd(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:a[u]=new Ld;break;case fe.KHR_MESH_QUANTIZATION:a[u]=new Nd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(t,e){let i=this;return new Promise(function(s,r){i.parse(t,e,s,r)})}};fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dd=class{constructor(t){this.parser=t,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let i=0,s=e.length;i<s;i++){let r=e[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,i="light:"+t,s=e.cache.get(i);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new ot(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],zn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new no(h),c.distance=u;break;case"spot":c=new eo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(i,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,i=this.parser,r=i.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(e.cache,o,l)})}},fd=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return Xe}extendParams(t,e,i){let s=[];t.color=new ot(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],zn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(t,"map",r.baseColorTexture,Le))}return Promise.all(s)}},pd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(e.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},md=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(e.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(r,r)}return Promise.all(s)}},gd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},xd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);return i===null||(e.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},_d=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(e.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(e.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},yd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(e.sheenColor=new ot(0,0,0),e.sheenRoughness=0,e.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],zn)}return i.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",i.sheenColorTexture,Le)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Md=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(e.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},vd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",i.thicknessTexture)),e.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return e.attenuationColor=new ot().setRGB(r[0],r[1],r[2],zn),Promise.all(s)}},Sd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);return i===null||(e.ior=i.ior!==void 0?i.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Ed=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return e.specularColor=new ot().setRGB(r[0],r[1],r[2],zn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",i.specularColorTexture,Le)),Promise.all(s)}},wd=class{constructor(t){this.parser=t,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",i.bumpTexture)),Promise.all(s)}},bd=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let i=Ye(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(e.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(e.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Td=class{constructor(t){this.parser=t,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,i=e.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Ad=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}},Rd=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}},Hc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Cd=class{constructor(t){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=e.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new $t,g=new B,m=new Me,_=new B(1,1,1),M=new Qe(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,y.compose(g,m,_));let v=null;for(let S in l)if(S==="_COLOR_0"){let E=l[S];M.instanceColor=new es(E.array,E.itemSize,E.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let x=M.geometry;v=new ne,v.name=x.name;for(let w in x.attributes)v.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)v.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)v.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),M.geometry=v}let E=l[S];v.setAttribute(S,new es(E.array,E.itemSize,E.normalized))}Ve.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},f0="glTF",bo=12,c0={JSON:1313821514,BIN:5130562},Id=class{constructor(t){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,bo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==f0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-bo,r=new DataView(t,bo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===c0.JSON){let c=new Uint8Array(t,bo+a,o);this.content=i.decode(c)}else if(l===c0.BIN){let c=bo+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let i=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Ud[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Ud[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[t.attributes[h]],f=xa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(f)},o,c,zn,d)})})}},Ld=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let i=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Nd=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},Gc=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=i[r+a];return e}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-e,u=(i-e)/h,d=u*u,f=d*u,p=t*c,y=p-c,g=-2*f+3*d,m=f-d,_=1-g,M=m-d+u;for(let v=0;v!==o;v++){let S=a[y+v+o],E=a[y+v+l]*h,x=a[p+v+o],w=a[p+v]*h;r[v]=_*S+M*E+g*x+m*w}return r}},dS=new Me,Dd=class extends Gc{interpolate_(t,e,i,s){let r=super.interpolate_(t,e,i,s);return dS.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},h0={9728:je,9729:Ge,9984:Xl,9985:aa,9986:or,9987:ui},u0={33071:En,33648:Gr,10497:yn},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ud={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:Ks,STEP:$s},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};yS=new $t,Od=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new uS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return gr(r,o,s),Gi(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){let s=t(e[i]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let i=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&i.push(r)}return i}getDependency(t,e){let i=t+":"+e,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(hs.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){let s=e.byteLength||0,r=e.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(t){let e=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=ld[s.type],o=xa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Qt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ld[s.type],c=xa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=e.cache.get(_);M||(y=new c(o,m*f,s.count*f/h),M=new $r(y,f/h),e.cache.add(_,M)),g=new Kr(M,l,d%f/h,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),g=new Qt(y,l,p);if(s.sparse!==void 0){let m=ld.SCALAR,_=xa[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new _(a[1],M,s.sparse.count*m),E=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new Qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,w=S.length;x<w;x++){let P=S[x];if(g.setX(P,E[x*l]),l>=2&&g.setY(P,E[x*l+1]),l>=3&&g.setZ(P,E[x*l+2]),l>=4&&g.setW(P,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,i=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,i){let s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=h0[d.magFilter]||Ge,h.minFilter=h0[d.minFilter]||ui,h.wrapS=u0[d.wrapS]||yn,h.wrapT=u0[d.wrapT]||yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==je&&h.minFilter!==Ge,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let i=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=s.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;e.isImageBitmapLoader===!0&&(y=function(g){let m=new hn(g);m.needsUpdate=!0,f(m)}),e.load(hs.resolveURL(d,r.path),y,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Gi(d,a),d.userData.mimeType=a.mimeType||_S(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,i=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new jr,In.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(t.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Jr,In.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return is}loadMaterial(t){let e=this,i=this.json,s=this.extensions,r=i.materials[t],a,o={},l=r.extensions||{},c=[];if(l[fe.KHR_MATERIALS_UNLIT]){let u=s[fe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ot(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,Le)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=ve);let h=r.alphaMode||cd.OPAQUE;if(h===cd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===cd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xe&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Xe&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xe){let u=r.emissiveFactor;o.emissive=new ot().setRGB(u[0],u[1],u[2],zn)}return r.emissiveTexture!==void 0&&a!==Xe&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Le)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Gi(u,r),e.associations.set(u,{materials:t}),r.extensions&&gr(s,u,r),u})}createUniqueName(t){let e=Ue.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return d0(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=xS(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=d0(new ne,c,e),c.mode===fi.TRIANGLE_STRIP?d=d.then(f=>od(f,fo)):c.mode===fi.TRIANGLE_FAN&&(d=d.then(f=>od(f,la))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,i=this.json,s=this.extensions,r=i.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?pS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],g=a[f],m,_=c[f];if(g.mode===fi.TRIANGLES||g.mode===fi.TRIANGLE_STRIP||g.mode===fi.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&v?new Wa(y,_):new Bt(y,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===fi.LINES)m=new qa(y,_);else if(g.mode===fi.LINE_STRIP)m=new Qs(y,_);else if(g.mode===fi.LINE_LOOP)m=new Ya(y,_);else if(g.mode===fi.POINTS)m=new tr(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gS(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Gi(m,r),g.extensions&&gr(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&gr(s,u[0],r),u[0];let d=new Zt;r.extensions&&gr(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new cn(cr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(e=new ir(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Gi(e,i),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],i=[];for(let s=0,r=e.joints.length;s<r;s++)i.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new $t;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Xa(o,l)})}loadAnimation(t){let e=this.json,i=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,g=y.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],m=[];for(let M=0,v=d.length;M<v;M++){let S=d[M],E=f[M],x=p[M],w=y[M],P=g[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=i._createAnimationTracks(S,E,x,w,P);if(T)for(let C=0;C<T.length;C++)m.push(T[C])}let _=new Qr(r,void 0,m);return Gi(_,s),_})}createNodeMesh(t){let e=this.json,i=this,s=e.nodes[t];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){let e=this.json,i=this,s=e.nodes[t],r=i._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new B().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Zr:c.length>1?h=new Zt:c.length===1?h=c[0]:h=new Ve,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Gi(h,r),r.extensions&&gr(i,h,r),r.matrix!==void 0){let u=new $t;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,i=this.json.scenes[t],s=this,r=new Zt;i.name&&(r.name=s.createUniqueName(i.name)),Gi(r,i),i.extensions&&gr(e,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(a0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof In||d instanceof hn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,i,s,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ls[r.path]===Ls.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(Ls[r.path]){case Ls.weights:h=as;break;case Ls.rotation:h=Pi;break;case Ls.translation:case Ls.scale:h=ls;break;default:i.itemSize===1?h=as:h=ls;break}let u=s.interpolation!==void 0?fS[s.interpolation]:Ks,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let y=new h(l[f]+"."+Ls[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let i=Fd(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*i;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){let s=this instanceof Pi?Dd:Gc;return new s(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});Jn();var L={topSpeed:21,accel:10,brake:15,coastDrag:.9,slopeGravity:.45,grassDrag:5,grassTop:.6,steerRate:2.1,gripLat:12,bermGrip:.7,slideScrub:.6,tapeDrag:9,tapeWobble:.35,tapeBounce:.3,tapeAirLoss:.12,gravity:14,launchScale:1,liftSpeed:1.5,soak:.07,liftOff:.03,airPitchRate:2.6,airAssist:.55,scrubVy:.72,airLeanMax:.75,airLeanRate:2.2,airWhipMax:.42,airWhipRate:1.1,airStraighten:5,landSmooth:.42,landCrash:1.05,landWhipCrash:.4,landLeanCrash:.75,landSideSmooth:.45,roughScrub:.45,hardImpact:12.5,crashImpact:19,wobbleTime:.9,crashTime:1.8,fenceNet:4,fenceNetReach:45,fenceNetJump:7.8,camRiderEye:[.12,1.72],camRiderDown:.36,camRiderFov:70,camRiderFovSpeed:8,camRiderPitch:.55,camRiderPitchRate:6,camRiderRoll:.45,camRiderBendLook:.3,camRiderShake:.004,camRiderBump:.012,camRiderBody:.55,camRiderClear:.45,camGroundClear:.9,camRiderGap:1.6,camRiderHard:1.15,camPackLift:1,camFenceGap:.6,camRespawnGlide:.8,lodFar:30,bikeTravel:.22,bikeTravelScale:.9,riderSitLean:.3,riderSitDrop:.1,riderPoseRate:4,camRigAt:[.74,-.6],camRigShoulder:[.32,-.52,.27],tagMaxDist:60,tagNear:14,tagMinScale:.6,tagBehindScale:.62,tagBehindAlpha:.45,lensRoost:60,lensCrash:26,whoopsHeight:.45,keyThrRampUp:.18,keyThrRampDown:.1,keyBrakeRamp:.12,keySteerRamp:.16,keySteerRelease:.09,keySteerCurve:1.3,keyPitchRamp:.12,padDeadZone:.08,padSteerExpo:.35,padThrExpo:.2,padSmooth:.05,aiLatAcc:14,aiBrake:11,aiAccel:6,aiWhoopsSpeed:18,aiJumpDepth:.9,aiPitchError:.5,aiPace:{"B. MARSH":1.06,"K. RENNARD":1.02,"T. OLVERA":.98,"L. QUARRY":.94},aiLevels:{rookie:{name:"ROOKIE",skill:1,power:1},intermediate:{name:"INTERMEDIATE",skill:1.05,power:1.05},advanced:{name:"ADVANCED",skill:1.08,power:1.09}},aiForm:.02,aiMistake:.1,aiMistakeErr:.62,aiRubber:.01,sndEngine:"2T",sndGearTops:[9,13.3,16.4,18.9,21.9],sndIdleRpm:1800,sndShiftRpm2T:9200,sndLimiter2T:12e3,sndShiftRpm4T:9300,sndLimiter4T:10500,sndPartShift:.7,sndDownRpm:.62,sndDownRpmBrake:.8,sndSlowing:2.5,sndShiftGap:.6,sndDipTime:.12,sndDipDepth:.85,sndKnock:.5,sndBlipSize:.18,sndBlipTime:.16,sndLimiterRate:16,sndLimiterDrop:.05,sndOverrun:.6,sndAirRevRate:26e3,sndAirRevFall:9e3,sndAirRevGain:.4,sndClutchRpm:6200,sndEngineLevel:.55,sndOthersLevel:.5,sndOthersMax:3,sndOthersRange:80,sndDoppler:.6,sndDetune:[0,-.035,.022,-.014,.041],sndRiderCamEngine:1.2,sndRiderCamWind:1.6,sndThump:.6,sndDirt:.1,sndWind:.07,sndCrowd:.05,sndWhoops:.3,sndSampleLevel:.35,useReferenceSamples:!1,wearPerPass:22,wearStart:30,wearLanding:70,wearUpload:.25,wearDark:.42,wearRut:.55,dirtDamp:.3,dirtDry:.22,sunElevation:36,sunAzimuth:215,fogNear:140,fogFar:520,cloudDrift:.004,cloudCover:.55,crowdBob:.06,flagWave:1,dustSize:1,dustAmount:1,dustDryBoost:.8,dustPlume:2.2,roostRate:35,parkGrassTop:.85,parkGrassDrag:1.2,parkWearPerPass:26,parkMinimap:!0,wheelies:!0,wheelieThr:.85,wheelieStart:.5,wheelieMinV:2.5,wheelieMaxV:16.4,wheelieLand:.3,wheeliePop:.8,wheelieUp:1.1,wheelieDown:.6,wheelieDrop:1.4,wheelieSettle:.8,wheelieBal:[.7,.96],wheelieTip:.8,wheelieLoop:1.22,wheelieBrake:3,wheelieResp:6,wheelieRespDown:14,wheelieAccel:.12,wheelieSteer:.6,tricks:!0,flipStart:1.3,flipAccBack:5,flipAccFront:4,flipRateMax:4.6,flipDamp:.5,flipAssist:.9,flipPivot:.8,noHandOn:7,noHandOff:6,noHandLand:.35,noHandWarn:.4,trickBackPts:1e3,trickFrontPts:1200,trickNoHandPts:500,trickWheeliePts:150,trickMinNoHand:.2,trickMinWheelie:.8,comboStep:.5,comboMax:5,comboWindow:4,meetGate:10,meetGateLow:8,meetGateGap:1.2,meetHeatLaps:2,meetLcqLaps:2,meetMainLaps:3,meetPoints:[25,22,20,18,16,15,14,13,12,11],meetRounds:3,meetLeaderWait:60,aiStyle:{react:.22,reactStarter:.07,startBoost:.04,startTime:8,whoopsBoost:.08,jumperErr:.5,jumperMistake:.4,consistentForm:.5,consistentMistake:.5,chargerCorner:.02,chargerMistake:1.5,passReach:11,passReachCharger:16,passGap:2,passMaxD:3.6,laneRate:2.5,followGap:6,side:2.2}};var pn=5,Gn=pn+2.2,Im=.84,Fe=Gn+1.8,qe=1.1,z1=.5,k1=[{t:"S",len:95,name:"start straight",feats:[]},{t:"A",r:17,a:120,bank:1.6,name:"turn 1 berm"},{t:"S",len:80,name:"back chute",feats:[{k:"table",at:26,H:1.2,face:22,top:7,land:15,name:"small table"}]},{t:"A",r:24,a:-30,bank:0,name:"right kink"},{t:"S",len:110,name:"big jump straight",feats:[{k:"table",at:34,H:2.5,face:27,top:13,land:18,name:"big table"}]},{t:"A",r:15,a:150,bank:1.8,name:"bowl berm"},{t:"S",len:70,name:"whoops",feats:[{k:"whoops",at:18,n:7,gap:3.6,name:"whoops"}]},{t:"A",r:8.5,a:-150,bank:0,name:"flat hairpin"},{t:"S",len:110,name:"step-up straight",feats:[{k:"step",at:22,H:2.2,face:30,plateau:32,down:16,name:"step-up"}]},{t:"A",r:23,a:180,bank:1.5,name:"top berm"},{t:"S",len:75,name:"table straight",feats:[{k:"table",at:22,H:1.8,face:25,top:10,land:15,name:"medium table"}]},{t:"A",r:28,a:40,bank:0,name:"left flick"},{t:"A",r:28,a:-40,bank:0,name:"right flick"},{t:"S",len:60,name:"back stretch",fit:"X",feats:[]},{t:"A",r:22,a:90,bank:.9,name:"last turn"},{t:"S",len:13,name:"run to the line",fit:"Y",feats:[]}];function Uc(n){let t=0,e=0,i=0;for(let s of n)if(s.t==="S")t+=Math.cos(i)*s.len,e-=Math.sin(i)*s.len;else{let r=s.a*Math.PI/180,a=Math.sign(r),o=s.r,l=t+Math.cos(i+a*Math.PI/2)*o,c=e-Math.sin(i+a*Math.PI/2)*o,h=i+r;t=l+Math.cos(h-a*Math.PI/2)*o,e=c-Math.sin(h-a*Math.PI/2)*o,i=h}return{x:t,z:e,th:i}}function H1(n){let t=n.map(s=>({...s})),e=t.findIndex(s=>s.fit==="X"),i=t.findIndex(s=>s.fit==="Y");for(let s=0;s<4;s++){let r=Uc(t),a=1;t[e].len+=a;let o=Uc(t);t[e].len-=a,t[i].len+=a;let l=Uc(t);t[i].len-=a;let c=(o.x-r.x)/a,h=(l.x-r.x)/a,u=(o.z-r.z)/a,d=(l.z-r.z)/a,f=c*d-h*u,p=-r.x,y=-r.z;t[e].len+=(d*p-h*y)/f,t[i].len+=(-u*p+c*y)/f}return t}var ds=n=>n*Math.PI/180;function G1(n){return n.k==="table"?n.H/Math.tan(ds(n.face))+n.top+n.land:n.k==="step"?n.H/Math.tan(ds(n.face))+n.plateau+n.down:n.k==="whoops"?n.n*n.gap:0}function Pm(n,t){if(t<0)return 0;if(n.k==="table"){let e=n.H/Math.tan(ds(n.face));if(t<e){let s=t/e;return n.H*(s<.3?s*s/.6:.15+(s-.3)*(.85/.7))}if(t<e+n.top)return n.H;let i=t-e-n.top;if(i<n.land){let s=i/n.land;return n.H*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="step"){let e=n.H/Math.tan(ds(n.face));if(t<e){let s=t/e;return n.H*(s<.25?s*s/.5:.125+(s-.25)*(.875/.75))}if(t<e+n.plateau)return n.H;let i=t-e-n.plateau;if(i<n.down){let s=i/n.down;return n.H*(1-s*s*(3-2*s))}return 0}if(n.k==="whoops"){if(t>n.n*n.gap)return 0;let e=t/n.gap;return L.whoopsHeight*.5*(1-Math.cos(e*Math.PI*2))}return 0}function ur(n,t){return 3.2*Math.sin(n*.011+.6)*Math.cos(t*.013-.4)+1.6*Math.sin(n*.027+t*.019+1.1)+.6*Math.sin(t*.05-n*.012)}function Lm(){let n=H1(k1),t=[],e=[],i=[],s=[],r=[],a=[],o=0,l=0,c=0,h=[],u=[],d=0;for(let S=0;S<n.length;S++){let E=n[S],x=E.t==="S"?E.len:Math.abs(ds(E.a))*E.r;if(u.push({...E,s0:d,s1:d+x}),E.t==="S")for(let w of E.feats)h.push({...w,s0:d+w.at,s1:d+w.at+G1(w),seg:S});d+=x}let f=d,p=Math.round(f/z1),y=f/p;{let S=0,E=0,x=0;for(let w of u){w.x=S,w.z=E,w.th=x;let P=Uc([w]),T=Math.cos(x),C=Math.sin(x),R=P.x*T+P.z*C,N=-P.x*C+P.z*T;S+=R,E+=N,x+=P.th}}let g=0;for(let S=0;S<p;S++){let E=S*y;for(;g<u.length-1&&E>=u[g].s1;)g++;let x=u[g],w=E-x.s0,P=0;if(x.t==="S")o=x.x+Math.cos(x.th)*w,l=x.z-Math.sin(x.th)*w,c=x.th;else{let C=Math.sign(x.a);P=C/x.r;let R=x.x+Math.cos(x.th+C*Math.PI/2)*x.r,N=x.z-Math.sin(x.th+C*Math.PI/2)*x.r;c=x.th+P*w,o=R+Math.cos(c-C*Math.PI/2)*x.r,l=N-Math.sin(c-C*Math.PI/2)*x.r}t.push(o),e.push(l),i.push(c),s.push(P),a.push(g);let T=0;if(x.t==="A"&&x.bank){let C=w/(x.s1-x.s0);T=x.bank*Math.min(1,C/.35,(1-C)/.35)}r.push(T*Math.sign(x.a||1))}let _=t.map((S,E)=>ur(S,e[E])).slice(),M=Math.round(30/y);for(let S=0;S<3;S++){let E=new Array(p),x=0;for(let w=-M;w<=M;w++)x+=_[(w+p)%p];for(let w=0;w<p;w++)E[w]=x/(2*M+1),x+=_[(w+M+1)%p]-_[(w-M+p)%p];_=E}let v={total:f,N:p,ds:y,xs:t,zs:e,ths:i,ks:s,bank:r,base:_,segs:u,feats:h,segOf:a,startS:f-25};v.featAt=S=>{let E=0;for(let x of h)S>=x.s0-1&&S<=x.s1+1&&(E+=Pm(x,S-x.s0));return E},v.surf=(S,E)=>{let x=(Math.round(S/y)%p+p)%p,w=r[x],P=0;if(w!==0){let C=-Math.sign(w)*E;P=Math.abs(w)*Math.max(0,Math.min(1.3,(C+pn*.6)/(pn*1.6)))**1.6}let T=Math.max(0,Math.min(1,(pn+3.6-Math.abs(E))/2.1));return _[x]+v.featAt(S)*T+P},v.L=n,V1(v),q1(v);for(let S of h)S.k!=="whoops"&&(S.sLand=W1(S));return Y1(v),v}function V1(n){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let g=0;g<n.N;g++)t=Math.min(t,n.xs[g]),e=Math.max(e,n.xs[g]),i=Math.min(i,n.zs[g]),s=Math.max(s,n.zs[g]);let r=70,a=.5,o=Math.floor((t-r)/2)*2,l=Math.floor((i-r)/2)*2,c=Math.ceil((e+r-o)/a)+1,h=Math.ceil((s+r-l)/a)+1,u=new Int32Array(c*h).fill(-1),d=new Float32Array(c*h).fill(1e9),f=new Float32Array(c*h),p=26;for(let g=0;g<n.N;g++){let m=n.xs[g],_=n.zs[g],M=Math.max(0,Math.floor((m-p-o)/a)),v=Math.min(c-1,Math.ceil((m+p-o)/a)),S=Math.max(0,Math.floor((_-p-l)/a)),E=Math.min(h-1,Math.ceil((_+p-l)/a)),x=-Math.sin(n.ths[g]),w=-Math.cos(n.ths[g]);for(let P=S;P<=E;P++)for(let T=M;T<=v;T++){let C=o+T*a-m,R=l+P*a-_,N=C*C+R*R,b=P*c+T;N<d[b]&&(d[b]=N,u[b]=g,f[b]=C*x+R*w)}}let y=new Float32Array(c*h);for(let g=0;g<h;g++)for(let m=0;m<c;m++){let _=g*c+m,M=o+m*a,v=l+g*a,S=ur(M,v);if(u[_]<0){y[_]=S;continue}let E=f[_],x=Math.abs(E),w=n.surf(u[_]*n.ds,E),P=Math.max(0,Math.min(1,(x-(Gn+2))/14)),T=P*P*(3-2*P);y[_]=w*(1-T)+S*T}Object.assign(n,{gx0:o,gz0:l,gnx:c,gnz:h,G:a,gh:y,gnear:u,gside:f})}function _o(n,t,e){let i=(t-n.gx0)/n.G,s=(e-n.gz0)/n.G,r=Math.floor(i),a=Math.floor(s);if(r<0||a<0||r>=n.gnx-1||a>=n.gnz-1)return n.outer(t,e);let o=i-r,l=s-a,c=n.gnx,h=n.gh,u=a*c+r,d=h[u],f=h[u+1],p=h[u+c],y=h[u+c+1];return o+l<=1?d+(f-d)*o+(p-d)*l:y+(p-y)*(1-o)+(f-y)*(1-l)}function Nt(n,t,e){if(n.tri)return _o(n,t,e);let i=(t-n.gx0)/n.G,s=(e-n.gz0)/n.G,r=Math.floor(i),a=Math.floor(s);if(r<0||a<0||r>=n.gnx-1||a>=n.gnz-1)return ur(t,e);let o=i-r,l=s-a,c=n.gnx,h=n.gh,u=a*c+r;return(h[u]*(1-o)+h[u+1]*o)*(1-l)+(h[u+c]*(1-o)+h[u+c+1]*o)*l}function qu(n,t,e,i){return i.x=(Nt(n,t+.35,e)-Nt(n,t-.35,e))/(2*.35),i.z=(Nt(n,t,e+.35)-Nt(n,t,e-.35))/(2*.35),i}function jn(n,t,e,i){let s=Math.round((t-n.gx0)/n.G),r=Math.round((e-n.gz0)/n.G);if(s<0||r<0||s>=n.gnx||r>=n.gnz)return i.i=-1,i;let a=r*n.gnx+s;if(i.i=n.gnear[a],i.i>=0){let o=i.i,l=-Math.sin(n.ths[o]),c=-Math.cos(n.ths[o]),h=t-n.xs[o],u=e-n.zs[o];i.d=h*l+u*c,i.s=o*n.ds+(h*Math.cos(n.ths[o])-u*Math.sin(n.ths[o]))}return i}function W1(n){let t=n.H/Math.tan(ds(n.face));return n.s0+t+(n.k==="table"?n.top+n.land*L.aiJumpDepth:n.plateau+n.down*.5*L.aiJumpDepth)}function X1(n){let t=Math.tan(ds(n.face))*(n.k==="table"?1.2142857142857144:1.1666666666666667)*L.launchScale,e=n.H/Math.tan(ds(n.face)),i=n.k==="table"?n.top+n.land*L.aiJumpDepth:n.plateau+n.down*.5*L.aiJumpDepth,s=n.H-Pm(n,e+i);return Math.sqrt(L.gravity*i*i/(2*(i*t+s)))}function q1(n){let t=n.N,e=new Float32Array(t),i=L.topSpeed*1.02;for(let s=0;s<t;s++){let r=0;for(let o=-4;o<=4;o++)r=Math.max(r,Math.abs(n.ks[(s+o+t)%t]));let a=Math.abs(n.bank[s])>.3?1+L.bermGrip*.85:1;e[s]=r>0?Math.min(i,Math.sqrt(L.aiLatAcc*a/r)):i}for(let s of n.feats){if(s.k==="whoops"){for(let o=s.s0-4;o<s.s1;o+=n.ds){let l=(Math.round(o/n.ds)%t+t)%t;e[l]=Math.min(e[l],L.aiWhoopsSpeed)}continue}let r=X1(s),a=s.H/Math.tan(ds(s.face));for(let o=s.s0-6;o<=s.s0+a;o+=n.ds){let l=(Math.round(o/n.ds)%t+t)%t;e[l]=Math.min(e[l],r)}s.vJump=r}for(let s=0;s<2;s++)for(let r=2*t-1;r>=0;r--){let a=r%t,o=(r+1)%t;e[a]=Math.min(e[a],Math.sqrt(e[o]*e[o]+2*L.aiBrake*n.ds))}for(let s=0;s<2;s++)for(let r=0;r<2*t;r++){let a=r%t,o=(r+1)%t;e[o]=Math.min(e[o],Math.sqrt(e[a]*e[a]+2*L.aiAccel*n.ds))}n.vt=e}function Y1(n){let e=[],i=[],s=(h,u,d,f)=>{let p=Math.round((h-n.gx0)/n.G),y=Math.round((u-n.gz0)/n.G);if(p<0||y<0||p>=n.gnx||y>=n.gnz)return!1;let g=y*n.gnx+p,m=n.gnear[g];if(m<0)return!1;let _=Math.abs(m-d);return _=Math.min(_,n.N-_),_*n.ds<8&&Math.abs(n.gside[g]-Fe*f)<.8},r=h=>n.feats.some(u=>u.k!=="whoops"&&u.H>=1.5&&h>=u.s0-4&&h<=u.s0+52),a=[];for(let h of n.feats)if(h.k!=="whoops")for(let u=h.s0-4;u<=h.s0+80;u+=4){let d=(Math.round(u/n.ds)%n.N+n.N)%n.N;a.push([n.xs[d],n.zs[d]])}let o=(h,u)=>{if(r(h.s))return qe+L.fenceNetJump;let d=(h.x+u.x)/2,f=(h.z+u.z)/2,p=L.fenceNetReach**2;return a.some(([y,g])=>(y-d)**2+(g-f)**2<p)?qe+L.fenceNet:qe};for(let h of[1,-1]){let u=[];for(let p=0;p<n.total-.5;p+=2){let y=Math.round(p/n.ds)%n.N,g=n.ths[y],m=n.xs[y]-Math.sin(g)*Fe*h,_=n.zs[y]-Math.cos(g)*Fe*h;u.push(s(m,_,y,h)?{x:m,z:_,s:p}:null)}let d=u.length,f=u.findIndex(p=>p);for(let p=0;p<d;p++){let y=u[(f+p)%d];if(!y)continue;let g=1;for(;g<d&&!u[(f+p+g)%d];)g++;let m=u[(f+p+g)%d];e.push({x0:y.x,z0:y.z,x1:m.x,z1:m.z,side:h,s:y.s,top:o(y,m)}),g>1&&i.push({side:h,s:y.s,bridged:+Math.hypot(m.x-y.x,m.z-y.z).toFixed(1),dropped:g-1})}}let l=4,c=new Map;e.forEach((h,u)=>{let d=Math.floor(Math.min(h.x0,h.x1)/l),f=Math.floor(Math.max(h.x0,h.x1)/l),p=Math.floor(Math.min(h.z0,h.z1)/l),y=Math.floor(Math.max(h.z0,h.z1)/l);for(let g=d;g<=f;g++)for(let m=p;m<=y;m++){let _=g*100003+m;c.has(_)||c.set(_,[]),c.get(_).push(u)}}),Object.assign(n,{fences:e,fenceGaps:i,fenceCells:c,fenceCell:l})}function Yu(n,t,e,i,s,r=.35){let a=n.fenceCell,o=new Set,l=Math.floor((Math.min(t,i)-r)/a),c=Math.floor((Math.max(t,i)+r)/a),h=Math.floor((Math.min(e,s)-r)/a),u=Math.floor((Math.max(e,s)+r)/a),d=-1,f=2;for(let p=l;p<=c;p++)for(let y=h;y<=u;y++){let g=n.fenceCells.get(p*100003+y);if(g)for(let m of g){if(o.has(m))continue;o.add(m);let _=n.fences[m],M=i-t,v=s-e,S=_.x1-_.x0,E=_.z1-_.z0,x=M*E-v*S;if(Math.abs(x)>1e-9){let R=((_.x0-t)*E-(_.z0-e)*S)/x,N=((_.x0-t)*v-(_.z0-e)*M)/x;if(R>=0&&R<=1&&N>=0&&N<=1){R<f&&(f=R,d=m);continue}}let w=S*S+E*E,P=Math.max(0,Math.min(1,((i-_.x0)*S+(s-_.z0)*E)/w)),T=_.x0+S*P-i,C=_.z0+E*P-s;T*T+C*C<r*r&&f>1&&(f=1,d=m)}}return d}var sn=(n,t,e)=>Math.max(t,Math.min(e,n)),Om=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},yo=.72,fa={x:0,z:0},rn={i:-1,s:0,d:0};function fr(n,t,e){let i={x:0,z:0,y:0,th:0,v:0,vy:0,vx:0,vz:0,pitch:0,pitchRate:0,lean:0,air:!1,airT:0,comp:0,compV:0,wobble:0,crash:0,crashTh:0,ghost:0,prog:0,lastI:0,land:"",landT:0,landErr:0,steerVis:0,wheelRot:0,onDirt:!0,scrubbing:!1,lastLandOK:0,velTh:0,whip:0,inTape:!0,outside:!1,crashWhy:"",landSide:0,wheelie:0,wheelieRate:0,wheelieT:0,wheelieD:0,lastWheelieT:0,lastWheelieD:0,sinceLand:9,flip:!1,pitch0:0,rot:0,flipVis:0,flipsBack:0,flipsFront:0,noHand:0,noHandHeld:!1,stats:{jumps:0,clean:0,rough:0,crashes:0,maxAir:0,fence:0,tape:0,sideRough:0,sideCrash:0}};return $u(i,n,t,e),i}function $u(n,t,e,i){let s=t.N,r=(Math.round(e/t.ds)%s+s)%s,a=t.ths[r];return n.x=t.xs[r]-Math.sin(a)*i,n.z=t.zs[r]-Math.cos(a)*i,n.th=a,n.y=Nt(t,n.x,n.z),n.air=!1,n.vy=0,n.vyG=0,n.lastI=r,n.whip=0,n.inTape=!0,n.outside=!1,n.velTh=a,n}function pa(n,t,e,i){let s=Math.cos(i)*yo,r=-Math.sin(i)*yo;return Math.atan2(Nt(n,t+s,e+r)-Nt(n,t-s,e-r),2*yo)}function ma(n,t){let e=t.x,i=t.z,s=t.y,r=t.vy,a=1/30,o=t.air?t.velTh:t.th;for(let l=0;l<4;l+=a)if(e+=t.vx*a,i+=t.vz*a,r-=L.gravity*a,s+=r*a,s<=Nt(n,e,i))return{t:l,pitch:pa(n,e,i,o),x:e,z:i};return{t:4,pitch:0,x:e,z:i}}function Ku(n){return Math.hypot(n.whip/L.landWhipCrash,n.lean/L.landLeanCrash)}function Zu(n){n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0,n.flip=!1,n.rot=0,n.flipVis=0,n.noHand=0,n.noHandHeld=!1}var Nm=.31;function Fc(n,t){if(t.f=0,t.u=0,n.wheelie>0){let e=n.pitch,i=e-n.wheelie;t.f+=yo*(Math.cos(e)-Math.cos(i))+Nm*(Math.sin(e)-Math.sin(i)),t.u+=yo*(Math.sin(e)-Math.sin(i))+Nm*(Math.cos(i)-Math.cos(e))}if(n.flip&&n.flipVis>0){let e=L.flipPivot,i=n.flipVis;t.f+=e*(Math.sin(n.pitch)-Math.sin(n.pitch0))*i,t.u+=e*(Math.cos(n.pitch0)-Math.cos(n.pitch))*i}return t}function Bm(n,t){let e=n.stats;n.crash=L.crashTime,n.crashTh=n.th,n.v=Math.min(n.v*.1,1.5),n.air=!1,n.vy=0,n.land="CRASH",n.landT=1.6,n.crashWhy=t,n.respawnCentre=!0,n.whip=0,e.crashes++,e.fence++}function Mo(n,t,e,i){let s=n.stats;if(n.landT=Math.max(0,n.landT-i),n.ghost=Math.max(0,n.ghost-i),n.crash>0){(n.flip||n.wheelie>0||n.noHand>0)&&Zu(n),n.crash-=i,n.v=Math.max(0,n.v-14*i);let r=n.x+Math.cos(n.crashTh)*n.v*i,a=n.z-Math.sin(n.crashTh)*n.v*i;if(n.v>0&&Yu(e,n.x,n.z,r,a)>=0?n.v=0:(n.x=r,n.z=a),n.y=Nt(e,n.x,n.z),n.air=!1,n.vy=0,n.crash<=0){jn(e,n.x,n.z,rn);let o=rn.i>=0?rn.i:n.lastI;e.park?e.respawn(n):n.respawnCentre?$u(n,e,n.lastI*e.ds,0):$u(n,e,o*e.ds-2,sn(rn.d||0,-2,2)*.3),n.v=3,n.pitch=pa(e,n.x,n.z,n.th),n.wobble=0,n.ghost=1.5,n.lean=0,n.respawnCentre=!1,n.crashWhy=""}dr(n,e);return}if(n.air){n.airT+=i,n.vy-=L.gravity*i,n.px=n.x,n.pz=n.z,n.x+=n.vx*i,n.z+=n.vz*i,n.y+=n.vy*i;let r=sn(t.steer||0,-1,1),a=Math.abs(r),o=(d,f,p)=>d+sn(f-d,-p*i,p*i),l=Math.exp(-L.airStraighten*i*(1-a));n.whip=a>.05?o(n.whip,r*L.airWhipMax,L.airWhipRate*a):n.whip*l,n.lean=a>.05?o(n.lean,r*L.airLeanMax,L.airLeanRate*a):n.lean*l,n.th=n.velTh+n.whip;let c=sn(t.pitch||0,-1,1),h=e.park&&L.tricks;if(h&&(n.noHandHeld=!!t.noHand,n.noHand=sn(n.noHand+(t.noHand?L.noHandOn:-L.noHandOff)*i,0,1)),n.flip)J1(n,e,c,i);else{let d=-c*L.airPitchRate;if(L.airAssist>0&&Math.abs(c)<.9){let p=ma(e,n),y=Math.max(.15,p.t),g=sn((p.pitch-n.pitch)/y*L.airAssist*1.6,-L.airPitchRate,L.airPitchRate);d+=g*(1-Math.abs(c)/.9)}n.pitchRate+=(d-n.pitchRate)*Math.min(1,i*7);let f=n.pitch+n.pitchRate*i;h&&(f>L.flipStart&&c<-.5||f<-L.flipStart&&c>.5)?(n.flip=!0,n.pitch=f,n.rot=f-n.pitch0):n.pitch=sn(f,-1.4,1.4)}if(s.maxAir=Math.max(s.maxAir,n.airT),Dm(n,e,n.px,n.pz)){dr(n,e);return}if(e.park&&Um(n,e)){dr(n,e);return}let u=Nt(e,n.x,n.z);n.y<=u?$1(n,e,u):Fm(n,e)}else{jn(e,n.x,n.z,rn);let r=rn.i>=0?Math.abs(rn.d):99;n.onDirt=e.park?e.dirtAt(n.x,n.z)>.35:r<pn+.8;let a=pa(e,n.x,n.z,n.th),o=L.topSpeed*(n.power||1)*(n.onDirt?1:e.park?L.parkGrassTop:L.grassTop)*(n.wobble>0?.85:1),l=t.throttle*L.accel*(n.power||1)*Math.max(0,1-(n.v/o)**2);n.wheelie>0&&(l*=1-L.wheelieAccel),n.v>o&&(l-=(n.v-o)*1.5),l-=L.coastDrag*(1-t.throttle)+(n.onDirt?0:(e.park?L.parkGrassDrag:L.grassDrag)*Math.min(1,n.v/6)),l-=t.brake*L.brake,l-=Math.sin(a)*9.81*L.slopeGravity,n.v=Math.max(0,n.v+l*i),t.brake>.5&&n.v<.3&&t.throttle<.05&&(n.v=0);let c=1;if(rn.i>=0&&e.bank[rn.i]!==0&&Math.sign(e.bank[rn.i])===Math.sign(t.steer)&&(c=1+L.bermGrip*Math.min(1,Math.abs(e.bank[rn.i])/1.2)),e.park){qu(e,n.x,n.z,fa);let E=Math.sign(t.steer)*(fa.x*Math.sin(n.th)+fa.z*Math.cos(n.th));c=1+L.bermGrip*sn(E/.58,0,1)}let h=t.steer;n.wobble>0&&(h+=Math.sin(n.wobble*22)*.35*Math.min(1,n.wobble/.4)),n.wheelie>0&&(h*=1-L.wheelieSteer*Math.min(1,n.wheelie/.5));let u=L.gripLat*c/Math.max(1,n.v),d=Math.min(L.steerRate,u)*Math.min(1,n.v/1.5),f=sn(h,-1,1)*d,p=n.v*Math.abs(sn(h,-1,1))*L.steerRate-L.gripLat*c;if(p>0&&(n.v=Math.max(0,n.v-Math.min(p,14)*L.slideScrub*i)),n.sliding=p>0?Math.min(1,p/10):0,n.th+=f*i,n.lean+=(sn(Math.atan(n.v*f/9.81),-.95,.95)-n.lean)*Math.min(1,i*8),n.sinceLand+=i,n.noHand>0&&(n.noHand=Math.max(0,n.noHand-L.noHandOff*i),n.noHandHeld=!1),(n.wheelie>0||L.wheelies&&K1(n,t))&&Z1(n,t,i)){dr(n,e);return}let y=n.vyG||0,g=n.x+Math.cos(n.th)*n.v*i,m=n.z-Math.sin(n.th)*n.v*i,_=Nt(e,g,m),M=n.y+y*i-.5*L.gravity*i*i,v=n.x,S=n.z;if(n.x=g,n.z=m,M>_+L.liftOff&&y>L.liftSpeed)n.air=!0,n.airT=0,n.scrubbing=!!t.scrub,n.vy=y*L.launchScale*(t.scrub?L.scrubVy:1),n.vx=Math.cos(n.th)*n.v,n.vz=-Math.sin(n.th)*n.v,n.velTh=n.th,n.whip=0,n.y=M,n.pitch=a*(t.scrub?.6:1),n.pitchRate=0,n.wheelie>0&&(n.pitch+=n.wheelie,n.pitchRate=n.wheelieRate,km(n)),n.pitch0=n.pitch,n.rot=0,n.flip=!1,n.flipVis=0,n.flipsBack=0,n.flipsFront=0,s.jumps++;else{let E=(_-n.y)/i;n.vyG=(n.vyG||0)+(E-(n.vyG||0))*Math.min(1,i/L.soak),n.y=_;let x=pa(e,n.x,n.z,n.th);n.pitch+=((n.wheelie>0?x+n.wheelie:x)-n.pitch)*Math.min(1,i*18)}if(n.wobble=Math.max(0,n.wobble-i),Dm(n,e,v,S)){dr(n,e);return}if(e.park&&Um(n,e)){dr(n,e);return}Fm(n,e)}n.v=n.air?Math.hypot(n.vx,n.vz):n.v,n.compV+=(-n.comp*260-n.compV*24)*i,n.comp=sn(n.comp+n.compV*i,-.05,.28),n.wheelRot+=n.v*i/.36,dr(n,e)}function $1(n,t,e){let i=n.stats;if(n.y=e,n.air=!1,n.vyG=0,n.outside){n.th=n.velTh,Bm(n,"FENCE"),n.pitch=pa(t,n.x,n.z,n.th);return}let s=Ku(n),r=n.whip;n.landSide=s,n.th=n.velTh,n.whip=0;let a=pa(t,n.x,n.z,n.th),o=n.pitch-a,l=!1;if(n.flip){let _=Math.round(o/(2*Math.PI)),M=o-_*2*Math.PI,v=Math.abs(M)<=L.landCrash?_:Math.trunc(o/(2*Math.PI));o=M,n.flipsBack=Math.max(0,v),n.flipsFront=Math.max(0,-v),n.flip=!1,l=!0}let c=n.noHandHeld||n.noHand>L.noHandLand;n.noHandHeld=!1,n.noHand=0,n.sinceLand=0,n.landErr=o;let h=Math.hypot(n.vx,n.vz);qu(t,n.x,n.z,fa);let u=-fa.x,d=-fa.z,f=Math.hypot(u,1,d),p=-(n.vx*u+n.vy*1+n.vz*d)/f,y=h*Math.cos(a)+n.vy*Math.sin(a),g=Math.max(0,y);if(n.airT<.25){n.v=Math.max(g,h*.97),n.pitch=a,n.compV+=p*.3,l&&(n.rot=0);return}let m=Math.abs(o);if(n.landVn=p,n.compV+=Math.min(p,14)*.9,m>L.landCrash||p>L.crashImpact||s>1||c){n.crash=L.crashTime,n.crashTh=n.th+r,n.v=g*.55,n.land="CRASH",n.landT=1.6,i.crashes++,n.crashWhy=s>1&&m<=L.landCrash&&p<=L.crashImpact?"SIDEWAYS":"ANGLE",c&&m<=L.landCrash&&p<=L.crashImpact&&s<=1&&(n.crashWhy="NO HANDS"),n.crashWhy==="SIDEWAYS"&&i.sideCrash++,n.pitch=a;return}if(m>L.landSmooth||p>L.hardImpact||s>L.landSideSmooth){let _=(s-L.landSideSmooth)/(1-L.landSideSmooth);_>0&&m<=L.landSmooth&&p<=L.hardImpact&&i.sideRough++;let M=Math.max((m-L.landSmooth)/(L.landCrash-L.landSmooth),(p-L.hardImpact)/(L.crashImpact-L.hardImpact),_);g*=1-L.roughScrub*sn(.35+.65*M,0,1),n.wobble=L.wobbleTime*(.5+.5*sn(M,0,1)),n.land="ROUGH",n.landT=1.2,i.rough++}else n.land="CLEAN",n.landT=1,i.clean++,g=Math.max(g,h*.96),n.lastLandOK=1;n.v=g,n.pitch=a,n.pitchRate=0,l&&(n.rot=0)}function zm(n){return sn(Math.max(n.lean||0,-(n.pitch||0)),0,1)}function K1(n,t){return zm(t)>=L.wheelieStart&&t.throttle>=L.wheelieThr&&n.v>=L.wheelieMinV&&n.v<=L.wheelieMaxV&&n.sinceLand>L.wheelieLand&&!(n.wobble>0)}function km(n){n.lastWheelieT=n.wheelieT,n.lastWheelieD=n.wheelieD,n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0}function Z1(n,t,e){let i=L,s=zm(t),r=n.wheelie;r>0||(n.wheelieRate=i.wheeliePop,n.wheelieT=0,n.wheelieD=0);let a;if(t.throttle>=i.wheelieThr){let o=(i.wheelieBal[0]+i.wheelieBal[1])/2;a=i.wheelieUp*s-i.wheelieDown*(1-s)-(s>.05?i.wheelieSettle*(r-o):0)}else a=-i.wheelieDrop;if(r>i.wheelieBal[1]){let o=(r-i.wheelieBal[1])/(i.wheelieLoop-i.wheelieBal[1]);a+=i.wheelieTip*o*o}if(a-=(t.brake||0)*i.wheelieBrake,n.wheelieRate+=(a-n.wheelieRate)*Math.min(1,e*(a<n.wheelieRate?i.wheelieRespDown:i.wheelieResp)),n.wheelie=r+n.wheelieRate*e,n.wheelieT+=e,n.wheelieD+=n.v*e,n.wheelie<=0)return km(n),!1;if(n.wheelie>i.wheelieLoop){let o=n.stats;return n.crash=L.crashTime,n.crashTh=n.th,n.v*=.4,n.land="CRASH",n.landT=1.6,n.crashWhy="LOOPED",o.crashes++,n.lastWheelieT=0,n.lastWheelieD=0,n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0,!0}return!1}function J1(n,t,e,i){let s;Math.abs(e)>.1?s=-e*(e<0?L.flipAccBack:L.flipAccFront):s=-n.pitchRate*L.flipDamp,n.pitchRate=sn(n.pitchRate+s*i,-L.flipRateMax,L.flipRateMax);let r=ma(t,n);if(Math.abs(e)<=.1&&Math.abs(n.rot)>Math.PI){let o=Om(n.pitch-r.pitch);if(Math.abs(o)<L.flipAssist){let l=sn(-o/Math.max(.15,r.t)*L.airAssist*1.6,-L.airPitchRate,L.airPitchRate);n.pitchRate+=(l-n.pitchRate)*Math.min(1,i*7)}}n.pitch+=n.pitchRate*i,n.rot=n.pitch-n.pitch0;let a=Math.min(1,r.t/.35);n.flipVis=sn(n.flipVis+sn(a-n.flipVis,-8*i,4*i),0,1)}function Dm(n,t,e,i){let s=Yu(t,e,i,n.x,n.z);if(s<0)return!1;let r=t.fences[s],a=Nt(t,(r.x0+r.x1)/2,(r.z0+r.z1)/2),o=a+r.top;if(n.fenceY=n.y-a,n.air&&n.y>o&&!t.park)return j1(e,i,n.x,n.z,r)&&(n.outside=!0,n.overK=s,n.overY=n.y-(o-r.top)),!1;let l=r.x1-r.x0,c=r.z1-r.z0,h=Math.hypot(l,c)||1,u=-c/h,d=l/h,f=Math.sign((e-r.x0)*u+(i-r.z0)*d)||1,p=sn(((n.x-r.x0)*l+(n.z-r.z0)*c)/(h*h),0,1);n.x=r.x0+l*p+u*f*.45,n.z=r.z0+c*p+d*f*.45,n.y=Nt(t,n.x,n.z),n.fenceK=s;let y=Math.atan2(-c,l);return-Math.sin(y)*u*f+-Math.cos(y)*d*f<0&&(y+=Math.PI),n.th=y,Bm(n,"FENCE"),!0}function Um(n,t){let e=t.solidHit(n.x,n.z,n.y);if(e<0)return!1;let i=t.solids[e],s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r)||1;s/=a,r/=a,n.x=i.x+s*(i.r+.45),n.z=i.z+r*(i.r+.45),n.y=Nt(t,n.x,n.z),n.treeK=e;let o=n.stats;return n.crash=L.crashTime,n.crashTh=n.th,n.v=Math.min(n.v*.1,1.5),n.air=!1,n.vy=0,n.land="CRASH",n.landT=1.6,n.crashWhy="TREE",n.whip=0,o.crashes++,!0}function j1(n,t,e,i,s){let r=e-n,a=i-t,o=s.x1-s.x0,l=s.z1-s.z0,c=r*l-a*o;if(Math.abs(c)<1e-9)return!1;let h=((s.x0-n)*l-(s.z0-t)*o)/c,u=((s.x0-n)*a-(s.z0-t)*r)/c;return h>=0&&h<=1&&u>=0&&u<=1}function Fm(n,t){if(jn(t,n.x,n.z,rn),rn.i<0)return;let e=Gn-.4,i=Math.abs(rn.d);if(!n.inTape){i<e-.1&&(n.inTape=!0);return}if(i>e){let s=rn.i,r=i-e,a=Math.sign(rn.d),o=-Math.sin(t.ths[s]),l=-Math.cos(t.ths[s]),c=Nt(t,n.x-o*a*r,n.z-l*a*r);if(n.air&&n.y-c>Im){n.inTape=!1;return}if(n.x-=o*a*r,n.z-=l*a*r,n.air){let u=n.vx*o+n.vz*l;Math.sign(u)===a&&(n.vx-=o*u*(1+L.tapeBounce),n.vz-=l*u*(1+L.tapeBounce),n.vx*=1-L.tapeAirLoss,n.vz*=1-L.tapeAirLoss,n.velTh=Math.atan2(-n.vz,n.vx),n.th=n.velTh+n.whip,n.wobble=Math.max(n.wobble,L.tapeWobble),n.stats.tape++)}else{let u=Om(n.th-t.ths[s]),d=n.v*Math.sin(Math.abs(u));Math.sign(u)===a&&d>2.5&&n.wobble<=0&&(n.wobble=L.tapeWobble,n.stats.tape++),Math.sign(u)===a&&Math.abs(u)>.05&&(n.th-=u*.5),n.v=Math.max(0,n.v-L.tapeDrag*(1/120))}let h=Nt(t,n.x,n.z);n.air?n.y<h&&(n.y=h):n.y=h}}function dr(n,t){if(jn(t,n.x,n.z,rn),rn.i<0)return;let e=rn.i-n.lastI;e>t.N/2?e-=t.N:e<-t.N/2&&(e+=t.N),Math.abs(e)<80&&(n.prog+=e*t.ds,n.lastI=rn.i)}var vo={i:-1,s:0,d:0},Ju={i:-1,s:0,d:0},Q1=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n};function ga(n,t,e=Math.random,i=null){let s={lane:n,pace:t,base:t,bonus:0,rnd:e,err:0,wasAir:!1,mistakes:0,out:{throttle:0,brake:0,steer:0,pitch:0,scrub:!1},laneDrift:0,t:0};return i&&Object.assign(s,{meet:!0,style:i.style||null,traffic:null,laneNow:NaN,passT:0,passD:0,capV:1/0,capHard:1/0,react:0,passes:0}),s}function Oc(n){return n.meet?tS(n):(n.pace=n.base*(1+(n.rnd()*2-1)*L.aiForm),n.bonus=0,n.mistakes=0,n.t=0,n.wasAir=!1,n.pace)}function tS(n){let t=L.aiStyle;return n.pace=n.base*(1+(n.rnd()*2-1)*L.aiForm*(n.style==="consistent"?t.consistentForm:1)),n.bonus=0,n.mistakes=0,n.t=0,n.wasAir=!1,n.react=n.rnd()*(n.style==="starter"?t.reactStarter:t.react),n.laneNow=NaN,n.passT=0,n.capV=1/0,n.capHard=1/0,n.passes=0,n.pace}function Vm(n,t){n.bonus=L.aiRubber*Math.max(0,Math.min(1,(t-25)/50))}function So(n,t,e,i,s=!0){let r=n.out;if(!s||t.crash>0)return r.throttle=0,r.brake=s?0:1,r.steer=0,r.pitch=0,r;if(n.t+=i,n.meet&&n.t<n.react)return r.throttle=0,r.brake=0,r.steer=0,r.pitch=0,r;let a=e.N;jn(e,t.x,t.z,vo);let o=vo.i>=0?vo.i:t.lastI;n.laneDrift=Math.sin(n.t*.23+n.lane*3.1)*1.2;let l=0;for(let x=0;x<30;x+=3)l=Math.max(l,Math.abs(e.ks[(o+x)%a]));let c=Math.max(.25,1-l*7),h=(n.lane*Math.max(0,1-n.t/10)+n.laneDrift)*c;if(n.meet){let x=Math.max(0,1-n.t/10);h=eS(n,t,e,(n.lane*x+n.laneDrift*(1-x))*c,c,i)}let u=Math.max(5,t.v*.55),d=(o+Math.round(u/e.ds))%a,f=o*e.ds,p=!1;for(let x of e.feats){if(x.sLand===void 0||e.segOf[o]!==x.seg)continue;let w=x.s0-f;if(w>40||f>x.sLand)continue;let P=Math.max(0,Math.min(1,(w-6)/24));h=n.meet?h*P+Math.max(-1.8,Math.min(1.8,h))*(1-P):h*P,p=!0,P<1&&(d=(Math.round(x.sLand/e.ds)%a+a)%a);break}let y=e.ths[d],g=e.xs[d]-Math.sin(y)*h,m=e.zs[d]-Math.cos(y)*h,_=Math.atan2(-(m-t.z),g-t.x),M=Q1(_-t.th);r.steer=Math.max(-1,Math.min(1,M*2.6));let v=(o+Math.round(Math.max(2,t.v*.25)/e.ds))%a,S=e.vt[v]*(n.pace+n.bonus)*(n.skill||1);n.meet&&(S=iS(n,e,v,f,S,p));let E=S-t.v;if(r.throttle=E>.3?1:E>-.6?.45:0,r.brake=E<-1.2?Math.min(1,-E/4):0,r.scrub=!1,t.air){n.wasAir||(n.err=(n.rnd()*2-1)*L.aiPitchError,n.meet?sS(n,t):t.vy>4&&n.rnd()<L.aiMistake&&(n.err=(n.rnd()<.5?-1:1)*L.aiMistakeErr,n.mistakes++));let x=ma(e,t),P=x.pitch+n.err-t.pitch;r.pitch=Math.max(-1,Math.min(1,-P*3/Math.max(.2,x.t))),r.steer=0}else r.pitch=0;return n.wasAir=t.air,r}var ju=(n,t)=>Math.abs(n-t);function eS(n,t,e,i,s,r){let a=L.aiStyle,o=vo.i>=0?vo.d:0,l=n.style==="charger";n.capV=1/0,n.capHard=1/0;let c=i,h=0,u=null,d=1e9,f=0;if(n.traffic&&!t.air){let y=l?a.passReachCharger:a.passReach;for(let g of n.traffic){if(g===t||g.crash>0||g.air)continue;let m=g.prog-t.prog;if(m-=Math.round(m/e.total)*e.total,m<-3||m>y||(jn(e,g.x,g.z,Ju),Ju.i<0))continue;let _=Ju.d;if(Math.abs(m)<2.4){let M=o-_;Math.abs(M)<a.side&&(h+=(M>=0?1:-1)*(a.side-Math.abs(M)))}else m>0&&ju(_,o)<1.4&&m<d&&(u=g,d=m,f=_)}}if(u){if(t.v-u.v>-.4&&(s>.6||l)){let g=o-f;Math.abs(g)<.3&&(g=f>0?-1:1);let m=a.passMaxD*(s>.6?1:s),_=Math.max(-m,Math.min(m,f+Math.sign(g)*a.passGap));ju(_,f)<1.2&&(_=Math.max(-m,Math.min(m,f-Math.sign(g)*a.passGap))),n.passT>0||n.passes++,n.passD=_,n.passT=1.2}ju(f,o)<1.1&&(d<a.followGap+Math.max(0,t.v-u.v)*.6&&(n.capV=Math.max(3,u.v-.2)),d<2.5&&(n.capHard=Math.max(3,u.v-.5)))}n.passT>0&&(n.passT-=r,c=n.passD),c+=h,n.laneNow!==n.laneNow&&(n.laneNow=i);let p=a.laneRate*r;return n.laneNow=Math.max(-5,Math.min(5,n.laneNow+Math.max(-p,Math.min(p,c-n.laneNow)))),n.laneNow}var Hm=null,Gm=null;function nS(n,t){Gm!==n&&(Gm=n,Hm=n.feats.filter(e=>e.k==="whoops").map(e=>[e.s0-4,e.s1]));for(let[e,i]of Hm)if(t>=e&&t<=i)return!0;return!1}function iS(n,t,e,i,s,r){let a=L.aiStyle;return n.style==="starter"&&n.t<a.startTime?s*=1+a.startBoost*(1-n.t/a.startTime):n.style==="whoops"&&nS(t,i)?s*=1+a.whoopsBoost:n.style==="charger"&&t.vt[e]<L.topSpeed*.85&&(s*=1+a.chargerCorner),Math.min(s,r?n.capHard:n.capV)}function sS(n,t){let e=L.aiStyle;(n.style==="jumper"||n.style==="whoops"&&t.vy<=4)&&(n.err*=e.jumperErr);let i=n.style==="jumper"?e.jumperMistake:n.style==="consistent"?e.consistentMistake:n.style==="charger"?e.chargerMistake:1;t.vy>4&&n.rnd()<L.aiMistake*i&&(n.err=(n.rnd()<.5?-1:1)*L.aiMistakeErr,n.mistakes++)}Jn();Jn();var Is=pn+1.3;function Eo(n,t){let e=n*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function Wm(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=n-i,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=Eo((i%e+e)%e,s),h=Eo(((i+1)%e+e)%e,s),u=Eo((i%e+e)%e,s+1),d=Eo(((i+1)%e+e)%e,s+1);return(c*(1-o)+h*o)*(1-l)+(u*(1-o)+d*o)*l}var Bc=class{constructor(t,e){let[i,s]=e.wear;this.T=t,this.W=i,this.H=s,this.pxAlong=t.total/s,this.pxAcross=Is*2/i,this.data=new Uint8Array(i*s*2),this.base=new Uint8Array(i*s),this.gain=new Float32Array(s).fill(1),this.acc=new Float32Array(i*s),this.bake(),this.tex=new Ri(this.data,i,s,Ui,vn),this.tex.wrapS=En,this.tex.wrapT=yn,this.tex.magFilter=Ge,this.tex.minFilter=Ge,this.tex.generateMipmaps=!1,this.tex.needsUpdate=!0,this.last=new WeakMap,this.dry=new WeakMap,this.upT=0,this.dirty=!1,this.reset()}bake(){let{T:t,W:e,H:i,data:s,base:r,gain:a}=this,o=Math.round(t.total/9),l=c=>t.segs.find(h=>c>=h.s0&&c<h.s1)||t.segs[0];for(let c=0;c<i;c++){let h=(c+.5)*this.pxAlong,u=l(h),d=1,f=0;for(let g of t.feats)if(g.k==="whoops"){if(h>=g.s0&&h<=g.s1){let m=(h-g.s0)/g.gap,_=(.5*(1-Math.cos(m*Math.PI*2)))**2;d+=1.6*_}}else{let m=g.sLand||g.s1;if(Math.abs(h-m)<6){let M=1-Math.abs(h-m)/6;d+=1.8*M,f=Math.max(f,M)}let _=g.s0+g.H/Math.tan(g.face*Math.PI/180);h>_-3&&h<_+.5&&(d+=.8)}let p=u.t==="A"&&u.bank?u.bank*Math.sign(u.a):0,y=p?Math.min(1,(h-u.s0)/((u.s1-u.s0)*.3),(u.s1-h)/((u.s1-u.s0)*.3)):0;p&&(d+=.6*y),a[c]=d;for(let g=0;g<e;g++){let m=-Is+(g+.5)*this.pxAcross,M=128+(Wm(h/9,m/3.2+7,o)*.65+Wm(h/3.5,m/1.3+3,Math.round(t.total/3.5))*.35-.5)*190;if(p){let S=-Math.sign(p)*m,E=Math.exp(-(((S-2.2)/1.1)**2))*y;M+=85*E}f>0&&(M+=(Eo(Math.floor(h*2),Math.floor(m*2+50))-.4)*110*f),s[(c*e+g)*2+1]=Math.max(0,Math.min(255,M));let v=Math.exp(-((m/2.4)**2))*.8+Math.exp(-(((m-2.2)/1.2)**2))*.25+Math.exp(-(((m+2.2)/1.2)**2))*.25;r[c*e+g]=Math.min(255,L.wearStart*v*d+(p?40*Math.exp(-(((-Math.sign(p)*m-2.2)/1.2)**2))*y:0))}}}reset(){for(let t=0;t<this.W*this.H;t++)this.data[t*2]=this.base[t],this.acc[t]=this.base[t];this.tex.needsUpdate=!0,this.last=new WeakMap}stamp(t,e,i,s=0,r=2){let{W:a,H:o}=this,l=t/this.pxAlong-.5,c=(e+Is)/this.pxAcross-.5,h=Math.round(l),u=Math.round(c);for(let d=-s;d<=s;d++){let f=((h+d)%o+o)%o,p=this.gain[f];for(let y=-r;y<=r;y++){let g=u+y;if(g<0||g>=a)continue;let m=Math.exp(-((c-g)**2)/(r*r*.35+.3))*(s?Math.exp(-((d/(s+.5))**2)):1),_=f*a+g,M=Math.min(255,this.acc[_]+i*m*p);this.acc[_]=M,this.data[_*2]=M}}this.dirty=!0}paint(t,e){let i=this._tp||(this._tp={i:-1,s:0,d:0});for(let s of t){if(!s)continue;if(jn(this.T,s.x,s.z,i),i.i<0){this.dry.set(s,0);continue}let r=Math.floor((i.s%this.T.total+this.T.total)%this.T.total/this.pxAlong),a=Math.floor((i.d+Is)/this.pxAcross),o=a>=0&&a<this.W?this.data[(r*this.W+a)*2+1]:128;this.dry.set(s,Math.max(0,Math.min(1,(150-o)/90)));let l=this.last.get(s);if(s.air||s.crash>0||Math.abs(i.d)>Is){this.last.delete(s);continue}if(l){let c=Math.min(2,Math.hypot(s.x-l.x,s.z-l.z));c>.001&&this.stamp((i.s%this.T.total+this.T.total)%this.T.total,i.d,L.wearPerPass*c/this.pxAlong),l.x=s.x,l.z=s.z}else this.last.set(s,{x:s.x,z:s.z})}this.upT+=e,this.dirty&&this.upT>=L.wearUpload&&(this.tex.needsUpdate=!0,this.dirty=!1,this.upT=0)}land(t){let e=this._tp||(this._tp={i:-1,s:0,d:0});jn(this.T,t.x,t.z,e),!(e.i<0||Math.abs(e.d)>Is)&&this.stamp((e.s%this.T.total+this.T.total)%this.T.total,e.d,L.wearLanding,2,4)}dryOf(t){return this.dry.get(t)||0}};function Xm(n,t,e){n.userData.rutTex=e,n.userData.wear=t,n.onBeforeCompile=i=>{i.uniforms.wearMap={value:t.tex},i.uniforms.rutMap={value:e},i.uniforms.wearDark={value:L.wearDark},i.uniforms.wearRut={value:L.wearRut},i.uniforms.dirtDamp={value:L.dirtDamp},i.uniforms.dirtDry={value:L.dirtDry},i.vertexShader=`attribute vec2 wuv;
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
  diffuseColor.rgb *= (1.0 - wearDark * w) * (1.0 + wearRut * w * rut * 2.0);`)},n.customProgramCacheKey=()=>"mx-dirt-r6"}Jn();var rS=4161476,qm=13360617,aS=13031135;function Ym(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function oS(n){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=e.createImageData(n,n),s=i.data,r=[];for(let o=0;o<5;o++){let l=4<<o,c=Ym(91+o*13),h=new Float32Array(l*l);for(let u=0;u<h.length;u++)h[u]=c();r.push({P:l,a:h})}for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=0,h=.5,u=0;for(let{P:f,a:p}of r){let y=l/n*f,g=o/n*f,m=Math.floor(y),_=Math.floor(g),M=y-m,v=g-_,S=M*M*(3-2*M),E=v*v*(3-2*v),x=m%f,w=(m+1)%f,P=_%f,T=(_+1)%f;c+=h*((p[P*f+x]*(1-S)+p[P*f+w]*S)*(1-E)+(p[T*f+x]*(1-S)+p[T*f+w]*S)*E),u+=h,h*=.5}let d=(o*n+l)*4;s[d]=s[d+1]=s[d+2]=255,s[d+3]=Math.round(c/u*255)}e.putImageData(i,0,0);let a=new Pn(t);return a.wrapS=a.wrapT=yn,a.colorSpace=Hn,a}function lS(){let n=L.sunElevation*Math.PI/180,t=L.sunAzimuth*Math.PI/180;return new B(Math.cos(n)*Math.cos(t),Math.sin(n),Math.cos(n)*Math.sin(t))}function zc(n,t,e,i={}){let s=new ot(aS);n.background=new ot(qm),n.fog=new Ha(s,i.fogNear??L.fogNear,i.fogFar??L.fogFar);let r=lS(),a=new $n({uniforms:{zen:{value:new ot(rS)},hor:{value:new ot(qm)},haze:{value:s},sunDir:{value:r},clouds:{value:oS(e.name==="LOW"?128:256)},cOff:{value:new Jt},cover:{value:L.cloudCover}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 zen, hor, haze, sunDir; uniform sampler2D clouds; uniform vec2 cOff; uniform float cover; varying vec3 vDir;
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
      }`,side:un,depthWrite:!1,depthTest:!1,fog:!1}),o=new Bt(new Cs(i.dome||850,32,16),a);o.renderOrder=-10,o.frustumCulled=!1,n.add(o);let l=t.gx0+t.gnx*t.G/2,c=t.gz0+t.gnz*t.G/2,h=[],u=[],d=[],f=Ym(404),p=[{R:445,base:3099180,haze:.42,h:M=>9+5*Math.sin(M*7+1)+4*Math.sin(M*23)},{R:560,base:5204562,haze:.62,h:M=>24+16*Math.sin(M*3+2)+8*Math.sin(M*9+.4)},{R:650,base:7309208,haze:.78,h:M=>55+30*Math.sin(M*2+4)+14*Math.sin(M*5+1)}],y=new ot,g=new ot;for(let M of p){let v=M.R>600?128:256,S=h.length/3,E=y.set(M.base).lerp(s,M.haze).clone();g.copy(s);for(let x=0;x<=v;x++){let w=x/v*Math.PI*2,P=M.R<500?f()*3.5:0,T=M.R*(i.ringScale||1),C=l+Math.cos(w)*T,R=c+Math.sin(w)*T;if(h.push(C,-40,R,C,M.h(w)+P,R),u.push(g.r,g.g,g.b,E.r,E.g,E.b),x<v){let N=S+x*2;d.push(N,N+2,N+1,N+1,N+2,N+3)}}}let m=new ne;m.setAttribute("position",new Ht(h,3)),m.setAttribute("color",new Ht(u,3)),m.setIndex(d);let _=new Bt(m,new Xe({vertexColors:!0,fog:!1,side:ve}));return _.renderOrder=-5,n.add(_),{dome:o,mat:a,ringMesh:_,sun:r,animate:!!e.clouds}}function kc(n,t,e){if(n.dome.position.copy(e.position),n.animate){let i=n.mat.uniforms.cOff.value;i.x+=L.cloudDrift*t,i.y+=L.cloudDrift*.35*t}}Jn();function jm(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var cS=new $t,$m=new Me,Km=new B,Zm=new B,Jm=new Mn,Ie=n=>new ot(n),di=class{constructor(){this.p=[],this.n=[],this.c=[],this.t=[],this.extra={}}add(t,e,i,s=0,r=null){let a=t.index?t.toNonIndexed():t.clone();a.applyMatrix4(e),a.attributes.normal||a.computeVertexNormals();let o=a.attributes.position.array,l=a.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(i.r,i.g,i.b),this.t.push(s);if(r)for(let c in r){let h=this.extra[c]||(this.extra[c]=[]),u=r[c];for(let d=0;d<o.length/3;d++)h.push(...u(o[d*3],o[d*3+1],o[d*3+2],d))}a.dispose()}build(){let t=new ne;t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("color",new Ht(this.c,3)),t.setAttribute("tint",new Ht(this.t,1));for(let e in this.extra)t.setAttribute(e,new Ht(this.extra[e],this.extra[e].length/(this.p.length/3)));return t}},Gt=(n,t,e,i=0,s=1,r=1,a=1,o=0,l=0)=>(Jm.set(o,i,l,"YXZ"),$m.setFromEuler(Jm),Km.set(n,t,e),Zm.set(s,r,a),cS.clone().compose(Km,$m,Zm));function Ps(n,t,e){let i=Math.round((t-n.gx0)/n.G),s=Math.round((e-n.gz0)/n.G);if(i<0||s<0||i>=n.gnx||s>=n.gnz)return 99;let r=s*n.gnx+i;return n.gnear[r]<0?99:Math.abs(n.gside[r])}var li=(n,t,e)=>Nt(n,t,e);function fs(n,t,e){let i=(Math.round(t/n.ds)%n.N+n.N)%n.N,s=n.ths[i];return{x:n.xs[i]-Math.sin(s)*e,z:n.zs[i]-Math.cos(s)*e,th:s}}function pr(n={},t=null){let e=new pe({vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.time={value:0},e.userData.shader=i,i.vertexShader=`attribute float tint;
uniform float time;
`+(t?t.pars:"")+i.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.0);
  vColor.rgb *= color;
  #ifdef USE_INSTANCING_COLOR
    vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, tint);
  #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t?t.body:""))},e.customProgramCacheKey=()=>"mx-tint-"+(t?t.key:"0"),e}function Qu(){let n=new di,t=new di,e=Ie(14143423),i=Ie(9076590);n.add(new Ne(.17,.3,6,6),Gt(0,3,0,0,1,1,1,.05,.04),e),n.add(new Ne(.07,.12,2.6,5),Gt(.7,5.1,.1,0,1,1,1,0,-.7),i),n.add(new Ne(.07,.12,2.4,5),Gt(-.6,5.4,-.2,.6,1,1,1,0,.65),i);let s=[6123588,6847049,5399867,7636048,5925955];return[[1.6,6.6,.2,1.9],[-1.4,7,-.4,1.8],[.1,8,.3,1.9],[.4,6.4,-1.3,1.5],[-.5,6.3,1.3,1.4]].forEach(([r,a,o,l],c)=>{n.add(new Ci(l,0),Gt(r,a,o,c,1.2,.72,1.2),Ie(s[c]),1)}),t.add(new Ne(.14,.24,3.2,5),Gt(0,1.6,0),Ie(5914672)),[[2.4,3.2,3.2],[1.9,3,5.2],[1.3,2.8,7]].forEach(([r,a,o],l)=>t.add(new Rs(r,a,7),Gt(0,o,0,l),Ie([3033898,3429422,3824691][l]),1)),{gum:n.build(),pine:t.build(),gumR:3,pineR:2.5}}function td(){let n=document.createElement("canvas");n.width=512,n.height=128*mr.length;let t=n.getContext("2d");mr.forEach((i,s)=>{let r=s*128;t.fillStyle=i.bg,t.fillRect(0,r,512,128),t.fillStyle=i.fg,t.globalAlpha=.9,t.fillRect(0,r+6,512,5),t.fillRect(0,r+117,512,5),t.globalAlpha=1;let a=64;for(t.font=`bold italic ${a}px Helvetica Neue, Arial, sans-serif`;t.measureText(i.name).width>470&&a>20;)a-=2,t.font=`bold italic ${a}px Helvetica Neue, Arial, sans-serif`;t.textAlign="center",t.textBaseline="middle",t.fillText(i.name,256,r+66),t.fillStyle="rgba(220,220,220,0.9)";for(let o of[10,502])for(let l of[18,110])t.beginPath(),t.arc(o,r+l,4,0,7),t.fill()});let e=new Pn(n);return e.colorSpace=Le,e.anisotropy=8,e}function ed(){let n=document.createElement("canvas");n.width=64,n.height=64;let t=n.getContext("2d"),e=jm(55);for(let s=0;s<26;s++){let r=8+e()*48,a=30+e()*32,o=(e()-.5)*22,l=150+e()*90|0;t.strokeStyle=e()<.2?`rgb(${l},${l-10},${l*.55|0})`:`rgb(${l*.55|0},${l},${l*.4|0})`,t.lineWidth=1.5+e()*1.5,t.beginPath(),t.moveTo(r,64),t.quadraticCurveTo(r+o*.3,64-a*.6,r+o,64-a),t.stroke()}let i=new Pn(n);return i.colorSpace=Le,i}function Qm(n,t,e,i={}){let s={time:[],obstacles:[],counts:{}},r=jm(2026),a=t.gx0+t.gnx*t.G/2,o=t.gz0+t.gnz*t.G/2,l=[],c=(_,M,v)=>l.every(S=>(_-S.x)**2+(M-S.z)**2>(S.r+v)**2),h=_=>t.feats.find(M=>M.name===_),u=(_,M,v)=>{for(let S of[1,-1]){let E=!0;for(let x=M;x<=v&&E;x+=1.5)for(let w=-6;w<=6;w+=3){let P=fs(t,_+w,x*S);Ps(t,P.x,P.z)<Fe+1.2&&(E=!1)}if(E)return S}return 0},d=new di,f=new Ae(1,1,1),p=new Ne(1,1,1,10),y=new Rs(1,1,4);{let _=h("big table"),M=_.s0+8,v=u(M,Fe+3,Fe+9);if(v){let S=fs(t,M,(Fe+5.5)*v),E=li(t,S.x,S.z),x=S.th,w=Ie(9278619),P=Ie(9071176),T=Ie(15263976);for(let[C,R]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(f,Gt(S.x+C*.9*Math.cos(x)+R*.9*Math.sin(x),E+2.4,S.z-C*.9*Math.sin(x)+R*.9*Math.cos(x),x,.14,4.8,.14),w);d.add(f,Gt(S.x,E+4.8,S.z,x,2.4,.16,2.4),P),d.add(f,Gt(S.x,E+5.3,S.z,x,2.3,.9,2.3),Ie(15764004)),d.add(f,Gt(S.x,E+6.1,S.z,x,2.8,.12,2.8),T),d.add(f,Gt(S.x,E+2.4,S.z,x+.6,.12,4.8,.12,0,.5),w),l.push({x:S.x,z:S.z,r:3}),s.obstacles.push({x:S.x,z:S.z,r:1.7,top:E+6.2})}}{let _=null;for(let[M,v]of[["start straight",.5],["back stretch",.5],["back stretch",.3],["step-up straight",.6],["start straight",.25]]){let S=t.segs.find(x=>x.name===M),E=S.s0+(S.s1-S.s0)*v;for(let x of[1,-1]){let w=fs(t,E,(Fe+26)*x),P=!0;for(let T=0;T<6.28&&P;T+=.5)for(let C of[0,8,16])Ps(t,w.x+Math.cos(T)*C,w.z+Math.sin(T)*C)<Fe+6&&(P=!1);if(P){_={...w,sg:x};break}}if(_)break}if(_){let{x:M,z:v,th:S}=_,E=Math.cos(S),x=-Math.sin(S),w=-Math.sin(S),P=-Math.cos(S),T=(b,D)=>({x:M+E*b+w*D*_.sg,z:v+x*b+P*D*_.sg}),C=[11740702,1851284,15921906,1862458,15764004,1907999,16172101];for(let b=0;b<7;b++){let D=T(-15+b*5,-5),F=li(t,D.x,D.z);for(let[O,V]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(f,Gt(D.x+O*1.4,F+1.1,D.z+V*1.4,0,.07,2.2,.07),Ie(13619151));d.add(y,Gt(D.x,F+2.6,D.z,Math.PI/4,2.2,1,2.2),Ie(C[b]))}let R=[15921906,14277081,2306639,11740702,15921906,3815994,15262416,15921906,1862458];for(let b=0;b<9;b++){let D=T(-18+b*4.4,4),F=li(t,D.x,D.z),O=S+Math.PI/2;d.add(f,Gt(D.x,F+1.15,D.z,O,2,1.9,4.2),Ie(R[b])),d.add(f,Gt(D.x+Math.cos(S)*0-w*2.4*_.sg,F+.85,D.z-P*2.4*_.sg,O,1.9,1.3,1.2),Ie(R[b])),d.add(f,Gt(D.x-w*2*_.sg,F+1.35,D.z-P*2*_.sg,O,1.7,.55,.3),Ie(2765888));for(let V of[-1.4,1.4])for(let G of[-1,1])d.add(p,Gt(D.x+w*V*_.sg+E*G*1,F+.35,D.z+P*V*_.sg+x*G*1,S,.35,.25,.35,0,Math.PI/2),Ie(1710618))}let N=[1519984,13115434,15624722,2071110,15909376,13115434,1519984,15624722,2071110,15909376,8006282,1907999];for(let b=0;b<12;b++){let D=T(-16+b*2.6,-9),F=li(t,D.x,D.z),O=S+Math.PI/2+(r()-.5)*.3;d.add(f,Gt(D.x,F+.75,D.z,O,.25,.45,1.3),Ie(N[b]));for(let V of[-.65,.65])d.add(p,Gt(D.x+Math.sin(O)*V,F+.38,D.z+Math.cos(O)*V,O,.36,.1,.36,0,Math.PI/2),Ie(1447446))}for(let b=0;b<5;b++){let D=T(22+b*1.4,-2),F=li(t,D.x,D.z);d.add(f,Gt(D.x,F+1.15,D.z,S,1.2,2.3,1.2),Ie(b%2?3108277:3836490)),d.add(f,Gt(D.x,F+2.35,D.z,S,1.3,.12,1.3),Ie(15658734))}l.push({x:T(0,0).x,z:T(0,0).z,r:26}),s.pit={x:M,z:v}}}{let _=[];for(let M of t.segs)if(M.t==="A"&&Math.abs(M.a)>=90)for(let v=M.s0+4;v<M.s1-2;v+=5)_.push({s:v,sg:-Math.sign(M.a),kind:"hay"});for(let M of t.feats)if(M.k!=="whoops")for(let v of[1,-1])for(let S=(M.sLand||M.s1)-4;S<(M.sLand||M.s1)+10;S+=4.5)_.push({s:S,sg:v,kind:"tyre"});for(let M of _){let v=fs(t,M.s,(Fe+.9)*M.sg);if(Ps(t,v.x,v.z)<Fe+.6)continue;let S=li(t,v.x,v.z);if(M.kind==="hay")for(let[E,x]of[[-.65,.25],[.65,.25],[0,.75]])d.add(f,Gt(v.x+Math.cos(v.th)*E,S+x,v.z-Math.sin(v.th)*E,v.th,1.25,.5,.55),Ie(13217893));else{for(let E=0;E<4;E++)d.add(p,Gt(v.x,S+.13+E*.25,v.z,0,.36,.24,.36),Ie(E%2?1842204:2763306));d.add(p,Gt(v.x,S+1.02,v.z,0,.2,.02,.2),Ie(14820122))}}}let g=[];for(let[_,M]of[[t.startS+1,3],[0,2]])for(let v of[1,-1])for(let S=0;S<M;S++){let E=fs(t,_-4+S*4,(Fe+1.2)*v);if(Ps(t,E.x,E.z)<Fe+.8)continue;let x=li(t,E.x,E.z);d.add(p,Gt(E.x,x+3.5,E.z,0,.05,7,.05),Ie(14211288)),g.push({x:E.x,y:x+6.9,z:E.z,th:E.th,k:g.length})}let m=new Bt(d.build(),new pe({vertexColors:!0}));m.castShadow=m.receiveShadow=!!e.shadows,n.add(m),s.props=m;{let _=new di,M=[14820122,16172101,1851284,15921906,1862458,15764004],v=new wn(1.5,.95,6,1);v.translate(.75,-.48,0);for(let x of g){let w=x.th+Math.PI/2+x.k%2*.3,P=Gt(x.x,x.y,x.z,w),T=Math.sin(w),C=Math.cos(w);_.add(v,P,Ie(M[x.k%M.length]),0,{fx:(R,N,b,D)=>[v.attributes.position.array[(v.index?v.index.array[D]:D)*3]/1.5],fn:()=>[T,0,C],ph:()=>[x.k*1.7]})}let S=pr({side:ve},{key:"flag",pars:`attribute float fx; attribute vec3 fn; attribute float ph;
`,body:`transformed += fn * sin(time * 7.0 + fx * 5.0 + ph) * 0.16 * fx * ${L.flagWave.toFixed(3)};
transformed.y -= fx * fx * 0.08;`}),E=new Bt(_.build(),S);n.add(E),s.time.push(S)}{let _=[],M=[],v=[],E=mr.length;for(let P of[1,-1]){let T=t.fences.filter(R=>R.side===P),C=0;for(let R of T){let N=Math.hypot(R.x1-R.x0,R.z1-R.z0);if(N>4.5){C+=N;continue}let b=(Math.round(R.s/t.ds)%t.N+t.N)%t.N,D=-Math.sin(t.ths[b])*P*.07,F=-Math.cos(t.ths[b])*P*.07,O=0;for(;O<N-1e-4;){let V=C+O,G=Math.floor(V/4.8),Y=V-G*4.8,J=Math.min(N,O+(4.8-Y));if((G*2654435761>>>0)%100<62&&Y<4.8-.25){let It=Math.floor(G/3)%E,K=O/N,ct=Math.min(J,O+(4.8-.25-Y))/N,Mt=R.x0+(R.x1-R.x0)*K+D,Rt=R.z0+(R.z1-R.z0)*K+F,ut=R.x0+(R.x1-R.x0)*ct+D,it=R.z0+(R.z1-R.z0)*ct+F,Lt=Nt(t,Mt,Rt),ht=Nt(t,ut,it),bt=Y/(4.8-.25),mt=(Y+(ct-K)*N)/(4.8-.25),wt=1-(It+1)/E,Xt=1-It/E,ae=P>0?bt:1-bt,ie=P>0?mt:1-mt,Dt=_.length/3;_.push(Mt,Lt+.12,Rt,Mt,Lt+1.04,Rt,ut,ht+.12,it,ut,ht+1.04,it),M.push(ae,wt,ae,Xt,ie,wt,ie,Xt),v.push(Dt,Dt+2,Dt+1,Dt+1,Dt+2,Dt+3),s.obstacles.push({x:(Mt+ut)/2,z:(Rt+it)/2,r:.05+Math.hypot(ut-Mt,it-Rt)/2,top:Math.max(Lt,ht)+1.04,seg:[Mt,Rt,ut,it]})}O=J}C+=N}}let x=new ne;x.setAttribute("position",new Ht(_,3)),x.setAttribute("uv",new Ht(M,2)),x.setIndex(v),x.computeVertexNormals();let w=new Bt(x,new pe({map:td(),side:ve}));n.add(w),s.banners=w,s.counts.bannerQuads=v.length/6}{let _=new di,M=[14725264,12946532,9263675];_.add(f,Gt(0,.42,0,0,.34,.84,.22),Ie(2830138)),_.add(f,Gt(0,1.12,0,0,.46,.6,.26),Ie(16777215),1),_.add(f,Gt(.3,1.1,0,0,.12,.55,.14,0,.15),Ie(16777215),1),_.add(f,Gt(-.3,1.1,0,0,.12,.55,.14,0,-.15),Ie(16777215),1),_.add(new Ci(.14,0),Gt(0,1.58,0),Ie(M[0])),_.add(f,Gt(0,1.73,0,0,.3,.06,.3),Ie(16777215),1);let v=_.build(),S=[14168618,2908083,15921906,1907999,15909376,3116878,15624722,8006282,8832488,15196883],E=[];E.push({s0:t.startS-30,s1:t.startS+20,w:3}),E.push({s0:2,s1:50,w:2});for(let R of["big table","step-up","medium table","small table"]){let N=h(R);E.push({s0:N.s0-6,s1:(N.sLand||N.s1)+8,w:R==="big table"?3:2})}let x=[];for(let R of E)for(let N=R.s0;N<R.s1;N+=.85)for(let b=0;b<7;b++)for(let D of[1,-1]){if(r()<.45)continue;let F=(Fe+1.6+b*.95+r()*.3)*D,O=fs(t,N+(r()-.5)*.5,F);Ps(t,O.x,O.z)<Fe+1.2||!l.every(V=>(O.x-V.x)**2+(O.z-V.z)**2>V.r*V.r)||x.push({p:O,sg:D,w:R.w+r()})}x.sort((R,N)=>N.w-R.w);let w=Math.min(e.crowd,x.length),P=pr({},{key:"crowd",pars:"",body:`#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
 transformed.y += max(0.0, sin(time * (5.0 + mod(ph, 3.0)) + ph)) * ${L.crowdBob.toFixed(3)} * (1.0 + mod(ph, 1.0));
#endif`}),T=new Qe(v,P,w),C=new ot;for(let R=0;R<w;R++){let{p:N,sg:b}=x[R],D=li(t,N.x,N.z),F=.92+r()*.16;T.setMatrixAt(R,Gt(N.x,D,N.z,N.th+(b>0?-Math.PI/2:Math.PI/2)+(r()-.5)*.6,F,F,F)),T.setColorAt(R,C.set(S[Math.floor(r()*S.length)])),s.obstacles.push({x:N.x,z:N.z,r:.35,top:D+1.9})}T.computeBoundingSphere(),n.add(T),s.crowd=T,s.time.push(P),s.counts.crowd=w;for(let R of x.slice(0,w))l.push({x:R.p.x,z:R.p.z,r:1.5})}{let _=Qu(),M=e.trees,v=[],S=[],E=(T,C,R,N)=>{let b=(R?_.pineR:_.gumR)*N;return Ps(t,T,C)<Fe+2.5+b||!c(T,C,b)||Math.hypot(T-a,C-o)>425?!1:((R?S:v).push([T,C,N,r()*6.283]),!0)},x=0;for(;v.length+S.length<M*.62&&x++<4e3;){let T=r()*t.total,C=r()<.5?1:-1,R=fs(t,T,(Fe+6+r()*30)*C),N=r()<.35?1:0,b=3+Math.floor(r()*7);for(let D=0;D<b;D++)E(R.x+(r()-.5)*18,R.z+(r()-.5)*18,N,.8+r()*.55)}for(x=0;v.length+S.length<M&&x++<2e4;){let T=r()*6.283,C=150+r()*270;E(a+Math.cos(T)*C,o+Math.sin(T)*C,r()<.4?1:0,.9+r()*.6)}let w=pr(),P=new ot;for(let[T,C,R]of[[v,_.gum,0],[S,_.pine,1]]){let N=new Qe(C,w,T.length);T.forEach(([b,D,F,O],V)=>{N.setMatrixAt(V,Gt(b,li(t,b,D)-.3,D,O,F,F*(.9+V%5*.06),F)),N.setColorAt(V,P.setRGB(.82+V*37%30/100,.86+V*53%26/100,.8+V*29%24/100)),s.obstacles.push({x:b,z:D,r:(R?_.pineR:_.gumR)*F,top:li(t,b,D)+9*F,tree:!0})}),N.computeBoundingSphere(),N.castShadow=!!e.shadows,n.add(N)}s.counts.trees=v.length+S.length}{let _=new Qe(new Ci(1,1),new pe({color:16777215,flatShading:!0}),e.bushes),M=new ot,v=0,S=0;for(;v<e.bushes&&S++<2e4;){let T=fs(t,r()*t.total,(Fe+1.6+r()*25)*(r()<.5?1:-1)),C=.5+r()*.8;Ps(t,T.x,T.z)<Fe+.9+C||!c(T.x,T.z,C)||(_.setMatrixAt(v,Gt(T.x,li(t,T.x,T.z)+C*.35,T.z,r()*6,C*1.3,C*.75,C)),_.setColorAt(v,M.set([4151852,5072435,6056760,3625002][v%4])),s.obstacles.push({x:T.x,z:T.z,r:C*1.3,top:li(t,T.x,T.z)+C*1.1}),v++)}_.count=v,_.computeBoundingSphere(),n.add(_);let E=new wn(.8,.55);E.translate(0,.27,0);let x=E.clone().rotateY(Math.PI/2),w=new ne;{let T=E.toNonIndexed(),C=x.toNonIndexed();for(let R of["position","normal","uv"]){let N=T.attributes[R].array,b=C.attributes[R].array,D=new Float32Array(N.length+b.length);D.set(N),D.set(b,N.length),w.setAttribute(R,new Qt(D,T.attributes[R].itemSize))}}{let T=w.attributes.normal.array;for(let C=0;C<T.length;C+=3)T[C]=0,T[C+1]=1,T[C+2]=0}let P=new Qe(w,new pe({map:ed(),alphaTest:.5,side:ve}),e.tufts);for(v=0,S=0;v<e.tufts&&S++<3e4;){let T=r()<.7,C=r()<.5?1:-1,R=fs(t,r()*t.total,(T?Gn+.4+r()*12:Fe+2+r()*45)*C),N=Ps(t,R.x,R.z);if(N<Gn+.3||Math.abs(N-Fe)<.3)continue;let b=.6+r()*.8;P.setMatrixAt(v,Gt(R.x,li(t,R.x,R.z)-.03,R.z,r()*3,b,b*(.8+r()*.5),b)),P.setColorAt(v,M.setRGB(.5+r()*.2,.55+r()*.18,.42+r()*.15)),v++}P.count=v,P.computeBoundingSphere(),n.add(P),s.counts.bushes=_.count,s.counts.tufts=v}return s}function t0(n,t){for(let e of n.time)e.userData.shader&&(e.userData.shader.uniforms.time.value=t)}function ki(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}function wo(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Hi(n,t){let e=new Pn(n);return e.colorSpace=Le,t&&(e.wrapS=e.wrapT=yn),e.anisotropy=4,e}var mr=[{name:"IRONBARK TYRES",bg:"#b3261e",fg:"#fff"},{name:"DUSTBOWL ENERGY",bg:"#1d1d1f",fg:"#f6c445"},{name:"GRITLINE OILS",bg:"#f2f2f2",fg:"#1c3f94"},{name:"SALTBUSH MOTO SPARES",bg:"#1c6b3a",fg:"#fff"},{name:"ROOSTER GOGGLES",bg:"#f08a24",fg:"#111"},{name:"WATTLE FLAT FUEL",bg:"#23324f",fg:"#8fd3ff"}];function nd(n,t=!0){let e=n,i=ki(n,e),s=i.getContext("2d"),r=wo(11),a=n/512;s.fillStyle="#8a5a37",s.fillRect(0,0,n,e);let o=["rgba(98,62,36,0.28)","rgba(150,96,56,0.24)","rgba(160,128,96,0.2)","rgba(86,56,34,0.3)","rgba(170,108,60,0.2)"];for(let p=0;p<70;p++){let y=r()*n,g=r()*e,m=(25+r()*90)*a,_=o[p%o.length];for(let M of[-e,0,e]){let v=s.createRadialGradient(y,g+M,0,y,g+M,m);v.addColorStop(0,_),v.addColorStop(1,_.replace(/[\d.]+\)$/,"0)")),s.fillStyle=v,s.fillRect(y-m,g+M-m,m*2,m*2)}}let l=s.getImageData(0,0,n,e),c=l.data;for(let p=0;p<c.length;p+=4){let y=(r()-.5)*30;c[p]+=y,c[p+1]+=y*.85,c[p+2]+=y*.7}s.putImageData(l,0,0);for(let p=0;p<2600*a*a;p++){let y=r()*n,g=r()*e,m=(.6+r()*2.2)*a;s.fillStyle=r()<.55?"rgba(58,36,20,0.5)":"rgba(156,114,78,0.45)",s.beginPath(),s.ellipse(y,g,m,m*(.6+r()*.5),r()*3,0,7),s.fill()}let h=["#9c9282","#857a6a","#b2a793","#6d6457","#a08c74"];for(let p=0;p<300*a*a;p++){let y=r()*n,g=r()*e,m=(.6+r()*1.4)*a,_=r()*3;s.fillStyle="rgba(40,26,14,0.45)",s.beginPath(),s.ellipse(y+m*.35,g+m*.35,m,m*.75,_,0,7),s.fill(),s.fillStyle=h[p%h.length],s.beginPath(),s.ellipse(y,g,m,m*.75,_,0,7),s.fill(),s.fillStyle="rgba(235,228,212,0.3)",s.beginPath(),s.ellipse(y-m*.3,g-m*.3,m*.35,m*.25,_,0,7),s.fill()}for(let p of[.32,.41,.5,.58,.67]){let y=(2+r()*3)*a,g=(3+r()*6)*a,m=r()*6;s.strokeStyle="rgba(52,32,18,0.28)",s.lineWidth=y,s.beginPath();for(let _=0;_<=e;_+=8){let M=p*n+Math.sin(_/e*Math.PI*2+m)*g;_===0?s.moveTo(M,_):s.lineTo(M,_)}s.stroke()}if(!t)return Hi(i,!0);let u=s.getImageData(0,0,n,e),d=u.data;for(let p=0;p<e;p++)for(let y=0;y<n;y++){let g=y/(n-1),m=Math.min(g,1-g),_=Math.max(0,Math.min(1,(m-.02)/.1+(r()-.5)*.25));d[(p*n+y)*4+3]=255*_}s.putImageData(u,0,0);let f=Hi(i,!0);return f.wrapS=En,f}function id(n){let t=n*2,e=ki(n,t),i=e.getContext("2d"),s=wo(19),r=n/256;i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,n,t);for(let o=0;o<26;o++){let l=.14+s()*.72,c=(2+s()*5)*r,h=(2+s()*7)*r,u=s()*6,d=1+Math.floor(s()*2);for(let f=0;f<2;f++){i.strokeStyle=f?"rgba(205,205,205,0.55)":`rgba(30,30,30,${.35+s()*.35})`,i.lineWidth=f?1.2*r:c,i.beginPath();for(let p=0;p<=t;p+=6){let y=l*n+Math.sin(p/t*Math.PI*2*d+u)*h+(f?c*.6:0);p===0?i.moveTo(y,p):i.lineTo(y,p)}i.stroke()}}let a=new Pn(e);return a.wrapT=yn,a.wrapS=En,a.colorSpace=Hn,a.anisotropy=4,a}function sd(n=256){let t=ki(n,n),e=t.getContext("2d"),i=wo(5),s=n/256;e.fillStyle="#b4b89c",e.fillRect(0,0,n,n);for(let r=0;r<6500*s*s;r++){let a=110+i()*130|0,o=i()<.12;e.fillStyle=o?`rgba(${a+40},${a+25},${a*.5|0},0.5)`:`rgba(${a*.8|0},${a},${a*.62|0},0.5)`,e.fillRect(i()*n,i()*n,(1+i()*1.5)*s,(1.5+i()*3.5)*s)}for(let r=0;r<60;r++){let a=i()*n,o=i()*n,l=(6+i()*20)*s;e.fillStyle=i()<.5?"rgba(70,90,50,0.16)":"rgba(190,180,120,0.12)",e.beginPath(),e.arc(a,o,l,0,7),e.fill()}return Hi(t,!0)}function hS(){let n=ki(64,8),t=n.getContext("2d");for(let e=0;e<4;e++)t.fillStyle=e%2?"#ffffff":"#e2231a",t.fillRect(e*16,0,16,8);return Hi(n,!0)}function e0(n){let t=ki(512,96),e=t.getContext("2d");e.fillStyle=n.bg,e.fillRect(0,0,512,96),e.fillStyle=n.fg,e.font="bold italic 54px Helvetica Neue, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";let i=54;for(;e.measureText(n.name).width>480&&i>20;)i-=2,e.font=`bold italic ${i}px Helvetica Neue, Arial, sans-serif`;return e.fillText(n.name,256,50),Hi(t,!1)}function rd(){let n=ki(64,64),t=n.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(40,44,48,0.5)",t.lineWidth=1.6;for(let i=-64;i<=128;i+=16)t.beginPath(),t.moveTo(i,0),t.lineTo(i+64,64),t.stroke(),t.beginPath(),t.moveTo(i,64),t.lineTo(i+64,0),t.stroke();let e=Hi(n,!0);return e.anisotropy=8,e}function n0(){let n=ki(64,64),t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Hi(n,!1)}function ad(n,t,e,i={}){let s={};s.sky=zc(n,t,e),n.add(new nr(15265520,9073492,1.2));let r=new cs(16772300,3.1);if(r.position.copy(s.sky.sun).multiplyScalar(150),n.add(r),n.add(r.target),s.sunLight=r,e.shadows){r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let it=r.shadow.camera;it.left=-38,it.right=38,it.top=38,it.bottom=-38,it.near=20,it.far=320,r.shadow.bias=-6e-4,r.shadow.normalBias=.03}s.wear=new Bc(t,e);let a=2,o=Math.floor((t.gnx-1)/a)+1,l=Math.floor((t.gnz-1)/a)+1,c=new Float32Array(o*l*3),h=new Float32Array(o*l*3),u=new Float32Array(o*l*2),d=wo(3),f=new ot(5603124),p=new ot(8165957),y=new ot(7228464),g=new ot,m=new ot(10656350),_=new ot(9868394);for(let it=0;it<l;it++)for(let Lt=0;Lt<o;Lt++){let ht=it*a*t.gnx+Lt*a,bt=it*o+Lt,mt=t.gx0+Lt*a*t.G,wt=t.gz0+it*a*t.G,Xt=t.gh[ht],ae=t.gnear[ht],ie=ae>=0?Math.abs(t.gside[ht]):99;ie<pn+1.2&&(Xt-=.12),c[bt*3]=mt,c[bt*3+1]=Xt,c[bt*3+2]=wt,u[bt*2]=mt/6,u[bt*2+1]=wt/6;let Dt=.5+.5*Math.sin(mt*.09+Math.sin(wt*.05)*2)*Math.cos(wt*.07);g.copy(f).lerp(p,Dt*.8+d()*.2);let Re=.5+.5*Math.sin(mt*.05+1.3+Math.sin(wt*.031)*2.4)*Math.sin(wt*.043-.7+Math.cos(mt*.02));g.lerp(m,Math.max(0,Re-.55)*1.6+d()*.05),g.lerp(_,Math.max(0,Math.min(1,1-Math.abs(ie-(Gn+Fe)/2)/((Fe-Gn)/2+.8)))*.55);let oe=Math.max(0,Math.min(1,(Gn+1.5-ie)/3));g.lerp(y,oe*.85),h[bt*3]=g.r,h[bt*3+1]=g.g,h[bt*3+2]=g.b}let M=new Uint32Array((o-1)*(l-1)*6),v=0;for(let it=0;it<l-1;it++)for(let Lt=0;Lt<o-1;Lt++){let ht=it*o+Lt,bt=ht+1,mt=ht+o,wt=mt+1;M[v++]=ht,M[v++]=mt,M[v++]=bt,M[v++]=bt,M[v++]=mt,M[v++]=wt}let S=new ne;S.setAttribute("position",new Qt(c,3)),S.setAttribute("color",new Qt(h,3)),S.setAttribute("uv",new Qt(u,2)),S.setIndex(new Qt(M,1)),S.computeVertexNormals();let E=sd(e.name==="LOW"?128:256),x=new Bt(S,new pe({vertexColors:!0,map:E}));x.receiveShadow=!!e.shadows,n.add(x);{let it=t.gx0+t.gnx*t.G/2,Lt=t.gz0+t.gnz*t.G/2,ht=10,bt=44,mt=bt*2+1,wt=t.gx0+1,Xt=t.gx0+(t.gnx-1)*t.G-1,ae=t.gz0+1,ie=t.gz0+(t.gnz-1)*t.G-1,Dt=new Float32Array(mt*mt*3),Re=new Float32Array(mt*mt*3),oe=new Float32Array(mt*mt*2),He=wo(8);for(let k=0;k<mt;k++)for(let re=0;re<mt;re++){let Yt=it+(re-bt)*ht,Kt=Lt+(k-bt)*ht,at=k*mt+re,ge=Yt>wt&&Yt<Xt&&Kt>ae&&Kt<ie,nt=Yt>wt+ht&&Yt<Xt-ht&&Kt>ae+ht&&Kt<ie-ht;Dt[at*3]=Yt,Dt[at*3+1]=nt?-30:ur(Yt,Kt)-(ge?.6:0),Dt[at*3+2]=Kt,oe[at*2]=Yt/6,oe[at*2+1]=Kt/6;let Wt=.5+.5*Math.sin(Yt*.09+Math.sin(Kt*.05)*2)*Math.cos(Kt*.07);g.copy(f).lerp(p,Wt*.8+He()*.2);let U=.5+.5*Math.sin(Yt*.05+1.3+Math.sin(Kt*.031)*2.4)*Math.sin(Kt*.043-.7+Math.cos(Yt*.02));g.lerp(m,Math.max(0,U-.55)*1.6),Re[at*3]=g.r,Re[at*3+1]=g.g,Re[at*3+2]=g.b}let se=[];for(let k=0;k<mt-1;k++)for(let re=0;re<mt-1;re++){let Yt=k*mt+re,Kt=Yt+1,at=Yt+mt,ge=at+1;se.push(Yt,at,Kt,Kt,at,ge)}let ue=new ne;ue.setAttribute("position",new Qt(Dt,3)),ue.setAttribute("color",new Qt(Re,3)),ue.setAttribute("uv",new Qt(oe,2)),ue.setIndex(se),ue.computeVertexNormals(),n.add(new Bt(ue,new pe({vertexColors:!0,map:E})))}let w=new Bt(new wn(4e3,4e3),new pe({color:6523453}));w.rotation.x=-Math.PI/2,w.position.set(t.gx0+t.gnx*t.G/2,-6,t.gz0+t.gnz*t.G/2),n.add(w);let P=.015;s.ribLift=P;let T=Is,C=Math.round(T*2/.5)+1,R=t.N+1,N=new Float32Array(R*C*3),b=new Float32Array(R*C*2),D=new Float32Array(R*C*2);for(let it=0;it<R;it++){let Lt=it%t.N,ht=t.ths[Lt],bt=-Math.sin(ht),mt=-Math.cos(ht);for(let wt=0;wt<C;wt++){let Xt=-T+wt*.5,ae=t.xs[Lt]+bt*Xt,ie=t.zs[Lt]+mt*Xt,Dt=it*C+wt;N[Dt*3]=ae,N[Dt*3+1]=Nt(t,ae,ie)+P,N[Dt*3+2]=ie,b[Dt*2]=wt/(C-1),b[Dt*2+1]=it*t.ds/12,D[Dt*2]=wt/(C-1),D[Dt*2+1]=it/t.N}}let F=new Uint32Array((R-1)*(C-1)*6);v=0;for(let it=0;it<R-1;it++)for(let Lt=0;Lt<C-1;Lt++){let ht=it*C+Lt,bt=ht+1,mt=ht+C,wt=mt+1;F[v++]=ht,F[v++]=bt,F[v++]=mt,F[v++]=bt,F[v++]=wt,F[v++]=mt}let O=new ne;O.setAttribute("position",new Qt(N,3)),O.setAttribute("uv",new Qt(b,2)),O.setAttribute("wuv",new Qt(D,2)),O.setIndex(new Qt(F,1)),O.computeVertexNormals();let V=new pe({map:nd(e.dirtTex||512),transparent:!0,depthWrite:!0,alphaTest:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Xm(V,s.wear,id(e.dirtTex>=512?256:128));let G=new Bt(O,V);V.side=ve,G.receiveShadow=!!e.shadows,n.add(G),s.ground=x,s.ribbon=G;let Y=new Ne(.04,.04,1,5),J=[],dt=[],It=[],K=[];for(let it of[1,-1]){let Lt=dt.length/3,ht=0;for(let bt=0;bt<=t.total;bt+=3){let mt=Math.round(bt/t.ds)%t.N,wt=t.ths[mt],Xt=-Math.sin(wt),ae=-Math.cos(wt),ie=t.xs[mt]+Xt*Gn*it,Dt=t.zs[mt]+ae*Gn*it,Re=Nt(t,ie,Dt);if(Math.round(bt)%6===0&&J.push([ie,Re+.5,Dt]),dt.push(ie,Re+.72,Dt,ie,Re+.84,Dt),It.push(bt/1.2,0,bt/1.2,1),ht>0){let oe=Lt+(ht-1)*2;K.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}ht++}}let ct=new ne;ct.setAttribute("position",new Ht(dt,3)),ct.setAttribute("uv",new Ht(It,2)),ct.setIndex(K),ct.computeVertexNormals(),n.add(new Bt(ct,new Xe({map:hS(),side:ve})));let Mt=new Qe(Y,new pe({color:15262416}),J.length),Rt=new $t;J.forEach((it,Lt)=>{Rt.makeTranslation(it[0],it[1],it[2]),Mt.setMatrixAt(Lt,Rt)}),n.add(Mt);{let it=[],Lt=[],ht=[[qe-.14,qe],[.42,.56]],bt=[];t.fences.forEach((nt,Wt)=>{let U=Nt(t,nt.x0,nt.z0),A=Nt(t,nt.x1,nt.z1);for(let[W,st]of ht){let j=it.length/3;it.push(nt.x0,U+W,nt.z0,nt.x0,U+st,nt.z0,nt.x1,A+W,nt.z1,nt.x1,A+st,nt.z1),Lt.push(j,j+1,j+2,j+1,j+3,j+2)}Wt%2===0&&bt.push([nt.x0,U+qe/2,nt.z0])});let mt=new ne;mt.setAttribute("position",new Ht(it,3)),mt.setIndex(Lt),mt.computeVertexNormals();let wt=new Bt(mt,new pe({color:11569754,side:ve}));n.add(wt);let Xt=new Qe(new Ae(.12,qe,.12),new pe({color:7164470}),bt.length);bt.forEach((nt,Wt)=>{Rt.makeTranslation(nt[0],nt[1],nt[2]),Xt.setMatrixAt(Wt,Rt)}),n.add(Xt),s.fence=wt;let ae=[],ie=[],Dt=[],Re=[],oe=[],He=[],se=0;t.fences.forEach((nt,Wt)=>{let U=Nt(t,nt.x0,nt.z0),A=Nt(t,nt.x1,nt.z1),W=Math.hypot(nt.x1-nt.x0,nt.z1-nt.z0),st=ae.length/3;ae.push(nt.x0,U+qe,nt.z0,nt.x0,U+nt.top,nt.z0,nt.x1,A+qe,nt.z1,nt.x1,A+nt.top,nt.z1),ie.push(se,qe,se,nt.top,se+W,qe,se+W,nt.top),Dt.push(st,st+1,st+2,st+1,st+3,st+2);let j=Re.length/3;Re.push(nt.x0,U+nt.top-.1,nt.z0,nt.x0,U+nt.top,nt.z0,nt.x1,A+nt.top-.1,nt.z1,nt.x1,A+nt.top,nt.z1),oe.push(j,j+1,j+2,j+1,j+3,j+2),Wt%2===0&&He.push([nt.x0,U,nt.z0,nt.top]),se+=W});let ue=new ne;ue.setAttribute("position",new Ht(ae,3)),ue.setAttribute("uv",new Ht(ie,2)),ue.setIndex(Dt);let k=new Bt(ue,new Xe({map:rd(),transparent:!0,depthWrite:!1,side:ve,fog:!0}));k.renderOrder=2,n.add(k);let re=new ne;re.setAttribute("position",new Ht(Re,3)),re.setIndex(oe),n.add(new Bt(re,new Xe({color:2764081,side:ve})));let Yt=new Qe(new Ne(.05,.06,1,6),new pe({color:10133928}),He.length),Kt=new B,at=new Me,ge=new B;He.forEach((nt,Wt)=>{ge.set(nt[0],nt[1]+nt[3]/2,nt[2]),Kt.set(1,nt[3],1),Rt.compose(ge,at,Kt),Yt.setMatrixAt(Wt,Rt)}),n.add(Yt),s.net=k}s.scenery=Qm(n,t,e);let ut=mr.map(it=>new pe({map:e0(it),side:ve}));{let Lt=t.ths[0],ht=-Math.sin(Lt),bt=-Math.cos(Lt),mt=Nt(t,t.xs[0],t.zs[0]),wt=ki(64,256),Xt=wt.getContext("2d");Xt.fillStyle="#1d1d1f",Xt.fillRect(0,0,64,256),Xt.fillStyle="#f6c445";for(let se=-64;se<256;se+=32)Xt.beginPath(),Xt.moveTo(0,se),Xt.lineTo(64,se+32),Xt.lineTo(64,se+48),Xt.lineTo(0,se+16),Xt.fill();let ae=new ss({map:Hi(wt),shininess:30,specular:3355443});s.camObstacles=[];for(let se of[1,-1]){let ue=new Bt(new Ae(.35,6,.35),ae);ue.position.set(t.xs[0]+ht*(pn+1.6)*se,mt+3,t.zs[0]+bt*(pn+1.6)*se),n.add(ue),s.camObstacles.push({x:ue.position.x,z:ue.position.z,r:.25,top:mt+6})}let ie=e0({name:"FINISH  \xB7  DUSTBOWL ENERGY",bg:"#1d1d1f",fg:"#f6c445"});{let se=ie.image.getContext("2d");for(let ue of[0,472])for(let k=0;k<5;k++)for(let re=0;re<12;re++)se.fillStyle=(k+re)%2?"#f2f2f2":"#111",se.fillRect(ue+k*8,re*8,8,8);ie.needsUpdate=!0}let Dt=new Bt(new wn((pn+1.6)*2,1.4),new pe({map:ie,side:ve}));Dt.position.set(t.xs[0],mt+5.6,t.zs[0]),Dt.rotation.y=Lt-Math.PI/2,n.add(Dt);let Re=ki(64,8),oe=Re.getContext("2d");for(let se=0;se<16;se++)for(let ue=0;ue<2;ue++)oe.fillStyle=(se+ue)%2?"#fff":"#111",oe.fillRect(se*4,ue*4,4,4);let He=new Bt(new wn(pn*2,.8),new Xe({map:Hi(Re),polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));He.rotation.order="YXZ",He.rotation.set(-Math.PI/2,Lt+Math.PI/2,0,"YXZ"),He.position.set(t.xs[0],mt+.07,t.zs[0]),n.add(He)}{let it=Math.round(t.startS/t.ds)%t.N,Lt=t.ths[it],ht=-Math.sin(Lt),bt=-Math.cos(Lt),mt=Math.cos(Lt),wt=-Math.sin(Lt),Xt=t.xs[it]+mt*.9,ae=t.zs[it]+wt*.9,ie=Nt(t,Xt,ae),Dt=new Zt;Dt.position.set(Xt,ie,ae),Dt.rotation.y=Lt,n.add(Dt);let Re=new ss({color:10133929,specular:10132122,shininess:60}),oe=i.gateSpots||[4,3,2,1,0,-1,-2,-3,-4].map(re=>re*1.1),He=i.gateSpots?Math.max(pn*2+1,2*Math.max(...oe.map(Math.abs))+1.4):pn*2+1,se=new Bt(new Ae(.25,.2,He),Re);se.position.y=.12,Dt.add(se);let ue=[],k=new pe({color:14211288});for(let re=0;re<oe.length;re++){let Yt=re-4,Kt=new Zt;Kt.position.set(.1,.12,-oe[re]),Dt.add(Kt);let at=ki(64,64),ge=at.getContext("2d");ge.fillStyle=Yt%2?"#dedede":"#c23b22",ge.fillRect(0,0,64,64),ge.strokeStyle="rgba(0,0,0,0.35)",ge.lineWidth=4,ge.strokeRect(2,2,60,60),ge.fillStyle=Yt%2?"#1d1d1f":"#ffffff",ge.font="bold 40px Helvetica Neue, Arial, sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.fillText(String(re+1),32,35);let nt=new Bt(new Ae(.06,.6,.95),new ss({map:Hi(at),shininess:40,specular:4473924}));nt.position.y=.3,Kt.add(nt),ue.push(Kt)}for(let re of[1,-1]){let Yt=new Bt(new wn(4,1),ut[re>0?0:3]);Yt.position.set(-1.5,1.2,re*(pn+3.4)),Yt.rotation.y=-Math.PI/2+re*.5,Dt.add(Yt),Dt.updateMatrixWorld(!0);for(let Kt of[-1.6,0,1.6]){let at=new B(Kt,0,0);Yt.localToWorld(at),s.camObstacles.push({x:at.x,z:at.z,r:.9,top:ie+1.8})}}s.gate={plates:ue,down:0}}return s}function i0(n,t,e,i,s,r,a){kc(n.sky,t,i),t0(n.scenery,e),a&&n.wear.paint(s,t),n.sunLight.castShadow&&r&&(n.sunLight.target.position.set(r.x,r.y,r.z),n.sunLight.position.copy(n.sky.sun).multiplyScalar(150).add(n.sunLight.target.position))}function s0(n,t,e){let i=t?1:0;n.down+=(i-n.down)*Math.min(1,e*9);for(let s of n.plates)s.rotation.z=-n.down*Math.PI/2}Jn();var To=null,_0=null,xr={cam:new B,farAll:!1,dist:30},y0=()=>To;async function M0(n,t="mx_bike.glb"){try{let{GLTFLoader:e}=await Promise.resolve().then(()=>(m0(),p0)),i=await new e().loadAsync(t),s=i.scene.getObjectByName("mx_bike")||i.scene,a={ex:s.userData||{},NEAR:{},FAR:{}};for(let o of["NEAR","FAR"]){let l=s.getObjectByName(o);if(l)for(let c of l.children){let h=null;c.traverse(u=>{u.isMesh&&!h&&(h=u.geometry)}),h&&(!h.attributes.slot&&h.attributes._slot&&h.setAttribute("slot",h.attributes._slot),a[o][c.name.replace(/_\d+$/,"")]={at:c.position.clone(),geo:h})}}if(!a.NEAR.body||!a.NEAR.torso)throw new Error("mx_bike.glb is missing pieces");return To=a,_0=vS(n),!0}catch(e){return console.warn("bike model not loaded, using the block bike:",e.message),To=null,!1}}function vS(n){let t=new Js,e=new Cs(10,24,12),i=[],s=new ot(11127014),r=new ot(15789280),a=new ot(6180404),o=e.attributes.position;for(let h=0;h<o.count;h++){let u=o.getY(h)/10,d=u>0?r.clone().lerp(s,Math.min(1,u*1.6)):r.clone().lerp(a,Math.min(1,-u*3));i.push(d.r,d.g,d.b)}e.setAttribute("color",new Ht(i,3)),t.add(new Bt(e,new Xe({vertexColors:!0,side:un})));let l=new ua(n),c=l.fromScene(t,.02).texture;return l.dispose(),e.dispose(),c}function SS(n,t=0){let e=[new ot(0),new ot(n.main),new ot(n.accent),new ot(n.helmet),new ot(n.helmet2)],i=new is({vertexColors:!0,roughness:1,metalness:1,envMap:_0,envMapIntensity:.85}),s=ES(t);return i.userData.pal=e,i.userData.setNo=s.draw,i.onBeforeCompile=r=>{r.uniforms.uPal={value:e},r.uniforms.uNo={value:s.tex},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float slot;
varying float vSlot;
varying vec2 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSlot = slot; vNo = vec2(-1.0);
if (slot > 5.5) {
  if (slot < 6.5) vNo = vec2(-position.z / 0.17, (position.y + 0.012) / 0.17) + 0.5;
  else if (slot < 7.5) vNo = vec2((position.x + 0.315) * sign(position.z) / 0.19, (position.y - 0.795) / 0.15) + 0.5;
  else vNo = vec2(position.z / 0.25, (dot(position.xy, vec2(0.76, 0.65)) - 0.235) / 0.19) + 0.5;
}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vSlot;
varying vec2 vNo;
uniform vec3 uPal[5];
uniform sampler2D uNo;`).replace("#include <color_fragment>",`int sl = int(vSlot + 0.5);
diffuseColor.rgb = vColor.rgb;
if (sl >= 1 && sl <= 4) diffuseColor.rgb *= uPal[sl];
else if (sl >= 6) diffuseColor.rgb *= mix(sl == 8 ? uPal[1] : uPal[2], sl == 8 ? uPal[2] : uPal[1], texture2D(uNo, clamp(vNo, 0.0, 1.0)).r);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = vColor.a;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = sl == 5 ? 0.72 : 0.0;`)},i.customProgramCacheKey=()=>"mxpaint56",i}function ES(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=new Pn(t);i.anisotropy=4;let s=r=>{if(e.setTransform(1,0,0,1,0,0),e.fillStyle="#000",e.fillRect(0,0,128,128),r){e.fillStyle="#fff",e.font='900 118px "Arial Black", Impact, Arial, sans-serif',e.textAlign="center",e.textBaseline="alphabetic";let a=String(r),o=e.measureText(a).width,l=Math.min(1,112/o);e.setTransform(l,0,-.1,1.1,69,111),e.fillText(a,0,0)}i.needsUpdate=!0};return s(n),{tex:i,draw:s}}function v0(n,t,e=L.lodFar){xr.cam.copy(n),xr.farAll=t,xr.dist=e}var _r=25*Math.PI/180,g0=new Me,x0=new Me,wS=new Me,bS=new Me,ps=new B,ms=new B,TS=new Mn,AS=new B(1,0,0),Vc={f:0,u:0},RS=new B;function S0(n,t={}){if(!To)return IS(n.main,n.helmet);let e=To,i=e.ex,s=SS(n,t.no),r=new Zt,a=new Zt,o=new Zt,l=new Zt;r.add(a),a.add(o),o.add(l);let c={},h=(R,N,b)=>{let D=new Zt;D.position.copy(b||e.NEAR[R].at),N.add(D);let F=new Bt(e.NEAR[R].geo,s);D.add(F);let O=e.FAR[R]?new Bt(e.FAR[R].geo,s):null;return O&&(O.visible=!1,D.add(O)),c[R]={n:D,near:F,far:O},D},u=R=>e.NEAR[R].at;h("body",l);let d=h("shock",l),f=h("swingarm",l),p=h("wheelR",f,u("wheelR").clone().sub(u("swingarm"))),y=new Zt;y.position.copy(u("fork")),y.rotation.z=_r,l.add(y);let g=new Zt;y.add(g);let m=new Zt;m.rotation.z=-_r,g.add(m),h("fork",m,new B);let _=h("forkLow",m,new B),M=h("wheelF",_,u("wheelF").clone().sub(u("fork"))),v=new Zt;l.add(v);let S=h("torso",v);h("head",S,u("head").clone().sub(u("torso")));let E=(R,N)=>{let b=new Zt;b.position.copy(u(R)),v.add(b);let D=new B(...N).sub(u(R)),F=new Zt;F.quaternion.setFromUnitVectors(AS,D.clone().normalize()),b.add(F);let O=new Zt;F.add(O);let V=new Zt;return V.quaternion.copy(F.quaternion).invert(),O.add(V),h(R,V,new B),{pv:b,sc:O,rest:D,restDir:D.clone().normalize(),restLen:D.length(),joint:u(R).clone(),end:new B(...N)}},x=i.gloveL||[.348,1.124,-.36],w=i.gloveR||[.348,1.124,.36],P=i.pegs||[-.05,.4,0],T={armL:E("armL",x),armR:E("armR",w),legL:E("legL",[P[0]+.035,P[1]+.02,-.17]),legR:E("legR",[P[0]+.035,P[1]+.02,.17])};r.traverse(R=>{R.isMesh&&(R.castShadow=!1,R.receiveShadow=!1)});let C=E0();return{real:!0,root:r,pitchG:a,leanG:o,body:l,forkTilt:y,steer:g,forkLow:_,swing:f,shock:d,wheelR:p,wheelF:M,rider:v,torso:S,limbs:T,pieces:c,mat:s,blob:C,torsoAt:u("torso").clone(),swingAt:u("swingarm").clone(),axleR:u("wheelR").clone(),forkAt:u("fork").clone(),crouch:0,far:null,forceNear:!!t.forceNear,tris:0}}function E0(){let n=new Bt(new Ja(1,16),new Xe({color:0,transparent:!0,opacity:.32,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(1.1,.45,1),n}function w0(n,t,e,i,s=1/60){n.root.position.set(t.x,t.y,t.z),n.root.rotation.y=t.th,(t.wheelie>0||t.flip)&&!(t.crash>0)&&(Fc(t,Vc),n.root.position.x+=Math.cos(t.th)*Vc.f,n.root.position.z-=Math.sin(t.th)*Vc.f,n.root.position.y+=Vc.u);let r=t.pitch,a=t.lean,o=t.comp;t.crash>0&&(a=1.35,r=0,o=0),n.pitchG.rotation.z=r,n.leanG.rotation.x=-a+(t.wobble>0?Math.sin(i*25)*.06:0);let l=Math.max(-.5,Math.min(.5,t.steerVis||0));if(!n.real)n.body.position.y=-o*.9,n.fork.rotation.y=l,n.wR.rotation.z=-t.wheelRot,n.wF.rotation.z=-t.wheelRot;else{let u=Math.max(-.04,Math.min(L.bikeTravel,o*L.bikeTravelScale));n.body.position.y=-u;let d=n.axleR.x-n.swingAt.x,f=n.axleR.y-n.swingAt.y,p=Math.hypot(d,f),y=Math.atan2(f,d),g=Math.PI-Math.asin(Math.max(-1,Math.min(1,(f+u)/p)));n.swing.rotation.z=g-(y<0?y+2*Math.PI:y),n.shock.scale.y=1-u*.55;let m=u/Math.cos(_r);n.forkLow.position.set(-Math.sin(_r)*m,Math.cos(_r)*m,0),n.steer.rotation.y=l,n.wheelR.rotation.z=-t.wheelRot,n.wheelF.rotation.z=-t.wheelRot;let _=!n.forceNear&&(xr.farAll||xr.cam.distanceToSquared(n.root.position)>xr.dist*xr.dist);if(_!==n.far){n.far=_;for(let M in n.pieces){let v=n.pieces[M];v.far&&(v.near.visible=!_,v.far.visible=_)}}CS(n,t,l,s)}let c=Math.max(0,t.y-e);n.blob.position.set(t.x,e+.06,t.z),n.blob.rotation.z=t.th;let h=1+c*.15;n.blob.scale.set(1.1*h,.45*h,1),n.blob.material.opacity=.32/(1+c*.5)}function CS(n,t,e,i){let s=Math.abs(t.compV||0)>1.2||t.air||(t.airT||0)>0,r=t.crash>0?.6:!t.air&&!s&&Math.abs(t.lean)>L.riderSitLean?1:0;n.crouch+=(r-n.crouch)*Math.min(1,i*L.riderPoseRate);let a=n.crouch,o=-.05*a,l=-L.riderSitDrop*a,c=.14*a;n.torso.position.set(n.torsoAt.x+o,n.torsoAt.y+l,n.torsoAt.z),n.torso.rotation.z=c,g0.setFromAxisAngle(ms.set(0,0,1),c),x0.setFromEuler(TS.set(0,0,_r)).multiply(wS.setFromAxisAngle(ms.set(0,1,0),e)).multiply(bS.setFromAxisAngle(ms.set(0,0,1),-_r));for(let h of["armL","armR","legL","legR"]){let u=n.limbs[h],d=h[0]==="a";if(d?ps.copy(u.joint).sub(n.torsoAt).applyQuaternion(g0).add(n.torsoAt):ps.copy(u.joint),ps.x+=o,ps.y+=l,d?ms.copy(u.end).sub(n.forkAt).applyQuaternion(x0).add(n.forkAt):ms.copy(u.end),h==="armL"&&t.noHand>0&&!(t.crash>0)){let p=t.noHand*t.noHand*(3-2*t.noHand);ms.lerp(RS.set(ps.x-.05,ps.y+.12,ps.z-.6),p)}ms.sub(ps),u.pv.position.copy(ps);let f=ms.length();u.pv.quaternion.setFromUnitVectors(u.restDir,ms.multiplyScalar(1/f)),u.sc.scale.x=f/u.restLen}}var tn=(n,t,e)=>new Ae(n,t,e);function IS(n,t){let e=S=>new pe({color:S}),i=e(n),s=e(2237480),r=e(11186360),a=e(1447446),o=e(n),l=e(15856113),c=e(t),h=e(1052688),u=e(1710618),d=new Zt,f=new Zt,p=new Zt,y=new Zt;d.add(f),f.add(p),p.add(y);let g=(S,E,x,w,P,T,C=0,R=0)=>{let N=new Bt(E,x);return N.position.set(w,P,T),N.rotation.z=C,N.rotation.y=R,S.add(N),N},m=(S,E)=>{let x=new Zt,w=new Bt(new Ne(S,S,E,14),a);w.rotation.x=Math.PI/2,x.add(w);let P=new Bt(new Ne(S*.72,S*.72,E+.01,12),r);return P.rotation.x=Math.PI/2,x.add(P),x.add(new Bt(tn(S*1.3,.03,E+.03),s)),x},_=m(.37,.15);_.position.set(-.72,.37,0),p.add(_);let M=m(.38,.1);M.position.set(.74,.38,0),p.add(M),g(y,tn(.42,.34,.24),s,-.02,.5,0),g(y,tn(.9,.06,.08),r,-.05,.72,0,.12),g(y,tn(.62,.05,.05),r,-.42,.4,.1,-.25),g(y,tn(.62,.05,.05),r,-.42,.4,-.1,-.25),g(y,tn(.48,.2,.3),i,.15,.86,0,-.1),g(y,tn(.72,.07,.24),s,-.32,.95,0,.05),g(y,tn(.55,.05,.22),i,-.86,1,0,.32),g(y,tn(.36,.26,.04),l,-.4,.8,.14),g(y,tn(.36,.26,.04),l,-.4,.8,-.14),g(y,new Ne(.045,.06,.7,7),r,-.55,.72,.16,Math.PI/2+.35);let v=new Zt;v.position.set(.48,1.02,0),y.add(v);for(let S of[-.08,.08])g(v,new Ne(.03,.03,.85,6),r,.13,-.33,S,.4);g(v,tn(.04,.04,.8),s,-.04,.12,0),g(v,tn(.5,.04,.2),i,.38,-.22,0,-.25),g(v,tn(.04,.24,.22),l,.1,.02,0,.35),g(y,tn(.5,.4,.36),o,-.08,1.33,0,-.75),g(y,new Cs(.17,12,10),c,.18,1.62,0),g(y,tn(.16,.06,.2),c,.33,1.6,0,-.3),g(y,tn(.08,.1,.2),h,.3,1.58,0),g(y,tn(.3,.2,.34),o,-.3,1.1,0);for(let S of[-.2,.2])g(y,tn(.46,.09,.09),o,.2,1.3,S,-.5),g(y,tn(.4,.13,.13),o,-.1,.92,S*.9,.55),g(y,tn(.13,.4,.12),o,.02,.66,S*.9,.2),g(y,tn(.24,.1,.12),u,.02,.47,S*.9);return d.traverse(S=>{S.isMesh&&(S.castShadow=!1)}),{real:!1,root:d,pitchG:f,leanG:p,body:y,fork:v,wR:_,wF:M,blob:E0()}}Jn();var _a=["CHASE","RIDER","TRACKSIDE"],PS=0,Ao=1,Bd=2,Mr={i:-1,s:0,d:0},Ei=new B,bA=new Me,Wc=new Me,zd=new Me,b0=new Mn(0,0,0,"YZX"),T0=new Mn(0,0,0,"YZX"),Qn=new B,Ns=new B,LS=new B,Xc={f:0,u:0};function A0(n,t,e,i,s){let r=n.fenceCell,a=new Set,o=Math.floor(Math.min(t,i)/r),l=Math.floor(Math.max(t,i)/r),c=Math.floor(Math.min(e,s)/r),h=Math.floor(Math.max(e,s)/r),u=2,d=i-t,f=s-e;for(let p=o;p<=l;p++)for(let y=c;y<=h;y++){let g=n.fenceCells.get(p*100003+y);if(g)for(let m of g){if(a.has(m))continue;a.add(m);let _=n.fences[m],M=_.x1-_.x0,v=_.z1-_.z0,S=d*v-f*M;if(Math.abs(S)<1e-9)continue;let E=((_.x0-t)*v-(_.z0-e)*M)/S,x=((_.x0-t)*f-(_.z0-e)*d)/S;E>=0&&E<=1&&x>=0&&x<=1&&E<u&&(u=E)}}return u}function yr(n,t,e){return n.park?n.inside(t,e):(jn(n,t,e,Mr),Mr.i>=0&&Math.abs(Mr.d)<Fe)}function R0(n,t){let e=Math.max(t.y+.2,Math.min(t.y+1.7,n.y));return Math.hypot(n.x-t.x,n.y-e,n.z-t.z)}var qc=class{constructor(t,e,i=[]){this.cam=t,this.T=e,this.obstacles=i,this.rig=null,this.mode=0,this.pos=new B,this.look=new B,this.snap=!0,this.fov=62,this.th=0,this.pitch=0,this.side=null,this.sideS=0,this.minClear=1e9,this.lift=0,this.lastX=null,this.lastZ=null,this.glide=0,this.cuts=0,this.hp=0,this.time=0,this.riderOn=!1}cycle(){this.mode=(this.mode+1)%_a.length,this.snap=!0}get name(){return _a[this.mode]}update(t,e,i=[],s=null){let r=this.T;this.lastX!==null&&Math.hypot(t.x-this.lastX,t.z-this.lastZ)>3&&(this.glide=L.camRespawnGlide,this.mode!==PS&&(this.snap=!0)),this.lastX=t.x,this.lastZ=t.z,this.time+=e;let a=t.outside||!yr(r,t.x,t.z);if(this.mode===Ao&&t.crash<=0&&!a){this.rider(t,e,s,i);return}this.riderOn&&(this.riderOn=!1,this.pos.copy(this.cam.position),this.look.copy(this.cam.position).add(Ei.set(0,0,-6).applyQuaternion(this.cam.quaternion))),this.rig&&(this.rig.root.visible=!1),this.cam.near!==.1&&(this.cam.near=.1,this.cam.updateProjectionMatrix());let o=t.crash>0?t.crashTh:t.air?t.velTh:t.th;this.snap&&(this.th=o,this.pitch=0,this.lift=0);let l=o-this.th;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;this.th+=l*Math.min(1,e*4.5);let c=Math.max(-.35,Math.min(.35,(t.flip?0:t.pitch-(t.wheelie||0))*.3));this.pitch+=(c-this.pitch)*Math.min(1,e*(t.air?1.5:3.5));let h=Math.cos(this.th),u=-Math.sin(this.th),d=60+Math.min(12,t.v*.5),f=8;if(this.mode!==Bd){let p=this.mode===Ao,y=p?4.5:4.9,g=p?2.2:2,m=0;for(let v of i){let S=v.x-t.x,E=v.z-t.z,x=-(S*h+E*u),w=Math.abs(S*u-E*h);x>.5&&x<y+1.5&&w<1.6&&(m=Math.max(m,1-w/1.6))}this.lift+=(m*L.camPackLift-this.lift)*Math.min(1,e*3);let _=Math.cos(this.pitch),M=Math.sin(this.pitch);Qn.set(t.x-h*y*_,t.y+g+this.lift-y*M,t.z-u*y*_),Ns.set(t.x+h*7,t.y+.9+7*M*.5,t.z+u*7),p&&(Ns.set(t.x,t.y+.5,t.z),d=66,f=4)}else if(r.park){let p=Math.cos(t.air?t.velTh:t.th),y=-Math.sin(t.air?t.velTh:t.th),g=this.side?(this.side.x-t.x)*p+(this.side.z-t.z)*y:-99;(!this.side||g<-14||Math.hypot(this.side.x-t.x,this.side.z-t.z)>70)&&(this.pickParkSide(t,p,y),this.snap=!0),Qn.copy(this.side),Ns.set(t.x,t.y+.8,t.z),d=cr.clamp(2*Math.atan(6/Math.max(1,this.side.distanceTo(Ns)))*180/Math.PI,18,60),f=1e3}else{jn(r,t.x,t.z,Mr);let p=(Mr.i>=0?Mr.i:t.lastI)*r.ds,y=this.side?this.sideS-p:-1;y>r.total/2?y-=r.total:y<-r.total/2&&(y+=r.total),(!this.side||y<-12||y>60)&&(this.pickSide(p,t),this.snap=!0),Qn.copy(this.side),Ns.set(t.x,t.y+.8,t.z),d=cr.clamp(2*Math.atan(6/Math.max(1,this.side.distanceTo(Ns)))*180/Math.PI,18,60),f=1e3}if(this.mode!==Bd&&!a){let p=A0(r,t.x,t.z,Qn.x,Qn.z);if(p<=1){let y=Math.hypot(Qn.x-t.x,Qn.z-t.z)||1,g=Math.max(0,p-L.camFenceGap/y);Qn.x=t.x+(Qn.x-t.x)*g,Qn.z=t.z+(Qn.z-t.z)*g,Qn.y+=(1-g)*1.2}}this.snap&&(this.pos.copy(Qn),this.look.copy(Ns),this.fov=d,this.snap=!1,this.glide=0,this.cuts++),this.glide>0&&(this.glide-=e,f=Math.min(f,2.5)),this.pos.lerp(Qn,Math.min(1,1-Math.exp(-f*e))),this.look.lerp(Ns,1-Math.exp(-(this.glide>0?5:12)*e)),this.guard(t,i,this.mode===Bd,a),this.fov+=(d-this.fov)*(1-Math.exp(-3*e)),this.cam.position.copy(this.pos),this.cam.lookAt(this.look),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}guard(t,e,i,s=!1){let r=this.T,a=this.pos,o=()=>{if(i||s)return;let c=A0(r,t.x,t.z,a.x,a.z);if(c<=1){let h=Math.hypot(a.x-t.x,a.z-t.z)||1,u=Math.max(0,c-L.camFenceGap/h);a.x=t.x+(a.x-t.x)*u,a.z=t.z+(a.z-t.z)*u}};o();for(let c=0;c<2;c++)for(let h of e){let u=R0(a,h);if(u>=L.camRiderGap)continue;let d=Math.max(h.y+.2,Math.min(h.y+1.7,a.y)),f=a.x-h.x,p=a.z-h.z,y=Math.hypot(f,p)||1;f/=y,p/=y;let g=L.camRiderGap-u,m=Math.max(0,L.camRiderHard-u),_=Math.max(g*.35,m);a.x+=f*_*.6,a.z+=p*_*.6,a.y+=_*.9}for(let c of this.obstacles){let h=a.x-c.x,u=a.z-c.z,d=Math.hypot(h,u),f=c.r+.5;if(d<f&&a.y<c.top+.5&&(c.bot===void 0||a.y>c.bot-.5)){let p=(f-d)/(d||1);a.x+=h*p,a.z+=u*p}}o();let l=Nt(r,a.x,a.z)+L.camGroundClear-a.y;if(!i)for(let c=1;c<6;c++){let h=c/6,u=a.x+(t.x-a.x)*h,d=a.z+(t.z-a.z)*h,f=a.y+(t.y+1-a.y)*h,p=Nt(r,u,d)+.5;p>f&&(l=Math.max(l,(p-f)/(1-h)))}l>0&&(a.y+=l),yr(r,a.x,a.z)?(this.lastIn||(this.lastIn=new B),this.lastIn.copy(a)):this.lastIn&&a.copy(this.lastIn),this.minClear=Math.min(this.minClear,a.y-Nt(r,a.x,a.z))}pickParkSide(t,e,i){let s=this.T;for(let r of[30,24,36,18,42])for(let a of Math.random()<.5?[1,-1]:[-1,1]){let o=t.x+e*r-i*8*a,l=t.z+i*r+e*8*a;if(!(!s.inside(o,l)||!yr(s,o,l))&&!this.obstacles.some(c=>c.tree&&Math.hypot(o-c.x,l-c.z)<c.r+1.5)){this.side=new B(o,Nt(s,o,l)+3.2,l);return}}this.side=new B(t.x-e*8,Nt(s,t.x-e*8,t.z-i*8)+5,t.z-i*8)}pickSide(t,e){let i=this.T;for(let r of[32,26,38,20,44])for(let a of Math.random()<.5?[1,-1]:[-1,1]){let o=t+r,l=(Math.round(o/i.ds)%i.N+i.N)%i.N,c=i.ths[l],h=(Gn+.9)*a,u=i.xs[l]-Math.sin(c)*h,d=i.zs[l]-Math.cos(c)*h;if(!yr(i,u,d))continue;let f=Math.abs(Mr.i-l);if(f=Math.min(f,i.N-f),!(f*i.ds>6)){this.side=new B(u,Nt(i,u,d)+3.2,d),this.sideS=l*i.ds;return}}let s=(Math.round((t+30)/i.ds)%i.N+i.N)%i.N;this.side=new B(i.xs[s],Nt(i,i.xs[s],i.zs[s])+5,i.zs[s]),this.sideS=s*i.ds}rider(t,e,i,s=[]){let r=this.T,a=this.cam,o=t.lean||0,l=t.v||0,c=this.time,h=t.pitch*(t.flip?1:L.camRiderPitch);for((this.snap||!this.riderOn)&&(this.hp=h,this.cuts++,this.snap=!1);h-this.hp>Math.PI;)this.hp+=2*Math.PI;for(;this.hp-h>Math.PI;)this.hp-=2*Math.PI;this.hp+=(h-this.hp)*Math.min(1,e*(t.flip?14:L.camRiderPitchRate)),T0.set(-o,t.th,this.hp,"YZX"),Wc.setFromEuler(T0);let u=L.camRiderEye;Ei.set(u[0],u[1]-(t.comp||0)*.5,0).applyQuaternion(Wc);let d=Math.min(1,l/L.topSpeed),f=Math.min(1,Math.abs(t.compV||0)/2.5),p=L.camRiderShake*d+L.camRiderBump*f+(t.wobble>0?.01:0),y=(Math.sin(c*41)*.6+Math.sin(c*67+1.3)*.4)*p,g=(Math.sin(c*53+.7)*.6+Math.sin(c*89+2.1)*.4)*p,m=t.y+Ei.y+g*.4,_=t.x+Ei.x,M=t.z+Ei.z,v=0,S=0,E=0;(t.wheelie>0||t.flip)&&(Fc(t,Xc),v=Math.cos(t.th)*Xc.f,E=-Math.sin(t.th)*Xc.f,S=Xc.u,_+=v,m+=S,M+=E);for(let C of s){let R=R0(LS.set(_,m,M),C);if(R<L.camRiderBody){let N=_-C.x,b=M-C.z,D=Math.hypot(N,b)||1;N/=D,b/=D,_+=N*(L.camRiderBody-R),M+=b*(L.camRiderBody-R)}}if(!yr(r,_,M))for(let C=1;C<=8&&!yr(r,_,M);C++)_+=(t.x-_)*.35,M+=(t.z-M)*.35;this.lastIn||(this.lastIn=new B),yr(r,_,M)&&this.lastIn.set(_,m,M),m=Math.max(m,Nt(r,_,M)+L.camRiderClear),a.position.set(_,m,M);let w=(t.air?t.velTh:t.th)+o*L.camRiderBendLook+y;b0.set(-L.camRiderDown+this.hp+g,w-Math.PI/2,o*L.camRiderRoll+y*.5,"YZX"),a.quaternion.setFromEuler(b0);let P=L.camRiderFov+Math.min(L.camRiderFovSpeed,l*.4);this.riderOn||(this.fov=P,this.riderOn=!0),this.fov+=(P-this.fov)*(1-Math.exp(-4*e));let T=!1;if(Math.abs(a.fov-this.fov)>.01&&(a.fov=this.fov,T=!0),a.near!==.05&&(a.near=.05,T=!0),T&&a.updateProjectionMatrix(),this.pos.copy(a.position),Ei.set(0,0,-6).applyQuaternion(a.quaternion),this.look.copy(a.position).add(Ei),this.minClear=Math.min(this.minClear,m-Nt(r,_,M)),this.rig){let C=this.rig;C.root.visible=!0,zd.copy(a.quaternion).invert(),C.root.quaternion.copy(zd).multiply(Wc),Ei.set(L.camRiderEye[0],L.camRiderEye[1]-(t.comp||0)*.5,0).applyQuaternion(Wc),C.root.position.set(t.x+v+Ei.x-a.position.x,t.y+S+Ei.y-a.position.y,t.z+E+Ei.z-a.position.z).applyQuaternion(zd),C.pose(t,i,e)}}};Jn();var vr=25*Math.PI/180;function C0(n,t){let e=y0();if(!e||!t)return NS(n);let i=new Zt,s=S=>e.NEAR[S].at,r=new Zt;r.position.set(L.camRigAt[0],L.camRigAt[1],0),r.rotation.z=vr,i.add(r);let a=new Zt;r.add(a);let o=new Zt;o.rotation.z=-vr,a.add(o);let l=(S,E,x)=>{let w=new Bt(e.NEAR[S].geo,t);return w.position.copy(x),E.add(w),w};l("fork",o,new B);let c=new Zt;o.add(c),l("forkLow",c,new B);let h=new Zt;h.position.copy(s("wheelF")).sub(s("fork")),c.add(h),l("wheelF",h,new B);let u=e.ex,d=[];for(let[S,E]of[["armL",u.gloveL||[.348,1.124,-.36]],["armR",u.gloveR||[.348,1.124,.36]]]){let x=new B(L.camRigShoulder[0],L.camRigShoulder[1],L.camRigShoulder[2]*Math.sign(E[2])),w=new Zt;w.position.copy(x),i.add(w);let P=new B(...E).sub(s(S)),T=new Zt;T.quaternion.setFromUnitVectors(new B(1,0,0),P.clone().normalize()),w.add(T);let C=new Zt;T.add(C);let R=new Zt;R.quaternion.copy(T.quaternion).invert(),C.add(R),l(S,R,new B),d.push({pv:w,sc:C,restDir:P.clone().normalize(),restLen:P.length(),grip:new B(...E).sub(s("fork"))})}let f=new B(L.camRigAt[0],L.camRigAt[1],0),p=new Me,y=new Me,g=new Me,m=new Me,_=new B;g.setFromAxisAngle(new B(0,0,1),vr),m.setFromAxisAngle(new B(0,0,1),-vr);let M=new B(0,1,0),v=new B;return i.traverse(S=>{S.isMesh&&(S.frustumCulled=!1,S.renderOrder=5)}),i.visible=!1,{root:i,fork:a,wheel:h,hands:d,real:!0,pose(S){a.rotation.y=Math.max(-.5,Math.min(.5,S.steerVis||0)),p.copy(g).multiply(y.setFromAxisAngle(M,a.rotation.y)).multiply(m);for(let w of d){if(_.copy(w.grip).applyQuaternion(p).add(f),w===d[0]&&S.noHand>0){let T=S.noHand*S.noHand*(3-2*S.noHand);_.lerp(v.set(w.pv.position.x+.2,w.pv.position.y+.05,w.pv.position.z-.7),T)}_.sub(w.pv.position);let P=_.length();w.pv.quaternion.setFromUnitVectors(w.restDir,_.multiplyScalar(1/P)),w.sc.scale.x=P/w.restLen}h.rotation.z=-(S.wheelRot||0);let E=Math.max(-.04,Math.min(L.bikeTravel,(S.comp||0)*L.bikeTravelScale)),x=E/Math.cos(vr);c.position.set(-Math.sin(vr)*x,Math.cos(vr)*x,0)}}}function NS(n){let t=m=>new pe({color:m}),e=t(n),i=t(1908514),s=t(11844290),r=t(1381653),a=t(2500652),o=t(15856113),l=t(n),c=new Zt,h=(m,_,M,v,S,E)=>{let x=new Bt(_,M);return x.position.set(v,S,E),m.add(x),x},u=new Zt;u.position.set(.74,-.56,0),c.add(u);for(let m of[-1,1]){let _=h(u,new Ne(.013,.013,.4,8),s,-.02,.06,m*.2);_.rotation.x=Math.PI/2,_.rotation.y=m*.14}h(u,new Ae(.05,.05,.17),i,0,.1,0),h(u,new Ae(.07,.05,.16),i,.03,.03,0);let d=[];for(let m of[-1,1]){let _=h(u,new Ne(.02,.02,.12,8),i,-.05,.06,m*.36);_.rotation.x=Math.PI/2;let M=new Zt;M.position.set(-.05,.06,m*.35),u.add(M),h(M,new Ae(.08,.06,.1),a,0,.01,0),h(M,new Ae(.05,.03,.09),a,.055,-.01,0);let v=h(M,new Ae(.42,.06,.065),l,-.25,-.07,m*.05);v.rotation.z=.3,v.rotation.y=-m*.18,h(M,new Ae(.07,.07,.08),o,-.07,-.005,0),d.push(M)}let f=h(u,new Ae(.03,.2,.24),o,.1,-.16,0);f.rotation.z=.35;for(let m of[-1,1])h(u,new Ne(.026,.026,.95,8),s,.2,-.47,m*.1).rotation.z=.4,h(u,new Ne(.034,.034,.36,8),i,.33,-.8,m*.1).rotation.z=.4;h(u,new Ae(.5,.03,.15),e,.34,-.5,0).rotation.z=-.22;let p=new Zt;p.position.set(.5,-.98,0),u.add(p);let y=h(p,new Ne(.38,.38,.1,22),r,0,0,0);y.rotation.x=Math.PI/2;let g=h(p,new Ne(.28,.28,.105,18),s,0,0,0);return g.rotation.x=Math.PI/2,h(p,new Ae(.5,.03,.11),i,0,0,0),h(p,new Ae(.03,.5,.11),i,0,0,0),c.traverse(m=>{m.isMesh&&(m.frustumCulled=!1,m.renderOrder=5)}),c.visible=!1,{root:c,fork:u,wheel:p,hands:d,real:!1,pose(m){u.rotation.y=Math.max(-.5,Math.min(.5,m.steerVis||0)),p.rotation.z=-(m.wheelRot||0),u.position.y=-.5+(m.comp||0)*.25}}}var Yc=class{constructor(t){this.c=t,this.g=t?t.getContext("2d"):null,this.dots=[],this.dirty=!1,t&&(this.c.width=window.innerWidth,this.c.height=window.innerHeight)}update(t,e,i,s){if(s&&t&&t.crash<=0&&t.v>4){let r=Math.cos(t.th),a=-Math.sin(t.th),o=0;for(let l of e){let c=l.b;if(c.crash>0||c.v<5||c.air)continue;let h=c.x-t.x,u=c.z-t.z,d=h*r+u*a,f=Math.abs(h*a-u*r);d>.5&&d<16&&f<3.5&&(o+=(.3+(l.c&&l.c.throttle||0)*.7)*(1-d/16)*(1-f/3.5))}this.spawn(o*i*L.lensRoost,!1)}else this.dots.length&&!s&&(this.dots.length=0);this.draw(i)}splat(){this.spawn(L.lensCrash,!0)}spawn(t,e){if(this.c)for(;t>0&&this.dots.length<70&&!(t<1&&Math.random()>t);){t-=1;let i=this.c.width,s=this.c.height,r=Math.random()<(e?.4:.25);this.dots.push({x:i*(.06+Math.random()*.88),y:s*(.1+Math.random()*.8),r:(r?7+Math.random()*9:2.5+Math.random()*4)*s/720,life:(e?1.4:.4)+Math.random()*(r?1.4:.7),age:0,streak:Math.random()<.4?(Math.random()-.5)*30*s/720:0,shade:62+Math.random()*45})}}draw(t){let e=this.g;if(!e)return;if(!this.dots.length){this.dirty&&(e.clearRect(0,0,this.c.width,this.c.height),this.dirty=!1);return}let i=window.innerWidth,s=window.innerHeight;(this.c.width!==i||this.c.height!==s)&&(this.c.width=i,this.c.height=s),e.clearRect(0,0,i,s);for(let r=this.dots.length-1;r>=0;r--){let a=this.dots[r];if(a.age+=t,a.age>=a.life){this.dots.splice(r,1);continue}let o=Math.min(1,(1-a.age/a.life)*1.6)*.85;e.fillStyle=`rgba(${a.shade*1.05+20|0},${a.shade*.78+8|0},${a.shade*.55+4|0},${o.toFixed(3)})`,e.beginPath(),e.arc(a.x,a.y,a.r,0,6.283),e.fill(),a.streak&&(e.beginPath(),e.ellipse(a.x+a.streak*.5,a.y-Math.abs(a.streak)*.3,a.r*.5,Math.abs(a.streak)*.5+1,.6,0,6.283),e.fill())}this.dirty=!0}clear(){this.dots.length=0,this.draw(0)}};Jn();var I0=12345,Oe=()=>(I0=I0*1664525+1013904223>>>0)/4294967296,$c=class{constructor(t,e,i=200,s=null){this.n=e,this.i=0,this.ground=s,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.size0=new Float32Array(e),this.kind=new Float32Array(e);let r=new ne;this.aPos=new Qt(this.p,3),this.aA=new Qt(new Float32Array(e),1),this.aS=new Qt(new Float32Array(e),1),this.aK=new Qt(this.kind,1),r.setAttribute("position",this.aPos),r.setAttribute("alpha",this.aA),r.setAttribute("size",this.aS),r.setAttribute("kind",this.aK);let a=new $n({uniforms:{map:{value:n0()},color:{value:new ot(14734012)},clump:{value:new ot(7227948)},scale:{value:400},maxPx:{value:i}},vertexShader:"attribute float alpha; attribute float size; attribute float kind; varying float vA; varying float vK; uniform float scale; uniform float maxPx; void main(){ vA = alpha; vK = kind; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(size * scale / -mv.z, maxPx); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D map; uniform vec3 color; uniform vec3 clump; varying float vA; varying float vK; void main(){ vec4 t = texture2D(map, gl_PointCoord); float a = vK > 0.5 ? step(0.3, t.a) * vA : t.a * vA; vec3 c = vK > 0.5 ? clump : color * (0.92 + 0.12 * (1.0 - gl_PointCoord.y)); gl_FragColor = vec4(c, a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,fog:!1});this.pts=new tr(r,a),this.pts.frustumCulled=!1,this.pts.renderOrder=3,t.add(this.pts),this.maxPx0=i}setScale(t,e=1){this.pts.material.uniforms.scale.value=t*.55,this.pts.material.uniforms.maxPx.value=this.maxPx0*e}emit(t,e,i,s,r,a,o,l=.35,c=0){let h=this.i;this.i=(this.i+1)%this.n,this.p[h*3]=t,this.p[h*3+1]=e,this.p[h*3+2]=i,this.v[h*3]=s,this.v[h*3+1]=r,this.v[h*3+2]=a,this.life[h]=o,this.max[h]=o,this.size0[h]=l,this.kind[h]=c}fromBike(t,e,i,s=.5){if(t.air||t.crash>0&&t.v<1)return;let r=e?e.throttle:.5,a=e?Math.abs(e.steer||0):0,o=t.onDirt?1:.4,l=1+L.dustDryBoost*s,c=(t.crash>0?40:L.dustAmount*o*l*(5+t.v*1.6+r*16))*i,h=Math.floor(c)+(Oe()<c%1?1:0),u=Math.cos(t.th),d=-Math.sin(t.th),f=(.55+Math.min(1,t.v/20)*.55)*L.dustSize;for(;h-- >0;){let p=(Oe()-.5)*.5;this.emit(t.x-u*.9+d*p,t.y+.35,t.z-d*.9-u*p,-u*t.v*.3+(Oe()-.5)*1.8,.8+Oe()*1.4,-d*t.v*.3+(Oe()-.5)*1.8,1.3+Oe()*1.4,f*(.7+Oe()*.6),0)}if(t.onDirt&&t.crash<=0){let p=Math.min(1,Math.max(r*Math.max(0,1-t.v/14),a*Math.min(1,t.v/10)*r)),y=L.roostRate*p*i,g=Math.floor(y)+(Oe()<y%1?1:0),m=Math.sign(e?-(e.steer||0):0),_=-Math.sin(t.th),M=-Math.cos(t.th);for(;g-- >0;){let v=3+Oe()*4+t.v*.2,S=m*(1+Oe()*2.5);this.emit(t.x-u*.9,t.y+.2,t.z-d*.9,-u*v+_*S+(Oe()-.5),2+Oe()*3.5,-d*v+M*S+(Oe()-.5),.9+Oe()*.5,.05+Oe()*.06,1),Oe()<.5&&this.emit(t.x-u*1.1,t.y+.3,t.z-d*1.1,-u*v*.4+_*S*.5,.8+Oe(),-d*v*.4+M*S*.5,1.2+Oe(),f*1.1,0)}}}puff(t,e,i,s){let r=Math.round(s*L.dustPlume);for(let a=0;a<r;a++){let o=Oe()*6.283,l=1.5+Oe()*3.5;this.emit(t+Math.cos(o)*.4,e+.15,i+Math.sin(o)*.4,Math.cos(o)*l,.3+Oe()*1.4,Math.sin(o)*l,1.4+Oe()*1.4,(.8+Oe()*.8)*L.dustSize,0)}for(let a=0;a<s;a++){let o=Oe()*6.283,l=2+Oe()*3;this.emit(t,e+.2,i,Math.cos(o)*l,2+Oe()*3,Math.sin(o)*l,1,.06+Oe()*.08,1)}}update(t){let e=this.aA.array,i=this.aS.array,s=this.p,r=this.v;for(let a=0;a<this.n;a++){if(this.life[a]<=0){e[a]!==0&&(e[a]=0);continue}this.life[a]-=t;let o=Math.max(0,this.life[a]/this.max[a]);if(this.kind[a]>.5){if(r[a*3+1]-=14*t,r[a*3]*=1-t*.3,r[a*3+2]*=1-t*.3,s[a*3]+=r[a*3]*t,s[a*3+1]+=r[a*3+1]*t,s[a*3+2]+=r[a*3+2]*t,this.ground&&r[a*3+1]<0&&s[a*3+1]<this.ground(s[a*3],s[a*3+2])){this.life[a]=0,e[a]=0;continue}e[a]=Math.min(1,o*4),i[a]=this.size0[a]}else r[a*3]*=1-t*1.5,r[a*3+2]*=1-t*1.5,r[a*3+1]=r[a*3+1]*(1-t*1.2)+.2*t,s[a*3]+=r[a*3]*t,s[a*3+1]+=r[a*3+1]*t,s[a*3+2]+=r[a*3+2]*t,e[a]=.34*o*Math.min(1,(1-o)*7),i[a]=this.size0[a]*(1+(1-o)*4.5)}this.aPos.needsUpdate=!0,this.aA.needsUpdate=!0,this.aS.needsUpdate=!0,this.aK.needsUpdate=!0}};var Se={on:!1,thr:!1,brake:!1,steer:0,pitch:0,steerHeld:!1,scrub:!1,lean:!1,noHand:!1},kd=null;function N0(n){kd=n}function Co(){Se.on||(Se.on=!0,document.body.classList.add("touch"))}var Io=document.createElement("div");Io.id="touchCtl";Io.className="hidden";Io.innerHTML='<div id="tSteer"><div id="tBase"><span class="tLab">STEER &#9664; &#9654;<br><small>AIR: &#9650; NOSE DOWN &middot; &#9660; NOSE UP</small></span></div><div id="tKnob"></div></div><div id="tBrake"><span>BRAKE</span></div><div id="tThr"><span>THROTTLE</span></div><div id="tWheelie" class="tHold"><span>WHEELIE<small>LEAN BACK</small></span></div><div id="tNoHand" class="tHold"><span>NO-HANDER<small>IN THE AIR</small></span></div><button type="button" id="tPause" class="tBtn">PAUSE</button><button type="button" id="tCam" class="tBtn">CAMERA</button><button type="button" id="tPlaza" class="tBtn">PLAZA</button>';document.body.appendChild(Io);var Hd=document.createElement("div");Hd.id="rotateMsg";Hd.innerHTML='<div style="font-size:48px">&#x21bb;</div><div>Turn your phone sideways</div>';document.body.appendChild(Hd);var Ds=n=>document.getElementById(n),Vi=Ds("tSteer"),D0=Ds("tBase"),U0=Ds("tKnob");function Jc(n,t){let e=null;n.addEventListener("pointerdown",s=>{s.preventDefault(),Co(),e=s.pointerId,Se[t]=!0,n.classList.add("down");try{n.setPointerCapture(s.pointerId)}catch{}});let i=s=>{s.pointerId===e&&(e=null,Se[t]=!1,n.classList.remove("down"))};return n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),()=>{e=null,Se[t]=!1,n.classList.remove("down")}}var DS=Jc(Ds("tThr"),"thr"),US=Jc(Ds("tBrake"),"brake"),FS=Jc(Ds("tWheelie"),"lean"),OS=Jc(Ds("tNoHand"),"noHand"),Ro=null,Kc=0,Zc=0,P0=n=>{let t=Math.abs(n);return t<=6?0:Math.sign(n)*Math.min(1,(t-6)/64)};function F0(n,t){let e=Math.max(-70,Math.min(70,n)),i=Math.max(-70,Math.min(70,t));U0.style.transform=`translate(${Kc+e}px, ${Zc+i}px)`,D0.style.transform=`translate(${Kc}px, ${Zc}px)`}Vi.addEventListener("pointerdown",n=>{if(n.preventDefault(),Co(),Ro!==null)return;Ro=n.pointerId;let t=Vi.getBoundingClientRect();Kc=n.clientX-t.left,Zc=n.clientY-t.top,Se.steerHeld=!0,Se.steer=0,Se.pitch=0,Vi.classList.add("held"),F0(0,0);try{Vi.setPointerCapture(n.pointerId)}catch{}});Vi.addEventListener("pointermove",n=>{if(n.pointerId!==Ro)return;let t=Vi.getBoundingClientRect(),e=n.clientX-t.left-Kc,i=n.clientY-t.top-Zc;Se.steer=-P0(e),Se.pitch=-P0(i),F0(e,i)});function O0(){Ro=null,Se.steerHeld=!1,Se.steer=0,Se.pitch=0,Vi.classList.remove("held"),D0.style.transform="",U0.style.transform=""}var Gd=n=>{n.pointerId===Ro&&O0()};Vi.addEventListener("pointerup",Gd);Vi.addEventListener("pointercancel",Gd);Vi.addEventListener("lostpointercapture",Gd);var Vd=(n,t)=>Ds(n).addEventListener("click",e=>{e.preventDefault(),kd&&kd(t)});Vd("tPause","KeyP");Vd("tCam","KeyC");Vd("tPlaza","KeyR");var L0=null;function B0(n){let t=Se.on&&n;t!==L0&&(L0=t,Io.classList.toggle("hidden",!t)),t||(Se.thr&&DS(),Se.brake&&US(),Se.steerHeld&&O0(),Se.lean&&FS(),Se.noHand&&OS())}try{window.matchMedia("(pointer: coarse)").matches&&Co()}catch{}window.addEventListener("touchstart",Co,{capture:!0,passive:!0});window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Co()},{capture:!0,passive:!0});document.addEventListener("contextmenu",n=>{Se.on&&n.preventDefault()});document.addEventListener("gesturestart",n=>{Se.on&&n.preventDefault()});var Po=new Set,Vn=new Set,BS=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",n=>{BS.has(n.code)&&n.preventDefault(),n.repeat||Vn.add(n.code),Po.add(n.code)});window.addEventListener("keyup",n=>Po.delete(n.code));window.addEventListener("blur",()=>Po.clear());var Nn={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},k0=new Uint8Array(17),gs=new Uint8Array(17),Ze={active:!1,lx:0,ly:0,ry:0,rt:0,lt:0,used:!1};function zS(){Ze.active=!1;let n=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let i of n)if(i&&i.connected&&i.mapping==="standard"){t=i;break}if(k0.set(gs),gs.fill(0),!t){Ze.lx=Ze.ly=Ze.ry=Ze.rt=Ze.lt=0;return}Ze.active=!0,Ze.lx=t.axes[0]||0,Ze.ly=t.axes[1]||0,Ze.ry=t.axes[3]||0;let e=i=>t.buttons[i]?t.buttons[i].value:0;Ze.rt=e(Nn.RT)<.02?0:e(Nn.RT),Ze.lt=e(Nn.LT)<.02?0:e(Nn.LT);for(let i=0;i<17&&i<t.buttons.length;i++)gs[i]=t.buttons[i].pressed?1:0;(Ze.rt>.1||Math.abs(Ze.lx)>.2||gs.some(i=>i))&&(Ze.used=!0)}var Us=n=>gs[n]&&!k0[n],z0=null,$e={poll:zS,isDown:n=>Po.has(n),endFrame(){Vn.clear()},force(n){z0=n},forced:()=>z0,tap(n){Vn.add(n)},raw(n={}){let t=e=>Po.has(e);return n.keyThr=t("KeyW")?1:0,n.keyBrake=t("KeyS")?1:0,n.keySteer=(t("KeyA")||t("ArrowLeft")?1:0)-(t("KeyD")||t("ArrowRight")?1:0),n.keyPitch=(t("ArrowUp")||t("KeyE")?1:0)-(t("ArrowDown")||t("KeyQ")||t("ShiftLeft")||t("ShiftRight")||gs[Nn.LB]||Se.lean?1:0),n.noHand=t("KeyH")||!!gs[Nn.B]||Se.noHand,n.scrub=t("Space")||!!gs[Nn.A]||!!gs[Nn.RB]||Se.scrub,n.padThr=Ze.rt,n.padBrake=Ze.lt,n.padSteer=-Ze.lx,n.padPitch=Math.abs(Ze.ry)>Math.abs(Ze.ly)?-Ze.ry:-Ze.ly,Se.thr&&(n.keyThr=1),Se.brake&&(n.keyBrake=1),Se.steerHeld&&(n.padSteer=Se.steer,n.padPitch=Se.pitch),n},confirm:()=>Vn.has("Enter")||Vn.has("Space")||Us(Nn.A),camera:()=>Vn.has("KeyC")||Us(Nn.Y),restart:()=>Vn.has("KeyR")||Us(Nn.X),pause:()=>Vn.has("KeyP")||Vn.has("Escape")||Us(Nn.START),mute:()=>Vn.has("KeyN"),engine:()=>Vn.has("KeyV"),quality:()=>Vn.has("KeyG")||Us(Nn.BACK),freeRide:()=>Vn.has("KeyF")||Us(Nn.B),menu:()=>Vn.has("KeyM")||Us(Nn.B),meeting:()=>Vn.has("KeyM")||Us(Nn.X)};var jc=(n,t,e)=>Math.max(t,Math.min(e,n));function W0(){return{thr:0,brk:0,ks:0,kp:0,ps:0,pp:0,pt:0,pb:0}}function H0(n){let t=L.padDeadZone,e=Math.abs(n);return e<=t?0:Math.sign(n)*Math.min(1,(e-t)/(1-t))}function kS(n,t){let e=Math.abs(n);return Math.sign(n)*(e*(1-t)+e*e*e*t)}function G0(n,t,e,i,s){return t>n?Math.min(t,n+e/i):Math.max(t,n-e/s)}function V0(n,t,e,i,s){if(t!==0)return n!==0&&Math.sign(n)!==Math.sign(t)?jc(n+t*e/s,-1,1):jc(n+t*e/i,-1,1);let r=e/s;return Math.abs(n)<=r?0:n-Math.sign(n)*r}function X0(n,t,e,i={}){let s=L,r=Math.min(1,e/s.padSmooth);n.thr=G0(n.thr,t.keyThr||0,e,s.keyThrRampUp,s.keyThrRampDown),n.brk=G0(n.brk,t.keyBrake||0,e,s.keyBrakeRamp,.06);let a=(t.padThr||0)*(1-s.padThrExpo)+(t.padThr||0)**2*s.padThrExpo;n.pt+=(a-n.pt)*r,a===0&&n.pt<.003&&(n.pt=0),n.pb+=((t.padBrake||0)-n.pb)*r,!t.padBrake&&n.pb<.003&&(n.pb=0),i.throttle=Math.max(n.thr,n.pt),i.brake=Math.max(n.brk,n.pb),n.ks=V0(n.ks,t.keySteer||0,e,s.keySteerRamp,s.keySteerRelease);let o=kS(H0(jc(t.padSteer||0,-1,1)),s.padSteerExpo);n.ps+=(o-n.ps)*r,o===0&&Math.abs(n.ps)<.003&&(n.ps=0),i.steer=t.keySteer||n.ks?Math.sign(n.ks)*Math.abs(n.ks)**s.keySteerCurve:n.ps,n.kp=V0(n.kp,t.keyPitch||0,e,s.keyPitchRamp,s.keyPitchRamp*.7);let l=H0(jc(t.padPitch||0,-1,1));return n.pp+=(l-n.pp)*r,l===0&&Math.abs(n.pp)<.003&&(n.pp=0),i.pitch=t.keyPitch||n.kp?n.kp:n.pp,i.scrub=!!t.scrub,i.noHand=!!t.noHand,i}var Sr=(n,t=0,e=1)=>Math.max(t,Math.min(e,n));function q0(n){let t=n==="4T"?"4T":"2T";return{kind:t,idle:L.sndIdleRpm,shift:t==="4T"?L.sndShiftRpm4T:L.sndShiftRpm2T,limiter:t==="4T"?L.sndLimiter4T:L.sndLimiter2T,perRev:t==="4T"?120:60}}function Xd(n){let t=q0(n);return{spec:t,gear:0,rpm:t.idle,t:0,lastShift:-9,dip:0,blip:0,landDip:0,limPhase:0,limCut:!1,cut:0,load:0,overrun:0,slip:0,air:!1,airFrom:0,decel:0,lastV:0,limiting:!1,events:[],wasStopped:!0}}function qd(n,t){let e=q0(t);n.rpm=n.rpm/n.spec.shift*e.shift,n.spec=e}var Wd=(n,t,e)=>t/L.sndGearTops[e]*n.spec.shift;function Yd(n,t,e){let i=n.spec,s=L.sndGearTops,r=s.length,a=Sr(t.thr||0),o=Sr(t.brake||0),l=Math.max(0,t.v||0);n.t+=e,n.events.length=0,n.dip=Math.max(0,n.dip-e),n.blip=Math.max(0,n.blip-e),n.landDip=Math.max(0,n.landDip-e);let c,h=.03,u=a,d=0;if(n.slip=0,n.air&&!t.air&&!t.crashed&&(n.events.push({type:"land",k:Sr(t.landK??.5)}),n.landDip=.07),n.air=!!t.air,n.air||(n.airFrom=0),n.decel+=((n.lastV-l)/e-n.decel)*(1-Math.exp(-e/.15)),n.lastV=l,t.crashed||l<.3&&a<.05&&!t.air)c=i.idle*(1+.025*Math.sin(n.t*5.3)*Math.sin(n.t*2.1)),h=n.rpm>i.idle*1.5?.35:.15,u=.08,(t.crashed||l<.3)&&(n.gear=0),n.wasStopped=!0;else if(t.clutchIn)c=i.idle+(i.limiter*.82-i.idle)*a,h=c>n.rpm?.07:.22,n.gear=0,n.wasStopped=!0;else if(t.air){n.airFrom||(n.airFrom=n.rpm);let f=Math.min(i.limiter,n.airFrom*(1+L.sndAirRevGain*a));a>.1?c=n.rpm<f?Math.min(f,n.rpm+L.sndAirRevRate*a*e):Math.max(f,n.rpm-L.sndAirRevFall*e):c=Math.max(i.idle*1.4,n.rpm-L.sndAirRevFall*e),h=1e-4,u=a>.1?.55+.45*a:.05}else{if(n.t-n.lastShift>=L.sndShiftGap&&n.dip<=0&&n.blip<=0){let y=Wd(n,l,n.gear),g=i.shift*(L.sndPartShift+(1-L.sndPartShift)*Sr(a/.8)),m=i.shift*(o>.2||n.decel>L.sndSlowing?L.sndDownRpmBrake:L.sndDownRpm);a>.2&&n.gear<r-1&&y>=g?(n.events.push({type:"up",from:n.gear+1,to:n.gear+2,rpm:n.rpm}),n.gear++,n.lastShift=n.t,n.dip=L.sndDipTime):n.gear>0&&y<m&&Wd(n,l,n.gear-1)<i.shift*.95&&(n.events.push({type:"down",from:n.gear+1,to:n.gear,rpm:n.rpm}),n.gear--,n.lastShift=n.t,n.blip=L.sndBlipTime)}let p=Wd(n,l,n.gear);if(c=p,n.gear===0){let y=a>.05?i.idle+(L.sndClutchRpm-i.idle)*Math.min(1,a*1.3):i.idle*1.05;p<y&&(n.slip=Sr((y-p)/y)*(a>.05?1:0),c=y),n.wasStopped&&a>.5&&n.events.push({type:"launch"})}n.wasStopped=!1,c=Math.max(c,i.idle),h=n.slip>0?.06:.025,n.dip>0?(d=L.sndDipDepth,u=a*(1-L.sndDipDepth),h=L.sndDipTime*.35):n.blip>0&&(1-n.blip/L.sndBlipTime<.4?(c=p*(1+L.sndBlipSize),h=.02,u=Math.max(a,.85)):h=.04),n.landDip>0&&(d=Math.max(d,.45),h=.035)}if(n.limiting=!1,c>=i.limiter*.995&&a>.3&&!t.crashed){n.limiting=!0;let f=n.limPhase%1;n.limPhase+=L.sndLimiterRate*e,n.limCut=n.limPhase%1<.5,n.limCut&&f>=.5&&n.events.push({type:"limiter"}),c=n.limCut?i.limiter*(1-L.sndLimiterDrop):i.limiter,h=.01,n.limCut&&(d=1,u=0)}return c=Math.min(c,i.limiter),n.rpm+=(c-n.rpm)*(1-Math.exp(-e/h)),n.rpm=Sr(n.rpm,i.idle*.9,i.limiter),n.overrun=a<.15&&!t.crashed?Sr((n.rpm-.35*i.shift)/(.65*i.shift))*(1-a/.15)*(1+.5*o):0,n.cut+=(d-n.cut)*(1-Math.exp(-e/.006)),n.load+=(u-n.load)*(1-Math.exp(-e/.03)),n}var Dn=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Y0={"2T":{name:"TWO-STROKE",drive:2.6,f1:[1350,2.5,.45],f2:[2900,5,.55],dry:.95,lp:[1300,5200,2600],rasp:[2900,1.2,.7],lump:.75,level:.9},"4T":{name:"FOUR-STROKE 450",drive:3.2,f1:[430,2,.9],f2:[1150,3,.32],dry:.85,lp:[700,2600,1500],rasp:[1500,1,.28],lump:.35,level:1}};function HS(n,t){let s=new Float32Array(1024);for(let l=0;l<1024;l++){let c=l/1024;t==="2T"?s[l]=Math.exp(-c/.09)*Math.sin(2*Math.PI*c/.11)+(c>.45?-.45*Math.exp(-(c-.45)/.07)*Math.sin(2*Math.PI*(c-.45)/.09):0):s[l]=1.2*Math.exp(-c/.05)*Math.sin(2*Math.PI*c/.075)+(c>.5?.3*Math.exp(-(c-.5)/.05)*Math.sin(2*Math.PI*(c-.5)/.08):0)}let r=0;for(let l=0;l<1024;l++)r+=s[l]/1024;for(let l=0;l<1024;l++)s[l]-=r;let a=new Float32Array(97),o=new Float32Array(97);for(let l=1;l<=96;l++){let c=0,h=0;for(let u=0;u<1024;u++){let d=2*Math.PI*l*u/1024;c+=s[u]*Math.cos(d),h+=s[u]*Math.sin(d)}a[l]=c*2/1024,o[l]=h*2/1024}return n.createPeriodicWave(a,o)}function GS(n,t=7){let e=t>>>0,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=n.sampleRate,r=n.createBuffer(1,s*2,s),a=r.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=i()*2-1;let o=[];for(let u=0;u<6;u++){let d=u>=4,f=Math.round(s*(d?.09:.03+.02*i())),p=n.createBuffer(1,f,s),y=p.getChannelData(0),g=(d?260:700+1500*i())/s,m=d?.995:.985,_=2*m*Math.cos(2*Math.PI*g),M=0,v=0;for(let S=0;S<f;S++){let E=Math.exp(-S/(s*(d?.018:.006))),x=(i()*2-1)*E,w=x+_*M-m*m*v;v=M,M=w,y[S]=w*(1-m)*(d?2.4:3)}o.push(p)}let l=Math.round(s*.12),c=n.createBuffer(1,l,s),h=c.getChannelData(0);for(let u=0;u<l;u++){let d=u/s;h[u]=Math.sin(2*Math.PI*(75-120*d)*d)*Math.exp(-d/.025)*.8+(i()*2-1)*Math.exp(-d/.004)*.35}return{noise:r,pops:o,knock:c,rnd:i}}function Qc(n,t,e,i="2T",s=!1){let r={ctx:n,bank:t,kind:i,lite:s,nodes:[]},a=Y0[i]||Y0["2T"],o=u=>{let d=n.createGain();return d.gain.value=u,d},l=(u,d,f)=>{let p=n.createBiquadFilter();return p.type=u,p.frequency.value=d,p.Q.value=f,p};r.osc=n.createOscillator(),r.osc.setPeriodicWave(HS(n,i)),r.osc.frequency.value=30,r.lump=o(1),r.lfo=n.createOscillator(),r.lfo.type="square",r.lfoG=o(0),r.lfo.connect(r.lfoG),r.lfoG.connect(r.lump.gain),r.shaper=n.createWaveShaper();let c=new Float32Array(1024);for(let u=0;u<1024;u++){let d=u/512-1;c[u]=Math.tanh(d*a.drive)/Math.tanh(a.drive)}r.shaper.curve=c,r.pre=o(.7),r.osc.connect(r.pre),r.pre.connect(r.lump),r.lump.connect(r.shaper),r.noise=n.createBufferSource(),r.noise.buffer=t.noise,r.noise.loop=!0,r.raspBp=l("bandpass",a.rasp[0],a.rasp[1]),r.raspG=o(0),r.gate=n.createOscillator(),r.gate.type="sawtooth",r.gateG=o(0),r.gateSh=n.createWaveShaper();let h=new Float32Array(256);for(let u=0;u<256;u++){let d=u/128-1;h[u]=d>.35?((d-.35)/.65)**2:0}return r.gateSh.curve=h,r.gate.connect(r.gateSh),r.gateSh.connect(r.gateG),r.gateG.connect(r.raspG.gain),r.noise.connect(r.raspBp),r.raspBp.connect(r.raspG),r.raspG.connect(r.shaper),r.lp=l("lowpass",2e3,.9),r.shaper.connect(r.lp),r.sum=o(1),r.dry=o(a.dry),r.lp.connect(r.dry),r.dry.connect(r.sum),r.f1=l("bandpass",a.f1[0],a.f1[1]),r.f1g=o(a.f1[2]),r.lp.connect(r.f1),r.f1.connect(r.f1g),r.f1g.connect(r.sum),s||(r.f2=l("bandpass",a.f2[0],a.f2[1]),r.f2g=o(a.f2[2]),r.shaper.connect(r.f2),r.f2.connect(r.f2g),r.f2g.connect(r.sum)),r.amp=o(0),r.fx=o(1),r.sum.connect(r.amp),r.amp.connect(r.fx),r.air=l("lowpass",18e3,.7),r.out=o(1),r.pan=n.createStereoPanner?n.createStereoPanner():null,r.fx.connect(r.air),r.air.connect(r.out),r.pan?(r.out.connect(r.pan),r.pan.connect(e)):r.out.connect(e),r.osc.start(),r.lfo.start(),r.noise.start(),r.gate.start(),r.char=a,r.popAcc=0,r}function $0(n,t,e,i){let s=n.char,r=.012,a=Math.max(8,t.hz);n.osc.frequency.setTargetAtTime(a,e,r),n.gate.frequency.setTargetAtTime(a,e,r),n.lfo.frequency.setTargetAtTime(a*.5,e,r);let o=Dn(t.load),l=Dn(t.rf),c=Dn(t.slip||0);n.lfoG.gain.setTargetAtTime(s.lump*(1-o)*Dn(1-l*1.6)*.5,e,.05),n.lp.frequency.setTargetAtTime(Math.min(16e3,s.lp[0]+s.lp[1]*o+s.lp[2]*l+2200*c),e,.02),n.raspG.gain.setTargetAtTime(0,e,.02),n.gateG.gain.setTargetAtTime(s.rasp[2]*(.25+.75*o)*(.4+.6*l)+.5*c,e,.02);let h=t.level*s.level*(.3+.7*Math.pow(o,.7))*(.65+.35*l)*(1-Dn(t.cut));n.amp.gain.setTargetAtTime(h,e,t.cut>.5?.004:.012),n.pan&&n.pan.pan.setTargetAtTime(Dn(t.pan||0,-1,1),e,.03),n.out.gain.setTargetAtTime(t.out??1,e,.03),n.air.frequency.setTargetAtTime(t.airLp||18e3,e,.05);let u=L.sndOverrun*Dn(t.overrun||0)*22;for(n.popAcc+=u*i;n.popAcc>0&&n.bank.rnd()<n.popAcc;)n.popAcc-=1,$d(n,e+n.bank.rnd()*i,t.level*(t.out??1),n.bank.rnd()<.12);n.popAcc>1&&(n.popAcc=0)}function Kd(n,t,e,i,s=1){let r=n.ctx.createBufferSource();r.buffer=t,r.playbackRate.value=s;let a=n.ctx.createGain();a.gain.value=i,r.connect(a),a.connect(n.air),r.start(Math.max(e,n.ctx.currentTime)),r.onended=()=>{try{a.disconnect()}catch{}}}function $d(n,t,e,i=!1){let s=n.bank.pops,r=i?s[4+(n.bank.rnd()*2|0)]:s[n.bank.rnd()*4|0];Kd(n,r,t,e*(i?.9:.55)*(.6+.4*n.bank.rnd()),.85+.3*n.bank.rnd())}function K0(n,t,e){Kd(n,n.bank.knock,t,e*L.sndKnock*.6,1)}function Z0(n,t,e,i,s=1){t&&Kd(n,t,e,i,s)}function J0(n,t,e=0){let i=n.spec;return{hz:n.rpm/i.perRev*(1+e),rf:(n.rpm-i.idle)/(i.limiter-i.idle),load:n.load,cut:n.cut,overrun:n.overrun,slip:n.slip,level:t}}function j0(n,t,e,i,s){for(let r of t.events)r.type==="up"?(K0(n,e,i),s&&s.shift&&Z0(n,s.shift,e,i*L.sndSampleLevel,t.rpm/s.shiftRpm)):r.type==="down"?(K0(n,e,i*.7),$d(n,e+.05,i*.8,!1)):r.type==="limiter"&&n.bank.rnd()<.35?$d(n,e,i*.5,!1):r.type==="launch"&&s&&s.burst&&Z0(n,s.burst,e,i*L.sndSampleLevel,.9)}function VS(n,t,e){let i={ctx:n,bank:t},s=M=>{let v=n.createGain();return v.gain.value=M,v},r=(M,v,S)=>{let E=n.createBiquadFilter();return E.type=M,E.frequency.value=v,E.Q.value=S,E},a=(M=1)=>{let v=n.createBufferSource();return v.buffer=t.noise,v.loop=!0,v.playbackRate.value=M,v.start(),v};i.out=s(1),i.out.connect(e),i.windG=s(0);let o=r("lowpass",520,.6),l=r("bandpass",1300,.7),c=a(.93);c.connect(o),o.connect(i.windG),c.connect(l),l.connect(i.windG),i.windG.connect(i.out),i.windBp=l,i.dirtG=s(0);let h=r("bandpass",2600,.8),u=r("highpass",900,.7);a(1.07).connect(h),h.connect(u),u.connect(i.dirtG),i.dirtG.connect(i.out),i.crowdG=s(0);let f=r("bandpass",650,.7),p=r("lowpass",1800,.7);a(.61).connect(f),f.connect(p),p.connect(i.crowdG),i.crowdG.connect(i.out),i.whoopG=s(0);let g=r("lowpass",260,1.2),m=r("bandpass",1100,1.5),_=a(.77);return _.connect(g),g.connect(i.whoopG),_.connect(m),m.connect(i.whoopG),i.whoopG.connect(i.out),i}function Q0(n,t,e){let i=Dn(t.v/L.topSpeed,0,1.3);n.windG.gain.setTargetAtTime(L.sndWind*i*i*(t.wind||1),e,.1),n.windBp.frequency.setTargetAtTime(900+900*i,e,.2),n.dirtG.gain.setTargetAtTime(t.ground?L.sndDirt*Math.pow(i,1.5):0,e,t.ground?.05:.12),n.crowdG.gain.setTargetAtTime(L.sndCrowd*Dn(t.crowd||0),e,.4),n.whoopG.gain.setTargetAtTime(L.sndWhoops*Dn(t.susp||0),e,.02)}function WS(n,t,e){let i=n.ctx,s=i.createOscillator(),r=i.createGain(),a=i.createBufferSource(),o=i.createGain(),l=i.createBiquadFilter(),c=L.sndThump*(.35+.65*Dn(e));s.type="sine",s.frequency.setValueAtTime(95,t),s.frequency.exponentialRampToValueAtTime(38,t+.22),r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(c,t+.006),r.gain.exponentialRampToValueAtTime(5e-4,t+.3),s.connect(r),r.connect(n.out),s.start(t),s.stop(t+.32),a.buffer=n.bank.noise,l.type="lowpass",l.frequency.value=700+1200*Dn(e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(c*.5,t+.004),o.gain.exponentialRampToValueAtTime(5e-4,t+.16),a.connect(l),l.connect(o),o.connect(n.out),a.start(t,n.bank.rnd()),a.stop(t+.18)}var th=class{constructor(t,e,i="2T",s=null){this.ctx=t,this.kind=i,this.samples=s,this.bank=GS(t),this.bus=t.createGain(),this.bus.connect(e),this.voice=Qc(t,this.bank,this.bus,i,!1),this.pool=[];for(let r=0;r<L.sndOthersMax;r++)this.pool.push({v:Qc(t,this.bank,this.bus,i,!0),owner:null,idle:0});this.amb=VS(t,this.bank,this.bus),this.gb=Xd(i),this.others=new Map,this.lastL=null,this.lastVyG=0,this.chatter=0,this.wasAir=!1,this.cost=0}setKind(t){if(t===this.kind)return;this.kind=t,qd(this.gb,t);for(let s of this.others.values())qd(s.gb,t);let e=[this.voice,...this.pool.map(s=>s.v)];this.voice=Qc(this.ctx,this.bank,this.bus,t,!1);for(let s of this.pool)s.v=Qc(this.ctx,this.bank,this.bus,t,!0),s.owner=null;let i=this.ctx.currentTime;for(let s of e)s.amp.gain.setTargetAtTime(0,i,.02),setTimeout(()=>XS(s),300)}step(t,e,i){let s=typeof performance<"u"?performance.now():0,r=t.player,a=t.listener,o=t.run!==!1,l=this.gb;Yd(l,r,i);let c=o?L.sndEngineLevel*(a.riderCam?L.sndRiderCamEngine:1):0,h=J0(l,c,L.sndDetune[0]||0);h.out=1,h.pan=0,$0(this.voice,h,e,i),o&&j0(this.voice,l,e,c,this.samples),o&&this.wasAir&&!r.air&&!r.crashed&&WS(this.amb,e,r.landK??.5),this.wasAir=!!r.air;let u=Math.abs((r.vyG||0)-this.lastVyG)/Math.max(i,.001);this.lastVyG=r.vyG||0;let d=r.air?0:Dn(u/25+Math.abs(r.comp||0)*3);this.chatter+=(d-this.chatter)*(1-Math.exp(-i/.06)),Q0(this.amb,{v:o?r.v:0,ground:!r.air&&!r.crashed,susp:o?this.chatter:0,crowd:t.crowd||0,wind:a.riderCam?L.sndRiderCamWind:1},e);let f=this.lastL?{x:(a.x-this.lastL.x)/i,z:(a.z-this.lastL.z)/i}:{x:0,z:0};this.lastL={x:a.x,z:a.z};let p=[];for(let m of t.others||[]){let _=this.others.get(m.id);_||(_={gb:Xd(this.kind),d:null,dop:1},this.others.set(m.id,_)),Yd(_.gb,m,i);let M=m.x-a.x,v=(m.y||0)-(a.y||0),S=m.z-a.z,E=Math.hypot(M,v,S),x=_.d===null?0:(_.d-E)/i;_.d=E,_.dop+=(1+L.sndDoppler*Dn(x,-60,60)/343-_.dop)*(1-Math.exp(-i/.08)),_.pan=Dn((M*(a.rx||0)+S*(a.rz||0))/Math.max(E,1)*.85,-.85,.85),_.dist=E,_.o=m,E<L.sndOthersRange&&p.push([E,m.id,_])}p.sort((m,_)=>m[0]-_[0]);let y=p.slice(0,this.pool.length),g=new Set(y.map(m=>m[1]));for(let m of this.pool)m.owner!==null&&!g.has(m.owner)?(m.idle+=i,m.idle>.15&&(m.owner=null,m.idle=0)):m.idle=0;for(let m of y)if(!this.pool.some(_=>_.owner===m[1])){let _=this.pool.find(M=>M.owner===null);_&&(_.owner=m[1])}for(let m of this.pool){let _=m.owner!==null?this.others.get(m.owner):null;if(!_||!g.has(m.owner)||!o){m.v.amp.gain.setTargetAtTime(0,e,.04);continue}let M=_.dist,v=Dn((L.sndOthersRange-M)/30),S=L.sndOthersLevel*Math.min(1,6/(M+1))*v,E=J0(_.gb,L.sndEngineLevel,L.sndDetune[_.o.id]||0);E.hz*=_.dop,E.out=S,E.pan=_.pan,E.airLp=Math.max(1500,18e3*Math.exp(-M/35)),$0(m.v,E,e,i),M<25&&j0(m.v,_.gb,e,L.sndEngineLevel*S,null)}s&&(this.cost=performance.now()-s)}silence(t){for(let e of[this.voice,...this.pool.map(i=>i.v)])e.amp.gain.setTargetAtTime(0,t,.05);Q0(this.amb,{v:0,ground:!1,susp:0,crowd:0},t)}};function XS(n){for(let t of[n.osc,n.lfo,n.noise,n.gate])try{t.stop()}catch{}try{n.pan?n.pan.disconnect():n.out.disconnect()}catch{}}var tg=1,eg=0,Ke={quiet:/[?&]quiet=1/.test(location.search),muted:!1,ctx:null,mix:null,kind:L.sndEngine,costSum:0,costN:0,startT:0,start(){if(this.quiet)return;if(this.ctx){this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let t=this.ctx=new n;this.master=t.createGain(),this.master.gain.value=this.muted?0:.6;let e=t.createDynamicsCompressor();e.threshold.value=-6,e.knee.value=4,e.ratio.value=12,e.attack.value=.003,e.release.value=.15,this.master.connect(e),e.connect(t.destination),this.mix=new th(t,this.master,this.kind,null),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})},armUnlock(){if(this.quiet)return;let n=()=>this.start();for(let t of["pointerdown","pointerup","touchend","click","keydown"])window.addEventListener(t,n,!0)},setMuted(n){this.muted=n,this.master&&this.master.gain.setTargetAtTime(n?0:.6,this.ctx.currentTime,.03)},setKind(n){this.kind=n==="4T"?"4T":"2T",this.mix&&this.mix.setKind(this.kind)},update(n){if(!this.mix||this.ctx.state!=="running")return;let t=this.ctx.currentTime,e=Math.min(.1,Math.max(.001,n.dt));if(!n.run||!n.player){this.mix.silence(t);return}let i=n.state==="countdown",s=n.T,r=(p,y,g)=>{let m=p.b,_=p.c||{};return{id:g,v:m.v,thr:y,brake:_.brake||0,air:m.air,crashed:m.crash>0,clutchIn:i,landK:m.land==="CRASH"?1:Math.max(m.land==="ROUGH"?.7:.25,Math.min(1,(m.landVn||0)/L.crashImpact)),x:m.x,y:m.y,z:m.z,vyG:m.vyG||0,comp:m.comp||0}},a=n.camera.matrixWorld.elements,o=Math.hypot(a[0],a[2])||1;tg=a[0]/o,eg=a[2]/o;let l=r(n.player,i?n.thr:n.player.c?n.player.c.throttle:n.thr,0),c=n.others.map(p=>r(p,i?Math.max(0,Math.sin(n.time*2.3+p.k*1.7))*.8:p.c?p.c.throttle:0,p.k)),h=(n.player.b.prog%s.total+s.total)%s.total,u=Math.min(Math.abs(h-s.total),h,Math.abs(h-(s.total-25))),d=n.crowd!==void 0?n.crowd:i?1:Math.max(0,1-u/70)*.8,f=n.camera.position;this.mix.step({run:!0,player:l,others:c,listener:{x:f.x,y:f.y,z:f.z,rx:tg,rz:eg,riderCam:n.riderCam},crowd:d},t,e),this.costSum+=this.mix.cost,this.costN++}};var Lo=[{name:"LOW",dpr:1,trees:220,dust:600,crowd:120,tufts:250,bushes:60,dirtTex:256,wear:[32,1024],shadows:!1,clouds:!1,maxPuff:90},{name:"MEDIUM",dpr:1.5,trees:650,dust:1600,crowd:340,tufts:900,bushes:160,dirtTex:512,wear:[64,2048],shadows:!1,clouds:!0,maxPuff:180},{name:"HIGH",dpr:2,trees:1100,dust:2600,crowd:520,tufts:1600,bushes:260,dirtTex:512,wear:[64,2048],shadows:!0,clouds:!0,maxPuff:260}],Zd="mxmayhem.settings.v1",ng="mxproto.settings.v1";function qS(){try{let n=localStorage.getItem(ng);n!==null&&(localStorage.setItem(Zd,n),localStorage.removeItem(ng))}catch{}}function ig(n){qS();try{let t=JSON.parse(localStorage.getItem(Zd)||"{}");return{level:t.level==="intermediate"||t.level==="advanced"?t.level:"rookie",q:typeof t.q=="number"?t.q:n?0:1,muted:!!t.muted,cam:t.cam|0,engine:t.engine==="4T"||t.engine==="2T"?t.engine:null}}catch{return{level:"rookie",q:n?0:1,muted:!1,cam:0,engine:null}}}function Fs(n){try{localStorage.setItem(Zd,JSON.stringify(n))}catch{}}var Un=n=>n*Math.PI/180,ti=(n,t,e)=>Math.max(t,Math.min(e,n)),Er=(n,t,e)=>{let i=ti((e-n)/(t-n),0,1);return i*i*(3-2*i)};function sg(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var Wn={x0:-340,x1:340,z0:-290,z1:290,r:45},Fn=30,YS={x0:-380,z0:-330,nx:761,nz:661,G:1},$S=7,KS=[{x:-175,z:-165,h:7.5,r:55},{x:180,z:-175,h:6,r:60},{x:-215,z:150,h:5.5,r:55},{x:-40,z:-120,h:3.5,r:40},{x:60,z:125,h:4,r:40},{x:-110,z:60,h:3,r:35},{x:265,z:205,h:5,r:40}],pi={x:15,z:-235,r:48,depth:2.4},Wi=[[150,310],[152,270],[148,235],[128,212],[90,202],[45,198],[5,206],[-25,222]];function ZS(n,t){let e=1e9;for(let i=0;i<Wi.length-1;i++){let[s,r]=Wi[i],[a,o]=Wi[i+1],l=a-s,c=o-r,h=ti(((n-s)*l+(t-r)*c)/(l*l+c*c),0,1);e=Math.min(e,Math.hypot(n-s-l*h,t-r-c*h))}return e}function eh(n,t){let e=2.2*Math.sin(n*.011+.6)*Math.cos(t*.013-.4)+1.1*Math.sin(n*.027+t*.019+1.1)+.5*Math.sin(t*.05-n*.012);for(let r of KS)e+=r.h*Math.exp(-((n-r.x)**2+(t-r.z)**2)/(r.r*r.r));e-=10*Er(150,215,n)*(1-Er(70,125,Math.abs(t)));let i=Math.hypot(n-pi.x,t-pi.z);e-=pi.depth*(1-Er(pi.r-14,pi.r+8,i));let s=ZS(n,t);return e-=2.2*(1-Er(2.5,9,s)),e}var JS=[{id:1,name:"BEGINNER LINE",diff:"EASY",col:"#2fa84f",heading:240,hw:4,jw:6,blend:14,base:"nat",smooth:40,layout:[{t:"S",len:120,feats:[{k:"roller",at:14,n:3,H:.55,L:7,v:11},{k:"table",at:58,H:1.1,face:22,top:6,land:12,name:"small table",v:12},{k:"roller",at:96,n:2,H:.5,L:7,v:11}]},{t:"A",r:22,a:-180,bank:1.4},{t:"S",len:85,feats:[{k:"roller",at:25,n:3,H:.5,L:7,v:11}]}]},{id:2,name:"RHYTHM LANE",diff:"HARD",col:"#1d1d1f",heading:120,hw:6,jw:7,blend:14,base:"nat",smooth:60,layout:[{t:"S",len:240,feats:[{k:"double",at:40,name:"triple",H1:1.6,face:30,b1:3,gap:9,Hm:1.2,Lm:5,H2:1.6,up2:3,dn2:9,v:15.5},{k:"double",at:105,name:"double",H1:1.3,face:30,b1:2.5,gap:4,H2:1.3,up2:2.5,dn2:7,v:12.5},{k:"table",at:150,H:.9,face:24,top:3,land:5,name:"rhythm 1",v:11},{k:"table",at:164,H:.9,face:24,top:3,land:5,name:"rhythm 2",v:11},{k:"table",at:178,H:.9,face:24,top:3,land:5,name:"rhythm 3",v:11},{k:"table",at:192,H:.9,face:24,top:3,land:5,name:"rhythm 4",v:11}]}]},{id:3,name:"WHOOPS AND BERMS",diff:"MEDIUM",col:"#2a6fd6",heading:60,hw:5,jw:6,blend:14,base:"nat",smooth:40,layout:[{t:"S",len:95,feats:[{k:"whoops",at:28,n:12,gap:3.6,H:.45,name:"whoops",v:14}]},{t:"A",r:18,a:70,bank:1.6},{t:"A",r:18,a:-140,bank:1.6},{t:"S",len:30,feats:[]},{t:"A",r:16,a:120,bank:1.7},{t:"S",len:28,feats:[]},{t:"A",r:16,a:-150,bank:1.7},{t:"S",len:30,feats:[]}]},{id:4,name:"BIG TABLES",diff:"HARD",col:"#1d1d1f",heading:180,hw:5,jw:8.6,blend:14,base:"nat",smooth:60,layout:[{t:"S",len:270,feats:[{k:"table",at:50,H:2.5,face:27,top:13,land:18,name:"big table",v:17},{k:"step",at:130,H:2.2,face:30,plateau:32,down:16,name:"step-up",v:16.6},{k:"table",at:225,H:1.8,face:25,top:10,land:15,name:"medium table",v:15.8}]}]},{id:5,name:"BIG AIR",diff:"EXPERT",col:"#c8202a",heading:0,hw:9,jw:10,blend:40,base:"flat",layout:[{t:"S",len:270,feats:[{k:"kicker",at:95,H:4.2,face:31,deck:32,deckH:3.2,land:27,drop:11,name:"big kicker",v:20.4},{k:"table",at:215,H:2.6,face:30,top:6,land:14,name:"small kicker",v:12.5}]}]},{id:6,name:"CROSS-COUNTRY",diff:"MEDIUM",col:"#2a6fd6",heading:300,hw:2.4,jw:4,blend:10,base:"nat",smooth:8,layout:[{t:"S",len:35,feats:[]},{t:"A",r:40,a:30,bank:0},{t:"S",len:45,feats:[{k:"table",at:20,H:.8,face:26,top:.6,land:7,name:"log hop",v:12}]},{t:"A",r:35,a:-40,bank:0},{t:"S",len:40,feats:[]},{t:"A",r:30,a:70,bank:.6},{t:"S",len:60,feats:[{k:"table",at:28,H:1,face:26,top:.6,land:8,name:"rock lip",v:12.5}]},{t:"A",r:35,a:-100,bank:.6},{t:"S",len:10,feats:[]},{t:"A",r:35,a:-80,bank:0},{t:"S",len:80,feats:[{k:"table",at:12,H:.9,face:26,top:.6,land:8,name:"root jump",v:12}]}]}],Jd=n=>n<.3?n*n/.6:.15+(n-.3)*(.85/.7);function jS(n){return n.k==="table"?n.H/Math.tan(Un(n.face))+n.top+n.land:n.k==="step"?n.H/Math.tan(Un(n.face))+n.plateau+n.down:n.k==="whoops"?n.n*n.gap:n.k==="roller"?n.n*n.L:n.k==="double"?n.H1/Math.tan(Un(n.face))+n.b1+n.gap+n.up2+n.dn2:n.k==="kicker"?n.H/Math.tan(Un(n.face))+1.5+n.deck+n.deckH/Math.tan(Un(n.land)):0}function QS(n){return n.s0+(n.k==="double"?n.H1:n.H)/Math.tan(Un(n.face))}function tE(n,t){if(t<0)return 0;if(n.k==="table"){let e=n.H/Math.tan(Un(n.face));if(t<e)return n.H*Jd(t/e);if(t<e+n.top)return n.H;let i=t-e-n.top;if(i<n.land){let s=i/n.land;return n.H*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="step"){let e=n.H/Math.tan(Un(n.face));if(t<e){let s=t/e;return n.H*(s<.25?s*s/.5:.125+(s-.25)*(.875/.75))}if(t<e+n.plateau)return n.H;let i=t-e-n.plateau;if(i<n.down){let s=i/n.down;return n.H*(1-s*s*(3-2*s))}return 0}if(n.k==="whoops")return t>n.n*n.gap?0:n.H*.5*(1-Math.cos(t/n.gap*Math.PI*2));if(n.k==="roller")return t>n.n*n.L?0:n.H*.5*(1-Math.cos(t/n.L*Math.PI*2));if(n.k==="double"){let e=n.H1/Math.tan(Un(n.face));if(t<e)return n.H1*Jd(t/e);let i=t-e;if(i<n.b1){let s=i/n.b1;return n.H1*(1-s*s*(3-2*s))}if(i-=n.b1,i<n.gap){if(n.Hm){let s=(n.gap-n.Lm)/2;if(i>s&&i<s+n.Lm)return n.Hm*.5*(1-Math.cos((i-s)/n.Lm*Math.PI*2))}return 0}if(i-=n.gap,i<n.up2){let s=i/n.up2;return n.H2*s*s*(3-2*s)}if(i-=n.up2,i<n.dn2){let s=i/n.dn2;return n.H2*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="kicker"){let e=n.H/Math.tan(Un(n.face));if(t<e)return n.H*Jd(t/e);let i=t-e;if(i<1.5){let a=i/1.5;return n.H+(n.deckH-n.H)*a*a*(3-2*a)}if(i-=1.5,i<n.deck)return n.deckH;i-=n.deck;let s=Math.tan(Un(n.land)),r=n.deckH/s;return i<r?Math.max(0,i<2?n.deckH-s*i*i/4:n.deckH-s*(i-2/2)):0}return 0}function eE(n,t,e,i){if(n.t==="S")return{x:t+Math.cos(i)*n.len,z:e-Math.sin(i)*n.len,th:i};let s=Un(n.a),r=Math.sign(s),a=n.r,o=t+Math.cos(i+r*Math.PI/2)*a,l=e-Math.sin(i+r*Math.PI/2)*a,c=i+s;return{x:o+Math.cos(c-r*Math.PI/2)*a,z:l-Math.sin(c-r*Math.PI/2)*a,th:c}}function nE(n,t){let i=Un(n.heading),s={...n,xs:[],zs:[],ths:[],ks:[],bank:[],feats:[],segs:[]},r=Math.cos(i)*Fn,a=-Math.sin(i)*Fn,o=i,l=0;for(let d of n.layout){let f=d.t==="S"?d.len:Math.abs(Un(d.a))*d.r;if(s.segs.push({...d,s0:l,s1:l+f,x:r,z:a,th:o}),d.t==="S")for(let y of d.feats||[])s.feats.push({...y,s0:l+y.at,s1:l+y.at+jS(y)});let p=eE(d,r,a,o);r=p.x,a=p.z,o=p.th,l+=f}s.total=l;let c=Math.round(l/.5)+1;s.N=c,s.ds=l/(c-1);let h=0;for(let d=0;d<c;d++){let f=d*s.ds;for(;h<s.segs.length-1&&f>=s.segs[h].s1;)h++;let p=s.segs[h],y=f-p.s0,g,m,_,M=0;if(p.t==="S")g=p.x+Math.cos(p.th)*y,m=p.z-Math.sin(p.th)*y,_=p.th;else{let S=Math.sign(p.a);M=S/p.r;let E=p.x+Math.cos(p.th+S*Math.PI/2)*p.r,x=p.z-Math.sin(p.th+S*Math.PI/2)*p.r;_=p.th+M*y,g=E+Math.cos(_-S*Math.PI/2)*p.r,m=x-Math.sin(_-S*Math.PI/2)*p.r}s.xs.push(g),s.zs.push(m),s.ths.push(_),s.ks.push(M);let v=0;if(p.t==="A"&&p.bank){let S=y/(p.s1-p.s0);v=p.bank*Math.min(1,S/.35,(1-S)/.35)}s.bank.push(v*Math.sign(p.a||1))}let u=new Float64Array(c);if(n.base==="flat")u.fill(t);else{let d=s.xs.map((p,y)=>eh(p,s.zs[y])),f=Math.max(1,Math.round(n.smooth/2/s.ds));for(let p=0;p<3;p++){let y=new Array(c);for(let g=0;g<c;g++){let m=0,_=0;for(let M=Math.max(0,g-f);M<=Math.min(c-1,g+f);M++)m+=d[M],_++;y[g]=m/_}d=y}for(let p=0;p<c;p++){let y=Er(0,40,p*s.ds);u[p]=t*(1-y)+d[p]*y}}for(let d of s.feats)if(d.k==="kicker"){let f=Math.tan(Un(d.land)),p=6,y=0;for(let g=0;g<c;g++){let m=g*s.ds-d.s1;if(m>0){let _=f*ti((d.drop/f+p/2-m)/p,0,1);y=Math.min(d.drop,y+_*s.ds)}u[g]-=y}d.dropEnd=d.s1+d.drop/f+p/2}s.base=u;for(let d of s.feats)d.lip=QS(d),d.trail=s.id;return s}function iE(n,t,e){let i=t.k==="whoops"||t.k==="roller"?n.hw+1:n.jw;return ti((i+2.1-Math.abs(e))/2.1,0,1)}function sE(n,t,e){let i=t*n.ds,s=n.base[t];for(let a of n.feats)i>=a.s0-1&&i<=a.s1+1&&(s+=tE(a,i-a.s0)*iE(n,a,e));let r=n.bank[t];if(r!==0){let a=-Math.sign(r)*e;s+=Math.abs(r)*Math.max(0,Math.min(1.3,(a+n.hw*.6)/(n.hw*1.6)))**1.6}return s}function rg(){let n=eh(0,0),t=JS.map(M=>nE(M,n)),{x0:e,z0:i,nx:s,nz:r,G:a}=YS,o=s*r,l=new Float32Array(o).fill(1e9),c=new Int8Array(o).fill(-1),h=new Int32Array(o),u=new Float32Array(o);for(let M=0;M<t.length;M++){let v=t[M],S=Math.max(v.hw,v.jw)+2+v.blend+2;for(let E=0;E<v.N;E++){let x=v.xs[E],w=v.zs[E],P=-Math.sin(v.ths[E]),T=-Math.cos(v.ths[E]),C=Math.max(0,Math.floor((x-S-e)/a)),R=Math.min(s-1,Math.ceil((x+S-e)/a)),N=Math.max(0,Math.floor((w-S-i)/a)),b=Math.min(r-1,Math.ceil((w+S-i)/a));for(let D=N;D<=b;D++)for(let F=C;F<=R;F++){let O=e+F*a-x,V=i+D*a-w,G=O*O+V*V;if(G>S*S)continue;let Y=D*s+F;G<l[Y]&&(l[Y]=G,c[Y]=M,h[Y]=E,u[Y]=O*P+V*T)}}}let d=new Float32Array(o),f=new Uint8Array(o),p=new Uint8Array(o),y=new Uint8Array(o),g=sg(77);for(let M=0;M<r;M++)for(let v=0;v<s;v++){let S=M*s+v,E=e+v*a,x=i+M*a,w=eh(E,x),P=0;if(c[S]>=0){let R=t[c[S]],N=u[S],b=Math.abs(N),D=h[S],F=sE(R,D,N),O=Math.max(R.hw,R.jw)+2,V=Er(0,1,(b-O)/R.blend);w=F*(1-V)+w*V;let G=R.hw,Y=D*R.ds;for(let J of R.feats)Y>=J.s0-2&&Y<=(J.dropEnd||J.s1)+2&&J.k!=="whoops"&&J.k!=="roller"&&(G=Math.max(G,R.jw+.5));Y<6&&(G*=1),P=ti((G+.8+(g()-.5)*.9-b)/1.6,0,1),y[S]=Math.round(ti(Math.exp(-((N/(R.hw*.55))**2))*70+Math.exp(-(((b-R.hw*.55)/1.2)**2))*25,0,255)*P)}let T=Math.hypot(E,x),C=Er(Fn,Fn+16,T);w=n*(1-C)+w*C,P=Math.max(P,ti((Fn+2+(g()-.5)*2-T)/3,0,1)),d[S]=w,f[S]=Math.round(P*255)}let m=[];for(let M of t)for(let v of M.feats){if(v.k==="whoops"||v.k==="roller"||!(v.H>=1.5||v.H1>=1.2||v.k==="kicker"))continue;let S=rE(v);m.push({trail:M.id,s:S,f:v});let E=Math.round(S/M.ds),x=M.ths[E],w=-Math.sin(x),P=-Math.cos(x),T=Math.cos(x),C=-Math.sin(x),R=(v.k==="kicker"?M.hw+3:M.jw)-.5;for(let N=-R;N<=R;N+=.25)for(let b of[-.3,0,.3]){let D=M.xs[E]+w*N+T*b,F=M.zs[E]+P*N+C*b,O=Math.round((D-e)/a),V=Math.round((F-i)/a);O>=0&&V>=0&&O<s&&V<r&&Math.floor((N+R)/1.2)%2===0&&(p[V*s+O]=255)}}let _={park:!0,tri:!0,gx0:e,gz0:i,gnx:s,gnz:r,G:a,gh:d,gnear:new Int32Array(o).fill(-1),gside:u,dirt:f,paint:p,wear0:y,trails:t,H0:n,marks:m,N:1,ds:1,total:1,startS:0,feats:[],segs:[],bank:[0],xs:[0],zs:[0],ths:[0],ks:[0]};return _.outer=(M,v)=>eh(M,v),_.dirtAt=(M,v)=>{let S=Math.round((M-e)/a),E=Math.round((v-i)/a);return S<0||E<0||S>=s||E>=r?0:f[E*s+S]/255},_.trailAt=(M,v)=>{let S=Math.round((M-e)/a),E=Math.round((v-i)/a);if(S<0||E<0||S>=s||E>=r)return null;let x=E*s+S;return c[x]>=0&&Math.abs(u[x])<t[c[x]].jw+4?{tr:t[c[x]],i:h[x],d:u[x]}:null},_.inside=(M,v)=>jd(M,v,0),oE(_),lE(_),_.respawn=M=>cE(_,M),_}function rE(n){return n.k==="table"?n.lip+n.top+n.land*.45:n.k==="step"?n.lip+n.plateau*.4:n.k==="double"?n.lip+n.b1+n.gap+n.up2+n.dn2*.4:n.k==="kicker"?n.s1+(n.dropEnd-n.s1)*.35:n.s1}function aE(n=4){let{x0:t,x1:e,z0:i,z1:s,r}=Wn,a=[],o=[[e-r,i+r,-Math.PI/2],[e-r,s-r,0],[t+r,s-r,Math.PI/2],[t+r,i+r,Math.PI]],l=(h,u,d,f)=>{let p=Math.hypot(d-h,f-u),y=Math.max(1,Math.round(p/n));for(let g=0;g<y;g++)a.push([h+(d-h)*g/y,u+(f-u)*g/y])},c=(h,u,d)=>{let f=Math.max(2,Math.round(r*Math.PI/2/n));for(let p=0;p<f;p++){let y=d+Math.PI/2*p/f;a.push([h+Math.cos(y)*r,u+Math.sin(y)*r])}};return l(t+r,i,e-r,i),c(o[0][0],o[0][1],o[0][2]),l(e,i+r,e,s-r),c(o[1][0],o[1][1],o[1][2]),l(e-r,s,t+r,s),c(o[2][0],o[2][1],o[2][2]),l(t,s-r,t,i+r),c(o[3][0],o[3][1],o[3][2]),a}function jd(n,t,e=0){let{x0:i,x1:s,z0:r,z1:a,r:o}=Wn,l=ti(n,i+o,s-o),c=ti(t,r+o,a-o);return Math.hypot(n-l,t-c)<o-e}function oE(n){let t=aE(4),e=[];for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];e.push({x0:a[0],z0:a[1],x1:o[0],z1:o[1],side:1,s:r*4,top:qe+$S})}let i=4,s=new Map;e.forEach((r,a)=>{let o=Math.floor(Math.min(r.x0,r.x1)/i),l=Math.floor(Math.max(r.x0,r.x1)/i),c=Math.floor(Math.min(r.z0,r.z1)/i),h=Math.floor(Math.max(r.z0,r.z1)/i);for(let u=o;u<=l;u++)for(let d=c;d<=h;d++){let f=u*100003+d;s.has(f)||s.set(f,[]),s.get(f).push(a)}}),Object.assign(n,{fences:e,fenceGaps:[],fenceCells:s,fenceCell:i})}function lE(n){let t=sg(4242),e=[],i=(h,u,d)=>{if(!jd(h,u,6+d)||Math.hypot(h,u)<Fn+22+d||Math.hypot(h-pi.x,u-pi.z)<pi.r+6)return!1;for(let f of n.trails){let p=(f.id===6?f.hw+3.5:Math.max(f.hw,f.jw)+9+(f.id===5?10:0))+d;for(let y=0;y<f.N;y+=4)if((f.xs[y]-h)**2+(f.zs[y]-u)**2<p*p)return!1}return!e.some(f=>(f.x-h)**2+(f.z-u)**2<(f.R+d)**2*.5)},s=(h,u,d,f)=>{let p=(d?2.5:3)*f;return i(h,u,d?2.4*f:1.2)?(e.push({x:h,z:u,kind:d,s:f,R:p,ry:t()*6.283,y:0}),!0):!1},r=0;for(;e.length<300&&r++<3e4;){let h=t(),u,d,{x0:f,x1:p,z0:y,z1:g}=Wn,m=8+t()*42;h<.27?(u=f+8+t()*(p-f-16),d=y+m):h<.54?(u=f+8+t()*(p-f-16),d=g-m):h<.77?(d=y+8+t()*(g-y-16),u=f+m):(d=y+8+t()*(g-y-16),u=p-m),s(u,d,t()<.35?1:0,.8+t()*.6)}let a=n.trails.find(h=>h.id===6);r=0;let o=0;for(;o<180&&r++<2e4;){let h=Math.floor(t()*a.N),u=t()<.5?1:-1,d=(a.hw+4.5+t()*22)*u;if(h*a.ds<20)continue;let f=a.ths[h],p=a.xs[h]-Math.sin(f)*d,y=a.zs[h]-Math.cos(f)*d;s(p,y,t()<.15?1:0,.75+t()*.55)&&o++}for(r=0,o=0;o<40&&r++<8e3;){let h=(t()-.5)*620,u=(t()-.5)*520;s(h,u,t()<.3?1:0,.8+t()*.5)&&o++}for(let h of e)h.y=_o(n,h.x,h.z);n.trees=e,n.solids=e.map(h=>h.kind?{x:h.x,z:h.z,r:2.2*h.s,top:4.8*h.s}:{x:h.x,z:h.z,r:.32*h.s,top:5.2*h.s});let l=8,c=new Map;n.solids.forEach((h,u)=>{for(let d=Math.floor((h.x-h.r)/l);d<=Math.floor((h.x+h.r)/l);d++)for(let f=Math.floor((h.z-h.r)/l);f<=Math.floor((h.z+h.r)/l);f++){let p=d*100003+f;c.has(p)||c.set(p,[]),c.get(p).push(u)}}),n.solidHit=(h,u,d,f=.4)=>{let p=c.get(Math.floor(h/l)*100003+Math.floor(u/l));if(!p)return-1;for(let y of p){let g=n.solids[y];if((h-g.x)**2+(u-g.z)**2<(g.r+f)**2&&d<e[y].y+g.top)return y}return-1}}function cE(n,t){let e=t.x,i=t.z,s=t.crashTh;if(t.respawnCentre&&t.fenceK!==void 0&&n.fences[t.fenceK]){let r=n.fences[t.fenceK],a=r.x1-r.x0,o=r.z1-r.z0,l=Math.hypot(a,o)||1,c=-o/l,h=a/l,u=(r.x0+r.x1)/2,d=(r.z0+r.z1)/2;c*-u+h*-d<0&&(c=-c,h=-h),e=u+c*7,i=d+h*7,s=Math.atan2(-h,c)}else if(t.treeK!==void 0&&t.treeK>=0){let r=n.solids[t.treeK],a=t.x-r.x,o=t.z-r.z,l=Math.hypot(a,o)||1;a/=l,o/=l,e=r.x+a*(r.r+2.5),i=r.z+o*(r.r+2.5),s=Math.atan2(-o,a)}jd(e,i,4)||(e*=.9,i*=.9),t.x=e,t.z=i,t.th=s,t.velTh=s,t.y=_o(n,e,i),t.air=!1,t.vy=0,t.vyG=0,t.whip=0,t.inTape=!0,t.outside=!1,t.treeK=-1}function No(n,t){let e=n.trails[(t%n.trails.length+n.trails.length)%n.trails.length],i=Un(e.heading);return{x:Math.cos(i)*(Fn-16),z:-Math.sin(i)*(Fn-16),th:i,tr:e}}function Do(n,t,e,i,s){t.x=e,t.z=i,t.th=s,t.velTh=s,t.y=_o(n,e,i),t.air=!1,t.vy=0,t.vyG=0,t.v=0,t.whip=0,t.lean=0,t.pitch=0,t.inTape=!0,t.outside=!1,t.crash=0,t.wobble=0,t.ghost=0,t.treeK=-1,Zu(t)}function hE(n){let t=n.N,e=new Float32Array(t),i=L.topSpeed*1.02;for(let s=0;s<t;s++){let r=0;for(let o=-6;o<=6;o++)r=Math.max(r,Math.abs(n.ks[ti(s+o,0,t-1)]));let a=Math.abs(n.bank[s])>.3?1+L.bermGrip*.85:1;e[s]=r>0?Math.min(i,Math.sqrt(L.aiLatAcc*.85*a/r)):i}for(let s of n.feats){let r=s.s0-10,a=s.k==="whoops"||s.k==="roller"?s.s1:s.lip;for(let o=r;o<=a;o+=n.ds){let l=ti(Math.round(o/n.ds),0,t-1);e[l]=Math.min(e[l],s.v)}}for(let s=t-2;s>=0;s--)e[s]=Math.min(e[s],Math.sqrt(e[s+1]**2+2*L.aiBrake*n.ds));e[0]=Math.min(e[0],6);for(let s=1;s<t;s++)e[s]=Math.min(e[s],Math.sqrt(e[s-1]**2+2*L.aiAccel*1.4*n.ds));return n.vt=e,e}function ag(n,t,e={}){return t.vt||hE(t),{T:n,tr:t,i:0,onTrail:!1,vScale:e.vScale||1,fixedV:e.fixedV||null,done:!1}}function uE(n,t){let e=n.tr,i=n.i,s=1e18;for(let r=Math.max(0,n.i-20);r<Math.min(e.N,n.i+80);r++){let a=(e.xs[r]-t.x)**2+(e.zs[r]-t.z)**2;a<s&&(s=a,i=r)}return n.i=i,Math.sqrt(s)}function og(n,t,e){let i=n.tr,s={throttle:0,brake:0,steer:0,pitch:0,scrub:!1};if(t.crash>0)return s;let r,a,o;if(!n.onTrail){let h=Math.round(6/i.ds);r=i.xs[h],a=i.zs[h],o=7,(t.x-r)**2+(t.z-a)**2<25&&(n.onTrail=!0,n.i=h)}if(n.onTrail){uE(n,t),n.i>=i.N-3&&(n.done=!0);let h=Math.min(i.N-1,n.i+Math.round((4+t.v*.45)/i.ds));r=i.xs[h],a=i.zs[h],o=n.fixedV&&n.i*i.ds<n.fixedV.until?n.fixedV.v:i.vt[n.i]*n.vScale}if(t.air)return s;let c=Math.atan2(-(a-t.z),r-t.x)-t.th;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;return s.steer=ti(c*2.6,-1,1),t.v<o-.3?s.throttle=ti((o-t.v)*.8+.25,0,1):t.v>o+.4?s.brake=ti((t.v-o)*.35,0,1):s.throttle=.35,s}Jn();function ih(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var bn=n=>new ot(n),nh=128,Qd=class{constructor(t){this.T=t,this.W=t.gnx,this.H=t.gnz;let e=this.W*this.H;this.data=new Uint8Array(e*4),this.acc=new Float32Array(e);for(let i=0;i<e;i++){let s=t.gx0+i%this.W*t.G,r=t.gz0+Math.floor(i/this.W)*t.G,a=Math.hypot(s-pi.x,r-pi.z);this.data[i*4+1]=t.dirt[i],this.data[i*4+2]=t.paint[i],this.data[i*4+3]=Math.round(255*Math.max(0,Math.min(1,(pi.r-6-a)/10)))}this.tex=new Ri(this.data,this.W,this.H,Zn,vn),this.tex.magFilter=Ge,this.tex.minFilter=Ge,this.tex.generateMipmaps=!1,this.tex.colorSpace=Hn,this.last=null,this.upT=0,this.dirty=!1,this.rows=new Set,this.reset()}reset(){let{data:t,acc:e,T:i}=this;for(let s=0;s<e.length;s++)e[s]=i.wear0[s],t[s*4]=i.wear0[s];this.tex.needsUpdate=!0,this.last=null}stamp(t,e,i,s=1.2){let{T:r,W:a,H:o}=this,l=(t-r.gx0)/r.G,c=(e-r.gz0)/r.G,h=Math.ceil(s+1),u=Math.round(l),d=Math.round(c);for(let f=d-h;f<=d+h;f++){if(f<0||f>=o)continue;let p=1e9,y=-1;for(let g=u-h;g<=u+h;g++){if(g<0||g>=a)continue;let m=Math.exp(-((g-l)**2+(f-c)**2)/(s*s*.6));if(m<.03)continue;let _=f*a+g,M=Math.min(255,this.acc[_]+i*m);this.acc[_]=M,this.data[_*4]=M,p=Math.min(p,g),y=Math.max(y,g)}y>=0&&this.tex.addUpdateRange((f*a+p)*4,(y-p+1)*4)}this.dirty=!0}paint(t,e){if(!t||t.air||t.crash>0)this.last=null;else if(this.last){let i=Math.min(2,Math.hypot(t.x-this.last.x,t.z-this.last.z));i>.05&&(this.stamp(t.x,t.z,L.parkWearPerPass*i),this.last.x=t.x,this.last.z=t.z)}else this.last={x:t.x,z:t.z};this.upT+=e,this.dirty&&this.upT>=L.wearUpload&&(this.tex.needsUpdate=!0,this.dirty=!1,this.upT=0)}land(t){t&&this.stamp(t.x,t.z,L.wearLanding,2.2)}dryOf(t){return t&&t.onDirt?.6:.2}};function dE(n=256){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=ih(31);e.fillStyle="#d7c6a4",e.fillRect(0,0,n,n);for(let l=0;l<40;l++)e.fillStyle=i()<.5?"rgba(170,150,115,0.25)":"rgba(235,225,200,0.25)",e.beginPath(),e.arc(i()*n,i()*n,10+i()*40,0,7),e.fill();let s=7,r=[];for(let l=0;l<=s;l++)for(let c=0;c<=s;c++)r.push([(c+(c%s?(i()-.5)*.7:0))*n/s,(l+(l%s?(i()-.5)*.7:0))*n/s]);e.strokeStyle="rgba(95,78,55,0.75)",e.lineWidth=1.6;let a=(l,c)=>r[c*(s+1)+l];for(let l=0;l<=s;l++)for(let c=0;c<=s;c++)for(let[h,u]of[[1,0],[0,1]]){if(c+h>s||l+u>s)continue;let d=a(c,l),f=a(c+h,l+u);e.beginPath(),e.moveTo(d[0],d[1]),e.lineTo((d[0]+f[0])/2+(i()-.5)*6,(d[1]+f[1])/2+(i()-.5)*6),e.lineTo(f[0],f[1]),e.stroke()}let o=new Pn(t);return o.wrapS=o.wrapT=yn,o.colorSpace=Le,o.anisotropy=4,o}function fE(n,t,e){let i=new pe({vertexColors:!0,map:sd(e.name==="LOW"?128:256)}),s=nd(e.dirtTex||512,!1),r=id(e.dirtTex>=512?256:128),a=dE(e.name==="LOW"?128:256);return r.wrapS=yn,i.onBeforeCompile=o=>{o.uniforms.pkMask={value:t.tex},o.uniforms.pkDirt={value:s},o.uniforms.pkRut={value:r},o.uniforms.pkClay={value:a},o.uniforms.pkBox={value:new Te(n.gx0-n.G/2,n.gz0-n.G/2,1/(n.gnx*n.G),1/(n.gnz*n.G))},o.uniforms.wearDark={value:L.wearDark},o.uniforms.wearRut={value:L.wearRut},o.vertexShader=`varying vec2 vPk;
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
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.91, 0.86), mk.b * 0.75);`)},i.customProgramCacheKey=()=>"mx-park-ground-r7",i}function pE(n,t,e,i){let{gnx:s,gnz:r,gh:a,G:o}=t,l=[],c=new ot(5603124),h=new ot(8165957),u=new ot(10656350),d=new ot(4877102),f=new ot,p=ih(3);for(let y=0;y<r-1;y+=nh)for(let g=0;g<s-1;g+=nh){let m=Math.min(s-1,g+nh),_=Math.min(r-1,y+nh),M=m-g+1,v=_-y+1,S=new Float32Array(M*v*3),E=new Float32Array(M*v*3),x=new Float32Array(M*v*3),w=new Float32Array(M*v*2);for(let N=0;N<v;N++)for(let b=0;b<M;b++){let D=g+b,F=y+N,O=F*s+D,V=N*M+b,G=t.gx0+D*o,Y=t.gz0+F*o;S[V*3]=G,S[V*3+1]=a[O],S[V*3+2]=Y;let J=(a[F*s+Math.min(s-1,D+1)]-a[F*s+Math.max(0,D-1)])/((Math.min(s-1,D+1)-Math.max(0,D-1))*o),dt=(a[Math.min(r-1,F+1)*s+D]-a[Math.max(0,F-1)*s+D])/((Math.min(r-1,F+1)-Math.max(0,F-1))*o),It=Math.hypot(J,1,dt);E[V*3]=-J/It,E[V*3+1]=1/It,E[V*3+2]=-dt/It,w[V*2]=G/6,w[V*2+1]=Y/6;let K=.5+.5*Math.sin(G*.09+Math.sin(Y*.05)*2)*Math.cos(Y*.07);f.copy(c).lerp(h,K*.8+p()*.2);let ct=.5+.5*Math.sin(G*.05+1.3+Math.sin(Y*.031)*2.4)*Math.sin(Y*.043-.7+Math.cos(G*.02));f.lerp(u,Math.max(0,ct-.55)*1.6+p()*.05);let Mt=1e9;for(let Rt=0;Rt<Wi.length-1;Rt++){let[ut,it]=Wi[Rt],[Lt,ht]=Wi[Rt+1],bt=Lt-ut,mt=ht-it,wt=Math.max(0,Math.min(1,((G-ut)*bt+(Y-it)*mt)/(bt*bt+mt*mt)));Mt=Math.min(Mt,Math.hypot(G-ut-bt*wt,Y-it-mt*wt))}Mt<14&&f.lerp(d,(1-Mt/14)*.6),x[V*3]=f.r,x[V*3+1]=f.g,x[V*3+2]=f.b}let P=new(M*v>65535?Uint32Array:Uint16Array)((M-1)*(v-1)*6),T=0;for(let N=0;N<v-1;N++)for(let b=0;b<M-1;b++){let D=N*M+b,F=D+1,O=D+M,V=O+1;P[T++]=D,P[T++]=O,P[T++]=F,P[T++]=F,P[T++]=O,P[T++]=V}let C=new ne;C.setAttribute("position",new Qt(S,3)),C.setAttribute("normal",new Qt(E,3)),C.setAttribute("color",new Qt(x,3)),C.setAttribute("uv",new Qt(w,2)),C.setIndex(new Qt(P,1)),C.computeBoundingSphere(),C.computeBoundingBox();let R=new Bt(C,e);R.receiveShadow=!!i.shadows,R.matrixAutoUpdate=!1,n.add(R),l.push(R)}{let _=new Float32Array(59643),M=new Float32Array(19881*3),v=new Float32Array(19881*2),S=[],E=t.gx0+1,x=t.gx0+(s-1)*o-1,w=t.gz0+1,P=t.gz0+(r-1)*o-1;for(let R=0;R<141;R++)for(let N=0;N<141;N++){let b=(N-70)*10,D=(R-70)*10,F=R*141+N,O=b>E&&b<x&&D>w&&D<P,V=b>E+10&&b<x-10&&D>w+10&&D<P-10;_[F*3]=b,_[F*3+1]=V?-40:t.outer(b,D)-(O?.6:0),_[F*3+2]=D,v[F*2]=b/6,v[F*2+1]=D/6;let G=.5+.5*Math.sin(b*.09+Math.sin(D*.05)*2)*Math.cos(D*.07);if(f.copy(c).lerp(h,G*.8),M[F*3]=f.r,M[F*3+1]=f.g,M[F*3+2]=f.b,N<140&&R<140){let Y=F,J=F+1,dt=F+141,It=dt+1;S.push(Y,dt,J,J,dt,It)}}let T=new ne;T.setAttribute("position",new Qt(_,3)),T.setAttribute("color",new Qt(M,3)),T.setAttribute("uv",new Qt(v,2)),T.setIndex(S),T.computeVertexNormals(),n.add(new Bt(T,new pe({vertexColors:!0,map:e.map})));let C=new Bt(new wn(5e3,5e3),new pe({color:6523453}));C.rotation.x=-Math.PI/2,C.position.set(0,-12,0),n.add(C)}return l}function mE(n,t,e){let i=[],s=[],r=[],a=[],o=[],l=[],c=[],h=[],u=[],d=[[qe-.14,qe],[.42,.56]],f=0;t.fences.forEach((b,D)=>{let F=Nt(t,b.x0,b.z0),O=Nt(t,b.x1,b.z1),V=Math.hypot(b.x1-b.x0,b.z1-b.z0);for(let[J,dt]of d){let It=i.length/3;i.push(b.x0,F+J,b.z0,b.x0,F+dt,b.z0,b.x1,O+J,b.z1,b.x1,O+dt,b.z1),s.push(It,It+1,It+2,It+1,It+3,It+2)}r.push([b.x0,F+qe/2,b.z0]);let G=a.length/3;a.push(b.x0,F+qe,b.z0,b.x0,F+b.top,b.z0,b.x1,O+qe,b.z1,b.x1,O+b.top,b.z1),o.push(f,qe,f,b.top,f+V,qe,f+V,b.top),l.push(G,G+1,G+2,G+1,G+3,G+2);let Y=c.length/3;c.push(b.x0,F+b.top-.1,b.z0,b.x0,F+b.top,b.z0,b.x1,O+b.top-.1,b.z1,b.x1,O+b.top,b.z1),h.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2),D%2===0&&u.push([b.x0,F,b.z0,b.top]),f+=V});let p=new ne;p.setAttribute("position",new Ht(i,3)),p.setIndex(s),p.computeVertexNormals(),e.fence=new Bt(p,new pe({color:11569754,side:ve})),n.add(e.fence);let y=new $t,g=new Qe(new Ae(.12,qe,.12),new pe({color:7164470}),r.length);r.forEach((b,D)=>{y.makeTranslation(b[0],b[1],b[2]),g.setMatrixAt(D,y)}),n.add(g);let m=new ne;m.setAttribute("position",new Ht(a,3)),m.setAttribute("uv",new Ht(o,2)),m.setIndex(l),e.net=new Bt(m,new Xe({map:rd(),transparent:!0,depthWrite:!1,side:ve,fog:!0})),e.net.renderOrder=2,n.add(e.net);let _=new ne;_.setAttribute("position",new Ht(c,3)),_.setIndex(h),n.add(new Bt(_,new Xe({color:2764081,side:ve})));let M=new Qe(new Ne(.05,.06,1,6),new pe({color:10133928}),u.length),v=new B,S=new Me,E=new B;u.forEach((b,D)=>{E.set(b[0],b[1]+b[3]/2,b[2]),v.set(1,b[3],1),y.compose(E,S,v),M.setMatrixAt(D,y)}),n.add(M);let x=[],w=[],P=[],T=4.8,C=mr.length,R=0;t.fences.forEach(b=>{let D=Math.hypot(b.x1-b.x0,b.z1-b.z0),F=(b.x0+b.x1)/2,O=(b.z0+b.z1)/2,V=-(b.z1-b.z0)/D,G=(b.x1-b.x0)/D;V*-F+G*-O<0&&(V=-V,G=-G);let Y=Math.floor(R/T);if(R+=D,(Y*2654435761>>>0)%100>55)return;let J=Math.floor(Y/3)%C,dt=V*.08,It=G*.08,K=b.x0+dt,ct=b.z0+It,Mt=b.x1+dt,Rt=b.z1+It,ut=Nt(t,b.x0,b.z0),it=Nt(t,b.x1,b.z1),Lt=(Mt-K)*G+(Rt-ct)*-V<0,ht=1-(J+1)/C,bt=1-J/C,mt=Lt?1:0,wt=Lt?0:1,Xt=x.length/3;x.push(K,ut+.12,ct,K,ut+1.04,ct,Mt,it+.12,Rt,Mt,it+1.04,Rt),w.push(mt,ht,mt,bt,wt,ht,wt,bt),P.push(Xt,Xt+2,Xt+1,Xt+1,Xt+2,Xt+3)});let N=new ne;N.setAttribute("position",new Ht(x,3)),N.setAttribute("uv",new Ht(w,2)),N.setIndex(P),N.computeVertexNormals(),n.add(new Bt(N,new pe({map:td(),side:ve}))),e.counts.bannerQuads=P.length/6}var gE={EASY:["#2fa84f","circle"],MEDIUM:["#2a6fd6","square"],HARD:["#111111","diamond"],EXPERT:["#111111","double"]};function xE(n){let i=document.createElement("canvas");i.width=512,i.height=256*n.length;let s=i.getContext("2d"),r=ih(9);n.forEach((o,l)=>{let c=l*256;for(let g=0;g<4;g++){let m=c+g*256/4;s.fillStyle=["#8a5a32","#7d5230","#93623a","#85582f"][g],s.fillRect(0,m,512,256/4);for(let _=0;_<26;_++){s.strokeStyle=`rgba(${r()<.5?"60,36,18":"170,120,80"},0.35)`,s.lineWidth=1+r()*1.5,s.beginPath();let M=m+4+r()*(256/4-8);s.moveTo(0,M),s.bezierCurveTo(512*.3,M+(r()-.5)*6,512*.7,M+(r()-.5)*6,512,M+(r()-.5)*4),s.stroke()}s.fillStyle="rgba(30,18,8,0.55)",s.fillRect(0,m,512,3)}s.fillStyle="rgba(40,40,40,0.8)";for(let g of[18,494])for(let m=0;m<4;m++)s.beginPath(),s.arc(g,c+m*256/4+256/8,5,0,7),s.fill();let[h,u]=gE[o.diff],d=78,f=c+128;s.fillStyle="#f4efe2",s.beginPath(),s.arc(d,f,52,0,7),s.fill(),s.fillStyle=h;let p=(g,m)=>{s.beginPath(),s.moveTo(g,f-m),s.lineTo(g+m,f),s.lineTo(g,f+m),s.lineTo(g-m,f),s.closePath(),s.fill()};u==="circle"?(s.beginPath(),s.arc(d,f,32,0,7),s.fill()):u==="square"?s.fillRect(d-28,f-28,56,56):u==="diamond"?p(d,36):(p(d-18,24),p(d+18,24)),s.fillStyle="#f6ead0",s.textAlign="left",s.textBaseline="middle",s.font="bold 30px Helvetica Neue, Arial, sans-serif",s.fillText(`TRAIL ${o.id}`,150,c+52);let y=54;for(s.font=`900 ${y}px Helvetica Neue, Arial, sans-serif`;s.measureText(o.name).width>340&&y>24;)y-=2,s.font=`900 ${y}px Helvetica Neue, Arial, sans-serif`;s.fillText(o.name,150,c+122),s.font="bold 34px Helvetica Neue, Arial, sans-serif",s.fillStyle=o.diff==="EASY"?"#9cf0a8":o.diff==="MEDIUM"?"#a9cbff":"#ffd27a",s.fillText(o.diff,150,c+196)});let a=new Pn(i);return a.colorSpace=Le,a.anisotropy=8,a}function _E(n,t,e){let i=new di,s=[],r=[],a=[],o=[],l=xE(t.trails),c=t.trails.length,h=new Ae(1,1,1);for(let p of t.trails){let y=Math.round(5/p.ds),g=p.ths[y],m=-Math.sin(g),_=-Math.cos(g),M=-(Math.max(p.hw,p.jw)+3.2),v=p.xs[y]+m*M,S=p.zs[y]+_*M,E=Nt(t,v,S),x=Math.cos(g),w=-Math.sin(g),P=2.4,T=1.2,C=E+2.6;for(let dt of[-1,1]){let It=v+m*dt*(P/2-.15),K=S+_*dt*(P/2-.15);i.add(h,Gt(It,E+1.3,K,g,.14,2.6,.14),bn(5978656)),e.camObstacles.push({x:It,z:K,r:.12,top:E+2.7})}i.add(h,Gt(v+x*.03,C+.06,S+w*.03,g,.2,.12,P+.3),bn(4861720));let R=s.length/3,N=-x*.09,b=-w*.09,D=p.id-1,F=1-(D+1)/c,O=1-D/c,V=v-m*(-P/2)+N,G=S-_*(-P/2)+b,Y=v-m*(P/2)+N,J=S-_*(P/2)+b;s.push(V,C-T,G,V,C,G,Y,C-T,J,Y,C,J),r.push(0,F,0,O,1,F,1,O);for(let dt=0;dt<4;dt++)a.push(-x,0,-w);o.push(R,R+2,R+1,R+1,R+2,R+3),p.sign={x:v,z:S,y:C-T/2,th:g}}let u=new Bt(i.build(),new pe({vertexColors:!0}));n.add(u);let d=new ne;d.setAttribute("position",new Ht(s,3)),d.setAttribute("uv",new Ht(r,2)),d.setAttribute("normal",new Ht(a,3)),d.setIndex(o);let f=new Bt(d,new pe({map:l,side:ve}));n.add(f),e.signs=f}function lg(n,t,e){let i={counts:{},camObstacles:[],park:!0},s=e.name==="LOW";i.sky=zc(n,t,e,{ringScale:1.28,dome:900,fogNear:s?90:L.fogNear,fogFar:s?300:L.fogFar}),n.add(new nr(15265520,9073492,1.2));let r=new cs(16772300,3.1);if(r.position.copy(i.sky.sun).multiplyScalar(150),n.add(r),n.add(r.target),i.sunLight=r,e.shadows){r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let M=r.shadow.camera;M.left=-38,M.right=38,M.top=38,M.bottom=-38,M.near=20,M.far=320,r.shadow.bias=-6e-4,r.shadow.normalBias=.03}i.wear=new Qd(t);let a=fE(t,i.wear,e);i.tiles=pE(n,t,a,e),i.ground=i.tiles,i.groundMat=a,mE(n,t,i),_E(n,t,i);let o=ih(2027),l=new ot;{let M=Qu(),v=pr();for(let S of[0,1]){let E=t.trees.filter(w=>w.kind===S),x=new Qe(S?M.pine:M.gum,v,E.length);E.forEach((w,P)=>{x.setMatrixAt(P,Gt(w.x,w.y-.3,w.z,w.ry,w.s,w.s,w.s)),x.setColorAt(P,l.setRGB(.82+P*37%30/100,.86+P*53%26/100,.8+P*29%24/100))}),x.computeBoundingSphere(),x.castShadow=!!e.shadows,n.add(x)}i.counts.trees=t.trees.length;for(let S of t.trees)S.kind?i.camObstacles.push({x:S.x,z:S.z,r:2.5*S.s,top:S.y+8.6*S.s,tree:!0}):(i.camObstacles.push({x:S.x,z:S.z,r:.35*S.s,top:S.y+6*S.s,tree:!0}),i.camObstacles.push({x:S.x,z:S.z,r:2.6*S.s,bot:S.y+4.6*S.s,top:S.y+9*S.s,tree:!0}))}let c=new di,h=new Ae(1,1,1),u=new Ne(1,1,1,10),d=new Rs(1,1,4),f=[],p=(M,v,S,E)=>i.camObstacles.push({x:M,z:v,r:S,top:E});for(let[M,v]of[[30,"tent"],[90,"vans"],[150,"tent"],[210,"loos"],[270,"tent"],[330,"flags"]]){let S=M*Math.PI/180,E=Fn+12,x=Math.cos(S)*E,w=-Math.sin(S)*E,P=Nt(t,x,w),T=S+Math.PI/2;if(v==="tent")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*4,N=w-Math.sin(T)*C*4,b=Nt(t,R,N);for(let[D,F]of[[-1,-1],[1,-1],[-1,1],[1,1]])c.add(h,Gt(R+D*1.4,b+1.1,N+F*1.4,0,.07,2.2,.07),bn(13619151));c.add(d,Gt(R,b+2.6,N,Math.PI/4,2.2,1,2.2),bn([11740702,1851284,15764004][C+1])),p(R,N,2.3,b+3.2)}else if(v==="vans")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*3.2,N=w-Math.sin(T)*C*3.2,b=Nt(t,R,N),D=S;c.add(h,Gt(R,b+1.15,N,D,2,1.9,4.2),bn([15921906,2306639,11740702][C+1])),c.add(h,Gt(R+Math.cos(S)*2.4,b+.85,N-Math.sin(S)*2.4,D,1.9,1.3,1.2),bn([15921906,2306639,11740702][C+1])),p(R,N,2.4,b+2.2),p(R+Math.cos(S)*2.4,N-Math.sin(S)*2.4,1.3,b+1.6)}else if(v==="loos")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*1.4,N=w-Math.sin(T)*C*1.4,b=Nt(t,R,N);c.add(h,Gt(R,b+1.15,N,S,1.2,2.3,1.2),bn(C%2?3108277:3836490)),c.add(h,Gt(R,b+2.35,N,S,1.3,.12,1.3),bn(15658734)),p(R,N,.9,b+2.5)}else for(let C=-2;C<=2;C++){let R=x+Math.cos(T)*C*3,N=w-Math.sin(T)*C*3,b=Nt(t,R,N);c.add(u,Gt(R,b+3.5,N,0,.05,7,.05),bn(14211288)),f.push({x:R,y:b+6.9,z:N,th:T,k:f.length}),p(R,N,.1,b+7.5)}}for(let M of t.marks){let v=t.trails.find(T=>T.id===M.trail),S=Math.round(M.s/v.ds),E=v.ths[S],x=-Math.sin(E),w=-Math.cos(E),P=(M.f.k==="kicker"?v.hw+3:v.jw)+1.4;for(let T of[1,-1]){let C=v.xs[S]+x*P*T,R=v.zs[S]+w*P*T,N=Nt(t,C,R);c.add(u,Gt(C,N+.8,R,0,.025,1.6,.025),bn(15658734)),f.push({x:C,y:N+1.6,z:R,th:E,k:f.length,small:!0}),p(C,R,.08,N+1.8)}}let y=new Bt(c.build(),new pe({vertexColors:!0}));y.castShadow=y.receiveShadow=!!e.shadows,n.add(y);let g=new di,m=[14820122,16172101,1851284,15921906,1862458,15764004];for(let M of f){let v=M.small?.5:1,S=new wn(1.5*v,.95*v,6,1);S.translate(.75*v,-.48*v,0);let E=M.th+Math.PI/2+M.k%2*.3,x=Math.sin(E),w=Math.cos(E);g.add(S,Gt(M.x,M.y,M.z,E),bn(M.small?15764004:m[M.k%m.length]),0,{fx:(P,T,C,R)=>[S.attributes.position.array[(S.index?S.index.array[R]:R)*3]/(1.5*v)],fn:()=>[x,0,w],ph:()=>[M.k*1.7]})}let _=pr({side:ve},{key:"flag",pars:`attribute float fx; attribute vec3 fn; attribute float ph;
`,body:`transformed += fn * sin(time * 7.0 + fx * 5.0 + ph) * 0.16 * fx * ${L.flagWave.toFixed(3)};
transformed.y -= fx * fx * 0.08;`});n.add(new Bt(g.build(),_)),i.time=[_];{let M=new di,v=new Ae(1,1,1);M.add(v,Gt(0,.42,0,0,.34,.84,.22),bn(2830138)),M.add(v,Gt(0,1.12,0,0,.46,.6,.26),bn(16777215),1),M.add(v,Gt(.3,1.1,0,0,.12,.55,.14,0,.15),bn(16777215),1),M.add(v,Gt(-.3,1.1,0,0,.12,.55,.14,0,-.15),bn(16777215),1),M.add(new Ci(.14,0),Gt(0,1.58,0),bn(14725264)),M.add(v,Gt(0,1.73,0,0,.3,.06,.3),bn(16777215),1);let S=[14168618,2908083,15921906,1907999,15909376,3116878,15624722,8006282,8832488,15196883],E=[],x=(D,F,O,V,G)=>{for(let Y=0;Y<V;Y++){let J=D+(o()-.5)*G,dt=F+(o()-.5)*G*.5;t.solidHit(J,dt,Nt(t,J,dt),.6)>=0||E.push({x:J,z:dt,face:O+(o()-.5)*.6})}},w=t.trails.find(D=>D.id===5),P=w.feats.find(D=>D.k==="kicker");for(let D of[1,-1]){let F=Math.round((P.s1+4)/w.ds),O=w.ths[F],V=-Math.sin(O),G=-Math.cos(O),Y=(w.hw+16)*D;x(w.xs[F]+V*Y,w.zs[F]+G*Y,O+(D>0?-Math.PI/2:Math.PI/2),40,14)}let T=t.trails.find(D=>D.id===2),C=T.feats[0];{let D=Math.round((C.lip+8)/T.ds),F=T.ths[D],O=-Math.sin(F),V=-Math.cos(F),G=T.jw+10;x(T.xs[D]+O*G,T.zs[D]+V*G,F-Math.PI/2,30,12)}for(let D of[0,60,120,180,240,300].map(F=>F+18)){let F=D*Math.PI/180,O=Fn+6;x(Math.cos(F)*O,-Math.sin(F)*O,F+Math.PI,10,5)}let R=Math.min(E.length,s?50:e.name==="HIGH"?190:120),N=pr({},{key:"crowd",pars:"",body:`#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
 transformed.y += max(0.0, sin(time * (5.0 + mod(ph, 3.0)) + ph)) * ${L.crowdBob.toFixed(3)} * (1.0 + mod(ph, 1.0));
#endif`}),b=new Qe(M.build(),N,R);for(let D=0;D<R;D++){let F=E[Math.floor(D*E.length/R)],O=Nt(t,F.x,F.z),V=.92+o()*.16;b.setMatrixAt(D,Gt(F.x,O,F.z,F.face,V,V,V)),b.setColorAt(D,l.set(S[Math.floor(o()*S.length)])),p(F.x,F.z,.35,O+1.9)}b.computeBoundingSphere(),n.add(b),i.time.push(N),i.counts.crowd=R}{let M=s?70:e.name==="HIGH"?300:180,v=s?350:e.name==="HIGH"?2200:1300,S=new Qe(new Ci(1,1),new pe({color:16777215,flatShading:!0}),M),E=0,x=0;for(;E<M&&x++<2e4;){let R=(o()-.5)*640,N=(o()-.5)*540,b=.5+o()*.8;if(t.dirtAt(R,N)>.02||t.trailAt(R,N)||Math.hypot(R,N)<Fn+15||t.solidHit(R,N,Nt(t,R,N),b+1)>=0)continue;let D=Nt(t,R,N);S.setMatrixAt(E,Gt(R,D+b*.35,N,o()*6,b*1.3,b*.75,b)),S.setColorAt(E,l.set([4151852,5072435,6056760,3625002][E%4])),p(R,N,b*1.3,D+b*1.1),E++}S.count=E,S.computeBoundingSphere(),n.add(S);let w=new wn(.8,.55);w.translate(0,.27,0);let P=w.clone().rotateY(Math.PI/2),T=new ne;{let R=w.toNonIndexed(),N=P.toNonIndexed();for(let b of["position","normal","uv"]){let D=R.attributes[b].array,F=N.attributes[b].array,O=new Float32Array(D.length+F.length);O.set(D),O.set(F,D.length),T.setAttribute(b,new Qt(O,R.attributes[b].itemSize))}}{let R=T.attributes.normal.array;for(let N=0;N<R.length;N+=3)R[N]=0,R[N+1]=1,R[N+2]=0}let C=new Qe(T,new pe({map:ed(),alphaTest:.5,side:ve}),v);for(E=0,x=0;E<v&&x++<4e4;){let R=o()<.6,N=t.trails[Math.floor(o()*t.trails.length)],b=Math.floor(o()*N.N),D=(N.hw+1+o()*25)*(o()<.5?1:-1),F=R?N.xs[b]-Math.sin(N.ths[b])*D:(o()-.5)*660,O=R?N.zs[b]-Math.cos(N.ths[b])*D:(o()-.5)*560;if(t.dirtAt(F,O)>.05||Math.hypot(F,O)<Fn+3)continue;let V=.6+o()*.8;C.setMatrixAt(E,Gt(F,Nt(t,F,O)-.03,O,o()*3,V,V*(.8+o()*.5),V)),C.setColorAt(E,l.setRGB(.5+o()*.2,.55+o()*.18,.42+o()*.15)),E++}C.count=E,C.computeBoundingSphere(),n.add(C),i.counts.bushes=S.count,i.counts.tufts=E}{let M=[],v=[];for(let x=0;x<Wi.length-1;x++){let[w,P]=Wi[x],[T,C]=Wi[x+1],R=Math.hypot(T-w,C-P),N=-(C-P)/R,b=(T-w)/R;for(let D=0;D<=R;D+=2){let F=w+(T-w)*D/R,O=P+(C-P)*D/R,V=Nt(t,F,O)+.16,G=M.length/3;M.push(F+N*3.2,V,O+b*3.2,F-N*3.2,V,O-b*3.2),(D>0||x>0)&&v.push(G-2,G,G-1,G-1,G,G+1)}}let S=new ne;S.setAttribute("position",new Ht(M,3)),S.setIndex(v),S.computeVertexNormals();let E=new Bt(S,new ss({color:6258566,specular:10466491,shininess:60,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));E.renderOrder=1,n.add(E),i.water=E}return i}function cg(n,t,e,i,s){kc(n.sky,t,i);for(let r of n.time)r.userData.shader&&(r.userData.shader.uniforms.time.value=e);n.wear.paint(s,t),n.sunLight.castShadow&&s&&(n.sunLight.target.position.set(s.x,s.y,s.z),n.sunLight.position.copy(n.sky.sun).multiplyScalar(150).add(n.sunLight.target.position))}function yE(n){return Math.min(L.comboMax,1+L.comboStep*Math.max(0,n-1))}function dg(n){return Math.round((n.back||0)*L.trickBackPts+(n.front||0)*L.trickFrontPts+(n.noHand||0)*L.trickNoHandPts+(n.wheelie||0)*L.trickWheeliePts)}function fg(n){let t=[],e=(i,s,r)=>i===1?s:`${i}x ${r}`;return n.back&&t.push(e(n.back,"BACKFLIP","BACKFLIP")),n.front&&t.push(e(n.front,"FRONT FLIP","FRONT FLIP")),n.noHand&&t.push(`NO-HANDER ${n.noHand.toFixed(1)} s`),n.wheelie&&t.push(`WHEELIE ${n.wheelie.toFixed(1)} s${n.dist?` / ${Math.round(n.dist)} m`:""}`),t.join(" + ")}function pg(n={}){return{chain:0,chainPts:0,idle:0,total:0,noHand:0,last:null,lost:null,best:{trick:n.trick||0,chain:n.chain||0,wheelie:n.wheelie||0,wheelieT:n.wheelieT||0},changed:!1,wasAir:!1,wasCrash:!1,wheelieOn:!1}}function hg(n,t){let e=dg(t);if(e<=0)return null;n.chain++,n.idle=0;let i=yE(n.chain),s=Math.round(e*i);return n.chainPts+=s,n.total+=s,n.last={name:fg(t),base:e,mult:i,pts:s,chain:n.chain,parts:t},s>n.best.trick&&(n.best.trick=s,n.changed=!0),n.chainPts>n.best.chain&&(n.best.chain=n.chainPts,n.changed=!0),n.last}function ug(n){n.chain=0,n.chainPts=0,n.idle=0}function mg(n,t,e){let i=null,s=t.crash>0;if(s&&!n.wasCrash){let r={back:t.flipsBack||0,front:t.flipsFront||0,noHand:n.noHand,wheelie:n.wheelieOn&&t.wheelieT||0};n.lost=dg(r)>0||t.crashWhy==="LOOPED"||t.crashWhy==="NO HANDS"?{name:fg(r)||"TRICK"}:null,n.noHand=0,n.wheelieOn=!1,ug(n)}if(!s){if(t.air?(t.noHand||0)>.9&&(n.noHand+=e):n.wasAir&&(i=hg(n,{back:t.flipsBack||0,front:t.flipsFront||0,noHand:n.noHand>=L.trickMinNoHand?n.noHand:0}),n.noHand=0),(t.wheelie||0)>0&&!t.air)n.wheelieOn=!0;else if(n.wheelieOn){n.wheelieOn=!1;let r=t.lastWheelieT||0,a=t.lastWheelieD||0;a>n.best.wheelie&&(n.best.wheelie=a,n.best.wheelieT=r,n.changed=!0),r>=L.trickMinWheelie&&(i=hg(n,{wheelie:r,dist:a})||i)}!t.air&&!n.wheelieOn&&n.chain>0&&(n.idle+=e,n.idle>L.comboWindow&&ug(n))}return n.wasAir=t.air&&!s,n.wasCrash=s,i}var gg={starter:"HOLESHOT",whoops:"WHOOPS",jumper:"JUMPER",consistent:"STEADY",charger:"CHARGER"},an=(n,t,e,i)=>({main:n,accent:t,helmet:e,helmet2:i}),sh={id:"you",name:"YOU",no:7,pace:1,style:null,paint:an(1519984,15921906,15921906,1519984),you:!0},ya=[{id:"marsh",name:"B. MARSH",no:4,pace:1.06,style:"consistent",paint:an(13115434,15921906,15921906,13115434)},{id:"rennard",name:"K. RENNARD",no:12,pace:1.02,style:"starter",paint:an(15624722,1842206,1842206,15624722)},{id:"olvera",name:"T. OLVERA",no:23,pace:.98,style:"whoops",paint:an(2071110,15921906,2071110,15921906)},{id:"quarry",name:"L. QUARRY",no:31,pace:.94,style:"jumper",paint:an(15909376,1842206,15909376,1842206)},{id:"tallis",name:"R. TALLIS",no:2,pace:1.07,style:"charger",paint:an(1352602,1118999,1118999,1352602)},{id:"bracken",name:"J. BRACKEN",no:9,pace:1.05,style:"jumper",paint:an(7024547,15921906,15921906,7024547)},{id:"pellow",name:"C. PELLOW",no:15,pace:1.04,style:"starter",paint:an(15222155,1118999,15222155,1118999)},{id:"straker",name:"N. STRAKER",no:18,pace:1.03,style:"whoops",paint:an(9425196,3817287,3817287,9425196)},{id:"dunmore",name:"A. DUNMORE",no:27,pace:1.02,style:"consistent",paint:an(1780298,16747036,16747036,1780298)},{id:"kirrane",name:"E. KIRRANE",no:33,pace:1.01,style:"charger",paint:an(8003371,15254106,15254106,8003371)},{id:"corbish",name:"W. CORBISH",no:38,pace:1,style:"jumper",paint:an(3065062,15921906,15921906,3065062)},{id:"langdale",name:"F. LANGDALE",no:41,pace:1,style:"starter",paint:an(2500652,13225170,13225170,2500652)},{id:"moylan",name:"G. MOYLAN",no:44,pace:.99,style:"whoops",paint:an(12116223,1920913,1920913,12116223)},{id:"trevaskis",name:"H. TREVASKIS",no:52,pace:.98,style:"consistent",paint:an(5925678,15787720,15787720,5925678)},{id:"brindle",name:"O. BRINDLE",no:57,pace:.97,style:"charger",paint:an(10246698,16765578,1118999,10246698)},{id:"ruthven",name:"Z. RUTHVEN",no:63,pace:.96,style:"jumper",paint:an(14147658,5974662,5974662,14147658)},{id:"kemble",name:"T. KEMBLE",no:70,pace:.95,style:"whoops",paint:an(15883324,2777008,15921906,15883324)},{id:"fairlie",name:"M. FAIRLIE",no:77,pace:.94,style:"starter",paint:an(3964782,16757703,16757703,3964782)},{id:"okaford",name:"D. OKAFORD",no:88,pace:.93,style:"consistent",paint:an(11054517,14034478,14034478,11054517)}];var rh=n=>"#"+n.toString(16).padStart(6,"0");function tf(n,t){let e=0;for(let i=0;i<n.length;i++)for(let s=i+1;s<n.length;s++){let r=n[i],a=n[s];if(r.air||a.air||r.crash>0||a.crash>0||r.ghost>0||a.ghost>0)continue;let o=a.x-r.x,l=a.z-r.z,c=Math.hypot(o,l);if(c<1.15&&c>1e-4&&Math.abs(r.y-a.y)<1){let h=(1.15-c)/2,u=o/c,d=l/c;r.x-=u*h,r.z-=d*h,a.x+=u*h,a.z+=d*h,r.y=Nt(t,r.x,r.z),a.y=Nt(t,a.x,a.z),e++}}return e}function xg(n,t=L.meetGateGap){let e=[];for(let i=0;i<n;i++)e.push(((n-1)/2-i)*t);return e}function Ma(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function _g(n,t,e,i,s,r={}){let a=.008333333333333333,o=t.map((f,p)=>{let y=fr(n,n.startS-1.2,e[p]);y.prog=-25;let g=ga(e[p]*.6,f.pace,Ma((s^(p+1)*2654435761)>>>0),{style:f.style});return Oc(g),r.level&&(g.skill=r.level.skill,y.power=r.level.power),{e:f,b:y,ai:g,laps:[],lapStart:0,finish:0,lastProg:y.prog,stillT:0,maxStill:0}}),l=o.map(f=>f.b);for(let f of o)f.ai.traffic=l;let c={steps:0,below:0,minClear:1e9,stuckMax:0,stuck:0,contacts:0,startContacts:0,startCrashes:0,crashes:0,passes:0,time:0},h=0,u=0,d=i*120+120;for(;h<d;){for(let p of o){let y=p.b,g=So(p.ai,y,n,a,!(p.finish&&h-p.finish>4)),m=y.crash>0;Mo(y,g,n,a),c.steps++,!m&&y.crash>0&&h<15&&c.startCrashes++;let _=y.y-Nt(n,y.x,y.z);if(_<-.01&&c.below++,c.minClear=Math.min(c.minClear,_),!p.finish){let M=Math.floor(y.prog/n.total);y.prog>=0&&M>p.laps.length&&(p.laps.push(h-p.lapStart),p.lapStart=h),p.laps.length>=i&&(p.finish=h,u||(u=h)),y.crash>0||h<1||y.prog-p.lastProg>.5?(p.stillT=0,p.lastProg=y.prog):(p.stillT+=a,p.maxStill=Math.max(p.maxStill,p.stillT),c.stuckMax=Math.max(c.stuckMax,p.stillT))}}r.onStep&&r.onStep(h,o);let f=tf(l,n);if(c.contacts+=f,h<15&&(c.startContacts+=f),h+=a,o.every(p=>p.finish)||u&&h-u>(r.wait??L.meetLeaderWait))break}c.time=h;for(let f of o)c.crashes+=f.b.stats.crashes,c.passes+=f.ai.passes,f.maxStill>3&&c.stuck++;return{rows:ME(o.map(f=>({id:f.e.id,name:f.e.name,finish:f.finish,laps:f.laps,best:f.laps.length?Math.min(...f.laps):0,crashes:f.b.stats.crashes,prog:f.b.prog}))),stats:c,bikes:l}}function ME(n){return n.slice().sort((t,e)=>t.finish&&e.finish?t.finish-e.finish:t.finish?-1:e.finish?1:e.prog-t.prog)}function yg(n,t){for(let e=n.length-1;e>0;e--){let i=Math.floor(t()*(e+1));[n[e],n[i]]=[n[i],n[e]]}return n}var ah=class{constructor({gate:t=L.meetGate,seed:e=Math.random()*1e9|0,player:i=!0,rounds:s=1,heatLaps:r=L.meetHeatLaps,lcqLaps:a=L.meetLcqLaps,mainLaps:o=L.meetMainLaps}={}){this.gate=t,this.seed=e>>>0,this.rounds=s,this.laps={heat:r,lcq:a,main:o},this.Q=Math.floor(t*.4),this.lcqFrom=Math.floor(t/2),this.transfer=t-2*this.Q;let l=Ma(this.seed);this.human=!!i;let c=2*t-1,h=yg(ya.slice(4),l),u=ya.slice(0,4).concat(h).slice(0,c);if(u.length<c)throw new Error(`roster too small for a ${t}-rider gate`);this.field=[sh].concat(u).map(d=>({id:d.id,name:d.name,no:d.no,pace:d.pace,style:d.style,paint:d.paint,you:!!d.you,champ:0,results:[]})),this.round=0,this.history=[],this.startRound()}byId(t){return this.field.find(e=>e.id===t)}get player(){return this.field.find(t=>t.you)||null}raceSeed(t){return this.seed*2654435761+(this.round*16+t+1)*40503>>>0}startRound(){this.round++;let t=Ma(this.raceSeed(99)),e=yg(this.field.map(r=>r.id),t),i=e.filter((r,a)=>a%2===0),s=e.filter((r,a)=>a%2===1);this.races=[{kind:"heat",name:"HEAT 1",laps:this.laps.heat,entries:i,result:null},{kind:"heat",name:"HEAT 2",laps:this.laps.heat,entries:s,result:null},{kind:"lcq",name:"LAST CHANCE",laps:this.laps.lcq,entries:null,result:null},{kind:"main",name:"MAIN EVENT",laps:this.laps.main,entries:null,result:null}],this.status=Object.fromEntries(this.field.map(r=>[r.id,""]))}nextIndex(){return this.races.findIndex(t=>!t.result)}next(){let t=this.nextIndex();return t<0?null:this.races[t]}roundDone(){return this.races.every(t=>t.result)}done(){return this.roundDone()&&this.round>=this.rounds}playerIn(t){return!!(t&&t.entries&&t.entries.includes("you"))}line(t){return t.entries.map(e=>this.byId(e))}record(t,e){if(t.result)throw new Error(`${t.name} already recorded`);if(e.length!==t.entries.length||e.some(s=>!t.entries.includes(s.id)))throw new Error(`${t.name}: result does not match the line-up`);t.result=e.map((s,r)=>({id:s.id,place:r+1,finish:s.finish||0,best:s.best||0,crashes:s.crashes||0,lapsDone:(s.laps||[]).length,pts:0,to:""}));let i=this.races;if(t.kind==="heat"){for(let s of t.result)s.to=s.place<=this.Q?"MAIN":s.place<=this.Q+this.lcqFrom?"LCQ":"OUT",this.status[s.id]=s.to;if(i[0].result&&i[1].result){let s=this.betterHeat(),r=[];for(let a=this.Q+1;a<=this.Q+this.lcqFrom;a++)for(let o of s){let l=o.result.find(c=>c.place===a);l&&r.push(l.id)}i[2].entries=r.slice(0,this.gate)}}else if(t.kind==="lcq"){for(let a of t.result)a.to=a.place<=this.transfer?"MAIN":"OUT",this.status[a.id]=a.to;let s=this.betterHeat(),r=[];for(let a=1;a<=this.Q;a++)for(let o of s){let l=o.result.find(c=>c.place===a);l&&r.push(l.id)}for(let a of t.result)a.place<=this.transfer&&r.push(a.id);i[3].entries=r}else if(t.kind==="main"){for(let s of t.result){s.pts=s.lapsDone>=1&&L.meetPoints[s.place-1]||0;let r=this.byId(s.id);r.champ+=s.pts}for(let s of this.field){let r=t.result.find(a=>a.id===s.id);s.results.push({round:this.round,place:this.classification().indexOf(s)+1,main:r?r.place:0,pts:r?r.pts:0})}this.history.push({round:this.round,races:this.races,classification:this.classification().map(s=>s.id)})}return t}betterHeat(){let[t,e]=[this.races[0],this.races[1]],i=t.result[0].finish||1e9,s=e.result[0].finish||1e9;return i<=s?[t,e]:[e,t]}classification(){let[,,t,e]=this.races,i=[],s=r=>{let a=this.byId(r);a&&!i.includes(a)&&i.push(a)};if(e.result&&e.result.forEach(r=>s(r.id)),t.result&&t.result.forEach(r=>s(r.id)),this.races[0].result&&this.races[1].result){let r=this.betterHeat();for(let a=1;a<=this.gate;a++)for(let o of r){let l=o.result.find(c=>c.place===a);l&&s(l.id)}}return i}standings(){let t=e=>e.results.slice().reverse().map(i=>i.main||99);return this.field.slice().sort((e,i)=>{if(i.champ!==e.champ)return i.champ-e.champ;let s=t(e),r=t(i);for(let a=0;a<Math.max(s.length,r.length);a++)if((s[a]||99)!==(r[a]||99))return(s[a]||99)-(r[a]||99);return this.field.indexOf(e)-this.field.indexOf(i)})}nextRound(){return!this.roundDone()||this.done()?!1:(this.startRound(),!0)}totalPoints(){return this.field.reduce((t,e)=>t+e.champ,0)}};var dh=3,ef=1/120,pt=n=>document.getElementById(n),ch="mxmayhem.mode",lf="mxmayhem.go",mi=(()=>{try{return window.sessionStorage}catch{return null}})(),Ea=/[?&]mode=park/.test(location.search)?"park":/[?&]mode=meet/.test(location.search)?"meet":/[?&]mode=race/.test(location.search)?"race":mi&&(mi.getItem(ch)==="park"||mi.getItem(ch)==="meet")?mi.getItem(ch):"race",on=Ea==="park",Je=Ea==="meet",vE=!!(mi&&mi.getItem(lf)==="1");mi&&mi.removeItem(lf);document.body.classList.toggle("park",on);document.body.classList.toggle("meet",Je);var ke=ig(Se.on);Ke.muted=ke.muted;Ke.kind=ke.engine||L.sndEngine;Ke.armUnlock();N0(n=>$e.tap(n));var rf=[{name:"YOU",paint:{main:1519984,accent:15921906,helmet:15921906,helmet2:1519984},you:!0},{name:"B. MARSH",paint:{main:13115434,accent:15921906,helmet:15921906,helmet2:13115434},pace:L.aiPace["B. MARSH"]},{name:"K. RENNARD",paint:{main:15624722,accent:1842206,helmet:1842206,helmet2:15624722},pace:L.aiPace["K. RENNARD"]},{name:"T. OLVERA",paint:{main:2071110,accent:15921906,helmet:2071110,helmet2:15921906},pace:L.aiPace["T. OLVERA"]},{name:"L. QUARRY",paint:{main:15909376,accent:1842206,helmet:15909376,helmet2:1842206},pace:L.aiPace["L. QUARRY"]}].map(n=>({...n,color:n.paint.main,helmet:n.paint.helmet})),cf=[0,-2,2,-4,4],me=on?rg():Lm(),zs=new Lc({canvas:pt("game"),antialias:!0,powerPreference:"high-performance"});zs.outputColorSpace=Le;var xs=new Js,qn=Lo[Math.min(Lo.length-1,ke.q)],ei=new cn(62,1,.1,on&&qn.name==="LOW"?340:900);qn.shadows&&(zs.shadowMap.enabled=!0,zs.shadowMap.type=Gl);var ko=Je?2*Math.round(Math.max(4,Math.min(10,+(location.search.match(/[?&]gate=(\d+)/)||[])[1]||(qn.name==="LOW"?L.meetGateLow:L.meetGate)))/2):5,Sa=Je?xg(ko):null,wi=on?lg(xs,me,qn):Je?ad(xs,me,qn,{gateSpots:Sa}):ad(xs,me,qn);xs.add(ei);var ln=new qc(ei,me,wi.camObstacles);ln.mode=ke.cam%_a.length;var ph=new Yc(pt("lensDirt")),Bo=new $c(xs,qn.dust,qn.maxPuff,(n,t)=>Nt(me,n,t)),SE=/[?&]oldbikes=1/.test(location.search)?!1:await M0(zs),EE=Je?[rf[0],...ya.slice(0,ko-1).map(n=>({name:n.name,paint:n.paint,pace:n.pace,color:n.paint.main,helmet:n.paint.helmet,entry:n}))]:null,wE=n=>([sh,...ya].find(t=>t.name===n)||{}).no||0,Be=(on?rf.slice(0,1):Je?EE:rf).map((n,t)=>{let e=S0(n.paint,{forceNear:n.you,no:wE(n.name)});xs.add(e.root),xs.add(e.blob),qn.shadows&&(e.root.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),e.blob.visible=!1);let i=document.createElement("div");return i.className="tag"+(n.you?" you":""),i.innerHTML=`<span class="chip" style="background:#${n.color.toString(16).padStart(6,"0")}"></span>${n.name}`,pt("tags").appendChild(i),{...n,k:t,m:e,tag:i,b:null,ai:n.you||Je?null:ga(cf[t]*.6,n.pace),laps:[],lapStart:0,finish:0,c:null,spot:Je?Sa[t]:0}}),we=Be[0];ln.rig=C0(we.color,we.m.mat);ei.add(ln.rig.root);var af=Be.slice(1),bE=()=>af.map(n=>n.b),TE=W0(),AE={},Uo={throttle:0,brake:0,steer:0,pitch:0,scrub:!1},RE=ga(0,1),rt={state:"title",t:0,raceT:0,count:0,paused:!1,autopilot:/[?&]auto=1/.test(location.search),timeScale:1,frames:[],finishedAt:0,lastLand:"",trail:0,pilot:null,air:0,bestAir:0,onTrail:""},Cg="mxmayhem.tricks.v1",mn=pg((()=>{try{return JSON.parse(localStorage.getItem(Cg)||"{}")||{}}catch{return{}}})()),CE=()=>{try{localStorage.setItem(Cg,JSON.stringify(mn.best))}catch{}},IE=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n};function Ig(){let n=window.innerWidth,t=window.innerHeight;zs.setPixelRatio(Math.min(window.devicePixelRatio||1,qn.dpr)),zs.setSize(n,t,!1),ei.aspect=n/t,ei.updateProjectionMatrix(),Bo.setScale(t*Math.min(window.devicePixelRatio||1,qn.dpr),Math.min(window.devicePixelRatio||1,qn.dpr)),document.body.classList.toggle("portrait",Se.on&&t>n)}window.addEventListener("resize",Ig);Ig();function br(){if(on){mh(0);return}for(let n of Be)if(n.b=fr(me,me.startS-1.2,Je?n.spot:cf[n.k]),n.b.prog=-25+1.2-1.2,n.laps=[],n.lapStart=0,n.finish=0,n.lastLaps=0,n.ai){let t=pf();Oc(n.ai),n.ai.skill=t.skill,n.b.power=t.power}if(Je)for(let n of Be)n.ai&&(n.ai.traffic=Be.map(t=>t.b));rt.raceT=0,rt.count=3.6,rt.state="countdown",rt.finishedAt=0,rt.leaderAt=0,Je&&pt("meet").classList.add("hidden"),ln.snap=!0,wi.gate.down=0,wi.wear.reset();for(let n of wi.gate.plates)n.rotation.z=0;pt("result").classList.add("hidden"),pt("title").classList.add("hidden"),pt("hud").classList.remove("hidden"),Xi("","")}function mh(n){rt.trail=(n%me.trails.length+me.trails.length)%me.trails.length;let t=No(me,rt.trail);we.b||(we.b=fr(me,0,0)),Do(me,we.b,t.x,t.z,t.th),rt.state="ride",rt.raceT=0,rt.air=0,rt.paused=!1,mn.chain=0,mn.chainPts=0,mn.noHand=0,mn.wasAir=!1,mn.wheelieOn=!1,rt.pilot=rt.autopilot?ag(me,t.tr):null,ln.snap=!0,pt("result").classList.add("hidden"),pt("title").classList.add("hidden"),pt("pause").classList.add("hidden"),pt("hud").classList.remove("hidden"),Xi("",""),PE(`TRAIL ${t.tr.id}: ${t.tr.name} (${t.tr.diff}) AHEAD`)}var hh=0;function PE(n){let t=pt("trailTag");t&&(t.textContent=n,t.classList.remove("hidden"),hh=3)}function gh(){rt.paused=!1,rt.state="title",pt("pause").classList.add("hidden"),pt("result").classList.add("hidden"),pt("hud").classList.add("hidden"),pt("title").classList.remove("hidden"),pt("meet").classList.add("hidden"),Pt=null,Xi("","");for(let n of Be)n.tag.style.display="none",n.b=null,hf(n);if(on){let n=No(me,rt.trail);Do(me,we.b,n.x,n.z,n.th)}ln.snap=!0}function va(n){if(n===Ea){Ke.start(),Je?fh():br();return}mi&&(mi.setItem(ch,n),mi.setItem(lf,"1"));let t=new URL(location.href);t.searchParams.delete("mode"),mi||t.searchParams.set("mode",n),location.replace(t.toString())}function Xi(n,t){let e=pt("banner");e.textContent=n,e.className=n?t||"":"hidden"}function Ho(){return Be.slice().sort((n,t)=>n.finish&&t.finish?n.finish-t.finish:n.finish?-1:t.finish?1:t.b.prog-n.b.prog)}var zo=n=>{let t=Math.floor(n/60),e=n-t*60;return`${t}:${e<10?"0":""}${e.toFixed(2)}`};function LE(n){if(on){NE(n);return}let t=rt.state==="race"||rt.state==="done";for(let e of Be){let i=e.b,s;e.you&&!rt.autopilot?(s=$e.forced()||Uo,t||(s={throttle:0,brake:1,steer:0,pitch:0,scrub:!1})):e.you?s=So(RE,i,me,n,t):(Vm(e.ai,we.b.prog-i.prog),s=So(e.ai,i,me,n,t&&!(e.finish&&rt.raceT-e.finish>4))),e.c=s;let r=i.air,a=i.crash>0;if(Mo(i,s,me,n),i.steerVis=(i.steerVis||0)+((s.steer||0)*.35-(i.steerVis||0))*Math.min(1,n*10),r&&!i.air&&(Bo.puff(i.x,i.y,i.z,i.crash>0?40:18),wi.wear.land(i),e.you&&(rt.lastLand=i.land,i.land==="CLEAN"&&Xi("",""))),!a&&i.crash>0&&e.you&&(rt.lastLand="CRASH",ln.mode===Ao&&ph.splat()),t&&!e.finish){let o=Math.floor(i.prog/me.total);i.prog>=0&&o>e.laps.length&&(e.laps.push(rt.raceT-e.lapStart),e.lapStart=rt.raceT),e.laps.length>=dh&&(e.finish=rt.raceT,rt.leaderAt||(rt.leaderAt=rt.raceT))}}if(Je){for(let e=0;e<Be.length;e++)Fo[e]=Be[e].b;Fo.length=Be.length,tf(Fo,me)}else for(let e=0;e<Be.length;e++)for(let i=e+1;i<Be.length;i++){let s=Be[e].b,r=Be[i].b;if(s.air||r.air||s.crash>0||r.crash>0||s.ghost>0||r.ghost>0)continue;let a=r.x-s.x,o=r.z-s.z,l=Math.hypot(a,o);if(l<1.15&&l>1e-4&&Math.abs(s.y-r.y)<1){let c=(1.15-l)/2,h=a/l,u=o/l;s.x-=h*c,s.z-=u*c,r.x+=h*c,r.z+=u*c,s.y=Nt(me,s.x,s.z),r.y=Nt(me,r.x,r.z)}}t&&(rt.raceT+=n)}function NE(n){let t=we.b,e;if(rt.pilot){if(rt.pilot.done&&!t.air){mh(rt.trail+1);return}e=og(rt.pilot,t,n)}else e=window.__ctlHook&&window.__ctlHook(t,n)||$e.forced()||Uo;we.c=e;let i=t.air,s=t.crash>0;Mo(t,e,me,n);let r=mg(mn,t,n);r&&Tg(`${r.name}`,`+${r.pts.toLocaleString("en-AU")}${r.mult>1?` (x${r.mult})`:""}`,"good"),mn.lost&&(Tg(`BAILED: ${mn.lost.name}`,"COMBO LOST","bad"),mn.lost=null),mn.changed&&(mn.changed=!1,CE()),t.steerVis=(t.steerVis||0)+((e.steer||0)*.35-(t.steerVis||0))*Math.min(1,n*10),t.air&&(rt.air=t.airT),i&&!t.air&&(Bo.puff(t.x,t.y,t.z,t.crash>0?40:18),wi.wear.land(t),rt.lastLand=t.land,t.airT>.25&&t.crash<=0&&(rt.bestAir=Math.max(rt.bestAir,t.airT))),!s&&t.crash>0&&ln.mode===Ao&&ph.splat(),rt.raceT+=n}var oh=0,Mg=performance.now(),Os=new B,Fo=[];function Pg(n){requestAnimationFrame(Pg);let t=performance.now(),e=Math.min(.1,(n-Mg)/1e3);if(Mg=n,$e.poll(),$e.mute()&&Hg(),$e.engine()&&zg(),$e.quality()){ke.q=(ke.q+1)%Lo.length,Fs(ke),location.reload();return}$e.camera()&&(ln.cycle(),ke.cam=ln.mode,Fs(ke),uf()),rt.state==="title"?$e.confirm()?(Ke.start(),va(Ea)):$e.freeRide()?va(on?"race":"park"):$e.meeting()&&va("meet"):rt.state==="meet"?$e.confirm()&&df():rt.state==="result"?($e.confirm()||$e.restart())&&(Ke.start(),br()):($e.pause()&&(rt.paused=!rt.paused,pt("pause").classList.toggle("hidden",!rt.paused)),rt.paused&&$e.confirm()&&(rt.paused=!1,pt("pause").classList.add("hidden")),rt.paused&&$e.menu()?gh():$e.restart()&&(rt.paused=!1,pt("pause").classList.add("hidden"),on?mh(rt.trail+1):br()));let i=!rt.paused&&rt.state!=="title"&&rt.state!=="result"&&rt.state!=="meet";if(X0(TE,$e.raw(AE),e,Uo),i){let a=e*rt.timeScale;if(rt.state==="countdown"){rt.count-=a;let l=Math.ceil(rt.count-.6);Xi(rt.count>.6?l>0?String(l):"READY":"GO!",rt.count>.6?"warn":"go"),rt.count<=.6&&(rt.state="race")}else rt.state==="race"&&rt.raceT>1.2&&pt("banner").textContent==="GO!"&&Xi("","");oh+=a;let o=0;for(;oh>=ef&&o<40;)LE(ef),oh-=ef,o++;o>=40&&(oh=0),we.finish&&rt.state==="race"&&(rt.state="done",rt.finishedAt=rt.raceT,Xi(`FINISHED  P${Ho().indexOf(we)+1}`,"go")),(rt.state==="done"&&(Be.every(l=>l.finish)||rt.raceT-rt.finishedAt>15)||Je&&rt.state==="race"&&rt.leaderAt&&rt.raceT-rt.leaderAt>L.meetLeaderWait)&&Ag()}on||s0(wi.gate,rt.state!=="countdown"&&rt.state!=="title",e),v0(ei.position,qn.name==="LOW");for(let a of Be)w0(a.m,a.b,Nt(me,a.b.x,a.b.z),n/1e3,e),i&&a.b&&Bo.fromBike(a.b,a.c,e*rt.timeScale,wi.wear.dryOf(a.b));if(Bo.update(e*rt.timeScale),we.b){ln.update(we.b,e,bE(),we.c||Uo);let a=ln.riderOn;we.m.root.visible=!a,ph.update(we.b,af,e,a&&i),window.__camProbe&&window.__camProbe(ei,ln)}for(let a=0;a<Be.length;a++)Fo[a]=Be[a].b;on?cg(wi,e*rt.timeScale,n/1e3,ei,i&&rt.state==="ride"?we.b:null):i0(wi,e*rt.timeScale,n/1e3,ei,Fo,we.b,i&&(rt.state==="race"||rt.state==="done")),zs.render(xs,ei),we.b&&rt.state!=="meet"&&(on?DE(e):FE(),BE());let s=on&&we.b?Math.max(0,1-Math.hypot(we.b.x,we.b.z)/90)*.7:void 0;Ke.update({run:i&&rt.state!=="title"&&rt.state!=="result"&&rt.state!=="meet",state:rt.state,dt:e,time:n/1e3,T:me,thr:Uo.throttle,player:we,others:af,camera:ei,riderCam:ln.riderOn,crowd:s}),B0(i),$e.endFrame();let r=performance.now()-t;rt.frames.push(r),rt.frames.length>600&&rt.frames.shift()}function hf(n){if(on){let t=No(me,rt.trail);return n.b=fr(me,0,0),Do(me,n.b,t.x,t.z,t.th),n.b}return n.b=fr(me,me.startS-1.2,Je?n.spot:cf[n.k]),n.b}var Lg=n=>n.land==="CRASH"?n.crashWhy==="FENCE"?"INTO THE FENCE! BACK ON IN A SEC":n.crashWhy==="TREE"?"INTO A TREE! BACK ON IN A SEC":n.crashWhy==="LOOPED"?"LOOPED OUT! BACK ON IN A SEC":n.crashWhy==="NO HANDS"?"HAND OFF THE BARS! BACK ON IN A SEC":n.crashWhy==="SIDEWAYS"?"LANDED SIDEWAYS! BACK ON IN A SEC":"CRASH! BACK ON IN A SEC":n.land==="ROUGH"?"ROUGH LANDING":"CLEAN",nf=0,vg="";function DE(n){let t=we.b;pt("speedNum").textContent=Math.round(t.v*3.6);let e=me.trailAt(t.x,t.z),s=`${Math.hypot(t.x,t.z)<Fn+4?"THE PLAZA":e?`TRAIL ${e.tr.id}: ${e.tr.name}`:"OPEN GROUND"}|AIR ${(t.air?t.airT:rt.air).toFixed(1)} s \xB7 BEST ${rt.bestAir.toFixed(1)} s`;if(s!==vg){let[o,l]=s.split("|");pt("parkWhere").textContent=o,pt("parkAir").textContent=l,vg=s}let r=Dg(t);Ng(t),OE(t,r,n);let a=pt("landTag");t.landT>0&&t.land?(a.textContent=Lg(t),a.className=t.land.toLowerCase()):a.className="hidden",hh>0&&(hh-=n,hh<=0&&pt("trailTag").classList.add("hidden")),nf-=n,nf<=0&&L.parkMinimap&&(nf=1/15,UE(t))}var wr=null;function UE(n){let t=pt("minimap");if(!t)return;let e=t.clientWidth||170,i=t.clientHeight||146,s=Math.min(2,window.devicePixelRatio||1);t.width!==Math.round(e*s)&&(t.width=Math.round(e*s),t.height=Math.round(i*s),wr=null);let r=t.width,a=t.height,o=r/(Wn.x1-Wn.x0+20),l=a/(Wn.z1-Wn.z0+20),c=Math.min(o,l),h=M=>r/2+M*c,u=M=>a/2+M*c;if(!wr){wr=document.createElement("canvas"),wr.width=r,wr.height=a;let M=wr.getContext("2d");M.fillStyle="rgba(28,44,22,0.82)",M.beginPath(),M.roundRect(h(Wn.x0),u(Wn.z0),(Wn.x1-Wn.x0)*c,(Wn.z1-Wn.z0)*c,Wn.r*c),M.fill(),M.strokeStyle="rgba(255,255,255,0.55)",M.lineWidth=1.2*s,M.stroke(),M.fillStyle="rgba(190,150,100,0.9)",M.beginPath(),M.arc(h(0),u(0),Math.max(3,Fn*c),0,7),M.fill();for(let v of me.trails){M.lineCap="round",M.lineJoin="round",M.strokeStyle="rgba(255,255,255,0.65)",M.lineWidth=3.4*s,M.beginPath();for(let w=0;w<v.N;w+=6)w?M.lineTo(h(v.xs[w]),u(v.zs[w])):M.moveTo(h(v.xs[w]),u(v.zs[w]));M.stroke(),M.strokeStyle=v.col,M.lineWidth=2*s,M.stroke();let S=Math.round(14/v.ds),E=h(v.xs[S]),x=u(v.zs[S]);M.fillStyle="#f6c445",M.beginPath(),M.arc(E,x,5.5*s,0,7),M.fill(),M.fillStyle="#111",M.font=`bold ${8*s}px Helvetica Neue, Arial, sans-serif`,M.textAlign="center",M.textBaseline="middle",M.fillText(String(v.id),E,x+.5)}}let d=t.getContext("2d");d.clearRect(0,0,r,a),d.drawImage(wr,0,0);let f=n.air?n.velTh:n.th,p=h(n.x),y=u(n.z),g=Math.cos(f),m=-Math.sin(f),_=7*s;d.fillStyle="#ffcf33",d.strokeStyle="#111",d.lineWidth=1.2*s,d.beginPath(),d.moveTo(p+g*_,y+m*_),d.lineTo(p-g*_*.6-m*_*.55,y-m*_*.6+g*_*.55),d.lineTo(p-g*_*.6+m*_*.55,y-m*_*.6-g*_*.55),d.closePath(),d.fill(),d.stroke()}var Sg="";function FE(){let n=we.b,t=Ho(),e=t.indexOf(we)+1,i=Je&&Se.on&&t.length>6?new Set([0,1,2,e-2,e-1,e]):null,s=t.map((o,l)=>i&&!i.has(l)?i.has(l-1)?'<div class="pRow pGap">&middot;&middot;&middot;</div>':"":`<div class="pRow${o.you?" me":""}"><span class="pNum">${l+1}</span><span class="chip" style="background:#${o.color.toString(16).padStart(6,"0")}"></span><span class="pName">${o.name}</span></div>`).join("");s!==Sg&&(pt("posTable").innerHTML=s,Sg=s);let r=Math.min(dh,Math.max(1,we.laps.length+1));pt("lapText").textContent=`LAP ${r}/${dh}`,Je&&Xn.race&&pt("raceName").textContent!==Xn.race.name&&(pt("raceName").textContent=Xn.race.name),pt("posText").textContent=`P${e} / ${Be.length}`,pt("timer").textContent=zo(we.finish||rt.raceT),pt("speedNum").textContent=Math.round(n.v*3.6),Dg(n),Ng(n);let a=pt("landTag");n.landT>0&&n.land?(a.textContent=Lg(n),a.className=n.land.toLowerCase()):a.className="hidden"}var Eg=!1,sf=-1;function Ng(n){let t=pt("wheelieBar");if(!t)return;let e=n.wheelie>0&&!n.air&&!(n.crash>0);if(e!==Eg&&(Eg=e,t.classList.toggle("hidden",!e),sf=-1),!e)return;let i=Math.round(n.wheelie*180/Math.PI);if(i===sf)return;sf=i;let s=Math.min(2,window.devicePixelRatio||1),r=t.clientWidth||260,a=t.clientHeight||44;t.width!==Math.round(r*s)&&(t.width=Math.round(r*s),t.height=Math.round(a*s));let o=t.getContext("2d"),l=t.width,c=t.height,h=75*Math.PI/180,u=10*s,d=l-10*s,f=_=>u+(d-u)*Math.min(1,Math.max(0,_/h));o.clearRect(0,0,l,c),o.fillStyle="rgba(12,14,18,0.6)",o.beginPath(),o.roundRect(0,0,l,c,8*s),o.fill();let p=22*s,y=12*s;o.fillStyle="#5a6270",o.fillRect(u,p,d-u,y),o.fillStyle="#e8a33a",o.fillRect(f(L.wheelieBal[1]),p,f(L.wheelieLoop)-f(L.wheelieBal[1]),y),o.fillStyle="#d63a2a",o.fillRect(f(L.wheelieLoop),p,d-f(L.wheelieLoop),y),o.fillStyle="#2fa84f",o.fillRect(f(L.wheelieBal[0]),p,f(L.wheelieBal[1])-f(L.wheelieBal[0]),y);let g=f(n.wheelie),m=n.wheelie>=L.wheelieBal[0]&&n.wheelie<=L.wheelieBal[1];o.fillStyle=n.wheelie>L.wheelieBal[1]?"#ff5040":"#fff",o.fillRect(g-3*s,p-4*s,6*s,y+8*s),o.fillStyle="#fff",o.font=`800 ${11*s}px Helvetica Neue, Arial, sans-serif`,o.textBaseline="top",o.textAlign="left",o.fillText(`WHEELIE ${Math.round(n.wheelie*180/Math.PI)}\xB0`,u,5*s),o.textAlign="right",o.fillStyle=m?"#7dff9a":n.wheelie>L.wheelieBal[1]?"#ff8070":"#d8dde6",o.fillText(m?"BALANCED":n.wheelie>L.wheelieBal[1]?"EASE OFF!":"LEAN BACK",d,5*s)}var uh=0,wg="",bg="";function Tg(n,t,e){let i=pt("trickPop");i&&(i.innerHTML=`<div class="tpName">${n}</div><div class="tpPts">${t}</div>`,i.className=e,uh=2.2)}function OE(n,t,e){let i=l=>Math.round(l).toLocaleString("en-AU"),s=n.wheelie>0&&!n.air?`WHEELIE ${n.wheelieT.toFixed(1)} s &middot; ${Math.round(n.wheelieD)} m`:`BEST WHEELIE ${Math.round(mn.best.wheelie)} m`,r=`<div id="tbScore">TRICKS ${i(mn.total)}</div><div id="tbCombo">${mn.chain?`COMBO ${i(mn.chainPts)} &middot; NEXT TRICK x${Math.min(L.comboMax,1+L.comboStep*mn.chain)}`:"NO COMBO"}</div><div id="tbBest">BEST TRICK ${i(mn.best.trick)} &middot; ${s}</div>`;r!==wg&&(pt("trickBox").innerHTML=r,wg=r);let a="";if(n.air&&!(n.crash>0)){let l=[];n.flip&&l.push(`${n.rot>0?"BACKFLIP":"FRONT FLIP"} ${(Math.abs(n.rot)/(2*Math.PI)).toFixed(1)}`),n.noHand>.9&&l.push("NO-HANDER"),a=l.join(" + ")}if(a!==bg){let l=pt("trickLive");l.textContent=a,l.classList.toggle("hidden",!a),bg=a}let o=!!(n.air&&t&&n.noHand>0&&t.t<L.noHandWarn);pt("grabWarn").classList.toggle("hidden",!o),uh>0&&(uh-=e,uh<=0&&(pt("trickPop").className="hidden"))}function Dg(n){let t=pt("airMeter"),e=null;if(n.air&&n.airT>.15){t.classList.remove("hidden"),e=window.__MX.predict(n);let i=n.flip?IE(n.pitch-e.pitch):n.pitch-e.pitch,s=Math.max(-1,Math.min(1,i/L.landCrash));pt("airMark").style.left=`${50+s*48}%`,pt("airMark").className=Math.abs(i)<L.landSmooth?"ok":Math.abs(i)<L.landCrash?"warn":"bad",pt("airHint").textContent=i>L.landSmooth?"NOSE DOWN":i<-L.landSmooth?"NOSE UP":"GOOD";let r=Ku(n),a=pt("airSide");a.textContent=r<L.landSideSmooth?"BIKE STRAIGHT":r<1?"STRAIGHTEN UP":"TOO SIDEWAYS",a.className=r<L.landSideSmooth?"":r<1?"warn":"bad"}else t.classList.add("hidden");return e}var lh=[];function BE(){let n=window.innerWidth,t=window.innerHeight,e=Math.min(1,Math.max(.5,t/720));lh.length=0;for(let s of Be){let r=s.b;Os.set(r.x,r.y+2.25,r.z);let a=ei.position.distanceTo(Os);if(Os.project(ei),!(Os.z<1&&a<L.tagMaxDist&&Math.abs(Os.x)<1.1&&Math.abs(Os.y)<1.1&&!(s.you&&(ln.riderOn||a<9)))){s.tag.style.display="none",s.tagShow=0;continue}(s.tag.style.display==="none"||!s.tagW)&&(s.tag.style.display="",s.tagW=s.tag.offsetWidth||90,s.tagH=s.tag.offsetHeight||20),lh.push({r:s,d:a,x:(Os.x*.5+.5)*n,y:(-Os.y*.5+.5)*t,s:Math.max(L.tagMinScale,Math.min(1,L.tagNear/a))*e})}lh.sort((s,r)=>s.d-r.d);let i=[];for(let s of lh){let r=s.s,a=s.d>L.tagMaxDist-15?Math.max(0,(L.tagMaxDist-s.d)/15):1,o=u=>({x0:s.x-s.r.tagW*u/2-2,x1:s.x+s.r.tagW*u/2+2,y0:s.y-s.r.tagH*u-2,y1:s.y+2}),l=u=>i.some(d=>u.x0<d.x1&&u.x1>d.x0&&u.y0<d.y1&&u.y1>d.y0),c=o(r),h=!0;l(c)&&(r*=L.tagBehindScale,a=Math.min(a,L.tagBehindAlpha),c=o(r),h=!1),i.push(c),s.r.tagFull=h,s.r.tagRect=c,s.r.tagShow=a,s.r.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%) scale(${r.toFixed(3)})`,s.r.tag.style.opacity=a.toFixed(2),s.r.tag.style.zIndex=String(100-Math.round(s.d))}}function uf(){pt("camTag").innerHTML=on?`FREE RIDE &middot; ${_a[ln.mode]} CAM &middot; C / Y: CAMERA &middot; SHIFT / LB: LEAN BACK &middot; H / B: NO-HANDER &middot; R / X: PLAZA &middot; P: PAUSE`:`${_a[ln.mode]} CAM &middot; C / Y: CAMERA &middot; SHIFT / LB: WHEELIE &middot; P: PAUSE &middot; R: RESTART &middot; MX MAYHEM`}uf();function Ag(){if(Je){kE();return}rt.state="result";let t=Ho().map((i,s)=>{let r=i.laps.length?Math.min(...i.laps):0,a=i.finish?zo(i.finish):"DNF";return`<tr class="${i.you?"me":""}"><td>${s+1}</td><td><span class="chip" style="background:#${i.color.toString(16).padStart(6,"0")}"></span>${i.name}</td><td>${a}</td><td>${r?zo(r):"-"}</td><td>${i.b.stats.crashes}</td></tr>`}).join("");pt("resTable").innerHTML=`<tr><th>POS</th><th>RIDER</th><th>TIME</th><th>BEST LAP</th><th>CRASHES</th></tr>${t}`;let e=we.b.stats;pt("resSub").textContent=`Your landings: ${e.clean} clean, ${e.rough} rough, ${e.crashes} crash${e.crashes===1?"":"es"}. Longest air ${e.maxAir.toFixed(1)} s.`,pt("result").classList.remove("hidden"),pt("hud").classList.add("hidden"),Xi("","");for(let i of Be)i.tag.style.display="none"}var Pt=null,Xn={kind:"",race:null},ni={rounds:1,heat:L.meetHeatLaps,main:L.meetMainLaps},Ug=Math.random()*1e9>>>0,Oo=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Fg=n=>`<span class="chip" style="background:${rh(n.paint.main)}"></span>`,of=n=>`${Fg(n)}<span class="mNo">#${n.no}</span>${Oo(n.name)}${n.style?` <span class="mStyle">${gg[n.style]}</span>`:""}`;function Og(){Pt=new ah({gate:ko,seed:Ug,player:!0,rounds:ni.rounds,heatLaps:ni.heat,lcqLaps:ni.heat,mainLaps:ni.main})}function fh(){Ug=Math.random()*1e9>>>0,Og(),Bs("setup")}function Bg(n,t){!Pt||Xn.kind!=="setup"||(n==="rounds"?ni.rounds=ni.rounds>1?1:L.meetRounds:n==="heat"?ni.heat=t||ni.heat%3+1:n==="main"&&(ni.main=t||ni.main%5+1),Og(),Bs("setup"))}function zE(n){let t=Pt.line(n),e=Pt.raceSeed(Pt.races.indexOf(n)),i=1;t.forEach((s,r)=>{let a=s.you?we:Be[i++];if(a.spot=Sa[r],a.entry=s,a.you)return;a.name=s.name,a.pace=s.pace,a.paint=s.paint,a.color=s.paint.main,a.helmet=s.paint.helmet;let o=a.m.mat&&a.m.mat.userData.pal;o&&(o[1].set(s.paint.main),o[2].set(s.paint.accent),o[3].set(s.paint.helmet),o[4].set(s.paint.helmet2),a.m.mat.userData.setNo&&a.m.mat.userData.setNo(s.no)),a.tag.innerHTML=`<span class="chip" style="background:${rh(s.paint.main)}"></span>${Oo(s.name)}`,a.tagW=0,a.ai=ga(Sa[r],s.pace,Ma((e^(r+1)*2654435761)>>>0),{style:s.style})}),dh=n.laps,Xn.race=n}function df(){if(Pt)if(Ke.start(),Xn.kind==="setup"||Xn.kind==="programme"){let n=Pt.next();if(!n){Bs("podium");return}if(Pt.playerIn(n)){zE(n),br();return}let t=_g(me,Pt.line(n),Sa,n.laps,Pt.raceSeed(Pt.races.indexOf(n)),{level:pf()});Pt.record(n,t.rows),Xn.race=n,Bs("result")}else Xn.kind==="result"?Bs(Pt.roundDone()?"podium":"programme"):Xn.kind==="podium"?Pt.done()?Pt.rounds>1?Bs("champion"):fh():(Pt.nextRound(),Bs("programme")):Xn.kind==="champion"&&fh()}function kE(){let n=Xn.race,t=Ho().map(e=>({id:e.entry.id,finish:e.finish,best:e.laps.length?Math.min(...e.laps):0,crashes:e.b.stats.crashes,laps:e.laps}));Pt.record(n,t);for(let e of Be)e.tag.style.display="none";pt("hud").classList.add("hidden"),Xi("",""),Bs("result")}var HE={MAIN:'<b class="mIn">MAIN</b>',LCQ:'<b class="mLcq">LAST CHANCE</b>',OUT:'<b class="mOut">OUT</b>'};function Bs(n){Xn.kind=n,rt.state="meet",rt.paused=!1,pt("title").classList.add("hidden"),pt("result").classList.add("hidden"),pt("pause").classList.add("hidden"),pt("hud").classList.add("hidden");let t=Pt.rounds>1?`ROUND ${Pt.round} OF ${Pt.rounds} &middot; `:"",e=Pt.player,i="",s="",r="",a="CONTINUE",o=l=>l?zo(l):"DNF";if(n==="setup"||n==="programme"){let l=Pt.next();i=Pt.round===1&&n==="setup"?Pt.rounds>1?"CHAMPIONSHIP":"RACE MEETING":"PROGRAMME",s=`${t}${Pt.gate} on the gate. Top ${Pt.Q} in each heat go straight to the main; the next ${Pt.lcqFrom} ride the last chance, and its top ${Pt.transfer} join them. Main points ${L.meetPoints.slice(0,Pt.gate).join(", ")}.`;let c=u=>`<div class="mRace${u===l?" next":""}${u.result?" done":""}"><span class="mRn">${u.name}</span><span class="mRl">${u.laps} LAP${u.laps>1?"S":""}</span><span class="mRw">${u.result?"WON BY "+Oo(Pt.byId(u.result[0].id).name):u===l?Pt.playerIn(u)?"NEXT: YOU RIDE":u.entries?"NEXT":"":Pt.playerIn(u)?"YOU RIDE":""}</span></div>`;r+=`<div class="mRaces">${Pt.races.map(c).join("")}</div>`;let h=(u,d,f="")=>`<div class="mCol ${f}"><div class="mColH">${u}</div>${d.map(p=>{let y=Pt.byId(p);return`<div class="mRow${y.you?" me":""}">${of(y)}</div>`}).join("")}</div>`;if(!Pt.races[0].result||!Pt.races[1].result)r+=`<div class="mCols">${h("HEAT 1",Pt.races[0].entries)}${h("HEAT 2",Pt.races[1].entries)}</div>`;else{let u=f=>Pt.field.filter(p=>Pt.status[p.id]===f).map(p=>p.id),d=Pt.races[2];r+=`<div class="mCols">${h("THROUGH TO THE MAIN",Pt.races[3].entries||u("MAIN"),"in")}${h(d.result?"OUT":"LAST CHANCE",d.result?u("OUT"):d.entries,d.result?"out":"lcq")}${d.result?"":h("OUT",u("OUT"),"out")}</div>`}Pt.rounds>1&&Pt.round>1&&(r+=Rg(6)),n==="setup"&&(r+=`<div class="mOpts"><button type="button" class="smallBtn" data-opt="rounds">${Pt.rounds>1?`CHAMPIONSHIP: ${Pt.rounds} ROUNDS`:"ONE MEETING"}</button><button type="button" class="smallBtn" data-opt="heat">HEATS: ${ni.heat} LAP${ni.heat>1?"S":""}</button><button type="button" class="smallBtn" data-opt="main">MAIN: ${ni.main} LAP${ni.main>1?"S":""}</button></div>`),a=l?Pt.playerIn(l)?`RIDE ${l.name}`:`RUN ${l.name}`:"PODIUM"}else if(n==="result"){let l=Xn.race,c=l.kind==="main";i=l.name+(Pt.playerIn(l),"");let h=l.result.find(d=>d.id==="you");s=t+(h?`You finished ${h.place}${["st","nd","rd"][h.place-1]||"th"}${c?` (${h.pts} points)`:h.to==="MAIN"?": through to the main event":h.to==="LCQ"?": into the last chance race":h.to==="OUT"?": out of the meeting":""}.`:Pt.status.you==="OUT"?"You are out of this meeting; the computer riders ran it.":"You were not in this one: the computer riders ran it.");let u=l.result[0].finish;r=`<table class="mTable"><tr><th>POS</th><th>RIDER</th><th>TIME</th><th>BEST LAP</th><th>${c?"POINTS":"GOES TO"}</th></tr>${l.result.map(d=>{let f=Pt.byId(d.id);return`<tr class="${f.you?"me":""}"><td>${d.place}</td><td>${of(f)}</td><td>${d.place===1?o(d.finish):d.finish?"+"+(d.finish-u).toFixed(2):"DNF"}</td><td>${d.best?zo(d.best):"-"}</td><td>${c?d.pts:HE[d.to]||""}</td></tr>`}).join("")}</table>`,a=Pt.roundDone()?"PODIUM":"PROGRAMME"}else if(n==="podium"||n==="champion"){let l=n==="champion",c=l?Pt.standings():Pt.races[3].result.map(f=>Pt.byId(f.id)),h=f=>l?f.champ:Pt.races[3].result.find(p=>p.id===f.id).pts;i=l?"CHAMPIONS":Pt.rounds>1?`ROUND ${Pt.round} PODIUM`:"PODIUM";let u=c.indexOf(e)+1;s=l?`After ${Pt.rounds} rounds you are ${u?u+(["st","nd","rd"][u-1]||"th"):"unplaced"} with ${e.champ} points.`:u?`You finished the main event ${u}${["st","nd","rd"][u-1]||"th"} for ${h(e)} points.`:`You didn't make the main event this time (${Pt.classification().indexOf(e)+1}${["st","nd","rd"][Pt.classification().indexOf(e)]||"th"} overall).`;let d=f=>{let p=c[f];return p?`<div class="pod p${f+1}${p.you?" me":""}"><div class="podName">${Fg(p)}${Oo(p.name)}</div><div class="podNo">#${p.no}</div><div class="podPts">${h(p)} PTS</div><div class="podBlock" style="border-top-color:${rh(p.paint.main)}">${f+1}</div></div>`:""};r=`<div class="podWrap"><div class="podium">${d(1)}${d(0)}${d(2)}</div>`+(l||Pt.rounds>1?Rg(l?10:6):`<div class="mRest">${c.slice(3).map((f,p)=>`<span class="${f.you?"me":""}">${p+4}. ${Oo(f.name)} ${h(f)}</span>`).join("")}</div>`)+"</div>",a=l?"NEW CHAMPIONSHIP":Pt.done()?Pt.rounds>1?"FINAL STANDINGS":"NEW MEETING":`ROUND ${Pt.round+1}`}pt("meetH").textContent=i,pt("meetSub").innerHTML=s,pt("meetBody").innerHTML=r,pt("meetGo").innerHTML=`${a} <small>(Enter / A / tap)</small>`;for(let l of pt("meetBody").querySelectorAll("[data-opt]"))l.addEventListener("click",()=>Bg(l.dataset.opt));pt("meet").classList.remove("hidden"),pt("meet").scrollTop=0;for(let l of Be)l.tag.style.display="none";Xi("","")}function Rg(n){let t=Pt.standings(),e=Pt.player,i=t.indexOf(e),s=t.slice(0,n);return i>=n&&s.push(e),`<table class="mTable small"><tr><th>CHAMPIONSHIP</th><th></th><th>PTS</th></tr>${s.map(r=>`<tr class="${r.you?"me":""}"><td>${t.indexOf(r)+1}</td><td>${of(r)}</td><td>${r.champ}</td></tr>`).join("")}</table>`}pt("meetGo").addEventListener("click",()=>df());pt("meetMenu").addEventListener("click",()=>gh());hf(we);for(let n of Be)n.b||hf(n);pt("title").classList.remove("hidden");pt("startBtn").addEventListener("click",()=>{Ke.start(),va("race")});pt("meetBtn").addEventListener("click",()=>{Ke.start(),va("meet")});pt("freeBtn").addEventListener("click",()=>{Ke.start(),va("park")});pt("menuBtn").addEventListener("click",()=>gh());pt("startBtn").classList.toggle("alt",Ea!=="race");pt("freeBtn").classList.toggle("alt",!on);pt("meetBtn").classList.toggle("alt",!Je);on&&(pt("startBtn").innerHTML="QUICK RACE <small>(F / B / tap)</small>",pt("freeBtn").innerHTML="FREE RIDE <small>(Enter / A / tap)</small>");Je&&(pt("startBtn").innerHTML="QUICK RACE <small>(tap)</small>",pt("meetBtn").innerHTML="MEETING <small>(Enter / A / tap)</small>");pt("modeTip").textContent=on?"Free ride: one open park, six trails, no clock. Ride anywhere; R takes you back to the plaza facing the next trail.":Je?`Meeting: ${ko} riders on the gate, two heats, a last chance race and the main event, with points (or a ${L.meetRounds}-round championship).`:"Quick race: four riders, three laps, one gate drop. MEETING runs heats, a last chance and a main event for points; FREE RIDE is the open park.";pt("againBtn").addEventListener("click",()=>{Ke.start(),br()});pt("resumeBtn").addEventListener("click",()=>{rt.paused=!1,pt("pause").classList.add("hidden")});pt("qualTag").textContent=`GRAPHICS: ${qn.name} (G)`;function ff(){for(let n of document.querySelectorAll(".engBtn"))n.textContent=`ENGINE: ${Ke.kind==="4T"?"FOUR-STROKE 450":"TWO-STROKE"} (V)`;for(let n of document.querySelectorAll(".sndBtn"))n.textContent=`SOUND: ${ke.muted?"OFF":"ON"} (N)`}function zg(){Ke.setKind(Ke.kind==="4T"?"2T":"4T"),ke.engine=Ke.kind,Fs(ke),ff()}function pf(){return L.aiLevels[ke.level]}function kg(){pt("levelBtn").textContent=`RIDERS: ${pf().name}`}function GE(){let n=Object.keys(L.aiLevels);ke.level=n[(n.indexOf(ke.level)+1)%n.length],Fs(ke),kg()}pt("levelBtn").addEventListener("click",()=>{Ke.start(),GE()});kg();function Hg(){ke.muted=!ke.muted,Ke.setMuted(ke.muted),Fs(ke),ff()}for(let n of document.querySelectorAll(".engBtn"))n.addEventListener("click",()=>{Ke.start(),zg()});for(let n of document.querySelectorAll(".sndBtn"))n.addEventListener("click",()=>{Ke.start(),Hg()});ff();pt("qualTag").addEventListener("click",()=>{ke.q=(ke.q+1)%Lo.length,Fs(ke),location.reload()});window.__MX={T:me,riders:Be,G:rt,cam:ln,TUNE:L,renderer:zs,scene:xs,camera:ei,Q:qn,input:$e,audio:Ke,world:wi,lens:ph,settings:ke,realBikes:SE,setCam:n=>{ln.mode=n,ln.snap=!0,ke.cam=n,Fs(ke),uf()},predict:n=>ma(me,n),start:()=>br(),mode:Ea,park:on,toTitle:()=>gh(),ride:n=>mh(n),plazaSpot:n=>No(me,n),placeAt:(n,t,e,i)=>Do(me,n,t,e,i),force:n=>$e.force(n),tricks:mn,get meet(){return Pt},meetGo:()=>df(),meetOpt:(n,t)=>Bg(n,t),gate:ko,spots:Sa,get meetScreen(){return Xn.kind},get state(){return rt.state},get player(){return we.b},standings:()=>Ho().map(n=>n.name)};window.__mxBooted=!0;vE&&(Ke.start(),Je?fh():br());requestAnimationFrame(Pg);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
