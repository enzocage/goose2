(()=>{var Uu=Object.defineProperty;var Bp=Object.getOwnPropertyDescriptor;var zp=Object.getOwnPropertyNames;var Fp=Object.prototype.hasOwnProperty;var Mr=(r,e)=>()=>(r&&(e=r(r=0)),e);var Hp=(r,e)=>()=>(e||r((e={exports:{}}).exports,e),e.exports);var Vp=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of zp(e))!Fp.call(r,i)&&i!==t&&Uu(r,i,{get:()=>e[i],enumerable:!(n=Bp(e,i))||n.enumerable});return r};var Gp=r=>Vp(Uu({},"__esModule",{value:!0}),r);function hi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Dt[255&r]+Dt[r>>8&255]+Dt[r>>16&255]+Dt[r>>24&255]+"-"+Dt[255&e]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[63&t|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[255&n]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function wt(r,e,t){return Math.max(e,Math.min(t,r))}function Uc(r,e){return(r%e+e)%e}function Aa(r,e,t){return(1-t)*r+t*e}function Fi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Vt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}function cm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ro(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Tf(){let r=ro("canvas");return r.style.display="block",r}function Ta(r){r in Vu||(Vu[r]=!0,console.warn(r))}function tr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Wi(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}function Sl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Nc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function wl(r,e,t,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){Yr.fromArray(r,a);let o=i.x*Math.abs(Yr.x)+i.y*Math.abs(Yr.y)+i.z*Math.abs(Yr.z),l=e.dot(Yr),c=t.dot(Yr),h=n.dot(Yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Bl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}function Of(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}function Ds(r,e,t,n,i,a,s,o,l,c){r.getVertexPosition(o,Rs),r.getVertexPosition(l,Is),r.getVertexPosition(c,Ls);let h=(function(d,u,m,f,x,p,v,g){let y;if(y=u.side===1?f.intersectTriangle(v,p,x,!0,g):f.intersectTriangle(x,p,v,u.side===0,g),y===null)return null;ks.copy(g),ks.applyMatrix4(d.matrixWorld);let _=m.ray.origin.distanceTo(ks);return _<m.near||_>m.far?null:{distance:_,point:ks.clone(),object:d}})(r,e,t,n,Rs,Is,Ls,ad);if(h){let d=new b;Rr.getBarycoord(ad,Rs,Is,Ls,d),i&&(h.uv=Rr.getInterpolatedAttribute(i,o,l,c,d,new de)),a&&(h.uv1=Rr.getInterpolatedAttribute(a,o,l,c,d,new de)),s&&(h.normal=Rr.getInterpolatedAttribute(s,o,l,c,d,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new b,materialIndex:0};Rr.getNormal(Rs,Is,Ls,u.normal),h.face=u,h.barycoord=d}return h}function Ki(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(r){let e={};for(let t=0;t<r.length;t++){let n=Ki(r[t]);for(let i in n)e[i]=n[i]}return e}function um(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function dm(){let r=null,e=!1,t=null,n=null;function i(a,s){t(a,s),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Vf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(s,h),r.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=a.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(r.bindBuffer(o,a),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],m=c[d];m.start<=u.start+u.count+1?u.count=Math.max(u.count,m.start+m.count-u.start):(++h,c[h]=m)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let m=c[d];r.bufferSubData(o,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}function Wf(r,e,t,n,i,a,s){let o=new Ce(0),l,c,h=a===!0?0:1,d=null,u=0,m=null;function f(p){let v=p.isScene===!0?p.background:null;return v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v}function x(p,v){p.getRGB(Ns,um(r)),n.buffers.color.setClear(Ns.r,Ns.g,Ns.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(p,v=1){o.set(p),h=v,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(p){h=p,x(o,h)},render:function(p){let v=!1,g=f(p);g===null?x(o,h):g&&g.isColor&&(x(g,1),v=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(p,v){let g=f(v);g&&(g.isCubeTexture||g.mapping===ko)?(c===void 0&&(c=new He(new Xt(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ki(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Kr.copy(v.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(Kr)),c.material.toneMapped=qe.getTransfer(g.colorSpace)!==Qe,d===g&&u===g.version&&m===r.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,m=r.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new He(new ai(2,2),new pn({name:"BackgroundMaterial",uniforms:Ki(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(g.colorSpace)!==Qe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&m===r.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,m=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}}}function Xf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),a=i,s=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let g=[],y=[],_=[];for(let C=0;C<t;C++)g[C]=0,y[C]=0,_[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=a.newAttributes;for(let g=0,y=v.length;g<y;g++)v[g]=0}function d(v){u(v,0)}function u(v,g){let y=a.newAttributes,_=a.enabledAttributes,C=a.attributeDivisors;y[v]=1,_[v]===0&&(r.enableVertexAttribArray(v),_[v]=1),C[v]!==g&&(r.vertexAttribDivisor(v,g),C[v]=g)}function m(){let v=a.newAttributes,g=a.enabledAttributes;for(let y=0,_=g.length;y<_;y++)g[y]!==v[y]&&(r.disableVertexAttribArray(y),g[y]=0)}function f(v,g,y,_,C,T,P){P===!0?r.vertexAttribIPointer(v,g,y,C,T):r.vertexAttribPointer(v,g,y,_,C,T)}function x(){p(),s=!0,a!==i&&(a=i,o(a.object))}function p(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,g,y,_,C){let T=!1,P=(function(U,N,O){let W=O.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let $=V[N.id];$===void 0&&($={},V[N.id]=$);let q=$[W];return q===void 0&&(q=c(r.createVertexArray()),$[W]=q),q})(_,y,g);a!==P&&(a=P,o(a.object)),T=(function(U,N,O,W){let V=a.attributes,$=N.attributes,q=0,J=O.getAttributes();for(let ee in J)if(J[ee].location>=0){let me=V[ee],R=$[ee];if(R===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(R=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(R=U.instanceColor)),me===void 0||me.attribute!==R||R&&me.data!==R.data)return!0;q++}return a.attributesNum!==q||a.index!==W})(v,_,y,C),T&&(function(U,N,O,W){let V={},$=N.attributes,q=0,J=O.getAttributes();for(let ee in J)if(J[ee].location>=0){let me=$[ee];me===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(me=U.instanceColor));let R={};R.attribute=me,me&&me.data&&(R.data=me.data),V[ee]=R,q++}a.attributes=V,a.attributesNum=q,a.index=W})(v,_,y,C),C!==null&&e.update(C,r.ELEMENT_ARRAY_BUFFER),(T||s)&&(s=!1,(function(U,N,O,W){h();let V=W.attributes,$=O.getAttributes(),q=N.defaultAttributeValues;for(let J in $){let ee=$[J];if(ee.location>=0){let me=V[J];if(me===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(me=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(me=U.instanceColor)),me!==void 0){let R=me.normalized,B=me.itemSize,ie=e.get(me);if(ie===void 0)continue;let F=ie.buffer,j=ie.type,K=ie.bytesPerElement,he=j===r.INT||j===r.UNSIGNED_INT||me.gpuType===Lh;if(me.isInterleavedBufferAttribute){let ue=me.data,E=ue.stride,M=me.offset;if(ue.isInstancedInterleavedBuffer){for(let I=0;I<ee.locationSize;I++)u(ee.location+I,ue.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let I=0;I<ee.locationSize;I++)d(ee.location+I);r.bindBuffer(r.ARRAY_BUFFER,F);for(let I=0;I<ee.locationSize;I++)f(ee.location+I,B/ee.locationSize,j,R,E*K,(M+B/ee.locationSize*I)*K,he)}else{if(me.isInstancedBufferAttribute){for(let ue=0;ue<ee.locationSize;ue++)u(ee.location+ue,me.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ue=0;ue<ee.locationSize;ue++)d(ee.location+ue);r.bindBuffer(r.ARRAY_BUFFER,F);for(let ue=0;ue<ee.locationSize;ue++)f(ee.location+ue,B/ee.locationSize,j,R,B*K,B/ee.locationSize*ue*K,he)}}else if(q!==void 0){let R=q[J];if(R!==void 0)switch(R.length){case 2:r.vertexAttrib2fv(ee.location,R);break;case 3:r.vertexAttrib3fv(ee.location,R);break;case 4:r.vertexAttrib4fv(ee.location,R);break;default:r.vertexAttrib1fv(ee.location,R)}}}}m()})(v,g,y,_),C!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))},reset:x,resetDefaultState:p,dispose:function(){x();for(let v in n){let g=n[v];for(let y in g){let _=g[y];for(let C in _)l(_[C].object),delete _[C];delete g[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let g=n[v.id];for(let y in g){let _=g[y];for(let C in _)l(_[C].object),delete _[C];delete g[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let g in n){let y=n[g];if(y[v.id]===void 0)continue;let _=y[v.id];for(let C in _)l(_[C].object),delete _[C];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:m}}function qf(r,e,t){let n;function i(a,s,o){o!==0&&(r.drawArraysInstanced(n,a,s,o),t.update(s,n,o))}this.setMode=function(a){n=a},this.render=function(a,s){r.drawArrays(n,a,s),t.update(s,n,1)},this.renderInstances=i,this.renderMultiDraw=function(a,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(a,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<a.length;h++)i(a[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,a,0,s,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=s[d]*l[d];t.update(h,n,1)}}}function jf(r,e,t,n){let i;function a(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(u){return u===Hn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let m=u===ja&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Lr&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==er&&!m)},precision:s,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Yf(r){let e=this,t=null,n=0,i=!1,a=!1,s=new un,o=new ke,l={value:null,needsUpdate:!1};function c(h,d,u,m){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,m!==!0||x===null){let p=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let g=0,y=u;g!==f;++g,y+=4)s.copy(h[g]).applyMatrix4(v,o),s.normal.toArray(x,y),x[y+3]=s.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,p=r.get(h);if(!i||m===null||m.length===0||a&&!x)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let v=a?0:n,g=4*v,y=p.clippingState||null;l.value=y,y=c(m,d,g,u);for(let _=0;_!==g;++_)y[_]=t[_];p.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function $f(r){let e=new WeakMap;function t(i,a){return a===ic?i.mapping=qi:a===ac&&(i.mapping=ji),i}function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===ic||a===ac){if(e.has(i))return t(e.get(i).texture,i.mapping);{let s=i.image;if(s&&s.height>0){let o=new Fc(s.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}function ud(r,e,t){let n=new nr(r,e,t);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function dd(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function md(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Zf(r){let e=new WeakMap,t=null;function n(i){let a=i.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,s=a===ic||a===ac,o=a===qi||a===ji;if(s||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new ho(r)),l=s?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return s&&h&&h.height>0||o&&h&&(function(d){let u=0,m=6;for(let f=0;f<m;f++)d[f]!==void 0&&u++;return u===m})(h)?(t===null&&(t=new ho(r)),l=s?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Kf(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jf(r,e,t,n){let i={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let m=0,f=u.length;m<f;m++)e.remove(u[m])}c.removeEventListener("dispose",s),delete i[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let x=h.array;u=h.version;for(let p=0,v=x.length;p<v;p+=3){let g=x[p+0],y=x[p+1],_=x[p+2];c.push(g,y,y,_,_,g)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let p=0,v=x.length/3-1;p<v;p+=3){let g=p+0,y=p+1,_=p+2;c.push(g,y,y,_,_,g)}}}let m=new(cm(c)?oo:so)(c,1);m.version=u;let f=a.get(l);f&&e.remove(f),a.set(l,m)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",s),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let m=0,f=u.length;m<f;m++)e.update(u[m],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Qf(r,e,t){let n,i,a;function s(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*a,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,a=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*a),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)s(o[u]/a,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let u=0;for(let m=0;m<c;m++)u+=l[m]*h[m];t.update(u,n,1)}}}function e0(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function t0(r,e,t){let n=new WeakMap,i=new Ze;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(s);if(d===void 0||d.count!==h){let U=function(){T.dispose(),n.delete(s),s.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,x=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],v=s.morphAttributes.color||[],g=0;u===!0&&(g=1),m===!0&&(g=2),f===!0&&(g=3);let y=s.attributes.position.count*g,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*_*4*h),T=new ao(C,y,_,h);T.type=er,T.needsUpdate=!0;let P=4*g;for(let N=0;N<h;N++){let O=x[N],W=p[N],V=v[N],$=y*_*4*N;for(let q=0;q<O.count;q++){let J=q*P;u===!0&&(i.fromBufferAttribute(O,q),C[$+J+0]=i.x,C[$+J+1]=i.y,C[$+J+2]=i.z,C[$+J+3]=0),m===!0&&(i.fromBufferAttribute(W,q),C[$+J+4]=i.x,C[$+J+5]=i.y,C[$+J+6]=i.z,C[$+J+7]=0),f===!0&&(i.fromBufferAttribute(V,q),C[$+J+8]=i.x,C[$+J+9]=i.y,C[$+J+10]=i.z,C[$+J+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:T,size:new de(y,_)},n.set(s,d),s.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let m=s.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",m),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function n0(r,e,t,n){let i=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}function ia(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,a=fd[i];if(a===void 0&&(a=new Float32Array(i),fd[i]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Mt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function No(r,e){let t=gd[e];t===void 0&&(t=new Int32Array(e),gd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function r0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function i0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2fv(this.addr,e),Mt(t,e)}}function a0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;r.uniform3fv(this.addr,e),Mt(t,e)}}function s0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4fv(this.addr,e),Mt(t,e)}}function o0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;xd.set(n),r.uniformMatrix2fv(this.addr,!1,xd),Mt(t,n)}}function l0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;yd.set(n),r.uniformMatrix3fv(this.addr,!1,yd),Mt(t,n)}}function c0(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,n))return;vd.set(n),r.uniformMatrix4fv(this.addr,!1,vd),Mt(t,n)}}function h0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function u0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2iv(this.addr,e),Mt(t,e)}}function d0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3iv(this.addr,e),Mt(t,e)}}function m0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4iv(this.addr,e),Mt(t,e)}}function p0(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function f0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;r.uniform2uiv(this.addr,e),Mt(t,e)}}function g0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;r.uniform3uiv(this.addr,e),Mt(t,e)}}function v0(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;r.uniform4uiv(this.addr,e),Mt(t,e)}}function y0(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),a;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(pd.compareFunction=515,a=pd):a=mm,t.setTexture2D(e||a,i)}function x0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fm,i)}function _0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||gm,i)}function b0(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||pm,i)}function M0(r,e){r.uniform1fv(this.addr,e)}function S0(r,e){let t=ia(e,this.size,2);r.uniform2fv(this.addr,t)}function E0(r,e){let t=ia(e,this.size,3);r.uniform3fv(this.addr,t)}function w0(r,e){let t=ia(e,this.size,4);r.uniform4fv(this.addr,t)}function T0(r,e){let t=ia(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function A0(r,e){let t=ia(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function C0(r,e){let t=ia(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function R0(r,e){r.uniform1iv(this.addr,e)}function I0(r,e){r.uniform2iv(this.addr,e)}function L0(r,e){r.uniform3iv(this.addr,e)}function P0(r,e){r.uniform4iv(this.addr,e)}function k0(r,e){r.uniform1uiv(this.addr,e)}function D0(r,e){r.uniform2uiv(this.addr,e)}function U0(r,e){r.uniform3uiv(this.addr,e)}function N0(r,e){r.uniform4uiv(this.addr,e)}function O0(r,e,t){let n=this.cache,i=e.length,a=No(t,i);bt(n,a)||(r.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||mm,a[s])}function B0(r,e,t){let n=this.cache,i=e.length,a=No(t,i);bt(n,a)||(r.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||fm,a[s])}function z0(r,e,t){let n=this.cache,i=e.length,a=No(t,i);bt(n,a)||(r.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||gm,a[s])}function F0(r,e,t){let n=this.cache,i=e.length,a=No(t,i);bt(n,a)||(r.uniform1iv(this.addr,a),Mt(n,a));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||pm,a[s])}function _d(r,e){r.seq.push(e),r.map[e.id]=e}function H0(r,e,t){let n=r.name,i=n.length;for(jl.lastIndex=0;;){let a=jl.exec(n),s=jl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===i){_d(t,c===void 0?new Hc(o,r,e):new Vc(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Gc(o),_d(t,h)),t=h}}}function bd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}function Sd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let m=d;m<u;m++){let f=m+1;h.push(`${f===l?">":" "} ${f}: ${c[m]}`)}return h.join(`
`)})(r.getShaderSource(e),s)}return i}function G0(r,e){let t=(function(n){qe._getMatrix(Md,qe.workingColorSpace,n);let i=`mat3( ${Md.elements.map((a=>a.toFixed(4)))} )`;switch(qe.getTransfer(n)){case Do:return[i,"LinearTransferOETF"];case Qe:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W0(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function X0(){return qe.getLuminanceCoefficients(Bs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Bs.x.toFixed(4)}, ${Bs.y.toFixed(4)}, ${Bs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sa(r){return r!==""}function Ed(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Wc(r){return r.replace(q0,Y0)}function Y0(r,e){let t=Ue[e];if(t===void 0){let n=j0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Wc(t)}function Td(r){return r.replace($0,Z0)}function Z0(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Ad(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function K0(r,e,t,n){let i=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(W){let V="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===1?V="SHADOWMAP_TYPE_PCF":W.shadowMapType===2?V="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===3&&(V="SHADOWMAP_TYPE_VSM"),V})(t),c=(function(W){let V="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case qi:case ji:V="ENVMAP_TYPE_CUBE";break;case ko:V="ENVMAP_TYPE_CUBE_UV"}return V})(t),h=(function(W){let V="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===ji&&(V="ENVMAP_MODE_REFRACTION"),V})(t),d=(function(W){let V="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case 0:V="ENVMAP_BLENDING_MULTIPLY";break;case 1:V="ENVMAP_BLENDING_MIX";break;case 2:V="ENVMAP_BLENDING_ADD"}return V})(t),u=(function(W){let V=W.envMapCubeUVHeight;if(V===null)return null;let $=Math.log2(V)-2,q=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,$),112)),texelHeight:q,maxMip:$}})(t),m=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)})(t),f=(function(W){let V=[];for(let $ in W){let q=W[$];q!==!1&&V.push("#define "+$+" "+q)}return V.join(`
`)})(a),x=i.createProgram(),p,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sa).join(`
`),v.length>0&&(v+=`
`)):(p=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),v=[Ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ue.tonemapping_pars_fragment:"",t.toneMapping!==0?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),s=Wc(s),s=Ed(s,t),s=wd(s,t),o=Wc(o),o=Ed(o,t),o=wd(o,t),s=Td(s),o=Td(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+p+s,_=g+v+o,C=bd(i,i.VERTEX_SHADER,y),T=bd(i,i.FRAGMENT_SHADER,_);function P(W){if(r.debug.checkShaderErrors){let V=i.getProgramInfoLog(x).trim(),$=i.getShaderInfoLog(C).trim(),q=i.getShaderInfoLog(T).trim(),J=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,C,T);else{let me=Sd(i,C,"vertex"),R=Sd(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+V+`
`+me+`
`+R)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):$!==""&&q!==""||(ee=!1);ee&&(W.diagnostics={runnable:J,programLog:V,vertexShader:{log:$,prefix:p},fragmentShader:{log:q,prefix:v}})}i.deleteShader(C),i.deleteShader(T),U=new Xi(i,x),N=(function(V,$){let q={},J=V.getProgramParameter($,V.ACTIVE_ATTRIBUTES);for(let ee=0;ee<J;ee++){let me=V.getActiveAttrib($,ee),R=me.name,B=1;me.type===V.FLOAT_MAT2&&(B=2),me.type===V.FLOAT_MAT3&&(B=3),me.type===V.FLOAT_MAT4&&(B=4),q[R]={type:me.type,location:V.getAttribLocation($,R),locationSize:B}}return q})(i,x)}let U,N;i.attachShader(x,C),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x),this.getUniforms=function(){return U===void 0&&P(this),U},this.getAttributes=function(){return N===void 0&&P(this),N};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(x,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}function Q0(r,e,t,n,i,a,s){let o=new Ua,l=new Xc,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,m=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(p){return c.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,g,y,_){let C=y.fog,T=_.geometry,P=p.isMeshStandardMaterial?y.environment:null,U=(p.isMeshStandardMaterial?t:e).get(p.envMap||P),N=U&&U.mapping===ko?U.image.height:null,O=f[p.type];p.precision!==null&&(m=i.getMaxPrecision(p.precision),m!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",m,"instead."));let W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=W!==void 0?W.length:0,$,q,J,ee,me=0;if(T.morphAttributes.position!==void 0&&(me=1),T.morphAttributes.normal!==void 0&&(me=2),T.morphAttributes.color!==void 0&&(me=3),O){let fa=Fn[O];$=fa.vertexShader,q=fa.fragmentShader}else $=p.vertexShader,q=p.fragmentShader,l.update(p),J=l.getVertexShaderID(p),ee=l.getFragmentShaderID(p);let R=r.getRenderTarget(),B=r.state.buffers.depth.getReversed(),ie=_.isInstancedMesh===!0,F=_.isBatchedMesh===!0,j=!!p.map,K=!!p.matcap,he=!!U,ue=!!p.aoMap,E=!!p.lightMap,M=!!p.bumpMap,I=!!p.normalMap,k=!!p.displacementMap,A=!!p.emissiveMap,D=!!p.metalnessMap,S=!!p.roughnessMap,L=p.anisotropy>0,H=p.clearcoat>0,oe=p.dispersion>0,z=p.iridescence>0,ae=p.sheen>0,ne=p.transmission>0,le=L&&!!p.anisotropyMap,ve=H&&!!p.clearcoatMap,ge=H&&!!p.clearcoatNormalMap,Se=H&&!!p.clearcoatRoughnessMap,Re=z&&!!p.iridescenceMap,Xe=z&&!!p.iridescenceThicknessMap,ze=ae&&!!p.sheenColorMap,Ee=ae&&!!p.sheenRoughnessMap,$e=!!p.specularMap,tt=!!p.specularColorMap,lt=!!p.specularIntensityMap,be=ne&&!!p.transmissionMap,Ve=ne&&!!p.thicknessMap,et=!!p.gradientMap,Ei=!!p.alphaMap,fs=p.alphaTest>0,Sn=!!p.alphaHash,Bn=!!p.extensions,Gr=0;p.toneMapped&&(R!==null&&R.isXRRenderTarget!==!0||(Gr=r.toneMapping));let G={shaderID:O,shaderType:p.type,shaderName:p.name,vertexShader:$,fragmentShader:q,defines:p.defines,customVertexShaderID:J,customFragmentShaderID:ee,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:m,batching:F,batchingColor:F&&_._colorsTexture!==null,instancing:ie,instancingColor:ie&&_.instanceColor!==null,instancingMorph:ie&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:R===null?r.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ra,alphaToCoverage:!!p.alphaToCoverage,map:j,matcap:K,envMap:he,envMapMode:he&&U.mapping,envMapCubeUVHeight:N,aoMap:ue,lightMap:E,bumpMap:M,normalMap:I,displacementMap:u&&k,emissiveMap:A,normalMapObjectSpace:I&&p.normalMapType===1,normalMapTangentSpace:I&&p.normalMapType===0,metalnessMap:D,roughnessMap:S,anisotropy:L,anisotropyMap:le,clearcoat:H,clearcoatMap:ve,clearcoatNormalMap:ge,clearcoatRoughnessMap:Se,dispersion:oe,iridescence:z,iridescenceMap:Re,iridescenceThicknessMap:Xe,sheen:ae,sheenColorMap:ze,sheenRoughnessMap:Ee,specularMap:$e,specularColorMap:tt,specularIntensityMap:lt,transmission:ne,transmissionMap:be,thicknessMap:Ve,gradientMap:et,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:Ei,alphaTest:fs,alphaHash:Sn,combine:p.combine,mapUv:j&&x(p.map.channel),aoMapUv:ue&&x(p.aoMap.channel),lightMapUv:E&&x(p.lightMap.channel),bumpMapUv:M&&x(p.bumpMap.channel),normalMapUv:I&&x(p.normalMap.channel),displacementMapUv:k&&x(p.displacementMap.channel),emissiveMapUv:A&&x(p.emissiveMap.channel),metalnessMapUv:D&&x(p.metalnessMap.channel),roughnessMapUv:S&&x(p.roughnessMap.channel),anisotropyMapUv:le&&x(p.anisotropyMap.channel),clearcoatMapUv:ve&&x(p.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(p.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(p.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(p.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(p.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(p.sheenRoughnessMap.channel),specularMapUv:$e&&x(p.specularMap.channel),specularColorMapUv:tt&&x(p.specularColorMap.channel),specularIntensityMapUv:lt&&x(p.specularIntensityMap.channel),transmissionMapUv:be&&x(p.transmissionMap.channel),thicknessMapUv:Ve&&x(p.thicknessMap.channel),alphaMapUv:Ei&&x(p.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(I||L),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!T.attributes.uv&&(j||Ei),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:B,skinning:_.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gr,decodeVideoTexture:j&&p.map.isVideoTexture===!0&&qe.getTransfer(p.map.colorSpace)===Qe,decodeVideoTextureEmissive:A&&p.emissiveMap.isVideoTexture===!0&&qe.getTransfer(p.emissiveMap.colorSpace)===Qe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Bn&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bn&&p.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)v.push(g),v.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)})(v,p),(function(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)})(v,p),v.push(r.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=f[p.type],g;if(v){let y=Fn[v];g=zf.clone(y.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,v){let g;for(let y=0,_=h.length;y<_;y++){let C=h[y];if(C.cacheKey===v){g=C,++g.usedTimes;break}}return g===void 0&&(g=new K0(r,v,p,a),h.push(g)),g},releaseProgram:function(p){if(--p.usedTimes==0){let v=h.indexOf(p);h[v]=h[h.length-1],h.pop(),p.destroy()}},releaseShaderCache:function(p){l.remove(p)},programs:h,dispose:function(){l.dispose()}}}function eg(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function tg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Cd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Rd(){let r=[],e=0,t=[],n=[],i=[];function a(s,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:d},r[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(s,o,l,c,h,d){let u=a(s,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=r.length;s<o;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||tg),n.length>1&&n.sort(o||Cd),i.length>1&&i.sort(o||Cd)}}}function ng(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Rd,r.set(e,[i])):t>=n.length?(i=new Rd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function rg(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new Ce};break;case"SpotLight":t={position:new b,direction:new b,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new b,halfWidth:new b,halfHeight:new b}}return r[e.id]=t,t}}}function ag(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function sg(r){let e=new rg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new b);let i=new b,a=new Ne,s=new Ne;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,u=0,m=0,f=0,x=0,p=0,v=0,g=0,y=0,_=0,C=0;o.sort(ag);for(let P=0,U=o.length;P<U;P++){let N=o[P],O=N.color,W=N.intensity,V=N.distance,$=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=O.r*W,c+=O.g*W,h+=O.b*W;else if(N.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(N.sh.coefficients[q],W);C++}else if(N.isDirectionalLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.directionalShadow[d]=ee,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=N.shadow.matrix,p++}n.directional[d]=q,d++}else if(N.isSpotLight){let q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(O).multiplyScalar(W),q.distance=V,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,n.spot[m]=q;let J=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,J.updateMatrices(N),N.castShadow&&_++),n.spotLightMatrix[m]=J.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,n.spotShadow[m]=ee,n.spotShadowMap[m]=$,g++}m++}else if(N.isRectAreaLight){let q=e.get(N);q.color.copy(O).multiplyScalar(W),q.halfWidth.set(.5*N.width,0,0),q.halfHeight.set(0,.5*N.height,0),n.rectArea[f]=q,f++}else if(N.isPointLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let J=N.shadow,ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,n.pointShadow[u]=ee,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=N.shadow.matrix,v++}n.point[u]=q,u++}else if(N.isHemisphereLight){let q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(W),q.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[x]=q,x++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let T=n.hash;T.directionalLength===d&&T.pointLength===u&&T.spotLength===m&&T.rectAreaLength===f&&T.hemiLength===x&&T.numDirectionalShadows===p&&T.numPointShadows===v&&T.numSpotShadows===g&&T.numSpotMaps===y&&T.numLightProbes===C||(n.directional.length=d,n.spot.length=m,n.rectArea.length=f,n.point.length=u,n.hemi.length=x,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,T.directionalLength=d,T.pointLength=u,T.spotLength=m,T.rectAreaLength=f,T.hemiLength=x,T.numDirectionalShadows=p,T.numPointShadows=v,T.numSpotShadows=g,T.numSpotMaps=y,T.numLightProbes=C,n.version=ig++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,m=0,f=l.matrixWorldInverse;for(let x=0,p=o.length;x<p;x++){let v=o[x];if(v.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),c++}else if(v.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let g=n.rectArea[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),s.identity(),a.copy(v.matrixWorld),a.premultiply(f),s.extractRotation(a),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),u++}else if(v.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let g=n.hemi[m];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(f),m++}}},state:n}}function Id(r){let e=new sg(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(a){i.camera=a,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){t.push(a)},pushShadow:function(a){n.push(a)}}}function og(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),a;return i===void 0?(a=new Id(r),e.set(t,[a])):n>=i.length?(a=new Id(r),i.push(a)):a=i[n],a},dispose:function(){e=new WeakMap}}}function lg(r,e,t){let n=new Ji,i=new de,a=new de,s=new Ze,o=new jc({depthPacking:3201}),l=new Yc,c={},h=t.maxTextureSize,d={[Wp]:1,[Xp]:0,[qp]:2},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function g(T,P){let U=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new nr(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(P,null,U,u,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(P,null,U,m,x,null)}function y(T,P,U,N){let O=null,W=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(W!==void 0)O=W;else if(O=U.isPointLight===!0?l:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let V=O.uuid,$=P.uuid,q=c[V];q===void 0&&(q={},c[V]=q);let J=q[$];J===void 0&&(J=O.clone(),q[$]=J,P.addEventListener("dispose",C)),O=J}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=N===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:d[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,U.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=U),O}function _(T,P,U,N,O){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===3)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let V=e.update(T),$=T.material;if(Array.isArray($)){let q=V.groups;for(let J=0,ee=q.length;J<ee;J++){let me=q[J],R=$[me.materialIndex];if(R&&R.visible){let B=y(T,R,N,O);T.onBeforeShadow(r,T,P,U,V,B,me),r.renderBufferDirect(U,null,V,B,T,me),T.onAfterShadow(r,T,P,U,V,B,me)}}}else if($.visible){let q=y(T,$,N,O);T.onBeforeShadow(r,T,P,U,V,q,null),r.renderBufferDirect(U,null,V,q,T,null),T.onAfterShadow(r,T,P,U,V,q,null)}}let W=T.children;for(let V=0,$=W.length;V<$;V++)_(W[V],P,U,N,O)}function C(T){T.target.removeEventListener("dispose",C);for(let P in c){let U=c[P],N=T.target.uuid;N in U&&(U[N].dispose(),delete U[N])}}this.render=function(T,P,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let N=r.getRenderTarget(),O=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),V=r.state;V.setBlending(0),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=v!==3&&this.type===3,q=v===3&&this.type!==3;for(let J=0,ee=T.length;J<ee;J++){let me=T[J],R=me.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);let B=R.getFrameExtents();if(i.multiply(B),a.copy(R.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/B.x),i.x=a.x*B.x,R.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/B.y),i.y=a.y*B.y,R.mapSize.y=a.y)),R.map===null||$===!0||q===!0){let F=this.type!==3?{minFilter:In,magFilter:In}:{};R.map!==null&&R.map.dispose(),R.map=new nr(i.x,i.y,F),R.map.texture.name=me.name+".shadowMap",R.camera.updateProjectionMatrix()}r.setRenderTarget(R.map),r.clear();let ie=R.getViewportCount();for(let F=0;F<ie;F++){let j=R.getViewport(F);s.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),V.viewport(s),R.updateMatrices(me,F),n=R.getFrustum(),_(P,U,R.camera,me,this.type)}R.isPointLightShadow!==!0&&this.type===3&&g(R,U),R.needsUpdate=!1}v=this.type,p.needsUpdate=!1,r.setRenderTarget(N,O,W)}}function hg(r,e){let t=new function(){let S=!1,L=new Ze,H=null,oe=new Ze(0,0,0,0);return{setMask:function(z){H===z||S||(r.colorMask(z,z,z,z),H=z)},setLocked:function(z){S=z},setClear:function(z,ae,ne,le,ve){ve===!0&&(z*=le,ae*=le,ne*=le),L.set(z,ae,ne,le),oe.equals(L)===!1&&(r.clearColor(z,ae,ne,le),oe.copy(L))},reset:function(){S=!1,H=null,oe.set(-1,0,0,0)}}},n=new function(){let S=!1,L=!1,H=null,oe=null,z=null;return{setReversed:function(ae){if(L!==ae){let ne=e.get("EXT_clip_control");L?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let le=z;z=null,this.setClear(le)}L=ae},getReversed:function(){return L},setTest:function(ae){ae?he(r.DEPTH_TEST):ue(r.DEPTH_TEST)},setMask:function(ae){H===ae||S||(r.depthMask(ae),H=ae)},setFunc:function(ae){if(L&&(ae=cg[ae]),oe!==ae){switch(ae){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}oe=ae}},setLocked:function(ae){S=ae},setClear:function(ae){z!==ae&&(L&&(ae=1-ae),r.clearDepth(ae),z=ae)},reset:function(){S=!1,H=null,oe=null,z=null,L=!1}}},i=new function(){let S=!1,L=null,H=null,oe=null,z=null,ae=null,ne=null,le=null,ve=null;return{setTest:function(ge){S||(ge?he(r.STENCIL_TEST):ue(r.STENCIL_TEST))},setMask:function(ge){L===ge||S||(r.stencilMask(ge),L=ge)},setFunc:function(ge,Se,Re){H===ge&&oe===Se&&z===Re||(r.stencilFunc(ge,Se,Re),H=ge,oe=Se,z=Re)},setOp:function(ge,Se,Re){ae===ge&&ne===Se&&le===Re||(r.stencilOp(ge,Se,Re),ae=ge,ne=Se,le=Re)},setLocked:function(ge){S=ge},setClear:function(ge){ve!==ge&&(r.clearStencil(ge),ve=ge)},reset:function(){S=!1,L=null,H=null,oe=null,z=null,ae=null,ne=null,le=null,ve=null}}},a=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,f=null,x=null,p=null,v=null,g=null,y=null,_=new Ce(0,0,0),C=0,T=!1,P=null,U=null,N=null,O=null,W=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,q=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=q>=1):J.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=q>=2);let ee=null,me={},R=r.getParameter(r.SCISSOR_BOX),B=r.getParameter(r.VIEWPORT),ie=new Ze().fromArray(R),F=new Ze().fromArray(B);function j(S,L,H,oe){let z=new Uint8Array(4),ae=r.createTexture();r.bindTexture(S,ae),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<H;ne++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,oe,0,r.RGBA,r.UNSIGNED_BYTE,z):r.texImage2D(L+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,z);return ae}let K={};function he(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function ue(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}K[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),he(r.DEPTH_TEST),n.setFunc(3),k(!1),A(1),he(r.CULL_FACE),I(0);let E={[ei]:r.FUNC_ADD,[jp]:r.FUNC_SUBTRACT,[Yp]:r.FUNC_REVERSE_SUBTRACT};E[103]=r.MIN,E[104]=r.MAX;let M={[$p]:r.ZERO,[Zp]:r.ONE,[Kp]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[rf]:r.SRC_ALPHA_SATURATE,[tf]:r.DST_COLOR,[Qp]:r.DST_ALPHA,[Jp]:r.ONE_MINUS_SRC_COLOR,[rc]:r.ONE_MINUS_SRC_ALPHA,[nf]:r.ONE_MINUS_DST_COLOR,[ef]:r.ONE_MINUS_DST_ALPHA,[af]:r.CONSTANT_COLOR,[sf]:r.ONE_MINUS_CONSTANT_COLOR,[of]:r.CONSTANT_ALPHA,[lf]:r.ONE_MINUS_CONSTANT_ALPHA};function I(S,L,H,oe,z,ae,ne,le,ve,ge){if(S!==0){if(u===!1&&(he(r.BLEND),u=!0),S===5)z=z||L,ae=ae||H,ne=ne||oe,L===f&&z===v||(r.blendEquationSeparate(E[L],E[z]),f=L,v=z),H===x&&oe===p&&ae===g&&ne===y||(r.blendFuncSeparate(M[H],M[oe],M[ae],M[ne]),x=H,p=oe,g=ae,y=ne),le.equals(_)!==!1&&ve===C||(r.blendColor(le.r,le.g,le.b,ve),_.copy(le),C=ve),m=S,T=!1;else if(S!==m||ge!==T){if(f===ei&&v===ei||(r.blendEquation(r.FUNC_ADD),f=ei,v=ei),ge)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}x=null,p=null,g=null,y=null,_.set(0,0,0),C=0,m=S,T=ge}}else u===!0&&(ue(r.BLEND),u=!1)}function k(S){P!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),P=S)}function A(S){S!==0?(he(r.CULL_FACE),S!==U&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ue(r.CULL_FACE),U=S}function D(S,L,H){S?(he(r.POLYGON_OFFSET_FILL),O===L&&W===H||(r.polygonOffset(L,H),O=L,W=H)):ue(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:he,disable:ue,bindFramebuffer:function(S,L){return l[S]!==L&&(r.bindFramebuffer(S,L),l[S]=L,S===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),S===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(S,L){let H=h,oe=!1;if(S){H=c.get(L),H===void 0&&(H=[],c.set(L,H));let z=S.textures;if(H.length!==z.length||H[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,ne=z.length;ae<ne;ae++)H[ae]=r.COLOR_ATTACHMENT0+ae;H.length=z.length,oe=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,oe=!0);oe&&r.drawBuffers(H)},useProgram:function(S){return d!==S&&(r.useProgram(S),d=S,!0)},setBlending:I,setMaterial:function(S,L){S.side===2?ue(r.CULL_FACE):he(r.CULL_FACE);let H=S.side===1;L&&(H=!H),k(H),S.blending===1&&S.transparent===!1?I(0):I(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let oe=S.stencilWrite;i.setTest(oe),oe&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),D(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):ue(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:A,setLineWidth:function(S){S!==N&&($&&r.lineWidth(S),N=S)},setPolygonOffset:D,setScissorTest:function(S){S?he(r.SCISSOR_TEST):ue(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+V-1),ee!==S&&(r.activeTexture(S),ee=S)},bindTexture:function(S,L,H){H===void 0&&(H=ee===null?r.TEXTURE0+V-1:ee);let oe=me[H];oe===void 0&&(oe={type:void 0,texture:void 0},me[H]=oe),oe.type===S&&oe.texture===L||(ee!==H&&(r.activeTexture(H),ee=H),r.bindTexture(S,L||K[S]),oe.type=S,oe.texture=L)},unbindTexture:function(){let S=me[ee];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,L){let H=s.get(L);H===void 0&&(H=new WeakMap,s.set(L,H));let oe=H.get(S);oe===void 0&&(oe=r.getUniformBlockIndex(L,S.name),H.set(S,oe))},uniformBlockBinding:function(S,L){let H=s.get(L).get(S);a.get(L)!==H&&(r.uniformBlockBinding(L,H,S.__bindingPointIndex),a.set(L,H))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ie.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),ie.copy(S))},viewport:function(S){F.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),F.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},ee=null,me={},l={},c=new WeakMap,h=[],d=null,u=!1,m=null,f=null,x=null,p=null,v=null,g=null,y=null,_=new Ce(0,0,0),C=0,T=!1,P=null,U=null,N=null,O=null,W=null,ie.set(0,0,r.canvas.width,r.canvas.height),F.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Ld(r,e,t,n){let i=(function(a){switch(a){case Lr:case Qd:return{byteLength:1,components:1};case Pa:case em:case ja:return{byteLength:2,components:1};case Ph:case kh:return{byteLength:2,components:4};case ri:case Lh:case er:return{byteLength:4,components:1};case tm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(n);switch(t){case nm:case im:return r*e;case am:return r*e*2;case sm:case Dh:return r*e/i.components*i.byteLength;case om:case Uh:return r*e*2/i.components*i.byteLength;case rm:return r*e*3/i.components*i.byteLength;case Hn:case Nh:return r*e*4/i.components*i.byteLength;case Zs:case Ks:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Js:case Qs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(r,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(r,8)*Math.max(e,8)/2;case dc:case mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pc:case fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case eo:case Rc:case Ic:return Math.ceil(r/4)*Math.ceil(e/4)*16;case lm:case Lc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Pc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(r,e,t,n,i,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,M){return m?new OffscreenCanvas(E,M):ro("canvas")}function x(E,M,I){let k=1,A=ue(E);if((A.width>I||A.height>I)&&(k=I/Math.max(A.width,A.height)),k<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let D=Math.floor(k*A.width),S=Math.floor(k*A.height);d===void 0&&(d=f(D,S));let L=M?f(D,S):d;return L.width=D,L.height=S,L.getContext("2d").drawImage(E,0,0,D,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+D+"x"+S+")."),L}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),E}return E}function p(E){return E.generateMipmaps}function v(E){r.generateMipmap(E)}function g(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(E,M,I,k,A=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let D=M;if(M===r.RED&&(I===r.FLOAT&&(D=r.R32F),I===r.HALF_FLOAT&&(D=r.R16F),I===r.UNSIGNED_BYTE&&(D=r.R8)),M===r.RED_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.R8UI),I===r.UNSIGNED_SHORT&&(D=r.R16UI),I===r.UNSIGNED_INT&&(D=r.R32UI),I===r.BYTE&&(D=r.R8I),I===r.SHORT&&(D=r.R16I),I===r.INT&&(D=r.R32I)),M===r.RG&&(I===r.FLOAT&&(D=r.RG32F),I===r.HALF_FLOAT&&(D=r.RG16F),I===r.UNSIGNED_BYTE&&(D=r.RG8)),M===r.RG_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RG8UI),I===r.UNSIGNED_SHORT&&(D=r.RG16UI),I===r.UNSIGNED_INT&&(D=r.RG32UI),I===r.BYTE&&(D=r.RG8I),I===r.SHORT&&(D=r.RG16I),I===r.INT&&(D=r.RG32I)),M===r.RGB_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RGB8UI),I===r.UNSIGNED_SHORT&&(D=r.RGB16UI),I===r.UNSIGNED_INT&&(D=r.RGB32UI),I===r.BYTE&&(D=r.RGB8I),I===r.SHORT&&(D=r.RGB16I),I===r.INT&&(D=r.RGB32I)),M===r.RGBA_INTEGER&&(I===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),I===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),I===r.UNSIGNED_INT&&(D=r.RGBA32UI),I===r.BYTE&&(D=r.RGBA8I),I===r.SHORT&&(D=r.RGBA16I),I===r.INT&&(D=r.RGBA32I)),M===r.RGB&&I===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),M===r.RGBA){let S=A?Do:qe.getTransfer(k);I===r.FLOAT&&(D=r.RGBA32F),I===r.HALF_FLOAT&&(D=r.RGBA16F),I===r.UNSIGNED_BYTE&&(D=S===Qe?r.SRGB8_ALPHA8:r.RGBA8),I===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),I===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function _(E,M){let I;return E?M===null||M===ri||M===Yi?I=r.DEPTH24_STENCIL8:M===er?I=r.DEPTH32F_STENCIL8:M===Pa&&(I=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===Yi?I=r.DEPTH_COMPONENT24:M===er?I=r.DEPTH_COMPONENT32F:M===Pa&&(I=r.DEPTH_COMPONENT16),I}function C(E,M){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==In&&E.minFilter!==Qn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){let M=E.target;M.removeEventListener("dispose",T),(function(I){let k=n.get(I);if(k.__webglInit===void 0)return;let A=I.source,D=u.get(A);if(D){let S=D[k.__cacheKey];S.usedTimes--,S.usedTimes===0&&U(I),Object.keys(D).length===0&&u.delete(A)}n.remove(I)})(M),M.isVideoTexture&&h.delete(M)}function P(E){let M=E.target;M.removeEventListener("dispose",P),(function(I){let k=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(k.__webglFramebuffer[D]))for(let S=0;S<k.__webglFramebuffer[D].length;S++)r.deleteFramebuffer(k.__webglFramebuffer[D][S]);else r.deleteFramebuffer(k.__webglFramebuffer[D]);k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer[D])}else{if(Array.isArray(k.__webglFramebuffer))for(let D=0;D<k.__webglFramebuffer.length;D++)r.deleteFramebuffer(k.__webglFramebuffer[D]);else r.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&r.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let D=0;D<k.__webglColorRenderbuffer.length;D++)k.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(k.__webglColorRenderbuffer[D]);k.__webglDepthRenderbuffer&&r.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let A=I.textures;for(let D=0,S=A.length;D<S;D++){let L=n.get(A[D]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),s.memory.textures--),n.remove(A[D])}n.remove(I)})(M)}function U(E){let M=n.get(E);r.deleteTexture(M.__webglTexture);let I=E.source;delete u.get(I)[M.__cacheKey],s.memory.textures--}let N=0;function O(E,M){let I=n.get(E);if(E.isVideoTexture&&(function(k){let A=s.render.frame;h.get(k)!==A&&(h.set(k,A),k.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){let k=E.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void ee(I,E,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,I.__webglTexture,r.TEXTURE0+M)}let W={[sc]:r.REPEAT,[La]:r.CLAMP_TO_EDGE,[oc]:r.MIRRORED_REPEAT},V={[In]:r.NEAREST,[vf]:r.NEAREST_MIPMAP_NEAREST,[ys]:r.NEAREST_MIPMAP_LINEAR,[Qn]:r.LINEAR,[_l]:r.LINEAR_MIPMAP_NEAREST,[Hi]:r.LINEAR_MIPMAP_LINEAR},$={[yf]:r.NEVER,[wf]:r.ALWAYS,[xf]:r.LESS,[bf]:r.LEQUAL,[_f]:r.EQUAL,[Ef]:r.GEQUAL,[Mf]:r.GREATER,[Sf]:r.NOTEQUAL};function q(E,M){if(M.type!==er||e.has("OES_texture_float_linear")!==!1||M.magFilter!==Qn&&M.magFilter!==_l&&M.magFilter!==ys&&M.magFilter!==Hi&&M.minFilter!==Qn&&M.minFilter!==_l&&M.minFilter!==ys&&M.minFilter!==Hi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,W[M.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,W[M.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,W[M.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,V[M.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,V[M.minFilter]),M.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,$[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==ys&&M.minFilter!==Hi||M.type===er&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function J(E,M){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));let k=M.source,A=u.get(k);A===void 0&&(A={},u.set(k,A));let D=(function(S){let L=[];return L.push(S.wrapS),L.push(S.wrapT),L.push(S.wrapR||0),L.push(S.magFilter),L.push(S.minFilter),L.push(S.anisotropy),L.push(S.internalFormat),L.push(S.format),L.push(S.type),L.push(S.generateMipmaps),L.push(S.premultiplyAlpha),L.push(S.flipY),L.push(S.unpackAlignment),L.push(S.colorSpace),L.join()})(M);if(D!==E.__cacheKey){A[D]===void 0&&(A[D]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,I=!0),A[D].usedTimes++;let S=A[E.__cacheKey];S!==void 0&&(A[E.__cacheKey].usedTimes--,S.usedTimes===0&&U(M)),E.__cacheKey=D,E.__webglTexture=A[D].texture}return I}function ee(E,M,I){let k=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(k=r.TEXTURE_3D);let A=J(E,M),D=M.source;t.bindTexture(k,E.__webglTexture,r.TEXTURE0+I);let S=n.get(D);if(D.version!==S.__version||A===!0){t.activeTexture(r.TEXTURE0+I);let L=qe.getPrimaries(qe.workingColorSpace),H=M.colorSpace===zi?null:qe.getPrimaries(M.colorSpace),oe=M.colorSpace===zi||L===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let z=x(M.image,!1,i.maxTextureSize);z=he(M,z);let ae=a.convert(M.format,M.colorSpace),ne=a.convert(M.type),le,ve=y(M.internalFormat,ae,ne,M.colorSpace,M.isVideoTexture);q(k,M);let ge=M.mipmaps,Se=M.isVideoTexture!==!0,Re=S.__version===void 0||A===!0,Xe=D.dataReady,ze=C(M,z);if(M.isDepthTexture)ve=_(M.format===$i,M.type),Re&&(Se?t.texStorage2D(r.TEXTURE_2D,1,ve,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,ve,z.width,z.height,0,ae,ne,null));else if(M.isDataTexture)if(ge.length>0){Se&&Re&&t.texStorage2D(r.TEXTURE_2D,ze,ve,ge[0].width,ge[0].height);for(let Ee=0,$e=ge.length;Ee<$e;Ee++)le=ge[Ee],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,le.width,le.height,ae,ne,le.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,le.width,le.height,0,ae,ne,le.data);M.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(r.TEXTURE_2D,ze,ve,z.width,z.height),Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,z.width,z.height,ae,ne,z.data)):t.texImage2D(r.TEXTURE_2D,0,ve,z.width,z.height,0,ae,ne,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ze,ve,ge[0].width,ge[0].height,z.depth);for(let Ee=0,$e=ge.length;Ee<$e;Ee++)if(le=ge[Ee],M.format!==Hn)if(ae!==null)if(Se){if(Xe)if(M.layerUpdates.size>0){let tt=Ld(le.width,le.height,M.format,M.type);for(let lt of M.layerUpdates){let be=le.data.subarray(lt*tt/le.data.BYTES_PER_ELEMENT,(lt+1)*tt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,lt,le.width,le.height,1,ae,be)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,le.width,le.height,z.depth,ae,le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,le.width,le.height,z.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ee,0,0,0,le.width,le.height,z.depth,ae,ne,le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ee,ve,le.width,le.height,z.depth,0,ae,ne,le.data)}else{Se&&Re&&t.texStorage2D(r.TEXTURE_2D,ze,ve,ge[0].width,ge[0].height);for(let Ee=0,$e=ge.length;Ee<$e;Ee++)le=ge[Ee],M.format!==Hn?ae!==null?Se?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ee,0,0,le.width,le.height,ae,le.data):t.compressedTexImage2D(r.TEXTURE_2D,Ee,ve,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,le.width,le.height,ae,ne,le.data):t.texImage2D(r.TEXTURE_2D,Ee,ve,le.width,le.height,0,ae,ne,le.data)}else if(M.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ze,ve,z.width,z.height,z.depth),Xe)if(M.layerUpdates.size>0){let Ee=Ld(z.width,z.height,M.format,M.type);for(let $e of M.layerUpdates){let tt=z.data.subarray($e*Ee/z.data.BYTES_PER_ELEMENT,($e+1)*Ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$e,z.width,z.height,1,ae,ne,tt)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ae,ne,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,z.width,z.height,z.depth,0,ae,ne,z.data);else if(M.isData3DTexture)Se?(Re&&t.texStorage3D(r.TEXTURE_3D,ze,ve,z.width,z.height,z.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ae,ne,z.data)):t.texImage3D(r.TEXTURE_3D,0,ve,z.width,z.height,z.depth,0,ae,ne,z.data);else if(M.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(r.TEXTURE_2D,ze,ve,z.width,z.height);else{let Ee=z.width,$e=z.height;for(let tt=0;tt<ze;tt++)t.texImage2D(r.TEXTURE_2D,tt,ve,Ee,$e,0,ae,ne,null),Ee>>=1,$e>>=1}}else if(ge.length>0){if(Se&&Re){let Ee=ue(ge[0]);t.texStorage2D(r.TEXTURE_2D,ze,ve,Ee.width,Ee.height)}for(let Ee=0,$e=ge.length;Ee<$e;Ee++)le=ge[Ee],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,Ee,0,0,ae,ne,le):t.texImage2D(r.TEXTURE_2D,Ee,ve,ae,ne,le);M.generateMipmaps=!1}else if(Se){if(Re){let Ee=ue(z);t.texStorage2D(r.TEXTURE_2D,ze,ve,Ee.width,Ee.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ae,ne,z)}else t.texImage2D(r.TEXTURE_2D,0,ve,ae,ne,z);p(M)&&v(k),S.__version=D.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function me(E,M,I,k,A,D){let S=a.convert(I.format,I.colorSpace),L=a.convert(I.type),H=y(I.internalFormat,S,L,I.colorSpace),oe=n.get(M),z=n.get(I);if(z.__renderTarget=M,!oe.__hasExternalTextures){let ae=Math.max(1,M.width>>D),ne=Math.max(1,M.height>>D);A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY?t.texImage3D(A,D,H,ae,ne,M.depth,0,S,L,null):t.texImage2D(A,D,H,ae,ne,0,S,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),K(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,A,z.__webglTexture,0,j(M)):(A===r.TEXTURE_2D||A>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,A,z.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function R(E,M,I){if(r.bindRenderbuffer(r.RENDERBUFFER,E),M.depthBuffer){let k=M.depthTexture,A=k&&k.isDepthTexture?k.type:null,D=_(M.stencilBuffer,A),S=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=j(M);K(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,D,M.width,M.height):I?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,D,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,D,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,E)}else{let k=M.textures;for(let A=0;A<k.length;A++){let D=k[A],S=a.convert(D.format,D.colorSpace),L=a.convert(D.type),H=y(D.internalFormat,S,L,D.colorSpace),oe=j(M);I&&K(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,H,M.width,M.height):K(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,H,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,H,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function B(E){let M=n.get(E),I=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let k=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),k){let A=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,k.removeEventListener("dispose",A)};k.addEventListener("dispose",A),M.__depthDisposeCallback=A}M.__boundDepthTexture=k}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,k),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(A.depthTexture);D.__renderTarget=A,D.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),O(A.depthTexture,0);let S=D.__webglTexture,L=j(A);if(A.depthTexture.format===ka)K(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0);else{if(A.depthTexture.format!==$i)throw new Error("Unknown depthTexture format");K(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0)}})(M.__webglFramebuffer,E)}else if(I){M.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[k]),M.__webglDepthbuffer[k]===void 0)M.__webglDepthbuffer[k]=r.createRenderbuffer(),R(M.__webglDepthbuffer[k],E,!1);else{let A=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=M.__webglDepthbuffer[k];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,A,r.RENDERBUFFER,D)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),R(M.__webglDepthbuffer,E,!1);else{let k=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,A=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,A),r.framebufferRenderbuffer(r.FRAMEBUFFER,k,r.RENDERBUFFER,A)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ie=[],F=[];function j(E){return Math.min(i.maxSamples,E.samples)}function K(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function he(E,M){let I=E.colorSpace,k=E.format,A=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==ra&&I!==zi&&(qe.getTransfer(I)===Qe?k===Hn&&A===Lr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),M}function ue(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=N;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),N+=1,E},this.resetTextureUnits=function(){N=0},this.setTexture2D=O,this.setTexture2DArray=function(E,M){let I=n.get(E);E.version>0&&I.__version!==E.version?ee(I,E,M):t.bindTexture(r.TEXTURE_2D_ARRAY,I.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(E,M){let I=n.get(E);E.version>0&&I.__version!==E.version?ee(I,E,M):t.bindTexture(r.TEXTURE_3D,I.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(E,M){let I=n.get(E);E.version>0&&I.__version!==E.version?(function(k,A,D){if(A.image.length!==6)return;let S=J(k,A),L=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+D);let H=n.get(L);if(L.version!==H.__version||S===!0){t.activeTexture(r.TEXTURE0+D);let oe=qe.getPrimaries(qe.workingColorSpace),z=A.colorSpace===zi?null:qe.getPrimaries(A.colorSpace),ae=A.colorSpace===zi||oe===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ne=A.isCompressedTexture||A.image[0].isCompressedTexture,le=A.image[0]&&A.image[0].isDataTexture,ve=[];for(let be=0;be<6;be++)ve[be]=ne||le?le?A.image[be].image:A.image[be]:x(A.image[be],!0,i.maxCubemapSize),ve[be]=he(A,ve[be]);let ge=ve[0],Se=a.convert(A.format,A.colorSpace),Re=a.convert(A.type),Xe=y(A.internalFormat,Se,Re,A.colorSpace),ze=A.isVideoTexture!==!0,Ee=H.__version===void 0||S===!0,$e=L.dataReady,tt,lt=C(A,ge);if(q(r.TEXTURE_CUBE_MAP,A),ne){ze&&Ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Xe,ge.width,ge.height);for(let be=0;be<6;be++){tt=ve[be].mipmaps;for(let Ve=0;Ve<tt.length;Ve++){let et=tt[Ve];A.format!==Hn?Se!==null?ze?$e&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,0,0,et.width,et.height,Se,et.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,Xe,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?$e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,0,0,et.width,et.height,Se,Re,et.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve,Xe,et.width,et.height,0,Se,Re,et.data)}}}else{if(tt=A.mipmaps,ze&&Ee){tt.length>0&&lt++;let be=ue(ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,lt,Xe,be.width,be.height)}for(let be=0;be<6;be++)if(le){ze?$e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ve[be].width,ve[be].height,Se,Re,ve[be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Xe,ve[be].width,ve[be].height,0,Se,Re,ve[be].data);for(let Ve=0;Ve<tt.length;Ve++){let et=tt[Ve].image[be].image;ze?$e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,0,0,et.width,et.height,Se,Re,et.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,Xe,et.width,et.height,0,Se,Re,et.data)}}else{ze?$e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Se,Re,ve[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Xe,Se,Re,ve[be]);for(let Ve=0;Ve<tt.length;Ve++){let et=tt[Ve];ze?$e&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,0,0,Se,Re,et.image[be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve+1,Xe,Se,Re,et.image[be])}}}p(A)&&v(r.TEXTURE_CUBE_MAP),H.__version=L.version,A.onUpdate&&A.onUpdate(A)}k.__version=A.version})(I,E,M):t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(E,M,I){let k=n.get(E);M!==void 0&&me(k.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),I!==void 0&&B(E)},this.setupRenderTarget=function(E){let M=E.texture,I=n.get(E),k=n.get(M);E.addEventListener("dispose",P);let A=E.textures,D=E.isWebGLCubeRenderTarget===!0,S=A.length>1;if(S||(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=M.version,s.memory.textures++),D){I.__webglFramebuffer=[];for(let L=0;L<6;L++)if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer[L]=[];for(let H=0;H<M.mipmaps.length;H++)I.__webglFramebuffer[L][H]=r.createFramebuffer()}else I.__webglFramebuffer[L]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){I.__webglFramebuffer=[];for(let L=0;L<M.mipmaps.length;L++)I.__webglFramebuffer[L]=r.createFramebuffer()}else I.__webglFramebuffer=r.createFramebuffer();if(S)for(let L=0,H=A.length;L<H;L++){let oe=n.get(A[L]);oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture(),s.memory.textures++)}if(E.samples>0&&K(E)===!1){I.__webglMultisampledFramebuffer=r.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let L=0;L<A.length;L++){let H=A[L];I.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,I.__webglColorRenderbuffer[L]);let oe=a.convert(H.format,H.colorSpace),z=a.convert(H.type),ae=y(H.internalFormat,oe,z,H.colorSpace,E.isXRRenderTarget===!0),ne=j(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,ae,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,I.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=r.createRenderbuffer(),R(I.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),q(r.TEXTURE_CUBE_MAP,M);for(let L=0;L<6;L++)if(M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)me(I.__webglFramebuffer[L][H],E,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,H);else me(I.__webglFramebuffer[L],E,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);p(M)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let L=0,H=A.length;L<H;L++){let oe=A[L],z=n.get(oe);t.bindTexture(r.TEXTURE_2D,z.__webglTexture),q(r.TEXTURE_2D,oe),me(I.__webglFramebuffer,E,oe,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),p(oe)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,k.__webglTexture),q(L,M),M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)me(I.__webglFramebuffer[H],E,M,r.COLOR_ATTACHMENT0,L,H);else me(I.__webglFramebuffer,E,M,r.COLOR_ATTACHMENT0,L,0);p(M)&&v(L),t.unbindTexture()}E.depthBuffer&&B(E)},this.updateRenderTargetMipmap=function(E){let M=E.textures;for(let I=0,k=M.length;I<k;I++){let A=M[I];if(p(A)){let D=g(E),S=n.get(A).__webglTexture;t.bindTexture(D,S),v(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(K(E)===!1){let M=E.textures,I=E.width,k=E.height,A=r.COLOR_BUFFER_BIT,D=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,S=n.get(E),L=M.length>1;if(L)for(let H=0;H<M.length;H++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let H=0;H<M.length;H++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(A|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(A|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,S.__webglColorRenderbuffer[H]);let oe=n.get(M[H]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,I,k,0,0,I,k,A,r.NEAREST),l===!0&&(ie.length=0,F.length=0,ie.push(r.COLOR_ATTACHMENT0+H),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ie.push(D),F.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let H=0;H<M.length;H++){t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,S.__webglColorRenderbuffer[H]);let oe=n.get(M[H]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let M=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=me,this.useMultisampledRTT=K}function dg(r,e){return{convert:function(t,n=""){let i,a=qe.getTransfer(n);if(t===Lr)return r.UNSIGNED_BYTE;if(t===Ph)return r.UNSIGNED_SHORT_4_4_4_4;if(t===kh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===tm)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Qd)return r.BYTE;if(t===em)return r.SHORT;if(t===Pa)return r.UNSIGNED_SHORT;if(t===Lh)return r.INT;if(t===ri)return r.UNSIGNED_INT;if(t===er)return r.FLOAT;if(t===ja)return r.HALF_FLOAT;if(t===nm)return r.ALPHA;if(t===rm)return r.RGB;if(t===Hn)return r.RGBA;if(t===im)return r.LUMINANCE;if(t===am)return r.LUMINANCE_ALPHA;if(t===ka)return r.DEPTH_COMPONENT;if(t===$i)return r.DEPTH_STENCIL;if(t===sm)return r.RED;if(t===Dh)return r.RED_INTEGER;if(t===om)return r.RG;if(t===Uh)return r.RG_INTEGER;if(t===Nh)return r.RGBA_INTEGER;if(t===Zs||t===Ks||t===Js||t===Qs)if(a===Qe){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Zs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ks)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Js)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Qs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Zs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ks)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Js)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Qs)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===lc||t===cc||t===hc||t===uc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===lc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===cc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===hc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===uc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===dc||t===mc||t===pc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===dc||t===mc)return a===Qe?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===pc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===fc||t===gc||t===vc||t===yc||t===xc||t===_c||t===bc||t===Mc||t===Sc||t===Ec||t===wc||t===Tc||t===Ac||t===Cc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===fc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===gc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===vc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===yc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===xc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===_c)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===bc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Mc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Sc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ec)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===wc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Tc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ac)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Cc)return a===Qe?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===eo||t===Rc||t===Ic){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===eo)return a===Qe?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Rc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ic)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lm||t===Lc||t===Pc||t===kc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===eo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Lc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Pc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===kc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Yi?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}function fg(r,e){function t(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function n(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,t(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,t(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,t(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===1&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,t(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===1&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,t(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,t(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(i.envMap.value=o,Jr.copy(l),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),i.envMapRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Jr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap&&(i.lightMap.value=a.lightMap,i.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,i.lightMapTransform)),a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,um(r)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(i,a):a.isMeshToonMaterial?(n(i,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,a)):a.isMeshPhongMaterial?(n(i,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,a)):a.isMeshStandardMaterial?(n(i,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,a),a.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,a,l)):a.isMeshMatcapMaterial?(n(i,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,a)):a.isMeshDepthMaterial?n(i,a):a.isMeshDistanceMaterial?(n(i,a),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,a)):a.isMeshNormalMaterial?n(i,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,a)):a.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function gg(r,e,t,n){let i={},a={},s=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,m,f){let x=d.value,p=u+"_"+m;if(f[p]===void 0)return f[p]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let v=f[p];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return f[p]=x,!0}else if(v.equals(x)===!1)return v.copy(x),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=s.indexOf(u.__bindingPointIndex);s.splice(m,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete a[u.id]}return{bind:function(d,u){let m=u.program;n.uniformBlockBinding(d,m)},update:function(d,u){let m=i[d.id];m===void 0&&((function(p){let v=p.uniforms,g=0,y=16;for(let C=0,T=v.length;C<T;C++){let P=Array.isArray(v[C])?v[C]:[v[C]];for(let U=0,N=P.length;U<N;U++){let O=P[U],W=Array.isArray(O.value)?O.value:[O.value];for(let V=0,$=W.length;V<$;V++){let q=c(W[V]),J=g%y,ee=J%q.boundary,me=J+ee;g+=ee,me!==0&&y-me<q.storage&&(g+=y-me),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=g,g+=q.storage}}}let _=g%y;_>0&&(g+=y-_),p.__size=g,p.__cache={}})(d),m=(function(p){let v=(function(){for(let C=0;C<o;C++)if(s.indexOf(C)===-1)return s.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();p.__bindingPointIndex=v;let g=r.createBuffer(),y=p.__size,_=p.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,y,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,g),g})(d),i[d.id]=m,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let x=e.render.frame;a[d.id]!==x&&((function(p){let v=i[p.id],g=p.uniforms,y=p.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let _=0,C=g.length;_<C;_++){let T=Array.isArray(g[_])?g[_]:[g[_]];for(let P=0,U=T.length;P<U;P++){let N=T[P];if(l(N,_,P,y)===!0){let O=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],V=0;for(let $=0;$<W.length;$++){let q=W[$],J=c(q);typeof q=="number"||typeof q=="boolean"?(N.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,O+V,N.__data)):q.isMatrix3?(N.__data[0]=q.elements[0],N.__data[1]=q.elements[1],N.__data[2]=q.elements[2],N.__data[3]=0,N.__data[4]=q.elements[3],N.__data[5]=q.elements[4],N.__data[6]=q.elements[5],N.__data[7]=0,N.__data[8]=q.elements[6],N.__data[9]=q.elements[7],N.__data[10]=q.elements[8],N.__data[11]=0):(q.toArray(N.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),a[d.id]=x)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);s=[],i={},a={}}}}function Fs(r,e,t,n,i,a){let s=r.geometry.attributes.position;if(fo.fromBufferAttribute(s,i),go.fromBufferAttribute(s,a),t.distanceSqToSegment(fo,go,Yl,kd)>n)return;Yl.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(Yl);return o<e.near||o>e.far?void 0:{distance:o,point:kd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}function Od(r,e,t,n,i,a,s){let o=eh.distanceSqToPoint(r);if(o<t){let l=new b;eh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}function Bh(){let r=0,e=0,t=0,n=0;function i(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){i(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,m=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,m*=h,i(s,o,u,m)},calc:function(a){let s=a*a;return r+e*a+t*s+n*(s*a)}}}function Bd(r,e,t,n,i){let a=.5*(n-e),s=.5*(i-t),o=r*r;return(2*t-2*n+a+s)*(r*o)+(-3*t+3*n-2*a-s)*o+a*r+t}function Ra(r,e,t,n){return(function(i,a){let s=1-i;return s*s*a})(r,e)+(function(i,a){return 2*(1-i)*i*a})(r,t)+(function(i,a){return i*i*a})(r,n)}function Ia(r,e,t,n,i){return(function(a,s){let o=1-a;return o*o*o*s})(r,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(r,t)+(function(a,s){return 3*(1-a)*a*a*s})(r,n)+(function(a,s){return a*a*a*s})(r,i)}function zd(r,e,t,n,i){let a,s;if(i===(function(o,l,c,h){let d=0;for(let u=l,m=c-h;u<c;u+=h)d+=(o[m]-o[u])*(o[u+1]+o[m+1]),m=u;return d})(r,e,t,n)>0)for(a=e;a<t;a+=n)s=Fd(a,r[a],r[a+1],s);else for(a=t-n;a>=e;a-=n)s=Fd(a,r[a],r[a+1],s);return s&&Oo(s,s.next)&&(Ha(s),s=s.next),s}function li(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Oo(n,n.next)&&ct(n.prev,n,n.next)!==0)n=n.next;else{if(Ha(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function za(r,e,t,n,i,a,s){if(!r)return;!s&&a&&(function(h,d,u,m){let f=h;do f.z===0&&(f.z=ch(f.x,f.y,d,u,m)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let p,v,g,y,_,C,T,P,U=1;do{for(v=x,x=null,_=null,C=0;v;){for(C++,g=v,T=0,p=0;p<U&&(T++,g=g.nextZ,g);p++);for(P=U;T>0||P>0&&g;)T!==0&&(P===0||!g||v.z<=g.z)?(y=v,v=v.nextZ,T--):(y=g,g=g.nextZ,P--),_?_.nextZ=y:x=y,y.prevZ=_,_=y;v=g}_.nextZ=null,U*=2}while(C>1)})(f)})(r,n,i,a);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,a?xg(r,n,i,a):yg(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ha(r),r=l.next,c=l.next;else if((r=l)===c){s?s===1?za(r=_g(li(r),e,t),e,t,n,i,a,2):s===2&&bg(r,e,t,n,i,a):za(li(r),e,t,n,i,a,1);break}}function yg(r){let e=r.prev,t=r,n=r.next;if(ct(e,t,n)>=0)return!1;let i=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=i<a?i<s?i:s:a<s?a:s,d=o<l?o<c?o:c:l<c?l:c,u=i>a?i>s?i:s:a>s?a:s,m=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=m&&Vi(i,o,a,l,s,c,f.x,f.y)&&ct(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function xg(r,e,t,n){let i=r.prev,a=r,s=r.next;if(ct(i,a,s)>=0)return!1;let o=i.x,l=a.x,c=s.x,h=i.y,d=a.y,u=s.y,m=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,v=ch(m,f,e,t,n),g=ch(x,p,e,t,n),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=v&&_&&_.z<=g;){if(y.x>=m&&y.x<=x&&y.y>=f&&y.y<=p&&y!==i&&y!==s&&Vi(o,h,l,d,c,u,y.x,y.y)&&ct(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=f&&_.y<=p&&_!==i&&_!==s&&Vi(o,h,l,d,c,u,_.x,_.y)&&ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=m&&y.x<=x&&y.y>=f&&y.y<=p&&y!==i&&y!==s&&Vi(o,h,l,d,c,u,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=m&&_.x<=x&&_.y>=f&&_.y<=p&&_!==i&&_!==s&&Vi(o,h,l,d,c,u,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _g(r,e,t){let n=r;do{let i=n.prev,a=n.next.next;!Oo(i,a)&&vm(i,n,n.next,a)&&Fa(i,a)&&Fa(a,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),Ha(n),Ha(n.next),n=r=a),n=n.next}while(n!==r);return li(n)}function bg(r,e,t,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Tg(s,o)){let l=ym(s,o);return s=li(s,s.next),l=li(l,l.next),za(s,e,t,n,i,a,0),void za(l,e,t,n,i,a,0)}o=o.next}s=s.next}while(s!==r)}function Mg(r,e){return r.x-e.x}function Sg(r,e){let t=(function(i,a){let s,o=a,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let p=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(p<=c&&p>l&&(l=p,s=o.x<o.next.x?o:o.next,p===c))return s}o=o.next}while(o!==a);if(!s)return null;let d=s,u=s.x,m=s.y,f,x=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&Vi(h<m?c:l,h,u,m,h<m?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Fa(o,i)&&(f<x||f===x&&(o.x>s.x||o.x===s.x&&Eg(s,o)))&&(s=o,x=f)),o=o.next;while(o!==d);return s})(r,e);if(!t)return e;let n=ym(t,r);return li(n,n.next),li(t,t.next)}function Eg(r,e){return ct(r.prev,r,e.prev)<0&&ct(e.next,r,r.next)<0}function ch(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function wg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Vi(r,e,t,n,i,a,s,o){return(i-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(i-s)*(n-o)}function Tg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&vm(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Fa(r,e)&&Fa(e,r)&&(function(t,n){let i=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==t);return a})(r,e)&&(ct(r.prev,r,e.prev)||ct(r,e.prev,e))||Oo(r,e)&&ct(r.prev,r,r.next)>0&&ct(e.prev,e,e.next)>0)}function ct(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Oo(r,e){return r.x===e.x&&r.y===e.y}function vm(r,e,t,n){let i=Ys(ct(r,e,t)),a=Ys(ct(r,e,n)),s=Ys(ct(t,n,r)),o=Ys(ct(t,n,e));return i!==a&&s!==o||!(i!==0||!js(r,t,e))||!(a!==0||!js(r,n,e))||!(s!==0||!js(t,r,n))||!(o!==0||!js(t,e,n))}function js(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ys(r){return r>0?1:r<0?-1:0}function Fa(r,e){return ct(r.prev,r,r.next)<0?ct(r,e,r.next)>=0&&ct(r,r.prev,e)>=0:ct(r,e,r.prev)<0||ct(r,r.next,e)<0}function ym(r,e){let t=new hh(r.i,r.x,r.y),n=new hh(e.i,e.x,e.y),i=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Fd(r,e,t,n){let i=new hh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ha(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Vd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}function Gd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}function $s(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Cg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function jd(){return performance.now()}function $d(r,e){return r.distance-e.distance}function Ih(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let a=r.children;for(let s=0,o=a.length;s<o;s++)Ih(a[s],e,t,!0)}}var Zd,Wp,Xp,qp,Po,ei,jp,Yp,$p,Zp,Kp,Jp,nc,rc,Qp,ef,tf,nf,rf,af,sf,of,lf,cf,hf,uf,df,mf,pf,ff,gf,Kd,Jd,qi,ji,ic,ac,ko,sc,La,oc,In,vf,ys,Qn,_l,Hi,Lr,Qd,em,Pa,Lh,ri,er,ja,Ph,kh,Yi,tm,nm,rm,Hn,im,am,ka,$i,sm,Dh,om,Uh,Nh,Zs,Ks,Js,Qs,lc,cc,hc,uc,dc,mc,pc,fc,gc,vc,yc,xc,_c,bc,Mc,Sc,Ec,wc,Tc,Ac,Cc,eo,Rc,Ic,lm,Lc,Pc,kc,to,Dc,bl,Nu,Ou,Bu,zi,Kt,ra,Do,Qe,Ti,yf,xf,_f,bf,Mf,Sf,Ef,wf,zu,Fu,Zi,no,Pr,Dt,Hu,Gi,Da,Uo,de,ke,Ml,Vu,qe,Gu,Wu,Xu,qu,ju,Ai,Nc,Af,io,Cf,dn,Ze,Oc,nr,ao,Bc,xt,b,El,Yu,mn,Yn,An,xs,Ci,Ri,Ii,Sr,Er,jr,ya,_s,bs,Yr,Rf,xa,Tl,Vn,$n,Al,Ms,wr,Cl,Ss,Rl,ii,Ne,Li,Cn,If,Lf,Tr,Es,tn,$u,Zu,Gn,Ua,Pf,Ku,Pi,Zn,ws,_a,kf,Df,Ju,Qu,ed,td,Uf,ki,Il,Ot,Rn,Kn,Ll,Jn,Di,Ui,nd,Pl,kl,Dl,Ul,Nl,Ol,Rr,hm,Ar,Ts,Ce,Ut,Nf,rr,Bt,U1,yt,As,At,so,oo,Ae,Bf,hn,zl,Ni,nn,ba,Et,Ke,rd,$r,Cs,id,Rs,Is,Ls,Fl,Ps,ad,ks,He,Xt,zf,pn,Na,Cr,sd,od,Nt,Oi,zc,lo,Fc,Hl,Ff,Hf,un,Zr,Us,Ji,ai,Ue,fe,Fn,Ns,Kr,Gf,co,ld,Ma,Vl,cd,Gl,Wl,Xl,ql,Qr,Bi,hd,ho,uo,mm,pd,pm,fm,gm,fd,gd,vd,yd,xd,Hc,Vc,Gc,jl,Xi,V0,Md,Bs,q0,j0,$0,J0,Xc,qc,ig,jc,Yc,cg,$c,Wt,mg,Ca,Zc,Kc,Jr,pg,mo,Qi,po,N1,O1,B1,z1,F1,H1,V1,G1,W1,X1,q1,j1,Y1,$1,Z1,K1,J1,Q1,ev,tv,nv,rv,iv,av,sv,ov,lv,cv,hv,uv,dv,mv,Jc,pv,fv,gv,vv,yv,xv,_v,bv,Mv,Sv,fn,fo,go,Pd,Ea,zs,Yl,kd,si,Dd,Ud,ir,Qc,Nd,eh,Hs,Vs,vo,gn,Oa,th,Gs,$l,Zl,Kl,nh,yo,rh,xo,ih,_o,bo,Mo,So,ah,Ba,Eo,sh,oh,ea,ta,oi,lh,Ws,Xs,Jl,qs,ar,wo,vg,Ir,uh,Ag,dh,ci,mh,ph,Pn,fh,Va,gh,vh,yh,Ev,je,Ga,na,xh,_h,bh,Ln,ti,Mh,Sh,Eh,To,ni,wh,Th,Rg,Ah,Wa,Ql,Wd,Xd,Ao,qd,wa,ec,Ch,Co,Rh,Xa,Ro,wv,Tv,Av,Io,Cv,Rv,Iv,Lv,Pv,kv,Dv,Uv,zh,Ig,tc,Lg,Pg,kg,at,Nv,Yd,qa,Ov,Bv,zv,Fv,Hv,Vv,Gv,Wv,Xv,qv,Lo,jv,Yv,$v,Zv,Kv,Jv,Qv,Bo=Mr(()=>{Zd=2,Wp=0,Xp=1,qp=2,Po=2,ei=100,jp=101,Yp=102,$p=200,Zp=201,Kp=202,Jp=203,nc=204,rc=205,Qp=206,ef=207,tf=208,nf=209,rf=210,af=211,sf=212,of=213,lf=214,cf=0,hf=1,uf=2,df=3,mf=4,pf=5,ff=6,gf=7,Kd=4,Jd=300,qi=301,ji=302,ic=303,ac=304,ko=306,sc=1e3,La=1001,oc=1002,In=1003,vf=1004,ys=1005,Qn=1006,_l=1007,Hi=1008,Lr=1009,Qd=1010,em=1011,Pa=1012,Lh=1013,ri=1014,er=1015,ja=1016,Ph=1017,kh=1018,Yi=1020,tm=35902,nm=1021,rm=1022,Hn=1023,im=1024,am=1025,ka=1026,$i=1027,sm=1028,Dh=1029,om=1030,Uh=1031,Nh=1033,Zs=33776,Ks=33777,Js=33778,Qs=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,mc=37492,pc=37496,fc=37808,gc=37809,vc=37810,yc=37811,xc=37812,_c=37813,bc=37814,Mc=37815,Sc=37816,Ec=37817,wc=37818,Tc=37819,Ac=37820,Cc=37821,eo=36492,Rc=36494,Ic=36495,lm=36283,Lc=36284,Pc=36285,kc=36286,to=2300,Dc=2301,bl=2302,Nu=2400,Ou=2401,Bu=2402,zi="",Kt="srgb",ra="srgb-linear",Do="linear",Qe="srgb",Ti=7680,yf=512,xf=513,_f=514,bf=515,Mf=516,Sf=517,Ef=518,wf=519,zu=35044,Fu="300 es",Zi=2e3,no=2001,Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,a=n.length;i<a;i++)n[i].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hu=1234567,Gi=Math.PI/180,Da=180/Math.PI;Uo={DEG2RAD:Gi,RAD2DEG:Da,generateUUID:hi,clamp:wt,euclideanModulo:Uc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Aa,damp:function(r,e,t,n){return Aa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Uc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Hu=r);let e=Hu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Gi},radToDeg:function(r){return r*Da},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),d=a((e-n)/2),u=s((e-n)/2),m=a((n-e)/2),f=s((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*m,o*c);break;case"YXY":r.set(l*m,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Vt,denormalize:Fi},de=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*i+e.x,this.y=a*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class r{constructor(e,t,n,i,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c)}set(e,t,n,i,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],f=n[8],x=i[0],p=i[3],v=i[6],g=i[1],y=i[4],_=i[7],C=i[2],T=i[5],P=i[8];return a[0]=s*x+o*g+l*C,a[3]=s*p+o*y+l*T,a[6]=s*v+o*_+l*P,a[1]=c*x+h*g+d*C,a[4]=c*p+h*y+d*T,a[7]=c*v+h*_+d*P,a[2]=u*x+m*g+f*C,a[5]=u*p+m*y+f*T,a[8]=u*v+m*_+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+i*a*c-i*s*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*a,m=c*a-s*l,f=t*d+n*u+i*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*s)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*a-o*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(s*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new ke;Vu={};qe={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Qe&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?Do:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};Gu=[.64,.33,.3,.6,.15,.06],Wu=[.2126,.7152,.0722],Xu=[.3127,.329],qu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[ra]:{primaries:Gu,whitePoint:Xu,transfer:Do,toXYZ:qu,fromXYZ:ju,luminanceCoefficients:Wu,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Gu,whitePoint:Xu,transfer:Qe,toXYZ:qu,fromXYZ:ju,luminanceCoefficients:Wu,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});Nc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=ro("canvas")),Ai.width=e.width,Ai.height=e.height;let n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=255*tr(a[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*tr(t[n]/255)):t[n]=tr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(Sl(i[s].image)):a.push(Sl(i[s]))}else a=Sl(i);n.url=a}return t||(e.images[this.uuid]=n),n}};Cf=0,dn=class r extends Pr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=hi(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sc:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sc:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null,dn.DEFAULT_MAPPING=Jd,dn.DEFAULT_ANISOTROPY=1;Ze=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],f=l[9],x=l[2],p=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(m+1)/2,C=(v+1)/2,T=(h+u)/4,P=(d+x)/4,U=(f+p)/4;return y>_&&y>C?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=T/n,a=P/n):_>C?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=T/i,a=U/i):C<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(C),n=P/a,i=U/a),this.set(n,i,a,t),this}let g=Math.sqrt((p-f)*(p-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(p-f)/g,this.y=(d-x)/g,this.z=(u-h)/g,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Pr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new io(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends Oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bc=class extends dn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=a[s+0],m=a[s+1],f=a[s+2],x=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=m,e[t+2]=f,void(e[t+3]=x);if(d!==x||l!==u||c!==m||h!==f){let p=1-o,v=l*u+c*m+h*f+d*x,g=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let C=Math.sqrt(y),T=Math.atan2(C,v*g);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}let _=o*g;if(l=l*p+u*_,c=c*p+m*_,h=h*p+f*_,d=d*p+x*_,p===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[s],u=a[s+1],m=a[s+2],f=a[s+3];return e[t]=o*f+h*d+l*m-c*u,e[t+1]=l*f+h*u+c*d-o*m,e[t+2]=c*f+h*m+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),u=l(n/2),m=l(i/2),f=l(a/2);switch(s){case"XYZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"YXZ":this._x=u*h*d+c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"ZXY":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d-u*m*f;break;case"ZYX":this._x=u*h*d-c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d+u*m*f;break;case"YZX":this._x=u*h*d+c*m*f,this._y=c*m*d+u*h*f,this._z=c*h*f-u*m*d,this._w=c*h*d-u*m*f;break;case"XZY":this._x=u*h*d-c*m*f,this._y=c*m*d-u*h*f,this._z=c*h*f+u*m*d,this._w=c*h*d+u*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(s-i)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(i+s)/m,this._z=(a+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(a-c)/m,this._x=(i+s)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(s-i)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*s+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),h=2*(o*t-a*i),d=2*(a*n-s*t);return this.x=t+l*c+s*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new b,Yu=new xt,mn=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,An):An.fromBufferAttribute(a,s),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let i=e.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),_s.subVectors(this.max,ya),Ci.subVectors(e.a,ya),Ri.subVectors(e.b,ya),Ii.subVectors(e.c,ya),Sr.subVectors(Ri,Ci),Er.subVectors(Ii,Ri),jr.subVectors(Ci,Ii);let t=[0,-Sr.z,Sr.y,0,-Er.z,Er.y,0,-jr.z,jr.y,Sr.z,0,-Sr.x,Er.z,0,-Er.x,jr.z,0,-jr.x,-Sr.y,Sr.x,0,-Er.y,Er.x,0,-jr.y,jr.x,0];return!!wl(t,Ci,Ri,Ii,_s)&&(t=[1,0,0,0,1,0,0,0,1],!!wl(t,Ci,Ri,Ii,_s)&&(bs.crossVectors(Sr,Er),t=[bs.x,bs.y,bs.z],wl(t,Ci,Ri,Ii,_s)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(An).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new b,new b,new b,new b,new b,new b,new b,new b],An=new b,xs=new mn,Ci=new b,Ri=new b,Ii=new b,Sr=new b,Er=new b,jr=new b,ya=new b,_s=new b,bs=new b,Yr=new b;Rf=new mn,xa=new b,Tl=new b,Vn=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rf.setFromPoints(e).getCenter(n);let i=0;for(let a=0,s=e.length;a<s;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(xa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Tl)),this.expandByPoint(xa.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new b,Al=new b,Ms=new b,wr=new b,Cl=new b,Ss=new b,Rl=new b,ii=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Al.copy(e).add(t).multiplyScalar(.5),Ms.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Al);let a=.5*e.distanceTo(t),s=-this.direction.dot(Ms),o=wr.dot(this.direction),l=-wr.dot(Ms),c=wr.lengthSq(),h=Math.abs(1-s*s),d,u,m,f;if(h>0)if(d=s*l-o,u=s*o-l,f=a*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,m=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-s*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(d=Math.max(0,-(s*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+u*(u+2*l)+c);else u=s>0?-a:a,d=Math.max(0,-(s*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Al).addScaledVector(Ms,u),m}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),i=$n.dot($n)-n*n,a=e.radius*e.radius;if(i>a)return null;let s=Math.sqrt(a-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||a>i?null:((a>n||isNaN(n))&&(n=a),(s<i||isNaN(i))&&(i=s),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,a){Cl.subVectors(t,e),Ss.subVectors(n,e),Rl.crossVectors(Cl,Ss);let s,o=this.direction.dot(Rl);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}wr.subVectors(this.origin,e);let l=s*this.direction.dot(Ss.crossVectors(wr,Ss));if(l<0)return null;let c=s*this.direction.dot(Cl.cross(wr));if(c<0||l+c>o)return null;let h=-s*wr.dot(Rl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class r{constructor(e,t,n,i,a,s,o,l,c,h,d,u,m,f,x,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,s,o,l,c,h,d,u,m,f,x,p)}set(e,t,n,i,a,s,o,l,c,h,d,u,m,f,x,p){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=a,v[5]=s,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=m,v[7]=f,v[11]=x,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Li.setFromMatrixColumn(e,0).length(),a=1/Li.setFromMatrixColumn(e,1).length(),s=1/Li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let u=s*h,m=s*d,f=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+f*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=f+m*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,f=c*h,x=c*d;t[0]=u+x*o,t[4]=f*o-m,t[8]=s*c,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=m*o-f,t[6]=x+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,f=c*h,x=c*d;t[0]=u-x*o,t[4]=-s*d,t[8]=f+m*o,t[1]=m+f*o,t[5]=s*h,t[9]=x-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,m=s*d,f=o*h,x=o*d;t[0]=l*h,t[4]=f*c-m,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,m=s*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=f*d+m,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+f,t[10]=u-x*d}else if(e.order==="XZY"){let u=s*l,m=s*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=s*h,t[9]=m*d-f,t[2]=f*d-m,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Lf)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Tr.crossVectors(n,tn),Tr.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Tr.crossVectors(n,tn)),Tr.normalize(),Es.crossVectors(tn,Tr),i[0]=Tr.x,i[4]=Es.x,i[8]=tn.x,i[1]=Tr.y,i[5]=Es.y,i[9]=tn.y,i[2]=Tr.z,i[6]=Es.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],f=n[2],x=n[6],p=n[10],v=n[14],g=n[3],y=n[7],_=n[11],C=n[15],T=i[0],P=i[4],U=i[8],N=i[12],O=i[1],W=i[5],V=i[9],$=i[13],q=i[2],J=i[6],ee=i[10],me=i[14],R=i[3],B=i[7],ie=i[11],F=i[15];return a[0]=s*T+o*O+l*q+c*R,a[4]=s*P+o*W+l*J+c*B,a[8]=s*U+o*V+l*ee+c*ie,a[12]=s*N+o*$+l*me+c*F,a[1]=h*T+d*O+u*q+m*R,a[5]=h*P+d*W+u*J+m*B,a[9]=h*U+d*V+u*ee+m*ie,a[13]=h*N+d*$+u*me+m*F,a[2]=f*T+x*O+p*q+v*R,a[6]=f*P+x*W+p*J+v*B,a[10]=f*U+x*V+p*ee+v*ie,a[14]=f*N+x*$+p*me+v*F,a[3]=g*T+y*O+_*q+C*R,a[7]=g*P+y*W+_*J+C*B,a[11]=g*U+y*V+_*ee+C*ie,a[15]=g*N+y*$+_*me+C*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14];return e[3]*(+a*l*d-i*c*d-a*o*u+n*c*u+i*o*m-n*l*m)+e[7]*(+t*l*m-t*c*u+a*s*u-i*s*m+i*c*h-a*l*h)+e[11]*(+t*c*d-t*o*m-a*s*d+n*s*m+a*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*s*d-n*s*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],f=e[12],x=e[13],p=e[14],v=e[15],g=d*p*c-x*u*c+x*l*m-o*p*m-d*l*v+o*u*v,y=f*u*c-h*p*c-f*l*m+s*p*m+h*l*v-s*u*v,_=h*x*c-f*d*c+f*o*m-s*x*m-h*o*v+s*d*v,C=f*d*l-h*x*l-f*o*u+s*x*u+h*o*p-s*d*p,T=t*g+n*y+i*_+a*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=g*P,e[1]=(x*u*a-d*p*a-x*i*m+n*p*m+d*i*v-n*u*v)*P,e[2]=(o*p*a-x*l*a+x*i*c-n*p*c-o*i*v+n*l*v)*P,e[3]=(d*l*a-o*u*a-d*i*c+n*u*c+o*i*m-n*l*m)*P,e[4]=y*P,e[5]=(h*p*a-f*u*a+f*i*m-t*p*m-h*i*v+t*u*v)*P,e[6]=(f*l*a-s*p*a-f*i*c+t*p*c+s*i*v-t*l*v)*P,e[7]=(s*u*a-h*l*a+h*i*c-t*u*c-s*i*m+t*l*m)*P,e[8]=_*P,e[9]=(f*d*a-h*x*a-f*n*m+t*x*m+h*n*v-t*d*v)*P,e[10]=(s*x*a-f*o*a+f*n*c-t*x*c-s*n*v+t*o*v)*P,e[11]=(h*o*a-s*d*a-h*n*c+t*d*c+s*n*m-t*o*m)*P,e[12]=C*P,e[13]=(h*x*i-f*d*i+f*n*u-t*x*u-h*n*p+t*d*p)*P,e[14]=(f*o*i-s*x*i-f*n*l+t*x*l+s*n*p-t*o*p)*P,e[15]=(s*d*i-h*o*i+h*n*l-t*d*l-s*n*u+t*o*u)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,s){return this.set(1,n,a,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,d=o+o,u=a*c,m=a*h,f=a*d,x=s*h,p=s*d,v=o*d,g=l*c,y=l*h,_=l*d,C=n.x,T=n.y,P=n.z;return i[0]=(1-(x+v))*C,i[1]=(m+_)*C,i[2]=(f-y)*C,i[3]=0,i[4]=(m-_)*T,i[5]=(1-(u+v))*T,i[6]=(p+g)*T,i[7]=0,i[8]=(f+y)*P,i[9]=(p-g)*P,i[10]=(1-(u+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,a=Li.set(i[0],i[1],i[2]).length(),s=Li.set(i[4],i[5],i[6]).length(),o=Li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let l=1/a,c=1/s,h=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,i,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),m,f;if(o===Zi)m=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==no)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(s-a),u=(t+e)*c,m=(n+i)*h,f,x;if(o===Zi)f=(s+a)*d,x=-2*d;else{if(o!==no)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Li=new b,Cn=new Ne,If=new b(0,0,0),Lf=new b(1,1,1),Tr=new b,Es=new b,tn=new b,$u=new Ne,Zu=new xt,Gn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $u.makeRotationFromQuaternion(e),this.setFromRotationMatrix($u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";Ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Pf=0,Ku=new b,Pi=new xt,Zn=new Ne,ws=new b,_a=new b,kf=new b,Df=new xt,Ju=new b(1,0,0),Qu=new b(0,1,0),ed=new b(0,0,1),td={type:"added"},Uf={type:"removed"},ki={type:"childadded",child:null},Il={type:"childremoved",child:null},Ot=class r extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new b,t=new Gn,n=new xt,i=new b(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ke}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ws.copy(e):ws.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(_a,ws,this.up):Zn.lookAt(ws,_a,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uf),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Df,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),m=s(e.animations),f=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ot.DEFAULT_UP=new b(0,1,0),Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Rn=new b,Kn=new b,Ll=new b,Jn=new b,Di=new b,Ui=new b,nd=new b,Pl=new b,kl=new b,Dl=new b,Ul=new Ze,Nl=new Ze,Ol=new Ze,Rr=class r{constructor(e=new b,t=new b,n=new b){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Rn.subVectors(i,t),Kn.subVectors(n,t),Ll.subVectors(e,t);let s=Rn.dot(Rn),o=Rn.dot(Kn),l=Rn.dot(Ll),c=Kn.dot(Kn),h=Kn.dot(Ll),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,f=(s*h-o*l)*u;return a.set(1-m-f,f,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jn)!==null&&Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,i,a,s,o,l){return this.getBarycoord(e,t,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Jn.x),l.addScaledVector(s,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,s){return Ul.setScalar(0),Nl.setScalar(0),Ol.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ol.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Ul,a.x),s.addScaledVector(Nl,a.y),s.addScaledVector(Ol,a.z),s}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),Kn.subVectors(e,t),Rn.cross(Kn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),.5*Rn.cross(Kn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,a=this.c,s,o;Di.subVectors(i,n),Ui.subVectors(a,n),Pl.subVectors(e,n);let l=Di.dot(Pl),c=Ui.dot(Pl);if(l<=0&&c<=0)return t.copy(n);kl.subVectors(e,i);let h=Di.dot(kl),d=Ui.dot(kl);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Di,s);Dl.subVectors(e,a);let m=Di.dot(Dl),f=Ui.dot(Dl);if(f>=0&&m<=f)return t.copy(a);let x=m*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Ui,o);let p=h*f-m*d;if(p<=0&&d-h>=0&&m-f>=0)return nd.subVectors(a,i),o=(d-h)/(d-h+(m-f)),t.copy(i).addScaledVector(nd,o);let v=1/(p+x+u);return s=x*v,o=u*v,t.copy(n).addScaledVector(Di,s).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ar={h:0,s:0,l:0},Ts={h:0,s:0,l:0};Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Uc(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Bl(s,a,e+1/3),this.g=Bl(s,a,e),this.b=Bl(s,a,e-1/3)}return qe.toWorkingColorSpace(this,i),this}setStyle(e,t=Kt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return qe.fromWorkingColorSpace(Ut.copy(this),e),65536*Math.round(wt(255*Ut.r,0,255))+256*Math.round(wt(255*Ut.g,0,255))+Math.round(wt(255*Ut.b,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Ut.copy(this),t);let n=Ut.r,i=Ut.g,a=Ut.b,s=Math.max(n,i,a),o=Math.min(n,i,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Kt){qe.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,i=Ut.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(Ts);let n=Aa(Ar.h,Ts.h,t),i=Aa(Ar.s,Ts.s,t),a=Aa(Ar.l,Ts.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ce;Ce.NAMES=hm;Nf=0,rr=class extends Pr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=hi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=rc,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=i(e.textures),s=i(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends rr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},U1=Of();yt=new b,As=new de,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array),a=Vt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zu&&(e.usage=this.usage),e}},so=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ae=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bf=0,hn=new Ne,zl=new Ot,Ni=new b,nn=new mn,ba=new mn,Et=new b,Ke=class r extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cm(e)?oo:so)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,a=e.length;i<a;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ae(n,3))}else{for(let n=0,i=t.count;n<i;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let a=t[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new b,1/0);if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(nn.min,ba.min),nn.expandByPoint(Et),Et.addVectors(nn.max,ba.max),nn.expandByPoint(Et)):(nn.expandByPoint(ba.min),nn.expandByPoint(ba.max))}nn.getCenter(n);let i=0;for(let a=0,s=e.count;a<s;a++)Et.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),Et.add(Ni)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new b,l[U]=new b;let c=new b,h=new b,d=new b,u=new de,m=new de,f=new de,x=new b,p=new b;function v(U,N,O){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,O),u.fromBufferAttribute(a,U),m.fromBufferAttribute(a,N),f.fromBufferAttribute(a,O),h.sub(c),d.sub(c),m.sub(u),f.sub(u);let W=1/(m.x*f.y-f.x*m.y);isFinite(W)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(W),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-f.x).multiplyScalar(W),o[U].add(x),o[N].add(x),o[O].add(x),l[U].add(p),l[N].add(p),l[O].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let U=0,N=g.length;U<N;++U){let O=g[U],W=O.start;for(let V=W,$=W+O.count;V<$;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new b,_=new b,C=new b,T=new b;function P(U){C.fromBufferAttribute(i,U),T.copy(C);let N=o[U];y.copy(N),y.sub(C.multiplyScalar(C.dot(N))).normalize(),_.crossVectors(T,N);let O=_.dot(l[U])<0?-1:1;s.setXYZW(U,y.x,y.y,y.z,O)}for(let U=0,N=g.length;U<N;++U){let O=g[U],W=O.start;for(let V=W,$=W+O.count;V<$;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let i=new b,a=new b,s=new b,o=new b,l=new b,c=new b,h=new b,d=new b;if(e)for(let u=0,m=e.count;u<m;u+=3){let f=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,f),a.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,f=0;for(let x=0,p=l.length;x<p;x++){m=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let v=0;v<h;v++)u[f++]=c[m++]}return new At(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],d=a[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Ne,$r=new ii,Cs=new Vn,id=new b,Rs=new b,Is=new b,Ls=new b,Fl=new b,Ps=new b,ad=new b,ks=new b,He=class extends Ot{constructor(e=new Ke,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(a&&o){Ps.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Fl.fromBufferAttribute(d,e),s?Ps.addScaledVector(Fl,h):Ps.addScaledVector(Fl.sub(t),h))}t.add(Ps)}return t}raycast(e,t){let n=this.geometry,i=this.material,a=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(a),$r.copy(e.ray).recast(e.near),Cs.containsPoint($r.origin)===!1&&($r.intersectSphere(Cs,id)===null||$r.origin.distanceToSquared(id)>(e.far-e.near)**2))return;rd.copy(a).invert(),$r.copy(e.ray).applyMatrix4(rd),n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,$r)}}_computeIntersections(e,t,n){let i,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,x=u.length;f<x;f++){let p=u[f],v=s[p.materialIndex];for(let g=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));g<y;g+=3)i=Ds(this,v,e,n,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);f<x;f+=3)i=Ds(this,s,e,n,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(s))for(let f=0,x=u.length;f<x;f++){let p=u[f],v=s[p.materialIndex];for(let g=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));g<y;g+=3)i=Ds(this,v,e,n,c,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}else for(let f=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);f<x;f+=3)i=Ds(this,s,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};Xt=class r extends Ke{constructor(e=1,t=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};let o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,m=0;function f(x,p,v,g,y,_,C,T,P,U,N){let O=_/P,W=C/U,V=_/2,$=C/2,q=T/2,J=P+1,ee=U+1,me=0,R=0,B=new b;for(let ie=0;ie<ee;ie++){let F=ie*W-$;for(let j=0;j<J;j++){let K=j*O-V;B[x]=K*g,B[p]=F*y,B[v]=q,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[v]=T>0?1:-1,h.push(B.x,B.y,B.z),d.push(j/P),d.push(1-ie/U),me+=1}}for(let ie=0;ie<U;ie++)for(let F=0;F<P;F++){let j=u+F+J*ie,K=u+F+J*(ie+1),he=u+(F+1)+J*(ie+1),ue=u+(F+1)+J*ie;l.push(j,K,ue),l.push(K,he,ue),R+=6}o.addGroup(m,R,N),m+=R,u+=me}f("z","y","x",-1,-1,n,t,e,s,a,0),f("z","y","x",1,-1,n,t,-e,s,a,1),f("x","z","y",1,1,e,n,t,i,s,2),f("x","z","y",1,-1,e,n,-t,i,s,3),f("x","y","z",1,-1,e,t,n,i,a,4),f("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};zf={clone:Ki,merge:Gt},pn=class extends rr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Na=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new b,sd=new de,od=new de,Nt=class extends Na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Da*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Gi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Da*Math.atan(Math.tan(.5*Gi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,sd,od),t.subVectors(od,sd)}setViewOffset(e,t,n,i,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Gi*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oi=-90,zc=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(Oi,1,e,t);i.layers=this.layers,this.add(i);let a=new Nt(Oi,1,e,t);a.layers=this.layers,this.add(a);let s=new Nt(Oi,1,e,t);s.layers=this.layers,this.add(s);let o=new Nt(Oi,1,e,t);o.layers=this.layers,this.add(o);let l=new Nt(Oi,1,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Oi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==no)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},lo=class extends dn{constructor(e,t,n,i,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:qi,n,i,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xt(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new He(i,a),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Qn),new zc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(a)}},Hl=new b,Ff=new b,Hf=new ke,un=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hl.subVectors(n,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hf.getNormalMatrix(e),i=this.coplanarPoint(Hl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new Vn,Us=new b,Ji=class{constructor(e=new un,t=new un,n=new un,i=new un,a=new un,s=new un){this.planes=[e,t,n,i,a,s]}set(e,t,n,i,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,a=i[0],s=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],m=i[8],f=i[9],x=i[10],p=i[11],v=i[12],g=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-a,u-c,p-m,_-v).normalize(),n[1].setComponents(l+a,u+c,p+m,_+v).normalize(),n[2].setComponents(l+s,u+h,p+f,_+g).normalize(),n[3].setComponents(l-s,u-h,p-f,_-g).normalize(),n[4].setComponents(l-o,u-d,p-x,_-y).normalize(),t===Zi)n[5].setComponents(l+o,u+d,p+x,_+y).normalize();else{if(t!==no)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,x,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Us.x=i.normal.x>0?e.max.x:e.min.x,Us.y=i.normal.y>0?e.max.y:e.min.y,Us.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ai=class r extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,m=[],f=[],x=[],p=[];for(let v=0;v<h;v++){let g=v*u-s;for(let y=0;y<c;y++){let _=y*d-a;f.push(_,-g,0),x.push(0,0,1),p.push(y/o),p.push(1-v/l)}}for(let v=0;v<l;v++)for(let g=0;g<o;g++){let y=g+c*v,_=g+c*(v+1),C=g+1+c*(v+1),T=g+1+c*v;m.push(y,_,T),m.push(_,C,T)}this.setIndex(m),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ue={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Fn={basic:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Gt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Gt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Gt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Gt([fe.points,fe.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Gt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Gt([fe.common,fe.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Gt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Gt([fe.sprite,fe.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Gt([fe.common,fe.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Gt([fe.lights,fe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Fn.physical={uniforms:Gt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};Ns={r:0,b:0,g:0},Kr=new Gn,Gf=new Ne;co=class extends Na{constructor(e=-1,t=1,n=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ld=[.125,.215,.35,.446,.526,.582],Ma=20,Vl=new co,cd=new Ce,Gl=null,Wl=0,Xl=0,ql=!1,Qr=(1+Math.sqrt(5))/2,Bi=1/Qr,hd=[new b(-Qr,Bi,0),new b(Qr,Bi,0),new b(-Bi,0,Qr),new b(Bi,0,Qr),new b(0,Qr,-Bi),new b(0,Qr,Bi),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Wl,Xl),this._renderer.xr.enabled=ql,e.scissorTest=!1,Os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:ja,format:Hn,colorSpace:ra,depthBuffer:!1},i=ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,d=s-4+1+ld.length;for(let u=0;u<d;u++){let m=Math.pow(2,h);l.push(m);let f=1/m;u>s-4?f=ld[u-s+4-1]:u===0&&(f=0),c.push(f);let x=1/(m-2),p=-x,v=1+x,g=[p,p,v,p,v,v,p,p,v,v,p,v],y=6,_=6,C=3,T=2,P=1,U=new Float32Array(C*_*y),N=new Float32Array(T*_*y),O=new Float32Array(P*_*y);for(let V=0;V<y;V++){let $=V%3*2/3-1,q=V>2?0:-1,J=[$,q,0,$+2/3,q,0,$+2/3,q+1,0,$,q,0,$+2/3,q+1,0,$,q+1,0];U.set(J,C*_*V),N.set(g,T*_*V);let ee=[V,V,V,V,V,V];O.set(ee,P*_*V)}let W=new Ke;W.setAttribute("position",new At(U,C)),W.setAttribute("uv",new At(N,T)),W.setAttribute("faceIndex",new At(O,P)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Ma),h=new b(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Ma,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return i}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,n,i){let a=new Nt(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(cd),l.toneMapping=0,l.autoClear=!1;let d=new Bt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new He(new Xt,d),m=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,m=!0):(d.color.copy(cd),m=!0);for(let x=0;x<6;x++){let p=x%3;p===0?(a.up.set(0,s[x],0),a.lookAt(o[x],0,0)):p===1?(a.up.set(0,0,s[x]),a.lookAt(0,o[x],0)):(a.up.set(0,s[x],0),a.lookAt(0,0,o[x]));let v=this._cubeSize;Os(i,p*v,x>2?v:0,v,v),l.setRenderTarget(i),m&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qi||e.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new He(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Os(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Vl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=hd[(i-a-1)%hd.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,i,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",a),this._halfBlur(s,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new He(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,f=a/m,x=isFinite(a)?1+Math.floor(3*f):Ma;x>Ma&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let p=[],v=0;for(let _=0;_<Ma;++_){let C=_/f,T=Math.exp(-C*C/2);p.push(T),_===0?v+=T:_<x&&(v+=2*T)}for(let _=0;_<p.length;_++)p[_]=p[_]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=m,d.mipInt.value=g-n;let y=this._sizeLods[i];Os(t,3*y*(i>g-4?i-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Vl)}};uo=class extends dn{constructor(e,t,n,i,a,s,o,l,c,h=1026){if(h!==ka&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ka&&(n=ri),n===void 0&&h===$i&&(n=Yi),super(null,i,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mm=new dn,pd=new uo(1,1),pm=new ao,fm=new Bc,gm=new lo,fd=[],gd=[],vd=new Float32Array(16),yd=new Float32Array(9),xd=new Float32Array(4);Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return r0;case 35664:return i0;case 35665:return a0;case 35666:return s0;case 35674:return o0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return m0;case 5125:return p0;case 36294:return f0;case 36295:return g0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return b0}})(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return M0;case 35664:return S0;case 35665:return E0;case 35666:return w0;case 35674:return T0;case 35675:return A0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return P0;case 5125:return k0;case 36294:return D0;case 36295:return U0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return F0}})(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let o=i[a];o.setValue(e,t[o.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;Xi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let a=e.getActiveUniform(t,i);H0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,i){let a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,a=e.length;i!==a;++i){let s=e[i];s.id in t&&n.push(s)}return n}};V0=0,Md=new ke;Bs=new b;q0=/^[ \t]*#include +<([\w\d./]+)>/gm;j0=new Map;$0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;J0=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};ig=0;jc=class extends rr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yc=class extends rr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};cg={[cf]:1,[uf]:6,[mf]:7,[df]:5,[hf]:0,[ff]:2,[gf]:4,[pf]:3};$c=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),v=this._getHandJoint(c,x);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,f=.005;c.inputState.pinching&&u>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new dn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Pr{constructor(e,t){super();let n=this,i=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,f=null,x=new Zc,p=t.getContextAttributes(),v=null,g=null,y=[],_=[],C=new de,T=null,P=new Nt;P.viewport=new Ze;let U=new Nt;U.viewport=new Ze;let N=[P,U],O=new $c,W=null,V=null;function $(F){let j=_.indexOf(F.inputSource);if(j===-1)return;let K=y[j];K!==void 0&&(K.update(F.inputSource,F.frame,c||s),K.dispatchEvent({type:F.type,data:F.inputSource}))}function q(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",J);for(let F=0;F<y.length;F++){let j=_[F];j!==null&&(_[F]=null,y[F].disconnect(j))}W=null,V=null,x.reset(),e.setRenderTarget(v),m=null,u=null,d=null,i=null,g=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function J(F){for(let j=0;j<F.removed.length;j++){let K=F.removed[j],he=_.indexOf(K);he>=0&&(_[he]=null,y[he].disconnect(K))}for(let j=0;j<F.added.length;j++){let K=F.added[j],he=_.indexOf(K);if(he===-1){for(let E=0;E<y.length;E++){if(E>=_.length){_.push(K),he=E;break}if(_[E]===null){_[E]=K,he=E;break}}if(he===-1)break}let ue=y[he];ue&&ue.connect(K)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let j=y[F];return j===void 0&&(j=new Ca,y[F]=j),j.getTargetRaySpace()},this.getControllerGrip=function(F){let j=y[F];return j===void 0&&(j=new Ca,y[F]=j),j.getGripSpace()},this.getHand=function(F){let j=y[F];return j===void 0&&(j=new Ca,y[F]=j),j.getHandSpace()},this.setFramebufferScaleFactor=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",q),i.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new nr(m.framebufferWidth,m.framebufferHeight,{format:Hn,type:Lr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,K=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=p.stencil?$i:ka,K=p.stencil?Yi:ri);let ue={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(ue),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new nr(u.textureWidth,u.textureHeight,{format:Hn,type:Lr,depthTexture:new uo(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let ee=new b,me=new b;function R(F,j){j===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(j.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let j=F.near,K=F.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(K=x.depthFar)),O.near=U.near=P.near=j,O.far=U.far=P.far=K,W===O.near&&V===O.far||(i.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,V=O.far),P.layers.mask=2|F.layers.mask,U.layers.mask=4|F.layers.mask,O.layers.mask=P.layers.mask|U.layers.mask;let he=F.parent,ue=O.cameras;R(O,he);for(let E=0;E<ue.length;E++)R(ue[E],he);ue.length===2?(function(E,M,I){ee.setFromMatrixPosition(M.matrixWorld),me.setFromMatrixPosition(I.matrixWorld);let k=ee.distanceTo(me),A=M.projectionMatrix.elements,D=I.projectionMatrix.elements,S=A[14]/(A[10]-1),L=A[14]/(A[10]+1),H=(A[9]+1)/A[5],oe=(A[9]-1)/A[5],z=(A[8]-1)/A[0],ae=(D[8]+1)/D[0],ne=S*z,le=S*ae,ve=k/(-z+ae),ge=ve*-z;if(M.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(ge),E.translateZ(ve),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),A[10]===-1)E.projectionMatrix.copy(M.projectionMatrix),E.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let Se=S+ve,Re=L+ve,Xe=ne-ge,ze=le+(k-ge),Ee=H*L/Re*Se,$e=oe*L/Re*Se;E.projectionMatrix.makePerspective(Xe,ze,Ee,$e,Se,Re),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(O,P,U):O.projectionMatrix.copy(P.projectionMatrix),(function(E,M,I){I===null?E.matrix.copy(M.matrixWorld):(E.matrix.copy(I.matrixWorld),E.matrix.invert(),E.matrix.multiply(M.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(M.projectionMatrix),E.projectionMatrixInverse.copy(M.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Da*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(F,O,he)},this.getCamera=function(){return O},this.getFoveation=function(){if(u!==null||m!==null)return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)};let B=null,ie=new dm;ie.setAnimationLoop((function(F,j){if(h=j.getViewerPose(c||s),f=j,h!==null){let K=h.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let he=!1;K.length!==O.cameras.length&&(O.cameras.length=0,he=!0);for(let E=0;E<K.length;E++){let M=K[E],I=null;if(m!==null)I=m.getViewport(M);else{let A=d.getViewSubImage(u,M);I=A.viewport,E===0&&(e.setRenderTargetTextures(g,A.colorTexture,u.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(g))}let k=N[E];k===void 0&&(k=new Nt,k.layers.enable(E),k.viewport=new Ze,N[E]=k),k.matrix.fromArray(M.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(M.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(I.x,I.y,I.width,I.height),E===0&&(O.matrix.copy(k.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),he===!0&&O.cameras.push(k)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let E=d.getDepthInformation(K[0]);E&&E.isValid&&E.texture&&x.init(e,E,i.renderState)}}for(let K=0;K<y.length;K++){let he=_[K],ue=y[K];he!==null&&ue!==void 0&&ue.update(he,j,c||s)}B&&B(F,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),f=null})),this.setAnimationLoop=function(F){B=F},this.dispose=function(){}}},Jr=new Gn,pg=new Ne;mo=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,m;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;let f=new Uint32Array(4),x=new Int32Array(4),p=null,v=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=0,this.toneMappingExposure=1;let _=this,C=!1,T=0,P=0,U=null,N=-1,O=null,W=new Ze,V=new Ze,$=null,q=new Ce(0),J=0,ee=t.width,me=t.height,R=1,B=null,ie=null,F=new Ze(0,0,ee,me),j=new Ze(0,0,ee,me),K=!1,he=new Ji,ue=!1,E=!1,M=new Ne,I=new Ne,k=new b,A=new Ze,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function L(){return U===null?R:1}let H,oe,z,ae,ne,le,ve,ge,Se,Re,Xe,ze,Ee,$e,tt,lt,be,Ve,et,Ei,fs,Sn,Bn,Gr,G=n;function fa(w,X){return t.getContext(w,X)}try{let w={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",xu,!1),t.addEventListener("webglcontextrestored",_u,!1),t.addEventListener("webglcontextcreationerror",bu,!1),G===null){let X="webgl2";if(G=fa(X,w),G===null)throw fa(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}function yu(){H=new Kf(G),H.init(),Sn=new dg(G,H),oe=new jf(G,H,e,Sn),z=new hg(G,H),oe.reverseDepthBuffer&&u&&z.buffers.depth.setReversed(!0),ae=new e0(G),ne=new eg,le=new ug(G,H,z,ne,oe,Sn,ae),ve=new $f(_),ge=new Zf(_),Se=new Vf(G),Bn=new Xf(G,Se),Re=new Jf(G,Se,ae,Bn),Xe=new n0(G,Re,Se,ae),et=new t0(G,oe,le),lt=new Yf(ne),ze=new Q0(_,ve,ge,H,oe,Bn,lt),Ee=new fg(_,ne),$e=new ng,tt=new og(H),Ve=new Wf(_,ve,ge,z,Xe,m,l),be=new lg(_,Xe,oe),Gr=new gg(G,ae,oe,z),Ei=new qf(G,H,ae),fs=new Qf(G,H,ae),ae.programs=ze.programs,_.capabilities=oe,_.extensions=H,_.properties=ne,_.renderLists=$e,_.shadowMap=be,_.state=z,_.info=ae}yu();let St=new Kc(_,G);function xu(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _u(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=ae.autoReset,X=be.enabled,Z=be.autoUpdate,se=be.needsUpdate,Y=be.type;yu(),ae.autoReset=w,be.enabled=X,be.autoUpdate=Z,be.needsUpdate=se,be.type=Y}function bu(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mu(w){let X=w.target;X.removeEventListener("dispose",Mu),(function(Z){(function(se){let Y=ne.get(se).programs;Y!==void 0&&(Y.forEach((function(pe){ze.releaseProgram(pe)})),se.isShaderMaterial&&ze.releaseShaderCache(se))})(Z),ne.remove(Z)})(X)}function Su(w,X,Z){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,vs(w,X,Z),w.side=0,w.needsUpdate=!0,vs(w,X,Z),w.side=2):vs(w,X,Z)}this.xr=St,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=H.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=H.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(w){w!==void 0&&(R=w,this.setSize(ee,me,!1))},this.getSize=function(w){return w.set(ee,me)},this.setSize=function(w,X,Z=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=w,me=X,t.width=Math.floor(w*R),t.height=Math.floor(X*R),Z===!0&&(t.style.width=w+"px",t.style.height=X+"px"),this.setViewport(0,0,w,X))},this.getDrawingBufferSize=function(w){return w.set(ee*R,me*R).floor()},this.setDrawingBufferSize=function(w,X,Z){ee=w,me=X,R=Z,t.width=Math.floor(w*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(F)},this.setViewport=function(w,X,Z,se){w.isVector4?F.set(w.x,w.y,w.z,w.w):F.set(w,X,Z,se),z.viewport(W.copy(F).multiplyScalar(R).round())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,X,Z,se){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,X,Z,se),z.scissor(V.copy(j).multiplyScalar(R).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){z.setScissorTest(K=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(w=!0,X=!0,Z=!0){let se=0;if(w){let Y=!1;if(U!==null){let pe=U.texture.format;Y=pe===Nh||pe===Uh||pe===Dh}if(Y){let pe=U.texture.type,xe=pe===Lr||pe===ri||pe===Pa||pe===Yi||pe===Ph||pe===kh,Me=Ve.getClearColor(),we=Ve.getClearAlpha(),Pe=Me.r,De=Me.g,Te=Me.b;xe?(f[0]=Pe,f[1]=De,f[2]=Te,f[3]=we,G.clearBufferuiv(G.COLOR,0,f)):(x[0]=Pe,x[1]=De,x[2]=Te,x[3]=we,G.clearBufferiv(G.COLOR,0,x))}else se|=G.COLOR_BUFFER_BIT}X&&(se|=G.DEPTH_BUFFER_BIT),Z&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xu,!1),t.removeEventListener("webglcontextrestored",_u,!1),t.removeEventListener("webglcontextcreationerror",bu,!1),$e.dispose(),tt.dispose(),ne.dispose(),ve.dispose(),ge.dispose(),Xe.dispose(),Bn.dispose(),Gr.dispose(),ze.dispose(),St.dispose(),St.removeEventListener("sessionstart",Eu),St.removeEventListener("sessionend",wu),Wr.stop()},this.renderBufferDirect=function(w,X,Z,se,Y,pe){X===null&&(X=D);let xe=Y.isMesh&&Y.matrixWorld.determinant()<0,Me=(function(We,Ht,Tt,Oe,Ie){Ht.isScene!==!0&&(Ht=D),le.resetTextureUnits();let En=Ht.fog,pl=Oe.isMeshStandardMaterial?Ht.environment:null,ga=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ra,wi=(Oe.isMeshStandardMaterial?ge:ve).get(Oe.envMap||pl),fl=Oe.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,gl=!!Tt.attributes.tangent&&(!!Oe.normalMap||Oe.anisotropy>0),vl=!!Tt.morphAttributes.position,_r=!!Tt.morphAttributes.normal,Up=!!Tt.morphAttributes.color,Lu=0;Oe.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(Lu=_.toneMapping));let Pu=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,Np=Pu!==void 0?Pu.length:0,Ge=ne.get(Oe),Op=v.state.lights;if(ue===!0&&(E===!0||We!==O)){let cn=We===O&&Oe.id===N;lt.setState(Oe,We,cn)}let wn=!1;Oe.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Op.state.version||Ge.outputColorSpace!==ga||Ie.isBatchedMesh&&Ge.batching===!1?wn=!0:Ie.isBatchedMesh||Ge.batching!==!0?Ie.isBatchedMesh&&Ge.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&Ge.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&Ge.instancing===!1?wn=!0:Ie.isInstancedMesh||Ge.instancing!==!0?Ie.isSkinnedMesh&&Ge.skinning===!1?wn=!0:Ie.isSkinnedMesh||Ge.skinning!==!0?Ie.isInstancedMesh&&Ge.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Ge.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Ge.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Ge.instancingMorph===!1&&Ie.morphTexture!==null||Ge.envMap!==wi||Oe.fog===!0&&Ge.fog!==En?wn=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===lt.numPlanes&&Ge.numIntersection===lt.numIntersection?(Ge.vertexAlphas!==fl||Ge.vertexTangents!==gl||Ge.morphTargets!==vl||Ge.morphNormals!==_r||Ge.morphColors!==Up||Ge.toneMapping!==Lu||Ge.morphTargetsCount!==Np)&&(wn=!0):wn=!0:wn=!0:wn=!0:wn=!0:(wn=!0,Ge.__version=Oe.version);let Xr=Ge.currentProgram;wn===!0&&(Xr=vs(Oe,Ht,Ie));let ku=!1,va=!1,yl=!1,gt=Xr.getUniforms(),br=Ge.uniforms;if(z.useProgram(Xr.program)&&(ku=!0,va=!0,yl=!0),Oe.id!==N&&(N=Oe.id,va=!0),ku||O!==We){z.buffers.depth.getReversed()?(M.copy(We.projectionMatrix),(function(qr){let it=qr.elements;it[2]=.5*it[2]+.5*it[3],it[6]=.5*it[6]+.5*it[7],it[10]=.5*it[10]+.5*it[11],it[14]=.5*it[14]+.5*it[15]})(M),(function(qr){let it=qr.elements;it[11]===-1?(it[10]=-it[10]-1,it[14]=-it[14]):(it[10]=-it[10],it[14]=1-it[14])})(M),gt.setValue(G,"projectionMatrix",M)):gt.setValue(G,"projectionMatrix",We.projectionMatrix),gt.setValue(G,"viewMatrix",We.matrixWorldInverse);let cn=gt.map.cameraPosition;cn!==void 0&&cn.setValue(G,k.setFromMatrixPosition(We.matrixWorld)),oe.logarithmicDepthBuffer&&gt.setValue(G,"logDepthBufFC",2/(Math.log(We.far+1)/Math.LN2)),(Oe.isMeshPhongMaterial||Oe.isMeshToonMaterial||Oe.isMeshLambertMaterial||Oe.isMeshBasicMaterial||Oe.isMeshStandardMaterial||Oe.isShaderMaterial)&&gt.setValue(G,"isOrthographic",We.isOrthographicCamera===!0),O!==We&&(O=We,va=!0,yl=!0)}if(Ie.isSkinnedMesh){gt.setOptional(G,Ie,"bindMatrix"),gt.setOptional(G,Ie,"bindMatrixInverse");let cn=Ie.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),gt.setValue(G,"boneTexture",cn.boneTexture,le))}Ie.isBatchedMesh&&(gt.setOptional(G,Ie,"batchingTexture"),gt.setValue(G,"batchingTexture",Ie._matricesTexture,le),gt.setOptional(G,Ie,"batchingIdTexture"),gt.setValue(G,"batchingIdTexture",Ie._indirectTexture,le),gt.setOptional(G,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&gt.setValue(G,"batchingColorTexture",Ie._colorsTexture,le));let xl=Tt.morphAttributes;xl.position===void 0&&xl.normal===void 0&&xl.color===void 0||et.update(Ie,Tt,Xr),(va||Ge.receiveShadow!==Ie.receiveShadow)&&(Ge.receiveShadow=Ie.receiveShadow,gt.setValue(G,"receiveShadow",Ie.receiveShadow)),Oe.isMeshGouraudMaterial&&Oe.envMap!==null&&(br.envMap.value=wi,br.flipEnvMap.value=wi.isCubeTexture&&wi.isRenderTargetTexture===!1?-1:1),Oe.isMeshStandardMaterial&&Oe.envMap===null&&Ht.environment!==null&&(br.envMapIntensity.value=Ht.environmentIntensity),va&&(gt.setValue(G,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&(Tn=yl,(zn=br).ambientLightColor.needsUpdate=Tn,zn.lightProbe.needsUpdate=Tn,zn.directionalLights.needsUpdate=Tn,zn.directionalLightShadows.needsUpdate=Tn,zn.pointLights.needsUpdate=Tn,zn.pointLightShadows.needsUpdate=Tn,zn.spotLights.needsUpdate=Tn,zn.spotLightShadows.needsUpdate=Tn,zn.rectAreaLights.needsUpdate=Tn,zn.hemisphereLights.needsUpdate=Tn),En&&Oe.fog===!0&&Ee.refreshFogUniforms(br,En),Ee.refreshMaterialUniforms(br,Oe,R,me,v.state.transmissionRenderTarget[We.id]),Xi.upload(G,Ru(Ge),br,le));var zn,Tn;if(Oe.isShaderMaterial&&Oe.uniformsNeedUpdate===!0&&(Xi.upload(G,Ru(Ge),br,le),Oe.uniformsNeedUpdate=!1),Oe.isSpriteMaterial&&gt.setValue(G,"center",Ie.center),gt.setValue(G,"modelViewMatrix",Ie.modelViewMatrix),gt.setValue(G,"normalMatrix",Ie.normalMatrix),gt.setValue(G,"modelMatrix",Ie.matrixWorld),Oe.isShaderMaterial||Oe.isRawShaderMaterial){let cn=Oe.uniformsGroups;for(let qr=0,it=cn.length;qr<it;qr++){let Du=cn[qr];Gr.update(Du,Xr),Gr.bind(Du,Xr)}}return Xr})(w,X,Z,se,Y);z.setMaterial(se,xe);let we=Z.index,Pe=1;if(se.wireframe===!0){if(we=Re.getWireframeAttribute(Z),we===void 0)return;Pe=2}let De=Z.drawRange,Te=Z.attributes.position,Fe=De.start*Pe,mt=(De.start+De.count)*Pe;pe!==null&&(Fe=Math.max(Fe,pe.start*Pe),mt=Math.min(mt,(pe.start+pe.count)*Pe)),we!==null?(Fe=Math.max(Fe,0),mt=Math.min(mt,we.count)):Te!=null&&(Fe=Math.max(Fe,0),mt=Math.min(mt,Te.count));let nt=mt-Fe;if(nt<0||nt===1/0)return;let _t;Bn.setup(Y,se,Me,Z,we);let rt=Ei;if(we!==null&&(_t=Se.get(we),rt=fs,rt.setIndex(_t)),Y.isMesh)se.wireframe===!0?(z.setLineWidth(se.wireframeLinewidth*L()),rt.setMode(G.LINES)):rt.setMode(G.TRIANGLES);else if(Y.isLine){let We=se.linewidth;We===void 0&&(We=1),z.setLineWidth(We*L()),Y.isLineSegments?rt.setMode(G.LINES):Y.isLineLoop?rt.setMode(G.LINE_LOOP):rt.setMode(G.LINE_STRIP)}else Y.isPoints?rt.setMode(G.POINTS):Y.isSprite&&rt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)rt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let We=Y._multiDrawStarts,Ht=Y._multiDrawCounts,Tt=Y._multiDrawCount,Oe=we?Se.get(we).bytesPerElement:1,Ie=ne.get(se).currentProgram.getUniforms();for(let En=0;En<Tt;En++)Ie.setValue(G,"_gl_DrawID",En),rt.render(We[En]/Oe,Ht[En])}else if(Y.isInstancedMesh)rt.renderInstances(Fe,nt,Y.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ht=Math.min(Z.instanceCount,We);rt.renderInstances(Fe,nt,Ht)}else rt.render(Fe,nt)},this.compile=function(w,X,Z=null){Z===null&&(Z=w),v=tt.get(Z),v.init(X),y.push(v),Z.traverseVisible((function(Y){Y.isLight&&Y.layers.test(X.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),w!==Z&&w.traverseVisible((function(Y){Y.isLight&&Y.layers.test(X.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))})),v.setupLights();let se=new Set;return w.traverse((function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pe=Y.material;if(pe)if(Array.isArray(pe))for(let xe=0;xe<pe.length;xe++){let Me=pe[xe];Su(Me,Z,Y),se.add(Me)}else Su(pe,Z,Y),se.add(pe)})),y.pop(),v=null,se},this.compileAsync=function(w,X,Z=null){let se=this.compile(w,X,Z);return new Promise((Y=>{function pe(){se.forEach((function(xe){ne.get(xe).currentProgram.isReady()&&se.delete(xe)})),se.size!==0?setTimeout(pe,10):Y(w)}H.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)}))};let dl=null;function Eu(){Wr.stop()}function wu(){Wr.start()}let Wr=new dm;function ml(w,X,Z,se){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||he.intersectsSprite(w)){se&&A.setFromMatrixPosition(w.matrixWorld).applyMatrix4(I);let pe=Xe.update(w),xe=w.material;xe.visible&&p.push(w,pe,xe,Z,A.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||he.intersectsObject(w))){let pe=Xe.update(w),xe=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),A.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),A.copy(pe.boundingSphere.center)),A.applyMatrix4(w.matrixWorld).applyMatrix4(I)),Array.isArray(xe)){let Me=pe.groups;for(let we=0,Pe=Me.length;we<Pe;we++){let De=Me[we],Te=xe[De.materialIndex];Te&&Te.visible&&p.push(w,pe,Te,Z,A.z,De)}}else xe.visible&&p.push(w,pe,xe,Z,A.z,null)}}let Y=w.children;for(let pe=0,xe=Y.length;pe<xe;pe++)ml(Y[pe],X,Z,se)}function Tu(w,X,Z,se){let Y=w.opaque,pe=w.transmissive,xe=w.transparent;v.setupLightsView(Z),ue===!0&&lt.setGlobalState(_.clippingPlanes,Z),se&&z.viewport(W.copy(se)),Y.length>0&&gs(Y,X,Z),pe.length>0&&gs(pe,X,Z),xe.length>0&&gs(xe,X,Z),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Au(w,X,Z,se){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[se.id]===void 0&&(v.state.transmissionRenderTarget[se.id]=new nr(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?ja:Lr,minFilter:Hi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let Y=v.state.transmissionRenderTarget[se.id],pe=se.viewport||W;Y.setSize(pe.z,pe.w);let xe=_.getRenderTarget();_.setRenderTarget(Y),_.getClearColor(q),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),S&&Ve.render(Z);let Me=_.toneMapping;_.toneMapping=0;let we=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),v.setupLightsView(se),ue===!0&&lt.setGlobalState(_.clippingPlanes,se),gs(w,Z,se),le.updateMultisampleRenderTarget(Y),le.updateRenderTargetMipmap(Y),H.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let De=0,Te=X.length;De<Te;De++){let Fe=X[De],mt=Fe.object,nt=Fe.geometry,_t=Fe.material,rt=Fe.group;if(_t.side===2&&mt.layers.test(se.layers)){let We=_t.side;_t.side=1,_t.needsUpdate=!0,Cu(mt,Z,se,nt,_t,rt),_t.side=We,_t.needsUpdate=!0,Pe=!0}}Pe===!0&&(le.updateMultisampleRenderTarget(Y),le.updateRenderTargetMipmap(Y))}_.setRenderTarget(xe),_.setClearColor(q,J),we!==void 0&&(se.viewport=we),_.toneMapping=Me}function gs(w,X,Z){let se=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,pe=w.length;Y<pe;Y++){let xe=w[Y],Me=xe.object,we=xe.geometry,Pe=se===null?xe.material:se,De=xe.group;Me.layers.test(Z.layers)&&Cu(Me,X,Z,we,Pe,De)}}function Cu(w,X,Z,se,Y,pe){w.onBeforeRender(_,X,Z,se,Y,pe),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(_,X,Z,se,w,pe),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1?(Y.side=1,Y.needsUpdate=!0,_.renderBufferDirect(Z,X,se,Y,w,pe),Y.side=0,Y.needsUpdate=!0,_.renderBufferDirect(Z,X,se,Y,w,pe),Y.side=2):_.renderBufferDirect(Z,X,se,Y,w,pe),w.onAfterRender(_,X,Z,se,Y,pe)}function vs(w,X,Z){X.isScene!==!0&&(X=D);let se=ne.get(w),Y=v.state.lights,pe=v.state.shadowsArray,xe=Y.state.version,Me=ze.getParameters(w,Y.state,pe,X,Z),we=ze.getProgramCacheKey(Me),Pe=se.programs;se.environment=w.isMeshStandardMaterial?X.environment:null,se.fog=X.fog,se.envMap=(w.isMeshStandardMaterial?ge:ve).get(w.envMap||se.environment),se.envMapRotation=se.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",Mu),Pe=new Map,se.programs=Pe);let De=Pe.get(we);if(De!==void 0){if(se.currentProgram===De&&se.lightsStateVersion===xe)return Iu(w,Me),De}else Me.uniforms=ze.getUniforms(w),w.onBeforeCompile(Me,_),De=ze.acquireProgram(Me,we),Pe.set(we,De),se.uniforms=Me.uniforms;let Te=se.uniforms;return(w.isShaderMaterial||w.isRawShaderMaterial)&&w.clipping!==!0||(Te.clippingPlanes=lt.uniform),Iu(w,Me),se.needsLights=(function(Fe){return Fe.isMeshLambertMaterial||Fe.isMeshToonMaterial||Fe.isMeshPhongMaterial||Fe.isMeshStandardMaterial||Fe.isShadowMaterial||Fe.isShaderMaterial&&Fe.lights===!0})(w),se.lightsStateVersion=xe,se.needsLights&&(Te.ambientLightColor.value=Y.state.ambient,Te.lightProbe.value=Y.state.probe,Te.directionalLights.value=Y.state.directional,Te.directionalLightShadows.value=Y.state.directionalShadow,Te.spotLights.value=Y.state.spot,Te.spotLightShadows.value=Y.state.spotShadow,Te.rectAreaLights.value=Y.state.rectArea,Te.ltc_1.value=Y.state.rectAreaLTC1,Te.ltc_2.value=Y.state.rectAreaLTC2,Te.pointLights.value=Y.state.point,Te.pointLightShadows.value=Y.state.pointShadow,Te.hemisphereLights.value=Y.state.hemi,Te.directionalShadowMap.value=Y.state.directionalShadowMap,Te.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Te.spotShadowMap.value=Y.state.spotShadowMap,Te.spotLightMatrix.value=Y.state.spotLightMatrix,Te.spotLightMap.value=Y.state.spotLightMap,Te.pointShadowMap.value=Y.state.pointShadowMap,Te.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.currentProgram=De,se.uniformsList=null,De}function Ru(w){if(w.uniformsList===null){let X=w.currentProgram.getUniforms();w.uniformsList=Xi.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Iu(w,X){let Z=ne.get(w);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}Wr.setAnimationLoop((function(w){dl&&dl(w)})),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(w){dl=w,St.setAnimationLoop(w),w===null?Wr.stop():Wr.start()},St.addEventListener("sessionstart",Eu),St.addEventListener("sessionend",wu),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(X),X=St.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,X,U),v=tt.get(w,y.length),v.init(X),y.push(v),I.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),he.setFromProjectionMatrix(I),E=this.localClippingEnabled,ue=lt.init(this.clippingPlanes,E),p=$e.get(w,g.length),p.init(),g.push(p),St.enabled===!0&&St.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&ml(pe,X,-1/0,_.sortObjects)}ml(w,X,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(B,ie),S=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,S&&Ve.addToRenderList(p,w),this.info.render.frame++,ue===!0&&lt.beginShadows();let Z=v.state.shadowsArray;be.render(Z,w,X),ue===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=p.opaque,Y=p.transmissive;if(v.setupLights(),X.isArrayCamera){let pe=X.cameras;if(Y.length>0)for(let xe=0,Me=pe.length;xe<Me;xe++)Au(se,Y,w,pe[xe]);S&&Ve.render(w);for(let xe=0,Me=pe.length;xe<Me;xe++){let we=pe[xe];Tu(p,w,we,we.viewport)}}else Y.length>0&&Au(se,Y,w,X),S&&Ve.render(w),Tu(p,w,X);U!==null&&(le.updateMultisampleRenderTarget(U),le.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(_,w,X),Bn.resetDefaultState(),N=-1,O=null,y.pop(),y.length>0?(v=y[y.length-1],ue===!0&&lt.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,g.pop(),p=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,X,Z){ne.get(w.texture).__webglTexture=X,ne.get(w.depthTexture).__webglTexture=Z;let se=ne.get(w);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=Z===void 0,se.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,X){let Z=ne.get(w);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(w,X=0,Z=0){U=w,T=X,P=Z;let se=!0,Y=null,pe=!1,xe=!1;if(w){let Me=ne.get(w);if(Me.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(G.FRAMEBUFFER,null),se=!1;else if(Me.__webglFramebuffer===void 0)le.setupRenderTarget(w);else if(Me.__hasExternalTextures)le.rebindTextures(w,ne.get(w.texture).__webglTexture,ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&ne.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let Pe=ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Y=Array.isArray(Pe[X])?Pe[X][Z]:Pe[X],pe=!0):Y=w.samples>0&&le.useMultisampledRTT(w)===!1?ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[Z]:Pe,W.copy(w.viewport),V.copy(w.scissor),$=w.scissorTest}else W.copy(F).multiplyScalar(R).floor(),V.copy(j).multiplyScalar(R).floor(),$=K;if(z.bindFramebuffer(G.FRAMEBUFFER,Y)&&se&&z.drawBuffers(w,Y),z.viewport(W),z.scissor(V),z.setScissorTest($),pe){let Me=ne.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Me.__webglTexture,Z)}else if(xe){let Me=ne.get(w.texture),we=X||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Me.__webglTexture,Z||0,we)}N=-1},this.readRenderTargetPixels=function(w,X,Z,se,Y,pe,xe){if(!w||!w.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){z.bindFramebuffer(G.FRAMEBUFFER,Me);try{let we=w.texture,Pe=we.format,De=we.type;if(!oe.textureFormatReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(De))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=w.width-se&&Z>=0&&Z<=w.height-Y&&G.readPixels(X,Z,se,Y,Sn.convert(Pe),Sn.convert(De),pe)}finally{let we=U!==null?ne.get(U).__webglFramebuffer:null;z.bindFramebuffer(G.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(w,X,Z,se,Y,pe,xe){if(!w||!w.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){let we=w.texture,Pe=we.format,De=we.type;if(!oe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=w.width-se&&Z>=0&&Z<=w.height-Y){z.bindFramebuffer(G.FRAMEBUFFER,Me);let Te=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.bufferData(G.PIXEL_PACK_BUFFER,pe.byteLength,G.STREAM_READ),G.readPixels(X,Z,se,Y,Sn.convert(Pe),Sn.convert(De),0);let Fe=U!==null?ne.get(U).__webglFramebuffer:null;z.bindFramebuffer(G.FRAMEBUFFER,Fe);let mt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(function(nt,_t,rt){return new Promise((function(We,Ht){setTimeout((function Tt(){switch(nt.clientWaitSync(_t,nt.SYNC_FLUSH_COMMANDS_BIT,0)){case nt.WAIT_FAILED:Ht();break;case nt.TIMEOUT_EXPIRED:setTimeout(Tt,rt);break;default:We()}}),rt)}))})(G,mt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pe),G.deleteBuffer(Te),G.deleteSync(mt),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,X=null,Z=0){w.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1]);let se=Math.pow(2,-Z),Y=Math.floor(w.image.width*se),pe=Math.floor(w.image.height*se),xe=X!==null?X.x:0,Me=X!==null?X.y:0;le.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,xe,Me,Y,pe),z.unbindTexture()},this.copyTextureToTexture=function(w,X,Z=null,se=null,Y=0){let pe,xe,Me,we,Pe,De,Te,Fe,mt;w.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,w=arguments[1],X=arguments[2],Y=arguments[3]||0,Z=null);let nt=w.isCompressedTexture?w.mipmaps[Y]:w.image;Z!==null?(pe=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,we=Z.min.x,Pe=Z.min.y,De=Z.isBox3?Z.min.z:0):(pe=nt.width,xe=nt.height,Me=nt.depth||1,we=0,Pe=0,De=0),se!==null?(Te=se.x,Fe=se.y,mt=se.z):(Te=0,Fe=0,mt=0);let _t=Sn.convert(X.format),rt=Sn.convert(X.type),We;X.isData3DTexture?(le.setTexture3D(X,0),We=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(le.setTexture2DArray(X,0),We=G.TEXTURE_2D_ARRAY):(le.setTexture2D(X,0),We=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Ht=G.getParameter(G.UNPACK_ROW_LENGTH),Tt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Oe=G.getParameter(G.UNPACK_SKIP_PIXELS),Ie=G.getParameter(G.UNPACK_SKIP_ROWS),En=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,nt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,we),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,De);let pl=w.isDataArrayTexture||w.isData3DTexture,ga=X.isDataArrayTexture||X.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let wi=ne.get(w),fl=ne.get(X),gl=ne.get(wi.__renderTarget),vl=ne.get(fl.__renderTarget);z.bindFramebuffer(G.READ_FRAMEBUFFER,gl.__webglFramebuffer),z.bindFramebuffer(G.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let _r=0;_r<Me;_r++)pl&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(w).__webglTexture,Y,De+_r),w.isDepthTexture?(ga&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ne.get(X).__webglTexture,Y,mt+_r),G.blitFramebuffer(we,Pe,pe,xe,Te,Fe,pe,xe,G.DEPTH_BUFFER_BIT,G.NEAREST)):ga?G.copyTexSubImage3D(We,Y,Te,Fe,mt+_r,we,Pe,pe,xe):G.copyTexSubImage2D(We,Y,Te,Fe,mt+_r,we,Pe,pe,xe);z.bindFramebuffer(G.READ_FRAMEBUFFER,null),z.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ga?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(We,Y,Te,Fe,mt,pe,xe,Me,_t,rt,nt.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(We,Y,Te,Fe,mt,pe,xe,Me,_t,nt.data):G.texSubImage3D(We,Y,Te,Fe,mt,pe,xe,Me,_t,rt,nt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Y,Te,Fe,pe,xe,_t,rt,nt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Y,Te,Fe,nt.width,nt.height,_t,nt.data):G.texSubImage2D(G.TEXTURE_2D,Y,Te,Fe,pe,xe,_t,rt,nt);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ht),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Oe),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ie),G.pixelStorei(G.UNPACK_SKIP_IMAGES,En),Y===0&&X.generateMipmaps&&G.generateMipmap(We),z.unbindTexture()},this.copyTextureToTexture3D=function(w,X,Z=null,se=null,Y=0){return w.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,se=arguments[1]||null,w=arguments[2],X=arguments[3],Y=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,X,Z,se,Y)},this.initRenderTarget=function(w){ne.get(w).__webglFramebuffer===void 0&&le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?le.setTextureCube(w,0):w.isData3DTexture?le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?le.setTexture2DArray(w,0):le.setTexture2D(w,0),z.unbindTexture()},this.resetState=function(){T=0,P=0,U=null,z.reset(),Bn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}},Qi=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},po=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},N1=new b,O1=new b,B1=new b,z1=new b,F1=new de,H1=new de,V1=new Ne,G1=new b,W1=new b,X1=new b,q1=new de,j1=new de,Y1=new de,$1=new b,Z1=new b,K1=new b,J1=new Ze,Q1=new Ze,ev=new b,tv=new Ne,nv=new b,rv=new Vn,iv=new Ne,av=new ii,sv=new Ne,ov=new Ne,lv=new Ne,cv=new Ne,hv=new mn,uv=new Ne,dv=new He,mv=new Vn,Jc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},pv=new Ne,fv=new Ce(1,1,1),gv=new Ji,vv=new mn,yv=new Vn,xv=new b,_v=new b,bv=new b,Mv=new Jc,Sv=new He,fn=class extends rr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fo=new b,go=new b,Pd=new Ne,Ea=new ii,zs=new Vn,Yl=new b,kd=new b,si=class extends Ot{constructor(e=new Ke,t=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)fo.fromBufferAttribute(t,i-1),go.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=fo.distanceTo(go);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=a,e.ray.intersectsSphere(zs)===!1)return;Pd.copy(i).invert(),Ea.copy(e.ray).applyMatrix4(Pd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let f=u,x=m-1;f<x;f+=c){let p=h.getX(f),v=h.getX(f+1),g=Fs(this,e,Ea,l,p,v);g&&t.push(g)}if(this.isLineLoop){let f=h.getX(m-1),x=h.getX(u),p=Fs(this,e,Ea,l,f,x);p&&t.push(p)}}else{let u=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let f=u,x=m-1;f<x;f+=c){let p=Fs(this,e,Ea,l,f,f+1);p&&t.push(p)}if(this.isLineLoop){let f=Fs(this,e,Ea,l,m-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};Dd=new b,Ud=new b,ir=class extends si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)Dd.fromBufferAttribute(t,i),Ud.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dd.distanceTo(Ud);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qc=class extends rr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new Ne,eh=new ii,Hs=new Vn,Vs=new b,vo=class extends Ot{constructor(e=new Ke,t=new Qc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(i),Hs.radius+=a,e.ray.intersectsSphere(Hs)===!1)return;Nd.copy(i).invert(),eh.copy(e.ray).applyMatrix4(Nd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);d<u;d++){let m=c.getX(d);Vs.fromBufferAttribute(h,m),Od(Vs,m,l,i,e,t,this)}else for(let d=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);d<u;d++)Vs.fromBufferAttribute(h,d),Od(Vs,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=n.length;i<a;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-s,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===s)return i/(a-1);let h=n[i];return(i+(s-h)/(n[i+1]-h))/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),o=this.getPoint(a),l=t||(s.isVector2?new de:new b);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new b,i=[],a=[],s=[],o=new b,l=new Ne;for(let m=0;m<=e;m++){let f=m/e;i[m]=this.getTangentAt(f,new b)}a[0]=new b,s[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(wt(i[m-1].dot(i[m]),-1,1));a[m].applyMatrix4(l.makeRotationAxis(o,f))}s[m].crossVectors(i[m],a[m])}if(t===!0){let m=Math.acos(wt(a[0].dot(a[e]),-1,1));m/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(i[f],m*f)),s[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends gn{constructor(e=0,t=0,n=1,i=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,i=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(a=s?0:i),this.aClockwise!==!0||s||(a===i?a=-i:a-=i);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends Oa{constructor(e,t,n,i,a,s){super(e,t,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};Gs=new b,$l=new Bh,Zl=new Bh,Kl=new Bh,nh=class extends gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new b){let n=t,i=this.points,a=i.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=i[(c-1)%a]:(Gs.subVectors(i[0],i[1]).add(i[0]),o=Gs);let d=i[c%a],u=i[(c+1)%a];if(this.closed||c+2<a?l=i[(c+2)%a]:(Gs.subVectors(i[a-1],i[a-2]).add(i[a-1]),l=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(l),m);x<1e-4&&(x=1),f<1e-4&&(f=x),p<1e-4&&(p=x),$l.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,x,p),Zl.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,x,p),Kl.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,x,p)}else this.curveType==="catmullrom"&&($l.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Zl.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Kl.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set($l.calc(h),Zl.calc(h),Kl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new b().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};yo=class extends gn{constructor(e=new de,t=new de,n=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new de){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ia(e,i.x,a.x,s.x,o.x),Ia(e,i.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rh=class extends gn{constructor(e=new b,t=new b,n=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new b){let n=t,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Ia(e,i.x,a.x,s.x,o.x),Ia(e,i.y,a.y,s.y,o.y),Ia(e,i.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends gn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ih=class extends gn{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends gn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Ra(e,i.x,a.x,s.x),Ra(e,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends gn{constructor(e=new b,t=new b,n=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new b){let n=t,i=this.v0,a=this.v1,s=this.v2;return n.set(Ra(e,i.x,a.x,s.x),Ra(e,i.y,a.y,s.y),Ra(e,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,i=this.points,a=(i.length-1)*e,s=Math.floor(a),o=a-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return n.set(Bd(o,l.x,c.x,h.x,d.x),Bd(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},So=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:nh,CubicBezierCurve:yo,CubicBezierCurve3:rh,EllipseCurve:Oa,LineCurve:xo,LineCurve3:ih,QuadraticBezierCurve:_o,QuadraticBezierCurve3:bo,SplineCurve:Mo}),ah=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=n){let s=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,a=this.curves;i<a.length;i++){let s=a[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new So[i.type]().fromJSON(i))}return this}},Ba=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let a=new _o(this.currentPoint.clone(),new de(e,t),new de(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,s){let o=new yo(this.currentPoint.clone(),new de(e,t),new de(n,i),new de(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,s),this}absarc(e,t,n,i,a,s){return this.absellipse(e,t,n,n,i,a,s),this}ellipse(e,t,n,i,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,a,s,o,l),this}absellipse(e,t,n,i,a,s,o,l){let c=new Oa(e,t,n,i,a,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eo=class r extends Ke{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wt(i,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,d=new b,u=new de,m=new b,f=new b,x=new b,p=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:p=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,m.x=1*v,m.y=-p,m.z=0*v,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,m.x=1*v,m.y=-p,m.z=0*v,f.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(f)}for(let g=0;g<=t;g++){let y=n+g*h*i,_=Math.sin(y),C=Math.cos(y);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*_,d.y=e[T].y,d.z=e[T].x*C,s.push(d.x,d.y,d.z),u.x=g/t,u.y=T/(e.length-1),o.push(u.x,u.y);let P=l[3*T+0]*_,U=l[3*T+1],N=l[3*T+0]*C;c.push(P,U,N)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let _=y+g*e.length,C=_,T=_+e.length,P=_+e.length+1,U=_+1;a.push(C,T,U),a.push(P,U,T)}this.setIndex(a),this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},sh=class r extends Eo{constructor(e=1,t=1,n=4,i=8){let a=new Ba;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},oh=class r extends Ke{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new b,h=new de;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let m=n+d/t*i;c.x=e*Math.cos(m),c.y=e*Math.sin(m),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ea=class r extends Ke{constructor(e=1,t=1,n=1,i=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),a=Math.floor(a);let h=[],d=[],u=[],m=[],f=0,x=[],p=n/2,v=0;function g(y){let _=f,C=new de,T=new b,P=0,U=y===!0?e:t,N=y===!0?1:-1;for(let W=1;W<=i;W++)d.push(0,p*N,0),u.push(0,N,0),m.push(.5,.5),f++;let O=f;for(let W=0;W<=i;W++){let V=W/i*l+o,$=Math.cos(V),q=Math.sin(V);T.x=U*q,T.y=p*N,T.z=U*$,d.push(T.x,T.y,T.z),u.push(0,N,0),C.x=.5*$+.5,C.y=.5*q*N+.5,m.push(C.x,C.y),f++}for(let W=0;W<i;W++){let V=_+W,$=O+W;y===!0?h.push($,$+1,V):h.push($+1,$,V),P+=3}c.addGroup(v,P,y===!0?1:2),v+=P}(function(){let y=new b,_=new b,C=0,T=(t-e)/n;for(let P=0;P<=a;P++){let U=[],N=P/a,O=N*(t-e)+e;for(let W=0;W<=i;W++){let V=W/i,$=V*l+o,q=Math.sin($),J=Math.cos($);_.x=O*q,_.y=-N*n+p,_.z=O*J,d.push(_.x,_.y,_.z),y.set(q,T,J).normalize(),u.push(y.x,y.y,y.z),m.push(V,1-N),U.push(f++)}x.push(U)}for(let P=0;P<i;P++)for(let U=0;U<a;U++){let N=x[U][P],O=x[U+1][P],W=x[U+1][P+1],V=x[U][P+1];(e>0||U!==0)&&(h.push(N,O,V),C+=3),(t>0||U!==a-1)&&(h.push(O,W,V),C+=3)}c.addGroup(v,C,0),v+=C})(),s===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ta=class r extends ea{constructor(e=1,t=1,n=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class r extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let a=[],s=[];function o(u,m,f,x){let p=x+1,v=[];for(let g=0;g<=p;g++){v[g]=[];let y=u.clone().lerp(f,g/p),_=m.clone().lerp(f,g/p),C=p-g;for(let T=0;T<=C;T++)v[g][T]=T===0&&g===p?y:y.clone().lerp(_,T/C)}for(let g=0;g<p;g++)for(let y=0;y<2*(p-g)-1;y++){let _=Math.floor(y/2);y%2==0?(l(v[g][_+1]),l(v[g+1][_]),l(v[g][_])):(l(v[g][_+1]),l(v[g+1][_+1]),l(v[g+1][_]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,m){let f=3*u;m.x=e[f+0],m.y=e[f+1],m.z=e[f+2]}function h(u,m,f,x){x<0&&u.x===1&&(s[m]=u.x-1),f.x===0&&f.z===0&&(s[m]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let m=new b,f=new b,x=new b;for(let p=0;p<t.length;p+=3)c(t[p+0],m),c(t[p+1],f),c(t[p+2],x),o(m,f,x,u)})(i),(function(u){let m=new b;for(let f=0;f<a.length;f+=3)m.x=a[f+0],m.y=a[f+1],m.z=a[f+2],m.normalize().multiplyScalar(u),a[f+0]=m.x,a[f+1]=m.y,a[f+2]=m.z})(n),(function(){let u=new b;for(let f=0;f<a.length;f+=3){u.x=a[f+0],u.y=a[f+1],u.z=a[f+2];let x=d(u)/2/Math.PI+.5,p=(m=u,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);s.push(x,1-p)}var m;(function(){let f=new b,x=new b,p=new b,v=new b,g=new de,y=new de,_=new de;for(let C=0,T=0;C<a.length;C+=9,T+=6){f.set(a[C+0],a[C+1],a[C+2]),x.set(a[C+3],a[C+4],a[C+5]),p.set(a[C+6],a[C+7],a[C+8]),g.set(s[T+0],s[T+1]),y.set(s[T+2],s[T+3]),_.set(s[T+4],s[T+5]),v.copy(f).add(x).add(p).divideScalar(3);let P=d(v);h(g,T+0,f,P),h(y,T+2,x,P),h(_,T+4,p,P)}})(),(function(){for(let f=0;f<s.length;f+=6){let x=s[f+0],p=s[f+2],v=s[f+4],g=Math.max(x,p,v),y=Math.min(x,p,v);g>.9&&y<.1&&(x<.2&&(s[f+0]+=1),p<.2&&(s[f+2]+=1),v<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(a.slice(),3)),this.setAttribute("uv",new Ae(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},lh=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ws=new b,Xs=new b,Jl=new b,qs=new Rr,ar=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),a=Math.cos(Gi*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},m=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:p,c:v}=qs;if(x.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),qs.getNormal(Jl),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let y=(g+1)%3,_=d[g],C=d[y],T=qs[h[g]],P=qs[h[y]],U=`${_}_${C}`,N=`${C}_${_}`;N in u&&u[N]?(Jl.dot(u[N].normal)<=a&&(m.push(T.x,T.y,T.z),m.push(P.x,P.y,P.z)),u[N]=null):U in u||(u[U]={index0:c[g],index1:c[y],normal:Jl.clone()})}}for(let f in u)if(u[f]){let{index0:x,index1:p}=u[f];Ws.fromBufferAttribute(o,x),Xs.fromBufferAttribute(o,p),m.push(Ws.x,Ws.y,Ws.z),m.push(Xs.x,Xs.y,Xs.z)}this.setAttribute("position",new Ae(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wo=class extends Ba{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ba().fromJSON(i))}return this}},vg=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,a=zd(r,0,i,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,d,u,m;if(n&&(a=(function(f,x,p,v){let g=[],y,_,C,T,P;for(y=0,_=x.length;y<_;y++)C=x[y]*v,T=y<_-1?x[y+1]*v:f.length,P=zd(f,C,T,v,!1),P===P.next&&(P.steiner=!0),g.push(wg(P));for(g.sort(Mg),y=0;y<g.length;y++)p=Sg(g[y],p);return p})(r,e,a,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],u=r[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return za(a,s,t,o,l,m,0),s};Ir=class r{static area(e){let t=e.length,n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],a=[];Hd(e),Vd(n,e);let s=e.length;t.forEach(Hd);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,Vd(n,t[l]);let o=vg(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};uh=class r extends Ke{constructor(e=new wo([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Ag,y,_,C,T,P,U=!1;v&&(y=v.getSpacedPoints(h),U=!0,u=!1,_=v.computeFrenetFrames(h,!1),C=new b,T=new b,P=new b),u||(p=0,m=0,f=0,x=0);let N=o.extractPoints(c),O=N.shape,W=N.holes;if(!Ir.isClockWise(O)){O=O.reverse();for(let k=0,A=W.length;k<A;k++){let D=W[k];Ir.isClockWise(D)&&(W[k]=D.reverse())}}let V=Ir.triangulateShape(O,W),$=O;for(let k=0,A=W.length;k<A;k++){let D=W[k];O=O.concat(D)}function q(k,A,D){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(A,D)}let J=O.length,ee=V.length;function me(k,A,D){let S,L,H,oe=k.x-A.x,z=k.y-A.y,ae=D.x-k.x,ne=D.y-k.y,le=oe*oe+z*z,ve=oe*ne-z*ae;if(Math.abs(ve)>Number.EPSILON){let ge=Math.sqrt(le),Se=Math.sqrt(ae*ae+ne*ne),Re=A.x-z/ge,Xe=A.y+oe/ge,ze=((D.x-ne/Se-Re)*ne-(D.y+ae/Se-Xe)*ae)/(oe*ne-z*ae);S=Re+oe*ze-k.x,L=Xe+z*ze-k.y;let Ee=S*S+L*L;if(Ee<=2)return new de(S,L);H=Math.sqrt(Ee/2)}else{let ge=!1;oe>Number.EPSILON?ae>Number.EPSILON&&(ge=!0):oe<-Number.EPSILON?ae<-Number.EPSILON&&(ge=!0):Math.sign(z)===Math.sign(ne)&&(ge=!0),ge?(S=-z,L=oe,H=Math.sqrt(le)):(S=oe,L=z,H=Math.sqrt(le/2))}return new de(S/H,L/H)}let R=[];for(let k=0,A=$.length,D=A-1,S=k+1;k<A;k++,D++,S++)D===A&&(D=0),S===A&&(S=0),R[k]=me($[k],$[D],$[S]);let B=[],ie,F=R.concat();for(let k=0,A=W.length;k<A;k++){let D=W[k];ie=[];for(let S=0,L=D.length,H=L-1,oe=S+1;S<L;S++,H++,oe++)H===L&&(H=0),oe===L&&(oe=0),ie[S]=me(D[S],D[H],D[oe]);B.push(ie),F=F.concat(ie)}for(let k=0;k<p;k++){let A=k/p,D=m*Math.cos(A*Math.PI/2),S=f*Math.sin(A*Math.PI/2)+x;for(let L=0,H=$.length;L<H;L++){let oe=q($[L],R[L],S);he(oe.x,oe.y,-D)}for(let L=0,H=W.length;L<H;L++){let oe=W[L];ie=B[L];for(let z=0,ae=oe.length;z<ae;z++){let ne=q(oe[z],ie[z],S);he(ne.x,ne.y,-D)}}}let j=f+x;for(let k=0;k<J;k++){let A=u?q(O[k],F[k],j):O[k];U?(T.copy(_.normals[0]).multiplyScalar(A.x),C.copy(_.binormals[0]).multiplyScalar(A.y),P.copy(y[0]).add(T).add(C),he(P.x,P.y,P.z)):he(A.x,A.y,0)}for(let k=1;k<=h;k++)for(let A=0;A<J;A++){let D=u?q(O[A],F[A],j):O[A];U?(T.copy(_.normals[k]).multiplyScalar(D.x),C.copy(_.binormals[k]).multiplyScalar(D.y),P.copy(y[k]).add(T).add(C),he(P.x,P.y,P.z)):he(D.x,D.y,d/h*k)}for(let k=p-1;k>=0;k--){let A=k/p,D=m*Math.cos(A*Math.PI/2),S=f*Math.sin(A*Math.PI/2)+x;for(let L=0,H=$.length;L<H;L++){let oe=q($[L],R[L],S);he(oe.x,oe.y,d+D)}for(let L=0,H=W.length;L<H;L++){let oe=W[L];ie=B[L];for(let z=0,ae=oe.length;z<ae;z++){let ne=q(oe[z],ie[z],S);U?he(ne.x,ne.y+y[h-1].y,y[h-1].x+D):he(ne.x,ne.y,d+D)}}}function K(k,A){let D=k.length;for(;--D>=0;){let S=D,L=D-1;L<0&&(L=k.length-1);for(let H=0,oe=h+2*p;H<oe;H++){let z=J*H,ae=J*(H+1);E(A+S+z,A+L+z,A+L+ae,A+S+ae)}}}function he(k,A,D){l.push(k),l.push(A),l.push(D)}function ue(k,A,D){M(k),M(A),M(D);let S=i.length/3,L=g.generateTopUV(n,i,S-3,S-2,S-1);I(L[0]),I(L[1]),I(L[2])}function E(k,A,D,S){M(k),M(A),M(S),M(A),M(D),M(S);let L=i.length/3,H=g.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);I(H[0]),I(H[1]),I(H[3]),I(H[1]),I(H[2]),I(H[3])}function M(k){i.push(l[3*k+0]),i.push(l[3*k+1]),i.push(l[3*k+2])}function I(k){a.push(k.x),a.push(k.y)}(function(){let k=i.length/3;if(u){let A=0,D=J*A;for(let S=0;S<ee;S++){let L=V[S];ue(L[2]+D,L[1]+D,L[0]+D)}A=h+2*p,D=J*A;for(let S=0;S<ee;S++){let L=V[S];ue(L[0]+D,L[1]+D,L[2]+D)}}else{for(let A=0;A<ee;A++){let D=V[A];ue(D[2],D[1],D[0])}for(let A=0;A<ee;A++){let D=V[A];ue(D[0]+J*h,D[1]+J*h,D[2]+J*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,A=0;K($,A),A+=$.length;for(let D=0,S=W.length;D<S;D++){let L=W[D];K(L,A),A+=L.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new So[i.type]().fromJSON(i)),new r(n,e.options)}},Ag={generateTopUV:function(r,e,t,n,i){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new de(a,s),new de(o,l),new de(c,h)]},generateSideWallUV:function(r,e,t,n,i,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],m=e[3*i+1],f=e[3*i+2],x=e[3*a],p=e[3*a+1],v=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new de(s,1-l),new de(c,1-d),new de(u,1-f),new de(x,1-v)]:[new de(o,1-l),new de(h,1-d),new de(m,1-f),new de(p,1-v)]}},dh=class r extends oi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ci=class r extends oi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},mh=class r extends Ke{constructor(e=.5,t=1,n=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),m=new b,f=new de;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let v=a+p/n*s;m.x=d*Math.cos(v),m.y=d*Math.sin(v),l.push(m.x,m.y,m.z),c.push(0,0,1),f.x=(m.x/t+1)/2,f.y=(m.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let x=0;x<i;x++){let p=x*(n+1);for(let v=0;v<n;v++){let g=v+p,y=g,_=g+n+1,C=g+n+2,T=g+1;o.push(y,_,T),o.push(_,C,T)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ph=class r extends Ke{constructor(e=new wo([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),m=u.shape,f=u.holes;Ir.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,v=f.length;p<v;p++){let g=f[p];Ir.isClockWise(g)===!0&&(f[p]=g.reverse())}let x=Ir.triangulateShape(m,f);for(let p=0,v=f.length;p<v;p++){let g=f[p];m=m.concat(g)}for(let p=0,v=m.length;p<v;p++){let g=m[p];i.push(g.x,g.y,0),a.push(0,0,1),s.push(g.x,g.y)}for(let p=0,v=x.length;p<v;p++){let g=x[p],y=g[0]+d,_=g[1]+d,C=g[2]+d;n.push(y,_,C),l+=3}}this.setIndex(n),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,a=t.length;i<a;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,a=e.shapes.length;i<a;i++){let s=t[e.shapes[i]];n.push(s)}return new r(n,e.curveSegments)}},Pn=class r extends Ke{constructor(e=1,t=32,n=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new b,u=new b,m=[],f=[],x=[],p=[];for(let v=0;v<=n;v++){let g=[],y=v/n,_=0;v===0&&s===0?_=.5/t:v===n&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let T=C/t;d.x=-e*Math.cos(i+T*a)*Math.sin(s+y*o),d.y=e*Math.cos(s+y*o),d.z=e*Math.sin(i+T*a)*Math.sin(s+y*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(T+_,1-y),g.push(c++)}h.push(g)}for(let v=0;v<n;v++)for(let g=0;g<t;g++){let y=h[v][g+1],_=h[v][g],C=h[v+1][g],T=h[v+1][g+1];(v!==0||s>0)&&m.push(y,_,T),(v!==n-1||l<Math.PI)&&m.push(_,C,T)}this.setIndex(m),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fh=class r extends oi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Va=class r extends Ke{constructor(e=1,t=.4,n=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],c=[],h=new b,d=new b,u=new b;for(let m=0;m<=n;m++)for(let f=0;f<=i;f++){let x=f/i*a,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(m/n)}for(let m=1;m<=n;m++)for(let f=1;f<=i;f++){let x=(i+1)*m+f-1,p=(i+1)*(m-1)+f-1,v=(i+1)*(m-1)+f,g=(i+1)*m+f;s.push(x,p,g),s.push(p,v,g)}this.setIndex(s),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},gh=class r extends Ke{constructor(e=1,t=.4,n=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:a,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new b,u=new b,m=new b,f=new b,x=new b,p=new b,v=new b;for(let y=0;y<=n;++y){let _=y/n*a*Math.PI*2;g(_,a,s,e,m),g(_+.01,a,s,e,f),p.subVectors(f,m),v.addVectors(f,m),x.crossVectors(p,v),v.crossVectors(x,p),x.normalize(),v.normalize();for(let C=0;C<=i;++C){let T=C/i*Math.PI*2,P=-t*Math.cos(T),U=t*Math.sin(T);d.x=m.x+(P*v.x+U*x.x),d.y=m.y+(P*v.y+U*x.y),d.z=m.z+(P*v.z+U*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,m).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(C/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let C=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),P=(i+1)*y+_,U=(i+1)*(y-1)+_;o.push(C,T,U),o.push(T,P,U)}function g(y,_,C,T,P){let U=Math.cos(y),N=Math.sin(y),O=C/_*y,W=Math.cos(O);P.x=T*(2+W)*.5*U,P.y=T*(2+W)*N*.5,P.z=T*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},vh=class r extends Ke{constructor(e=new bo(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new b,l=new b,c=new de,h=new b,d=[],u=[],m=[],f=[];function x(p){h=e.getPointAt(p/t,h);let v=s.normals[p],g=s.binormals[p];for(let y=0;y<=i;y++){let _=y/i*Math.PI*2,C=Math.sin(_),T=-Math.cos(_);l.x=T*v.x+C*g.x,l.y=T*v.y+C*g.y,l.z=T*v.z+C*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let p=0;p<t;p++)x(p);x(a===!1?t:0),(function(){for(let p=0;p<=t;p++)for(let v=0;v<=i;v++)c.x=p/t,c.y=v/i,m.push(c.x,c.y)})(),(function(){for(let p=1;p<=t;p++)for(let v=1;v<=i;v++){let g=(i+1)*(p-1)+(v-1),y=(i+1)*p+(v-1),_=(i+1)*p+v,C=(i+1)*(p-1)+v;f.push(g,y,C),f.push(y,_,C)}})()})(),this.setIndex(f),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new So[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},yh=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new b,a=new b;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let m=u,f=u+d.count;m<f;m+=3)for(let x=0;x<3;x++){let p=o.getX(m+x),v=o.getX(m+(x+1)%3);i.fromBufferAttribute(s,p),a.fromBufferAttribute(s,v),Gd(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(s,h),a.fromBufferAttribute(s,d),Gd(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Ev=Object.freeze({__proto__:null,BoxGeometry:Xt,CapsuleGeometry:sh,CircleGeometry:oh,ConeGeometry:ta,CylinderGeometry:ea,DodecahedronGeometry:lh,EdgesGeometry:ar,ExtrudeGeometry:uh,IcosahedronGeometry:dh,LatheGeometry:Eo,OctahedronGeometry:ci,PlaneGeometry:ai,PolyhedronGeometry:oi,RingGeometry:mh,ShapeGeometry:ph,SphereGeometry:Pn,TetrahedronGeometry:fh,TorusGeometry:Va,TorusKnotGeometry:gh,TubeGeometry:vh,WireframeGeometry:yh}),je=class extends rr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends fn{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};na=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],a=t[n-1];t:{e:{let s;n:{r:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<a)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=t[++n],e<i)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=t[--n-1],e>=a)break e}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let s=0;s!==i;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends na{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,t,n){let i=this.parameterPositions,a=e-2,s=e+1,o=i[a],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:a=e,o=2*t-n;break;case Bu:a=i.length-2,o=t+i[a]-i[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:s=e,l=2*n-t;break;case Bu:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,f=(n-t)/(i-t),x=f*f,p=x*f,v=-u*p+2*u*x-u*f,g=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*f+1,y=(-1-m)*p+(1.5+m)*x+.5*f,_=m*p-m*x;for(let C=0;C!==o;++C)a[C]=v*s[h+C]+g*s[c+C]+y*s[l+C]+_*s[d+C];return a}},_h=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*d+s[l+u]*h;return a}},bh=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Dc:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,a=0,s=i-1;for(;a!==i&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&Cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let m=0;m!==n;++m){let f=t[h+m];if(f!==t[d+m]||f!==t[u+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,d=s*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Ln.prototype.TimeBufferType=Float32Array,Ln.prototype.ValueBufferType=Float32Array,Ln.prototype.DefaultInterpolation=Dc;ti=class extends Ln{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool",ti.prototype.ValueBufferType=Array,ti.prototype.DefaultInterpolation=to,ti.prototype.InterpolantFactoryMethodLinear=void 0,ti.prototype.InterpolantFactoryMethodSmooth=void 0;Mh=class extends Ln{};Mh.prototype.ValueTypeName="color";Sh=class extends Ln{};Sh.prototype.ValueTypeName="number";Eh=class extends na{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)xt.slerpFlat(a,0,s,c-o,s,c,l);return a}},To=class extends Ln{InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion",To.prototype.InterpolantFactoryMethodSmooth=void 0;ni=class extends Ln{constructor(e,t,n){super(e,t,n)}};ni.prototype.ValueTypeName="string",ni.prototype.ValueBufferType=Array,ni.prototype.DefaultInterpolation=to,ni.prototype.InterpolantFactoryMethodLinear=void 0,ni.prototype.InterpolantFactoryMethodSmooth=void 0;wh=class extends Ln{};wh.prototype.ValueTypeName="vector";Th=class{constructor(e,t,n){let i=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],f=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return f}return null}}},Rg=new Th,Ah=class{constructor(e){this.manager=e!==void 0?e:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,a){n.load(e,i,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";Wa=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ql=new Ne,Wd=new b,Xd=new b,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qd=new Ne,wa=new b,ec=new b,Ch=class extends Ao{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(wa),ec.copy(n.position),ec.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ec),n.updateMatrixWorld(),i.makeTranslation(-wa.x,-wa.y,-wa.z),qd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qd)}},Co=class extends Wa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ch}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends Ao{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ro=class extends Wa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},wv=new Ne,Tv=new Ne,Av=new Ne,Io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};Cv=new b,Rv=new xt,Iv=new b,Lv=new b,Pv=new b,kv=new xt,Dv=new b,Uv=new b,zh="\\[\\]\\.:\\/",Ig=new RegExp("["+zh+"]","g"),tc="[^"+zh+"]",Lg="[^"+zh.replace("\\.","")+"]",Pg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",tc)+/(WCOD+)?/.source.replace("WCOD",Lg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc)+"$"),kg=["material","materials","bones","map"],at=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=n.nodeName.substring(i+1);kg.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[i];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(r,e,t){let n=t||at.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Nv=new Float32Array(1),Yd=new Ne,qa=class{constructor(e,t,n=0,i=1/0){this.ray=new ii(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return Ih(e,this,n,t),n.sort($d),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Ih(e[i],this,n,t);return n.sort($d),n}};Ov=new de,Bv=new b,zv=new b,Fv=new b,Hv=new b,Vv=new Ne,Gv=new Ne,Wv=new b,Xv=new Ce,qv=new Ce,Lo=class extends ir{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ce(n),i=new Ce(i);let a=t/2,s=e/t,o=e/2,l=[],c=[];for(let d=0,u=0,m=-o;d<=t;d++,m+=s){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let f=d===a?n:i;f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3,f.toArray(c,u),u+=3}let h=new Ke;h.setAttribute("position",new Ae(l,3)),h.setAttribute("color",new Ae(c,3)),super(h,new fn({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},jv=new b,Yv=new b,$v=new b,Zv=new b,Kv=new Na,Jv=new mn,Qv=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});var Hh=Mr(()=>{});var Vh,xm,_m=Mr(()=>{Vh=[{name:"Foundations",color:"#ff6600",accent:"#ff8844",bg:"#0a0a16"},{name:"Fractures",color:"#ff4455",accent:"#ff6677",bg:"#0f0a0a"},{name:"Mechanisms",color:"#44aaff",accent:"#66ccff",bg:"#0a0f16"},{name:"Conduits",color:"#bb66ff",accent:"#cc88ff",bg:"#0f0a16"},{name:"Mastery",color:"#ffaa00",accent:"#ffcc44",bg:"#0f0f0a"}],xm={name:"\u2605 Element Showcase",world:2,par:60,start:[0,0,0],exit:[44,0,8],blocks:[[0,0,0,"normal",{}],[1,0,0,"normal",{}],[2,0,0,"normal",{}],[3,0,0,"normal",{}],[4,0,0,"fragile",{}],[5,0,0,"fragile",{}],[6,0,0,"normal",{}],[7,0,0,"ice",{}],[8,0,0,"ice",{}],[9,0,0,"ice",{}],[10,0,0,"ice",{}],[11,0,0,"normal",{}],[12,0,0,"switch",{}],[13,0,0,"bridge",{}],[14,0,0,"bridge",{}],[15,0,0,"normal",{}],[16,0,0,"normal",{}],[16,1,0,"normal",{}],[17,0,0,"normal",{}],[17,1,0,"normal",{}],[17,2,0,"normal",{}],[18,0,0,"normal",{}],[18,1,0,"normal",{}],[18,2,0,"normal",{}],[19,0,0,"normal",{}],[19,1,0,"normal",{}],[20,0,0,"normal",{}],[20,0,1,"normal",{}],[20,0,2,"normal",{}],[20,0,3,"normal",{}],[20,0,4,"pressureplate",{}],[20,1,2,"pushable",{}],[21,0,3,"bridge",{}],[22,0,3,"bridge",{}],[23,0,3,"normal",{}],[24,0,3,"moving",{targetX:26,targetY:0,targetZ:3,speed:1.2}],[27,0,3,"normal",{}],[28,0,3,"shaker",{}],[29,0,3,"shaker",{}],[28,0,2,"danger",{}],[29,0,2,"danger",{}],[30,0,3,"normal",{}],[31,0,3,"booster",{}],[32,0,3,"normal",{}],[33,0,3,"normal",{}],[34,0,3,"normal",{}],[35,0,3,"normal",{}],[36,0,3,"teleporter",{}],[36,0,8,"teleporter",{}],[37,0,8,"normal",{}],[38,0,8,"normal",{}],[38,1,8,"normal",{}],[38,2,8,"normal",{}],[39,0,8,"normal",{}],[39,1,8,"normal",{}],[40,0,8,"normal",{}],[41,0,8,"normal",{}],[41,1,8,"bridge",{}],[41,2,8,"normal",{}],[42,0,8,"normal",{}],[42,1,8,"bridge",{}],[42,2,8,"normal",{}],[43,0,8,"normal",{}],[44,0,8,"normal",{}]],prisms:[[2,0,0,"prism"],[9,0,0,"prism"],[18,2,0,"prism"],[33,0,3,"prism"],[43,0,8,"prism"],[37,0,8,"miniprism"],[40,0,8,"miniprism"]],links:[{type:"switch-trigger",from:"12,0,0",to:"13,0,0"},{type:"switch-trigger",from:"12,0,0",to:"14,0,0"},{type:"switch-trigger",from:"20,0,4",to:"21,0,3"},{type:"switch-trigger",from:"20,0,4",to:"22,0,3"},{type:"teleporter-link",k1:"36,0,3",k2:"36,0,8"}]}});var Dg,zo,bm=Mr(()=>{Dg=`
class SidCoreProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.voices = [
      this.createVoice(),
      this.createVoice(),
      this.createVoice()
    ];
    this.filter = {
      low: 0,
      band: 0,
      modeLP: false,
      modeBP: false,
      modeHP: false,
      cutoff: 0.5,
      resonance: 0
    };
    
    this.samplesPerTick = Math.floor(sampleRate / 50);
    this.sampleCount = 0;
    
    // Sequencer states
    this.playingSong = false;
    this.songData = null;
    this.songTick = 0;
    this.songRow = 0;
    this.songOrderIdx = 0;
    this.songSpeed = 6;
    
    // Voice allocation & SFX
    this.voiceAlloc = ["music", "music", "music"];
    this.sfxActive = [null, null, null];
    this.musicStates = [{}, {}, {}];
    
    // Channels volume
    this.musicVolume = 0.10;
    this.sfxVolume = 1.0;
    this.masterVolume = 0.55;

    // Listen to messages from the facade class
    this.port.onmessage = (e) => this.handleMessage(e.data);
  }

  createVoice() {
    return {
      phase: 0,
      freq: 0,
      wave: "triangle",
      pw: 2048,
      adsr: [0, 0, 15, 0], // a, d, s, r
      gate: false,
      env: 0,
      envState: 0, // 0: idle, 1: attack, 2: decay/sustain, 3: release
      ringMod: false,
      sync: false,
      filterEnabled: false,
      prevBit19: 0,
      lfsr: 0x7FFFFF
    };
  }

  handleMessage(msg) {
    switch (msg.type) {
      case "init":
        break;
      case "sfx":
        this.triggerSfx(msg.name, msg.sfxData);
        break;
      case "song":
        this.songData = msg.songData;
        this.playingSong = true;
        this.songTick = 0;
        this.songRow = 0;
        this.songOrderIdx = 0;
        this.songSpeed = msg.songData.speed || 6;
        this.musicStates = [{}, {}, {}];
        this.voiceAlloc = ["music", "music", "music"];
        this.sfxActive = [null, null, null];
        break;
      case "stopSong":
        this.playingSong = false;
        for (let v = 0; v < 3; v++) {
          if (this.voiceAlloc[v] === "music") {
            this.voices[v].gate = false;
          }
        }
        break;
      case "resumeSong":
        this.playingSong = true;
        break;
      case "volume":
        if (msg.music !== undefined) this.musicVolume = msg.music;
        if (msg.sfx !== undefined) this.sfxVolume = msg.sfx;
        break;
      case "stopAll":
        this.playingSong = false;
        this.sfxActive = [null, null, null];
        this.voiceAlloc = ["music", "music", "music"];
        for (let v = 0; v < 3; v++) {
          this.voices[v].gate = false;
          this.voices[v].envState = 0;
          this.voices[v].env = 0;
        }
        break;
      case "poke":
        const voice = this.voices[msg.voice];
        if (voice) {
          voice[msg.reg] = msg.val;
        }
        const activeSfx = this.sfxActive[msg.voice];
        if (activeSfx) {
          if (msg.reg === "freq") activeSfx.currentFreq = msg.val;
          if (msg.reg === "gate") activeSfx.gate = msg.val;
        }
        break;
    }
  }

  triggerSfx(name, sfxData) {
    let targetVoice = -1;
    
    if (typeof sfxData.voice === "number" && sfxData.voice >= 0 && sfxData.voice < 3) {
      targetVoice = sfxData.voice;
    } else {
      // 1. Look for a voice currently NOT playing anything
      for (let v = 0; v < 3; v++) {
        if (this.voiceAlloc[v] === "music" && this.voices[v].envState === 0) {
          targetVoice = v;
          break;
        }
      }
      
      // 2. Look for a voice playing music (voice stealing)
      if (targetVoice === -1) {
        // Steal Voice 3 (arpeggio/drums) first, then Voice 2, then Voice 1
        const order = [2, 1, 0];
        for (const v of order) {
          if (this.voiceAlloc[v] === "music") {
            targetVoice = v;
            break;
          }
        }
      }
      
      // 3. Look for a voice playing a lower priority SFX
      if (targetVoice === -1) {
        const priority = sfxData.priority || 0;
        for (let v = 0; v < 3; v++) {
          if (this.voiceAlloc[v] !== "music") {
            const activeSfx = this.sfxActive[v];
            if (activeSfx && activeSfx.priority < priority) {
              targetVoice = v;
              break;
            }
          }
        }
      }
    }
    
    if (targetVoice === -1) {
      return; // Could not allocate a voice (all taken by higher priority sfx)
    }
    
    let startFreq = 440;
    if (sfxData.pitch && sfxData.pitch.startNote) {
      const midi = this.parseNote(sfxData.pitch.startNote);
      if (midi !== null) {
        startFreq = 440.0 * Math.pow(2.0, (midi - 69.0) / 12.0);
      }
    } else if (sfxData.pitch && sfxData.pitch.startFreq) {
      startFreq = sfxData.pitch.startFreq;
    }
    
    const sfx = {
      name: name,
      priority: sfxData.priority || 0,
      wave: sfxData.wave || "triangle",
      adsr: sfxData.adsr || [0, 8, 0, 4],
      pitch: sfxData.pitch || null,
      currentFreq: isNaN(startFreq) ? 440 : startFreq,
      pw: sfxData.pw || null,
      currentPw: (sfxData.pw && sfxData.pw.start !== undefined) ? sfxData.pw.start : 2048,
      pwSpeed: (sfxData.pw && sfxData.pw.speed !== undefined) ? sfxData.pw.speed : 0,
      filter: sfxData.filter || null,
      currentFilterCutoff: (sfxData.filter && sfxData.filter.cutoff !== undefined) ? sfxData.filter.cutoff : 0.5,
      filterSweep: (sfxData.filter && sfxData.filter.sweep !== undefined) ? sfxData.filter.sweep : 0,
      ringMod: sfxData.ringMod || false,
      sync: sfxData.sync || false,
      vibrato: sfxData.vibrato || null,
      vibratoPhase: 0,
      arp: sfxData.arp || null,
      arpTimer: 0,
      gate: true,
      age: 0,
      volume: (typeof sfxData.volume === "number") ? sfxData.volume : 1.0,
      duration: sfxData.frames ? sfxData.frames.len : 30
    };
    
    this.voiceAlloc[targetVoice] = sfx;
    this.sfxActive[targetVoice] = sfx;
    
    const voice = this.voices[targetVoice];
    voice.gate = false;
    voice.gate = true;
    voice.envState = 1; // Force Attack
  }

  parseNote(str) {
    if (!str || str === "---" || str === "...") return null;
    // Accepts "C-4", "C#4", "C#-4", "Db4", "Db-4"
    // NOTE: this code lives inside a template literal, so the regex digit
    // class must be written as \\d to survive template escape processing
    const m = /^([A-Ga-g])([#b]?)-?(\\d)$/.exec(str);
    if (!m) return null;
    const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    let noteIdx = NOTES.indexOf(m[1].toUpperCase() + (m[2] === "#" ? "#" : ""));
    if (noteIdx === -1) return null;
    if (m[2] === "b") noteIdx = (noteIdx + 11) % 12;
    const oct = parseInt(m[3]);
    return 12 + oct * 12 + noteIdx;
  }

  process(inputs, outputs, parameters) {
    const output = outputs && outputs[0];
    if (!output || output.length === 0) return true;
    const channel0 = output[0];
    if (!channel0) return true;
    const len = channel0.length;
    const numChannels = output.length;
    
    for (let i = 0; i < len; i++) {
      this.sampleCount++;
      if (this.sampleCount >= this.samplesPerTick) {
        this.sampleCount = 0;
        this.run50HzTick();
      }
      const sample = this.renderSample();
      for (let c = 0; c < numChannels; c++) {
        if (output[c]) {
          output[c][i] = sample;
        }
      }
    }
    return true;
  }

  run50HzTick() {
    // 1. Process active SFX
    for (let v = 0; v < 3; v++) {
      const sfx = this.sfxActive[v];
      if (sfx) {
        sfx.age++;
        if (sfx.age >= sfx.duration || (sfx.gate === false && this.voices[v].envState === 0)) {
          this.sfxActive[v] = null;
          this.voiceAlloc[v] = "music";
          this.voices[v].gate = false;
        } else {
          if (sfx.pitch) {
            const slide = sfx.pitch.slide || 0;
            if (sfx.pitch.curve === "exp") {
              sfx.currentFreq *= (1.0 + slide / 100.0);
            } else {
              sfx.currentFreq += slide;
            }
            if (isNaN(sfx.currentFreq)) {
              sfx.currentFreq = sfx.pitch.startFreq || 440;
            }
            sfx.currentFreq = Math.max(10, Math.min(20000, sfx.currentFreq));
          }
          if (sfx.pw) {
            const speed = sfx.pwSpeed || 0;
            sfx.currentPw += speed;
            if (isNaN(sfx.currentPw)) sfx.currentPw = 2048;
            sfx.currentPw = Math.max(0, Math.min(4095, sfx.currentPw));
          }
          if (sfx.filter) {
            const sweep = sfx.filterSweep || 0;
            sfx.currentFilterCutoff += sweep;
            if (isNaN(sfx.currentFilterCutoff)) sfx.currentFilterCutoff = 0.5;
            sfx.currentFilterCutoff = Math.max(0, Math.min(1.0, sfx.currentFilterCutoff));
          }
          
          const voice = this.voices[v];

          // C64 ring modulation & hard sync
          voice.ringMod = sfx.ringMod;
          voice.sync = sfx.sync;

          // Vibrato (SID-style LFO on frequency)
          let modFreq = sfx.currentFreq;
          if (sfx.vibrato) {
            sfx.vibratoPhase += (sfx.vibrato.speed || 0.15);
            const vibDepth = sfx.vibrato.depth || 8;
            modFreq += Math.sin(sfx.vibratoPhase) * vibDepth;
          }

          // Arpeggio (trademark SID fast note cycling)
          if (sfx.arp) {
            sfx.arpTimer++;
            if (sfx.arpTimer >= (sfx.arp.speed || 2)) {
              sfx.arpTimer = 0;
              sfx.arpStep = ((sfx.arpStep || 0) + 1) % sfx.arp.offsets.length;
            }
            let arpOffset = sfx.arp.offsets[sfx.arpStep || 0];
            // Make arpeggio far more subtle by scaling down the pitch range/intervals and rounding to integers
            arpOffset = Math.round(arpOffset * 0.5);
            modFreq *= Math.pow(2.0, arpOffset / 12.0);
          }

          voice.freq = Math.max(10, Math.min(20000, modFreq));
          voice.wave = sfx.wave;
          if (sfx.pw) voice.pw = sfx.currentPw;
          voice.adsr = sfx.adsr;
          voice.gate = sfx.gate;

          if (sfx.filter) {
            voice.filterEnabled = true;
            this.filter.cutoff = sfx.currentFilterCutoff * 8000 + 80;
            const res = sfx.filter.res !== undefined ? sfx.filter.res : 0;
            this.filter.resonance = res / 15.0;
            this.filter.modeLP = sfx.filter.mode === "lp";
            this.filter.modeBP = sfx.filter.mode === "bp";
            this.filter.modeHP = sfx.filter.mode === "hp";
          } else {
            voice.filterEnabled = false;
          }
        }
      }
    }
    
    // 2. Process active tracker song
    if (this.playingSong && this.songData) {
      this.songTick++;
      if (this.songTick >= this.songSpeed) {
        this.songTick = 0;
        this.playNextTrackerRow();
      }
      
      for (let v = 0; v < 3; v++) {
        if (this.voiceAlloc[v] === "music") {
          this.updateTrackerEffects(v);
        }
      }
    }
  }

  playNextTrackerRow() {
    const song = this.songData;
    const orderlist = song.orderlist;
    
    const v1Orders = orderlist.v1 || [];
    const v2Orders = orderlist.v2 || [];
    const v3Orders = orderlist.v3 || [];
    const maxOrders = Math.max(v1Orders.length, v2Orders.length, v3Orders.length);
    
    if (this.songOrderIdx >= maxOrders) {
      if (song.loop !== undefined) {
        this.songOrderIdx = song.loop;
        this.songRow = 0;
      } else {
        this.playingSong = false;
        return;
      }
    }
    
    const voicesList = ["v1", "v2", "v3"];
    for (let v = 0; v < 3; v++) {
      const order = orderlist[voicesList[v]] || [];
      const patName = order[this.songOrderIdx];
      
      if (!patName) {
        if (this.voiceAlloc[v] === "music") {
          this.voices[v].gate = false;
        }
        continue;
      }
      
      const pat = song.patterns[patName];
      if (!pat || this.songRow >= pat.length) {
        continue;
      }
      
      const row = pat[this.songRow];
      const noteStr = row[0];
      const instName = row[1];
      const effCode = row[2];
      const effParam = row[3];
      
      const voice = this.voices[v];
      const mState = this.musicStates[v];
      
      if (noteStr && noteStr !== "---" && noteStr !== "...") {
        if (noteStr === "off" || noteStr === "OFF" || noteStr === "keyOff" || noteStr === "===") {
          voice.gate = false;
        } else {
          const midi = this.parseNote(noteStr);
          if (midi !== null) {
            mState.noteMidi = midi;
            mState.baseFreq = 440.0 * Math.pow(2.0, (midi - 69.0) / 12.0);
            mState.currentFreq = mState.baseFreq;
            mState.arpTimer = 0;
            
            const inst = song.instruments[instName];
            if (inst) {
              mState.inst = inst;
              voice.wave = inst.wave || "triangle";
              voice.adsr = inst.adsr || [0, 6, 10, 4];
              voice.pw = inst.pw !== undefined ? inst.pw.start : 2048;
              mState.currentPw = voice.pw;
              mState.pwSpeed = inst.pw !== undefined ? inst.pw.speed : 0;
              mState.pwMin = inst.pw !== undefined ? inst.pw.min : 1024;
              mState.pwMax = inst.pw !== undefined ? inst.pw.max : 3072;
              
              if (inst.filter) {
                voice.filterEnabled = true;
                this.filter.cutoff = inst.filter.cutoff * 8000 + 80;
                this.filter.resonance = inst.filter.res / 15.0;
                this.filter.modeLP = inst.filter.mode === "lp";
                this.filter.modeBP = inst.filter.mode === "bp";
                this.filter.modeHP = inst.filter.mode === "hp";
              } else {
                voice.filterEnabled = false;
              }
            }
            
            voice.gate = false;
            voice.gate = true;
          }
        }
      }
      
      mState.effCode = effCode;
      mState.effParam = effParam;
      
      if (effCode === "arp" || effCode === 0) {
        if (effParam) {
          const semi1 = (effParam >> 4) & 0xF;
          const semi2 = effParam & 0xF;
          mState.arpOffsets = [0, semi1, semi2];
        } else {
          mState.arpOffsets = null;
        }
      } else if (effCode === "slide" || effCode === 1) {
        mState.slideSpeed = effParam;
      }
    }
    
    this.songRow++;
    let patLen = 32;
    for (let v = 0; v < 3; v++) {
      const order = orderlist[voicesList[v]] || [];
      const patName = order[this.songOrderIdx];
      if (patName && song.patterns[patName]) {
        patLen = song.patterns[patName].length;
        break;
      }
    }
    
    if (this.songRow >= patLen) {
      this.songRow = 0;
      this.songOrderIdx++;
    }
  }

  updateTrackerEffects(v) {
    const voice = this.voices[v];
    const mState = this.musicStates[v];
    const inst = mState.inst;
    
    let freq = mState.baseFreq;
    if (!freq || freq <= 0) return;
    
    if (mState.arpOffsets) {
      mState.arpTimer = (mState.arpTimer + 1) % mState.arpOffsets.length;
      const offset = mState.arpOffsets[mState.arpTimer];
      freq = mState.baseFreq * Math.pow(2.0, offset / 12.0);
    }
    
    if (mState.effCode === "slide" || mState.effCode === 1) {
      mState.baseFreq += mState.slideSpeed;
      freq = mState.baseFreq;
    }
    
    if (inst && inst.vibrato) {
      mState.vibratoPhase = (mState.vibratoPhase || 0) + (inst.vibrato.speed || 0.1);
      const vibOffset = Math.sin(mState.vibratoPhase) * (inst.vibrato.depth || 5.0);
      freq += vibOffset;
    }
    
    voice.freq = freq;
    
    if (mState.pwSpeed !== 0) {
      mState.currentPw += mState.pwSpeed;
      if (mState.currentPw <= mState.pwMin || mState.currentPw >= mState.pwMax) {
        mState.pwSpeed = -mState.pwSpeed;
      }
      voice.pw = Math.max(0, Math.min(4095, mState.currentPw));
    }
  }

  updateAdsr(voice) {
    const ATTACK_RATES = [0.002, 0.008, 0.016, 0.024, 0.038, 0.056, 0.068, 0.080, 0.1, 0.25, 0.5, 0.8, 1.0, 3.0, 5.0, 8.0];
    const DECAY_RATES  = [0.006, 0.024, 0.048, 0.072, 0.114, 0.168, 0.204, 0.240, 0.3, 0.75, 1.5, 2.4, 3.0, 9.0, 15.0, 24.0];
    
    const a = voice.adsr[0];
    const d = voice.adsr[1];
    const s = voice.adsr[2];
    const r = voice.adsr[3];
    
    const sustainLevel = s / 15.0;
    
    if (voice.gate) {
      if (voice.envState === 0 || voice.envState === 3) {
        voice.envState = 1;
      }
    } else {
      if (voice.envState === 1 || voice.envState === 2) {
        voice.envState = 3;
      }
    }
    
    switch (voice.envState) {
      case 0:
        voice.env = 0;
        break;
      case 1:
        const aSec = ATTACK_RATES[a];
        const attackStep = 1.0 / (aSec * sampleRate);
        voice.env += attackStep;
        if (voice.env >= 1.0) {
          voice.env = 1.0;
          voice.envState = 2;
        }
        break;
      case 2:
        const dSec = DECAY_RATES[d];
        const decayFactor = 1.0 - Math.exp(-5.0 / (dSec * sampleRate));
        voice.env += (sustainLevel - voice.env) * decayFactor;
        break;
      case 3:
        const rSec = DECAY_RATES[r];
        const releaseFactor = 1.0 - Math.exp(-5.0 / (rSec * sampleRate));
        voice.env += (0.0 - voice.env) * releaseFactor;
        if (voice.env <= 0.001) {
          voice.env = 0;
          voice.envState = 0;
        }
        break;
    }
  }

  renderSample() {
    const voiceOutputs = [0, 0, 0];
    const wrapped = [false, false, false];
    
    for (let v = 0; v < 3; v++) {
      const voice = this.voices[v];
      this.updateAdsr(voice);
      
      // Sanity check parameters to prevent NaN pollution
      if (isNaN(voice.phase) || !isFinite(voice.phase)) {
        voice.phase = 0;
      }
      if (isNaN(voice.freq) || !isFinite(voice.freq)) {
        voice.freq = 440;
      }
      if (isNaN(voice.env) || !isFinite(voice.env)) {
        voice.env = 0;
      }

      if (voice.freq <= 0) {
        voiceOutputs[v] = 0;
        continue;
      }
      
      const phaseInc = voice.freq / sampleRate;
      const oldPhase = voice.phase;
      voice.phase += phaseInc;
      if (voice.phase >= 1.0) {
        voice.phase -= 1.0;
        wrapped[v] = true;
      }
    }
    
    for (let v = 0; v < 3; v++) {
      const voice = this.voices[v];
      if (voice.sync) {
        const prevIdx = (v + 2) % 3;
        if (wrapped[prevIdx]) {
          voice.phase = 0;
        }
      }
    }
    
    for (let v = 0; v < 3; v++) {
      const voice = this.voices[v];
      let out = 0;
      
      // C64 combined waveform support (e.g. "triangle+pulse", "sawtooth+noise")
      const waves = voice.wave.split("+");
      for (let wi = 0; wi < waves.length; wi++) {
        let wOut = 0;
        switch (waves[wi]) {
          case "triangle":
            wOut = (voice.phase < 0.5) ? (4.0 * voice.phase - 1.0) : (3.0 - 4.0 * voice.phase);
            break;
          case "sawtooth":
            wOut = 2.0 * voice.phase - 1.0;
            break;
          case "pulse":
            const duty = voice.pw / 4096.0;
            wOut = (voice.phase < duty) ? 1.0 : -1.0;
            break;
          case "noise":
            const phaseInt = Math.floor(voice.phase * 16777216);
            const bit19 = (phaseInt >> 19) & 1;
            if (bit19 !== voice.prevBit19) {
              voice.prevBit19 = bit19;
              const bit = ((voice.lfsr >> 22) ^ (voice.lfsr >> 17)) & 1;
              voice.lfsr = ((voice.lfsr << 1) | bit) & 0x7FFFFF;
            }
            wOut = ((voice.lfsr & 0xFF) / 127.5) - 1.0;
            break;
        }
        out += wOut;
      }
      // Normalize when combining waveforms (SID style)
      if (waves.length > 1) out = Math.tanh(out);
      
      if (voice.ringMod && voice.wave.includes("triangle")) {
        const prevIdx = (v + 2) % 3;
        const prevVoice = this.voices[prevIdx];
        const prevSign = (prevVoice.phase < 0.5) ? 1.0 : -1.0;
        out *= prevSign;
      }
      
      voiceOutputs[v] = out * voice.env;
    }
    
    let filterInput = 0;
    let nonFilteredOutput = 0;
    
    for (let v = 0; v < 3; v++) {
      const voice = this.voices[v];
      const alloc = this.voiceAlloc[v];
      const isMusic = (alloc === "music");
      const isArpSfx = (alloc && !isMusic && alloc.arp);
      // Per-SFX loudness so frequent cues can stay subtle and important ones dominant.
      const perSfxVol = (alloc && !isMusic && typeof alloc.volume === "number") ? alloc.volume : 1.0;
      const vol = isMusic ? this.musicVolume : (this.sfxVolume * (isArpSfx ? 0.35 : 1.0) * perSfxVol);
      const outVal = voiceOutputs[v] * vol;
      
      if (voice.filterEnabled) {
        filterInput += outVal;
      } else {
        nonFilteredOutput += outVal;
      }
    }
    
    // Safety check filter states to prevent NaN loop feedback
    if (isNaN(this.filter.low) || !isFinite(this.filter.low)) this.filter.low = 0;
    if (isNaN(this.filter.band) || !isFinite(this.filter.band)) this.filter.band = 0;

    const f_cutoff = Math.max(0.01, Math.min(0.99, 2.0 * Math.PI * (this.filter.cutoff || 1000) / sampleRate));
    const q_damp = 1.5 * (1.0 - (this.filter.resonance || 0)) + 0.05;
    
    const low = this.filter.low + f_cutoff * this.filter.band;
    const high = filterInput - low - q_damp * this.filter.band;
    const band = f_cutoff * high + this.filter.band;
    
    this.filter.low = isNaN(low) ? 0 : low;
    this.filter.band = isNaN(band) ? 0 : band;
    
    let filteredOutput = 0;
    if (this.filter.modeLP) filteredOutput += this.filter.low;
    if (this.filter.modeBP) filteredOutput += this.filter.band;
    if (this.filter.modeHP) filteredOutput += high;
    
    if (isNaN(filteredOutput) || !isFinite(filteredOutput)) {
      filteredOutput = 0;
    }
    if (isNaN(nonFilteredOutput) || !isFinite(nonFilteredOutput)) {
      nonFilteredOutput = 0;
    }
    
    let mixedOutput = (filteredOutput + nonFilteredOutput) * this.masterVolume;
    mixedOutput = Math.tanh(mixedOutput * 1.25);
    
    if (isNaN(mixedOutput) || !isFinite(mixedOutput)) {
      mixedOutput = 0;
    }
    
    return mixedOutput;
  }
}
registerProcessor("sid-core-processor", SidCoreProcessor);
`,zo=class r{constructor(e,t){this.ctx=e,this.node=t,this.sfxBank={},this.node.connect(this.ctx.destination);try{this.dummySource=this.ctx.createConstantSource(),this.dummySource.offset.value=0,this.dummySource.connect(this.node),this.dummySource.start()}catch(n){console.warn("ConstantSourceNode connection failed:",n)}}static async create(e={}){let t=e.audioCtx||new(window.AudioContext||window.webkitAudioContext),n=new Blob([Dg],{type:"application/javascript"}),i=URL.createObjectURL(n);try{await t.audioWorklet.addModule(i)}catch(s){throw console.error("Failed to load SidCore AudioWorklet:",s),s}finally{URL.revokeObjectURL(i)}let a=new AudioWorkletNode(t,"sid-core-processor",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]});return new r(t,a)}loadSfxBank(e){this.sfxBank=e}playSfx(e,t={}){let n=this.sfxBank[e];if(!n){console.warn(`SFX "${e}" not found in bank`);return}let i={...n,...t};this.node.port.postMessage({type:"sfx",name:e,sfxData:i})}loadSong(e){this.songData=e}playSong(e={}){this.songData&&this.node.port.postMessage({type:"song",songData:this.songData,loop:e.loop!==!1})}stopSong(){this.node.port.postMessage({type:"stopSong"})}resumeSong(){this.node.port.postMessage({type:"resumeSong"})}setVolume(e,t){this.node.port.postMessage({type:"volume",music:e,sfx:t})}stopAll(){this.node.port.postMessage({type:"stopAll"})}poke(e,t,n){this.node.port.postMessage({type:"poke",voice:e,reg:t,val:n})}}});var Fo,Mm=Mr(()=>{bm();Fo=class{constructor(){this.ctx=null,this.master=null,this.ready=!1,this.initializing=!1,this.sid=null}async init(){if(!(this.ready||this.initializing)){this.initializing=!0;try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination),this.sid=await zo.create({audioCtx:this.ctx}),this.sid.loadSfxBank(this.getSfxBank()),this.sid.setVolume(.15,.45),this.ready=!0}catch(e){console.error("Failed to initialize SidForge audio engine:",e)}finally{this.initializing=!1}}}_resumeCtx(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(e=>console.warn("AudioContext resume failed:",e))}getSfxBank(){return{roll:{wave:"triangle",adsr:[0,2,0,1],pitch:{startFreq:500,slide:-80},frames:{len:2}},enemyRoll:{wave:"triangle",adsr:[0,4,0,2],pitch:{startFreq:45,slide:-2},frames:{len:4}},ice:{wave:"noise",adsr:[1,4,0,2],pitch:{startFreq:3e3,slide:-20},filter:{cutoff:.9,sweep:-.02,res:2,mode:"hp"},frames:{len:5}},click:{wave:"triangle",adsr:[0,2,0,1],pitch:{startFreq:800,slide:-100},frames:{len:2}},typewriterTick:{wave:"noise",adsr:[0,1,0,1],pitch:{startFreq:3e3},frames:{len:1}},heightChangeUp:{wave:"triangle",adsr:[0,3,0,2],pitch:{startFreq:300,slide:16},frames:{len:5}},heightChangeDown:{wave:"triangle",adsr:[0,3,0,2],pitch:{startFreq:380,slide:-16},frames:{len:5}},groupAdd:{wave:"pulse",adsr:[0,3,0,1],pitch:{startFreq:500},frames:{len:3}},toolSelect:{wave:"triangle",adsr:[0,3,0,2],pitch:{startFreq:400,slide:20},frames:{len:5}},collect:{wave:"triangle",adsr:[3,5,0,6],pitch:{startFreq:523.25,slide:12},vibrato:{speed:.25,depth:5},frames:{len:10}},teleport:{wave:"triangle+sawtooth",adsr:[4,8,4,8],pitch:{startFreq:150,slide:35},vibrato:{speed:.5,depth:25},filter:{cutoff:.1,sweep:.04,res:14,mode:"bp"},frames:{len:25}},booster:{wave:"pulse",adsr:[1,4,1,2],pitch:{startFreq:350,slide:20},pw:{start:1024,speed:150},frames:{len:8}},leap:{wave:"triangle",adsr:[1,4,0,2],pitch:{startFreq:220,slide:12},frames:{len:8}},fall:{wave:"triangle",adsr:[2,10,0,8],pitch:{startFreq:350,slide:-8},vibrato:{speed:.4,depth:15},frames:{len:25}},land:{wave:"triangle",adsr:[0,5,0,2],pitch:{startFreq:90,slide:-3},filter:{cutoff:.18,sweep:-.01,res:1,mode:"lp"},frames:{len:6}},shrink:{wave:"triangle",adsr:[2,6,0,4],pitch:{startFreq:250,slide:30},vibrato:{speed:.4,depth:15},frames:{len:15}},grow:{wave:"triangle",adsr:[2,6,0,4],pitch:{startFreq:900,slide:-30},vibrato:{speed:.4,depth:15},frames:{len:15}},switch:{wave:"noise+pulse",adsr:[0,4,0,2],pitch:{startFreq:1500,slide:-150},frames:{len:6}},break:{wave:"noise",adsr:[0,10,0,8],pitch:{startFreq:800,slide:-40},filter:{cutoff:.7,sweep:-.04,res:6,mode:"lp"},frames:{len:18}},respawn:{wave:"pulse",adsr:[1,4,10,4],pitch:{startFreq:261.63},arp:{offsets:[0,3,7,12,15,19,24],speed:3},pw:{start:2048,speed:100},frames:{len:25}},complete:{wave:"triangle+pulse",adsr:[2,6,12,8],pitch:{startFreq:261.63},arp:{offsets:[0,4,7,12,16,19,24,28,31,36,40],speed:3},pw:{start:2048,speed:100},frames:{len:55}},damage:{wave:"sawtooth+noise",adsr:[1,12,0,8],pitch:{startFreq:220,slide:-6},filter:{cutoff:.7,sweep:-.02,res:10,mode:"lp"},frames:{len:24}},gameOver:{wave:"square",adsr:[3,8,4,6],pitch:{startFreq:392},arp:{offsets:[0,-2,-4,-5,-7,-9,-11,-12],speed:6},frames:{len:50}},linkSuccess:{wave:"triangle",adsr:[1,3,6,3],pitch:{startFreq:880},arp:{offsets:[0,5,12,17],speed:2},frames:{len:14}},linkCancel:{wave:"sawtooth",adsr:[1,6,0,3],pitch:{startFreq:150,slide:-5},frames:{len:10}},starEarned:{wave:"pulse",adsr:[1,8,4,6],pitch:{startFreq:523.25},arp:{offsets:[0,4,7,12,16],speed:2},pw:{start:2048,speed:150},frames:{len:22}},groupStart:{wave:"triangle",adsr:[1,5,4,3],pitch:{startFreq:330},arp:{offsets:[0,5,10],speed:3},frames:{len:12}},groupEnd:{wave:"triangle",adsr:[1,5,4,3],pitch:{startFreq:660},arp:{offsets:[0,-5,-10],speed:3},frames:{len:12}},undo:{wave:"triangle",adsr:[1,6,0,3],pitch:{startFreq:200,slide:25},frames:{len:10}},clear:{wave:"noise",adsr:[2,12,0,8],pitch:{startFreq:800,slide:-60},filter:{cutoff:.8,sweep:-.06,res:8,mode:"lp"},frames:{len:22}},playtestEnter:{wave:"square",adsr:[2,5,3,4],pitch:{startFreq:330},arp:{offsets:[0,4,7,12],speed:3},frames:{len:15}},playtestExit:{wave:"sawtooth",adsr:[1,5,3,4],pitch:{startFreq:523.25},arp:{offsets:[0,-4,-7,-12],speed:3},frames:{len:15}},balance:{wave:"triangle",adsr:[3,4,15,4],pitch:{startFreq:220},vibrato:{speed:.25,depth:10},frames:{len:9999}},place_normal:{wave:"triangle",adsr:[0,4,0,2],pitch:{startFreq:180,slide:-15},frames:{len:5}},place_fragile:{wave:"triangle",adsr:[0,5,0,2],pitch:{startFreq:280,slide:-25},frames:{len:6}},place_ice:{wave:"triangle",adsr:[0,4,0,2],pitch:{startFreq:1200,slide:-60},frames:{len:5}},place_switch:{wave:"pulse",adsr:[0,4,0,2],pitch:{startFreq:400,slide:30},pw:{start:1024,speed:100},frames:{len:6}},place_bridge:{wave:"triangle",adsr:[1,5,0,2],pitch:{startFreq:220,slide:-10},frames:{len:7}},place_teleporter:{wave:"sawtooth",adsr:[2,6,0,3],pitch:{startFreq:150,slide:50},frames:{len:10}},place_moving:{wave:"pulse",adsr:[0,5,0,2],pitch:{startFreq:300,slide:-20},pw:{start:2048,speed:50},frames:{len:6}},place_pushable:{wave:"triangle",adsr:[0,6,0,3],pitch:{startFreq:140,slide:-8},frames:{len:8}},place_pressureplate:{wave:"pulse",adsr:[0,4,0,2],pitch:{startFreq:600,slide:-40},pw:{start:1024,speed:50},frames:{len:5}},place_danger:{wave:"noise",adsr:[0,6,0,4],pitch:{startFreq:500,slide:-20},frames:{len:8}},place_shaker:{wave:"triangle",adsr:[1,6,0,3],pitch:{startFreq:250,slide:-15},frames:{len:8}},place_booster:{wave:"sawtooth",adsr:[1,4,0,2],pitch:{startFreq:350,slide:40},frames:{len:6}},place_start:{wave:"triangle",adsr:[0,4,8,4],pitch:{startFreq:440},arp:{offsets:[0,4,7,12],speed:2},frames:{len:10}},place_exit:{wave:"pulse",adsr:[1,4,8,4],pitch:{startFreq:523},arp:{offsets:[0,7,12,19],speed:2},pw:{start:2048,speed:100},frames:{len:12}},place_prism:{wave:"pulse",adsr:[0,3,6,3],pitch:{startFreq:880},arp:{offsets:[0,12],speed:2},frames:{len:6}},place_miniprism:{wave:"pulse",adsr:[0,3,6,3],pitch:{startFreq:1200},arp:{offsets:[0,12],speed:2},frames:{len:6}},place_enemy:{wave:"sawtooth",adsr:[1,5,0,3],pitch:{startFreq:180,slide:-15},frames:{len:8}},xrayToggle:{wave:"sawtooth",adsr:[1,5,0,4],pitch:{startFreq:1e3,slide:-80},filter:{cutoff:.8,sweep:-.05,res:10,mode:"bp"},frames:{len:10}},pauseToggle:{wave:"triangle",adsr:[2,6,0,4],pitch:{startFreq:330,slide:-20},frames:{len:12}},shakerShake:{wave:"triangle+noise",adsr:[0,8,0,6],pitch:{startFreq:90,slide:-2},vibrato:{speed:.8,depth:8},frames:{len:15}},bridgeExtend:{wave:"pulse",adsr:[2,6,4,4],pitch:{startFreq:300,slide:15},pw:{start:1024,speed:80},frames:{len:12}},bridgeRetract:{wave:"pulse",adsr:[1,6,0,4],pitch:{startFreq:400,slide:-20},pw:{start:2048,speed:-80},frames:{len:10}},cratePush:{wave:"triangle",adsr:[0,6,0,4],pitch:{startFreq:100,slide:-5},frames:{len:8}},crateLand:{wave:"triangle+noise",adsr:[0,8,0,4],pitch:{startFreq:80,slide:-3},frames:{len:10}},crateFall:{wave:"sawtooth",adsr:[3,15,0,10],pitch:{startFreq:180,slide:-4},frames:{len:25}},platePress:{wave:"pulse",adsr:[0,4,0,2],pitch:{startFreq:500,slide:30},pw:{start:1024,speed:50},frames:{len:6}},plateRelease:{wave:"pulse",adsr:[0,4,0,2],pitch:{startFreq:650,slide:-30},pw:{start:1024,speed:50},frames:{len:6}},combo:{wave:"pulse",adsr:[0,3,6,3],pitch:{startFreq:523.25},arp:{offsets:[0,4,7,12],speed:1},pw:{start:1500,speed:200},frames:{len:10}},aiGenerate:{wave:"triangle+pulse",adsr:[3,6,8,6],pitch:{startFreq:220},arp:{offsets:[0,4,7,12,16,19,24],speed:2},frames:{len:35}},plutoniumWarning:{wave:"sawtooth+noise",adsr:[0,8,0,6],pitch:{startFreq:110,slide:-4},vibrato:{speed:1,depth:30},filter:{cutoff:.4,sweep:.05,res:10,mode:"lp"},frames:{len:12}}}}playRoll(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("roll")}playIce(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("ice")}playBalanceStart(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("balance",{voice:2})}playBalanceStop(){!this.ready||!this.sid||this.sid.poke(2,"gate",!1)}playFall(){this._resumeCtx(),!(!this.ready||!this.sid)&&(this.sid.playSfx("fall"),this.playBalanceStop())}playLand(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("land")}playShrink(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("shrink")}playGrow(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("grow")}playCollect(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("collect")}playSwitch(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("switch")}playTeleport(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("teleport")}playBreak(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("break")}playRespawn(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("respawn")}playComplete(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("complete")}playBooster(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("booster")}playLeap(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("leap")}playEnemyRoll(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("enemyRoll")}playDamage(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("damage")}playGameOver(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("gameOver")}playLinkSuccess(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("linkSuccess")}playLinkCancel(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("linkCancel")}playHeightChange(e){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx(e?"heightChangeUp":"heightChangeDown")}playClick(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("click")}playStarEarned(e){if(this._resumeCtx(),!this.ready||!this.sid)return;let n=[523.25,659.25,783.99][e%3];this.sid.playSfx("starEarned",{pitch:{startFreq:n}})}playTypewriterTick(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("typewriterTick")}playGroupStart(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("groupStart")}playGroupAdd(e=1){if(this._resumeCtx(),!this.ready||!this.sid)return;let t=Math.min(1500,660+(e-1)*80);this.sid.playSfx("groupAdd",{pitch:{startFreq:t}})}playGroupEnd(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("groupEnd")}playToolSelect(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("toolSelect")}playUndo(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("undo")}playClear(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("clear")}playPlaytestEnter(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("playtestEnter")}playPlaytestExit(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("playtestExit")}playXrayToggle(e){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("xrayToggle",{pitch:{startFreq:e?1200:800,slide:e?-60:-40}})}playPauseToggle(e){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("pauseToggle",{pitch:{startFreq:e?300:440}})}playShakerShake(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("shakerShake")}playBridgeExtend(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("bridgeExtend")}playBridgeRetract(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("bridgeRetract")}playCratePush(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("cratePush")}playCrateLand(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("crateLand")}playCrateFall(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("crateFall")}playPlatePress(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("platePress")}playPlateRelease(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("plateRelease")}playCombo(e){if(this._resumeCtx(),!this.ready||!this.sid)return;let t=523.25*Math.pow(1.12,e-2);this.sid.playSfx("combo",{pitch:{startFreq:t}})}playAIGenerate(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("aiGenerate")}playPlutoniumWarning(){this._resumeCtx(),!(!this.ready||!this.sid)&&this.sid.playSfx("plutoniumWarning")}playPlace(e){if(this._resumeCtx(),!this.ready||!this.sid)return;let t=`place_${e}`;this.sid.sfxBank[t]?this.sid.playSfx(t):this.sid.playSfx("click")}startAmbient(e){}stopAmbient(){}}});function Fg(r,e,t){let n=Og.map(h=>new Ce(h)),i=new Float32Array(r*3),a=new Float32Array(r*3),s=new Float32Array(r),o=new Float32Array(r);for(let h=0;h<r;h++){let d=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),m=e+Math.random()*(t-e);i[h*3]=m*Math.sin(u)*Math.cos(d),i[h*3+1]=m*Math.sin(u)*Math.sin(d),i[h*3+2]=m*Math.cos(u);let f=n[Math.random()*n.length|0],x=.75+Math.random()*.35;a[h*3]=f.r*x,a[h*3+1]=f.g*x,a[h*3+2]=f.b*x;let p=Math.random();s[h]=p>.97?3.2+Math.random()*1.8:p>.82?1.6+Math.random()*1.2:.7+Math.random()*.9,o[h]=Math.random()*Math.PI*2}let l=new Ke;l.setAttribute("position",new At(i,3)),l.setAttribute("aColor",new At(a,3)),l.setAttribute("aSize",new At(s,1)),l.setAttribute("aPhase",new At(o,1));let c=new pn({uniforms:Ka,vertexShader:Bg,fragmentShader:zg,transparent:!0,depthWrite:!1,blending:Po});return new vo(l,c)}var Ug,vt,ht,Ct,Ng,vn,Sm,Ho,Em,wm,Tm,Am,Cm,Rm,Im,Lm,Pm,km,Dm,Um,Nm,Om,Bm,zm,Fm,Hm,Vm,Gm,sr,$a,qt,Za,Wm,Xm,qm,rn,Wn,kn,an,ui,Og,Ka,Bg,zg,Rt,Gh=Mr(()=>{Bo();Hh();Ug=document.getElementById("canvas-container"),vt=new mo({antialias:!0,alpha:!1});vt.setPixelRatio(Math.min(window.devicePixelRatio,2));vt.setSize(window.innerWidth,window.innerHeight);vt.shadowMap.enabled=!0;vt.shadowMap.type=Zd;vt.toneMapping=Kd;vt.toneMappingExposure=1.2;vt.outputColorSpace=Kt;Ug.appendChild(vt.domElement);ht=new po;ht.background=new Ce("#0a0a14");ht.fog=new Qi("#0a0a14",12,38);Ct=new Nt(42,window.innerWidth/window.innerHeight,.5,75);Ct.position.set(8,10,10);Ng=new Ro("#334466",1.2);ht.add(Ng);vn=new Xa("#ffe8d0",3.5);vn.position.set(12,22,8);vn.castShadow=!0;vn.shadow.mapSize.set(1024,1024);vn.shadow.camera.near=.5;vn.shadow.camera.far=60;vn.shadow.camera.left=-20;vn.shadow.camera.right=20;vn.shadow.camera.top=20;vn.shadow.camera.bottom=-20;vn.shadow.bias=-3e-4;vn.shadow.normalBias=.02;ht.add(vn);Sm=new Xa("#88aaff",1.2);Sm.position.set(-5,3,-4);ht.add(Sm);Ho=new Co("#ff5500",18,8,1.5);Ho.position.set(0,-.5,0);ht.add(Ho);Em=new je({color:"#2a2a38",roughness:.55,metalness:.15}),wm=new je({color:"#442222",roughness:.35,metalness:.1,emissive:"#331111",emissiveIntensity:.3}),Tm=new je({color:"#335566",roughness:.2,metalness:.3,emissive:"#4488aa",emissiveIntensity:.4}),Am=new je({color:"#333344",roughness:.3,metalness:.2,emissive:"#4466aa",emissiveIntensity:.5}),Cm=new je({color:"#2a2244",roughness:.25,metalness:.3,emissive:"#6633cc",emissiveIntensity:.5}),Rm=new je({color:"#115544",roughness:.3,metalness:.1,emissive:"#00ffaa",emissiveIntensity:.55}),Im=new je({color:"#ff6600",roughness:.22,metalness:.05,emissive:"#ff4400",emissiveIntensity:.35}),Lm=new je({color:"#ffdd44",roughness:.12,metalness:.3,emissive:"#ffaa00",emissiveIntensity:.9}),Pm=new je({color:"#00ccff",roughness:.12,metalness:.3,emissive:"#0099ff",emissiveIntensity:.9}),km=new je({color:"#ffffff",roughness:.1,metalness:.1,emissive:"#ffffff",emissiveIntensity:1.5}),Dm=new je({color:"#334455",roughness:.3,metalness:.2,emissive:"#335577",emissiveIntensity:.4}),Um=new je({color:"#5566aa",roughness:.25,metalness:.4,emissive:"#4466cc",emissiveIntensity:.6}),Nm=new je({color:"#8b5a2b",roughness:.8,metalness:0,emissive:"#3a200a",emissiveIntensity:.25}),Om=new je({color:"#2244aa",roughness:.2,metalness:.3,emissive:"#3366ff",emissiveIntensity:.5}),Bm=new je({color:"#221111",roughness:.4,metalness:.1,emissive:"#ff2233",emissiveIntensity:.8}),zm=new je({color:"#554444",roughness:.9,metalness:0,emissive:"#221111",emissiveIntensity:.15}),Fm=new je({color:"#223322",roughness:.3,metalness:.2,emissive:"#ffcc00",emissiveIntensity:.95}),Hm=new je({color:"#110011",roughness:.25,metalness:.3,emissive:"#a21caf",emissiveIntensity:1}),Vm=new je({color:"#ffffff",roughness:.1,metalness:.1,emissive:"#d946ef",emissiveIntensity:2}),Gm=new je({color:"#050005",roughness:.4,metalness:.2,emissive:"#000000",emissiveIntensity:0}),sr=new Xt(1,1,1),$a=new Xt(1,.2,1),qt=new Xt(.88,.88,.88,2,2,2),Za=new ci(.18,0),Wm=new Va(.32,.07,16,24),Xm=new ea(.12,.14,.35,8),qm=new Pn(.05,4,4),rn=new Wt,Wn=new Wt,kn=new Wt,an=new Wt,ui=new Wt;rn.add(Wn);rn.add(kn);rn.add(an);rn.add(ui);ht.add(rn);Og=["#ffffff","#ffffff","#cfe6ff","#9fd0ff","#ffe9c9","#ffd36e","#ff7ad9","#7afcff","#9b8bff","#7dff9e","#ff6f91"],Ka={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},Bg=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTw;
  void main() {
    float tw = 0.45 + 0.55 * sin(uTime * 2.0 + aPhase); // per-star twinkle
    vTw = tw;
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float size = aSize * uPixelRatio * (220.0 / -mv.z) * (0.7 + 0.6 * tw);
    gl_PointSize = clamp(size, 1.0, 56.0);
    gl_Position = projectionMatrix * mv;
  }`,zg=`
  varying vec3 vColor;
  varying float vTw;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;                  // perfectly round
    float disc = smoothstep(0.5, 0.44, d); // solid, full-bodied fill (thin AA edge)
    float core = smoothstep(0.34, 0.0, d); // bright sparkle centre
    vec3 col = vColor * (0.8 + 1.1 * core);
    gl_FragColor = vec4(col * (0.45 + 0.75 * vTw), disc);
  }`;Rt=new Wt;Rt.add(Fg(3600,24,62));Rt.renderOrder=-1;ht.add(Rt)});function mi(r){let e=[];r.blocks.forEach((i,a)=>{e.push([i.x,i.y,i.z,i.type,i.properties])});let t=[];r.prisms.forEach((i,a)=>{let[s,o,l]=a.split(",").map(Number);t.push([s,o,l,i.type])});let n=[];return(r.enemies||new Map).forEach((i,a)=>{let[s,o,l]=a.split(",").map(Number);n.push([s,o,l])}),JSON.stringify({name:r.name,world:r.world,par:r.par,start:[r.start.x,r.start.y,r.start.z],exit:[r.exit.x,r.exit.y,r.exit.z],blocks:e,prisms:t,enemies:n,links:r.links,buildBlocksLimit:r.buildBlocksLimit??10})}function Dn(r){let e=JSON.parse(r),t=new di;return t.name=e.name||"Custom Level",t.world=e.world??0,t.par=e.par??10,t.start={x:e.start[0],y:e.start[1],z:e.start[2]},t.exit={x:e.exit[0],y:e.exit[1],z:e.exit[2]},t.buildBlocksLimit=e.buildBlocksLimit??10,e.blocks.forEach(n=>{t.blocks.set(`${n[0]},${n[1]},${n[2]}`,{x:n[0],y:n[1],z:n[2],type:n[3],properties:n[4]||{}})}),e.prisms.forEach(n=>{t.prisms.set(`${n[0]},${n[1]},${n[2]}`,{type:n[3]||"normal"})}),(e.enemies||[]).forEach(n=>{t.enemies.set(`${n[0]},${n[1]},${n[2]}`,{})}),t.links=e.links||[],t}var di,Ja,jm=Mr(()=>{Bo();Gh();di=class{constructor(){this.name="New Level",this.world=0,this.par=10,this.start={x:0,y:0,z:0},this.exit={x:3,y:0,z:3},this.blocks=new Map,this.prisms=new Map,this.enemies=new Map,this.links=[],this.buildBlocksLimit=10}},Ja=class r{constructor(e,t,n,i,a,s,o,l=1.5,c=!0){this.id=e,this.start=new b(t,n,i),this.end=new b(a,s,o),this.speed=l,this.active=c,this.position=this.start.clone(),this.prevPosition=this.start.clone(),this.members=[],this.isPassenger=!1,this.path=r.buildPath(this.start,this.end),this.seg=0,this.dir=this.path.length>1?1:0,this.stepT=0,this.moveDir=new b,this.targetCell=this.start.clone(),this.mesh=new He(sr,new je({color:4500053,roughness:.3,metalness:.2,emissive:1131537,emissiveIntensity:.5})),this.mesh.position.copy(this.position),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.userData={key:e,type:"moving"};let h=new ir(new ar(sr),new fn({color:8978346,transparent:!0,opacity:.6}));this.mesh.add(h),ui.add(this.mesh)}attachMember(e,t){this.members.push({block:e,mesh:t,baseMeshPos:t.position.clone(),gridOffset:new b(e.x-this.start.x,e.y-this.start.y,e.z-this.start.z)}),e.isPassenger=!0}static buildPath(e,t){let n=Math.max(Math.abs(t.x-e.x),Math.abs(t.y-e.y),Math.abs(t.z-e.z));if(n===0)return[e.clone()];let i=[];for(let a=0;a<=n;a++)i.push(new b(Math.round(e.x+(t.x-e.x)*a/n),Math.round(e.y+(t.y-e.y)*a/n),Math.round(e.z+(t.z-e.z)*a/n)));return i}update(e){if(!this.active)return;if(this.prevPosition.copy(this.position),this.path.length<2||this.dir===0){this.moveDir.set(0,0,0);return}let t=this.path[this.seg],n=this.path[this.seg+this.dir];this.targetCell.copy(n),this.moveDir.copy(n).sub(t),this.stepT+=this.speed*e;let i=Math.min(this.stepT,1),a=i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;if(this.position.lerpVectors(t,n,a),this.stepT>=1&&(this.stepT=0,this.seg+=this.dir,this.position.copy(this.path[this.seg]),this.seg>=this.path.length-1?this.dir=-1:this.seg<=0&&(this.dir=1)),this.mesh.position.copy(this.position),this.members.length){let s=this.position.clone().sub(this.start);for(let o of this.members)o.mesh.position.copy(o.baseMeshPos).add(s)}}dispose(){ui.remove(this.mesh),this.mesh.material&&this.mesh.material.dispose()}}});var k1={};function qg(){[Wn,kn,an,ui].forEach(r=>{for(;r.children.length;){let e=r.children[r.children.length-1];sn(e.material),e.children.forEach(t=>{sn(t.material)}),r.remove(e)}}),ce&&(rn.remove(ce),ce=null),xn&&(rn.remove(xn),xn=null),ma.forEach(r=>{rn.remove(r.cube),sn(r.cube.material)}),ma=[],hs.clear(),On.length=0,as.length=0,$t.forEach(r=>r.dispose()),$t=[],Qt=null,Nn=null,Ye.clear(),on.clear(),nu=[],oa.clear(),Zo.clear(),cs.clear(),jt=null,Yt=null,Qo=0,typeof Rt<"u"&&Rt&&(Rt.scale.setScalar(1),Rt.rotation.set(0,0,0)),en&&(en=!1,document.getElementById("pause-overlay")?.classList.remove("show")),_n.clear(),xi=null}function jn(r,e,t,n){let i=n?.88*.5:.88;return new b(r,e+.5+i/2,t)}function dt(r){qg(),zr=0,or=r.plutoniumTimeLimit??30,ua=0,Zh=!1;let e=document.getElementById("plutonium-hud-bar");e&&(e.style.display="none"),te=r,qh=mi(r);let t=Vh[r.world];ht.background=new Ce(t.bg),ht.fog=Je&&!ft?null:new Qi(t.bg,12,38),re.startAmbient(r.world),r.blocks.forEach((i,a)=>{Ye.set(a,{...i,broken:!1,active:!0})}),r.prisms.forEach((i,a)=>{on.set(a,{...i,collected:!1})}),r.links.forEach(i=>{if(i.type==="switch-trigger"){oa.has(i.from)||oa.set(i.from,[]),oa.get(i.from).push(i.to);let a=Ye.get(i.to);a&&(a.type==="bridge"||a.type==="moving")&&(a.active=!1)}else i.type==="teleporter-link"&&(Zo.set(i.k1,i.k2),Zo.set(i.k2,i.k1))}),Ye.forEach((i,a)=>{if(i.type==="moving"){let s=new Ja(a,i.x,i.y,i.z,i.properties.targetX??i.x,i.properties.targetY??i.y,i.properties.targetZ??i.z,i.properties.speed??1.5,i.active!==!1);$t.push(s),i.platformInstance=s;return}ps(i,a)});let n=new Map;Ye.forEach(i=>{let a=i.properties&&i.properties.group;a!=null&&(n.has(a)||n.set(a,[]),n.get(a).push(i))}),n.forEach(i=>{let a=i.find(o=>o.type==="moving"&&o.platformInstance);if(!a)return;let s=a.platformInstance;i.forEach(o=>{if(o===a)return;let l=o.mesh;o.type==="moving"&&o.platformInstance&&o.platformInstance!==s&&(l=o.platformInstance.mesh,o.platformInstance.active=!1,o.platformInstance.isPassenger=!0,o.platformInstance.end.copy(o.platformInstance.start)),l&&s.attachMember(o,l)})}),on.forEach((i,a)=>op(a,i)),pt={...r.exit},xn=new He(Wm,new je({color:"#00ffaa",roughness:.15,metalness:.4,emissive:"#00ff88",emissiveIntensity:1.2})),xn.rotation.x=-Math.PI/2,xn.position.set(pt.x,pt.y+.5,pt.z),xn.scale.set(.01,.01,.01),rn.add(xn),Q={...r.start},kt=!1,Ur=0,ce=new He(qt,Im.clone()),ce.position.copy(jn(Q.x,Q.y,Q.z,!1)),ce.castShadow=!0,ce.receiveShadow=!0,rn.add(ce),!Je||ft?r.enemies.size>0?r.enemies.forEach((i,a)=>Km(a)):!Hr&&!Je&&Km(A1()):r.enemies.forEach((i,a)=>lp(a)),ha=!1,ss=0,pi.copy(ce.position),qo.copy(ce.position),Vr=0,Jo=0,rp=0,Or=0,Br=0,Pt=!1,mr=!1,vr=!1,zt=!1,Ft=!1,document.getElementById("world-name").textContent=t.name.toUpperCase(),Kg(document.getElementById("level-name"),r.name),document.getElementById("level-number").textContent=Je?"E":Hr?"C":sa+1,is=0,up(),dp(),au(),mp(),Pp(),document.getElementById("level-build-limit-input")&&(document.getElementById("level-build-limit-input").value=r.buildBlocksLimit??10),document.getElementById("mini-hud-bar").style.display="none",cp(Q.x,Q.y,Q.z),el(),Ip(),ln(),rn.updateMatrixWorld(!0),tu=0,vu()}function ps(r,e){let{x:t,y:n,z:i,type:a,active:s}=r,o=a==="bridge"&&!s;if(o&&(!Je||ft))return;let l=Em;a==="fragile"?l=wm:a==="ice"?l=Tm:a==="switch"?l=Am:a==="teleporter"?l=Cm:a==="bridge"?l=Dm:a==="pushable"?l=Nm:a==="pressureplate"?l=Om:a==="danger"?l=Bm:a==="shaker"?l=zm:a==="booster"?l=Fm:a==="container"&&(l=Gm);let c=t===pt.x&&n===pt.y&&i===pt.z;c&&(l=Rm);let h=a==="bridge"?$a:a==="container"?qt:sr,d=l.clone();d.transparent=!1,d.opacity=1,d.depthWrite=!0;let u=l.clone();u.transparent=!1,u.opacity=1,u.depthWrite=!0;let m=[d,d,u,d,d,d],f=new He(h,m);f.position.set(t,a==="bridge"?n+.4:n,i),f.castShadow=!0,f.receiveShadow=!0,f.userData={key:e,type:a};let x=new ar(h),p="#555577";c?p="#00ffaa":a==="fragile"?p="#883333":a==="ice"?p="#6699aa":a==="switch"?p="#6677cc":a==="teleporter"?p="#8855dd":a==="bridge"?p="#4488ff":a==="pushable"?p="#ffaa44":a==="pressureplate"?p="#33aaff":a==="danger"?p="#ff3333":a==="shaker"?p="#884444":a==="booster"?p="#ffdd00":a==="container"&&(p="#a21caf");let v=new ir(x,new fn({color:p,transparent:!1}));if(f.add(v),o&&f.traverse(g=>{g.isMesh&&g.material&&(Array.isArray(g.material)?g.material:[g.material]).forEach(_=>{_.wireframe=!0,_.transparent=!1,_.opacity=1})}),Wn.add(f),r.mesh=f,a==="container"&&(f.scale.set(.8,.8,.8),nu.push(f)),a==="switch"){let g=Um.clone();g.transparent=!0,g.opacity=1,g.depthWrite=!0;let y=new He(Xm,g);y.position.set(0,.5+.17,0),y.castShadow=!0,f.add(y),r.pillar=y}if(a==="pressureplate"){let g=new Xt(.8,.05,.8),y=new je({color:"#3366ff",roughness:.2,metalness:.3,emissive:"#3366ff",emissiveIntensity:.5,transparent:!0,opacity:1,depthWrite:!0}),_=new He(g,y);_.position.set(0,.5+.025,0),_.castShadow=!0,f.add(_),r.plateMesh=_}if(a==="danger")for(let g=-1;g<=1;g+=2)for(let y=-1;y<=1;y+=2){let _=new ta(.08,.28,4),C=new je({color:"#ff3355",roughness:.5,metalness:.1,emissive:"#ff3355",emissiveIntensity:1,transparent:!0,opacity:1,depthWrite:!0}),T=new He(_,C);T.position.set(g*.25,.5+.14,y*.25),T.castShadow=!0,f.add(T)}if(a==="booster"){let g=new ta(.25,.5,4),y=new je({color:"#ffcc00",roughness:.1,metalness:.1,emissive:"#ffcc00",emissiveIntensity:1.5,transparent:!0,opacity:1,depthWrite:!0}),_=new He(g,y);_.rotation.x=Math.PI/2,_.position.set(0,.5+.05,0),f.add(_)}}function op(r,e){let[t,n,i]=r.split(",").map(Number),a=e.type==="miniprism",s=e.type==="plutonium",o=Lm.clone();a?o=Pm.clone():s&&(o=Hm.clone());let l=new He(s?qt:Za,o);a?l.scale.set(.6,.6,.6):s&&l.scale.set(.4,.4,.4),l.position.set(t,s?n+1:n+.55,i),l.castShadow=!0,l.userData={key:r,type:e.type,isMiniPrism:a,isPlutonium:s,baseY:s?n+1:n+.55},kn.add(l),e.mesh=l}function Km(r){let[e,t,n]=r.split(",").map(Number),i=new je({roughness:.22,metalness:.05,emissiveIntensity:.9}),a=new He(qt,i);a.castShadow=!0,a.receiveShadow=!0,a.position.copy(jn(e,t,n,!1)),rn.add(a),ma.push({cube:a,grid:{x:e,y:t,z:n},isRolling:!1,animStartTime:0,animStartPos:new b,animEndPos:new b,animStartQuat:new xt,animDeltaQuat:new xt,moveTimer:1.5,hue:Math.random()})}function lp(r){let[e,t,n]=r.split(",").map(Number),i=new He(qt,new je({color:16718438,emissive:16720520,emissiveIntensity:.85,roughness:.25,metalness:.1}));i.scale.set(.9,.9,.9),i.position.copy(jn(e,t,n,!1)),i.castShadow=!0,i.userData={key:r,type:"enemy"};let a=new ir(new ar(qt),new fn({color:16777215}));i.add(a),kn.add(i),hs.set(r,i)}function cp(r,e,t){let n=jn(r,e,t,!1);for(let i=0;i<20;i++){let a=new Bt({color:"#ff8844",transparent:!0,opacity:1}),s=new He(new Pn(.03,4,4),a);s.position.copy(n),s.position.x+=(Math.random()-.5)*.6,s.position.z+=(Math.random()-.5)*.6,s.userData={vel:new b((Math.random()-.5)*2,Math.random()*3+1,(Math.random()-.5)*2),life:.6+Math.random()*.5,age:0},an.add(s),On.push(s)}}function Jm(r){for(let e=0;e<14;e++){let t=new Bt({color:"#ffdd44",transparent:!0,opacity:1}),n=new He(new Pn(.04,4,4),t);n.position.copy(r),n.userData={vel:new b((Math.random()-.5)*3,Math.random()*4+1.5,(Math.random()-.5)*3),life:.5+Math.random()*.4,age:0},an.add(n),On.push(n)}}function jg(r,e,t){let n=new b(r,e,t);for(let i=0;i<16;i++){let a=new Bt({color:"#884444",transparent:!0,opacity:1}),s=new He(new Xt(.08+Math.random()*.1,.06,.08+Math.random()*.1),a);s.position.copy(n),s.position.x+=(Math.random()-.5)*.5,s.position.z+=(Math.random()-.5)*.5,s.userData={vel:new b((Math.random()-.5)*2.5,Math.random()*2.5+.5,(Math.random()-.5)*2.5),life:.5+Math.random()*.6,age:0},an.add(s),On.push(s)}}function hp(r,e,t){let n=new b(r,e+.5,t);for(let i=0;i<12;i++){let a=new Bt({color:"#ffffff",transparent:!0,opacity:.8}),s=new He(new Pn(.03,4,4),a);s.position.copy(n),s.userData={vel:new b((Math.random()-.5)*3,Math.random()*2+1,(Math.random()-.5)*3),life:.4+Math.random()*.3,age:0},an.add(s),On.push(s)}}function Qm(r,e,t){let n=new b(r,e+.5,t);for(let i=0;i<20;i++){let a=new Bt({color:"#9966ff",transparent:!0,opacity:1}),s=new He(new Pn(.04,4,4),a);s.position.copy(n),s.userData={vel:new b((Math.random()-.5)*4,Math.random()*3+2,(Math.random()-.5)*4),life:.3+Math.random()*.4,age:0},an.add(s),On.push(s)}}function Yg(r,e,t){let n=new b(r,e+.5,t),i=["#d946ef","#a21caf","#701a75","#ffffff"];for(let a=0;a<35;a++){let s=i[Math.floor(Math.random()*i.length)],o=new Bt({color:s,transparent:!0,opacity:1}),l=.03+Math.random()*.05,c=new He(new Pn(l,4,4),o);c.position.copy(n);let h=Math.random()*Math.PI*2,d=1.5+Math.random()*4.5,u=new b(Math.cos(h)*d,Math.random()*6+3,Math.sin(h)*d);c.userData={vel:u,life:.6+Math.random()*.6,age:0},an.add(c),On.push(c)}}function $g(){let r=["#ff0055","#00ffaa","#ffaa00","#00ccff","#ff00ff","#ffff00","#ffffff"],e=new b(pt.x,pt.y+.5,pt.z);for(let t=0;t<120;t++){let n=r[Math.floor(Math.random()*r.length)],i=new Bt({color:n,transparent:!0,opacity:1,blending:Po}),a=new ci(.08+Math.random()*.08,0),s=new He(a,i);s.position.copy(e);let o=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=4+Math.random()*7,h=new b(Math.sin(l)*Math.cos(o)*c,Math.sin(l)*Math.sin(o)*c+2,Math.cos(l)*c);s.userData={vel:h,life:1.5+Math.random()*1,age:0,spin:new b(Math.random()*10,Math.random()*10,Math.random()*10)},an.add(s),On.push(s)}}function Zg(){if(!ce)return;let r=new He(qm,new Bt({color:"#ff8844",transparent:!0,opacity:.5}));r.position.copy(ce.position),r.userData={life:.3,age:0},an.add(r),as.push(r)}function sl(r){gi=Math.max(gi,r)}function us(r){let e=document.getElementById("fall-flash");e.style.background=`radial-gradient(circle, ${r} 0%, transparent 60%)`,e.classList.add("active"),setTimeout(()=>e.classList.remove("active"),140)}function up(){let r=0,e=0;on.forEach(t=>{t.type!=="miniprism"&&t.type!=="plutonium"&&(e++,t.collected&&r++)}),document.getElementById("prism-count").textContent=`${r}/${e}`}function dp(){let r=0;on.forEach(t=>{t.type==="plutonium"&&r++});let e=document.getElementById("plutonium-display");e&&(r>0?(e.style.display="flex",document.getElementById("plutonium-count").textContent=`${ua}/${r}`):e.style.display="none")}function au(){document.getElementById("move-counter").textContent=`${Vr} move${Vr!==1?"s":""}`}function mp(){let r=Math.floor(Jo/60),e=Math.floor(Jo%60);document.getElementById("timer-display").textContent=`${r}:${String(e).padStart(2,"0")}`}function su(){let r=document.getElementById("combo-count"),e=document.getElementById("combo-label");Or>=3?(r.textContent=`x${Or}`,r.classList.add("active"),e.classList.add("active")):(r.classList.remove("active"),e.classList.remove("active"))}function Le(r,e=2){let t=document.getElementById("message");t.textContent=r,t.classList.add("visible"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("visible"),e*1e3)}function Kg(r,e){Qa&&clearInterval(Qa),r.textContent="";let t=0;Qa=setInterval(()=>{t<e.length?(r.textContent+=e[t],re.playTypewriterTick(),t++):(clearInterval(Qa),Qa=null)},45)}function ou(r){if(r==null||!te)return 0;let e=0;return te.blocks.forEach(t=>{t.properties&&t.properties.group===r&&e++}),e}function pp(){let r=document.getElementById("group-count");if(!r)return;let e=ou(Yt);r.textContent=`${e} block${e===1?"":"s"}`}function ol(r){document.getElementById("grouping-indicator").classList.toggle("active",r),document.getElementById("grouping-vignette").classList.toggle("active",r)}function qn(r,e){let t=[];return Ye.forEach((n,i)=>{n.type==="moving"||n.isPassenger||n.x===r&&n.z===e&&n.active&&!n.broken&&t.push(n)}),$t.forEach(n=>{if(n.isPassenger)return;let i=Math.round(n.position.x),a=Math.round(n.position.z);i===r&&a===e&&t.push({x:i,y:Math.round(n.position.y),z:a,type:"moving",platformInstance:n});for(let s of n.members){let o=Math.round(n.position.x+s.gridOffset.x),l=Math.round(n.position.z+s.gridOffset.z);o===r&&l===e&&t.push({x:o,y:Math.round(n.position.y+s.gridOffset.y),z:l,type:s.block.type,platformInstance:n})}}),t.sort((n,i)=>i.y-n.y)}function Jg(){if(Pt||zt||vr)return null;for(let r of $t){if(r.isPassenger)continue;let e=Math.round(r.position.x),t=Math.round(r.position.y),n=Math.round(r.position.z);if(Q.x===e&&Q.z===n&&Q.y===t)return r;for(let i of r.members){let a=Math.round(r.position.x+i.gridOffset.x),s=Math.round(r.position.y+i.gridOffset.y),o=Math.round(r.position.z+i.gridOffset.z);if(Q.x===a&&Q.z===o&&Q.y===s)return r}}return null}function Qg(){if(Pt||zt||vr||mr)return null;for(let r of $t){if(r.isPassenger||!r.active||r.moveDir.x===0&&r.moveDir.y===0&&r.moveDir.z===0)continue;let e=r.targetCell;if(Q.x===Math.round(e.x)&&Q.y===Math.round(e.y)&&Q.z===Math.round(e.z))return r}return null}function e1(){mr=!0,Yh=1.5,re.playBalanceStart(),Le("GOOSE HANGING! HOLD KEY OR ROLL BACK",1.2);let r=new b().addVectors(_i,Fr).multiplyScalar(.5);r.y+=.88*.15,ce.position.copy(r);let e=fr.clone();e.slerp(new xt().multiplyQuaternions(da,fr),.5),ce.quaternion.copy(e)}function t1(r,e,t,n,i,a){let s=`${r.x},${r.y},${r.z}`,l=qn(e,n).find(u=>u.y<t),c=l?l.y+1:-10;Ye.delete(s),te.blocks.delete(s);let h=`${e},${c},${n}`;r.x=e,r.y=c,r.z=n,c>-5&&(Ye.set(h,r),te.blocks.set(h,{x:e,y:c,z:n,type:"pushable",properties:r.properties||{}}));let d=r.mesh;if(d){d.userData.key=h;let u=d.position.clone(),m=new b(e,t,n),f=new b(e,c,n),x=.15,p=performance.now()/1e3;re.playCratePush();let v=()=>{let g=performance.now()/1e3-p,y=Math.min(g/x,1);if(d.position.lerpVectors(u,m,y),y<1)requestAnimationFrame(v);else if(c<t){let _=0,C=()=>{_+=14*.016,d.position.y-=_*.016,d.position.y<=c?c>-5?(d.position.copy(f),re.playCrateLand(),hp(e,c,n),el()):(re.playCrateFall(),Wn.remove(d),sn(d.material)):requestAnimationFrame(C)};C()}else d.position.copy(f),el()};v()}}function el(){Ye.forEach((r,e)=>{if(r.type==="pressureplate"){let t=Q.x===r.x&&Q.y===r.y&&Q.z===r.z&&!Pt&&!zt&&!vr,n=!1;Ye.forEach(s=>{s.type==="pushable"&&s.x===r.x&&s.y===r.y+1&&s.z===r.z&&(n=!0)});let i=t||n,a=cs.get(e)||!1;i!==a&&(cs.set(e,i),i?re.playPlatePress():re.playPlateRelease(),r.mesh&&r.plateMesh&&(r.plateMesh.material.emissive.set(i?"#00ff88":"#3366ff"),r.plateMesh.position.y=i?.5+.005:.5+.025),n1(e,i))}})}function n1(r,e){let t=oa.get(r);t&&(e?re.playBridgeExtend():re.playBridgeRetract(),t.forEach(n=>{let i=Ye.get(n);if(i)if(i.type==="bridge"){if(i.active=e,e){i.mesh||ps(i,n),i.mesh.scale.y=.01;let a=()=>{i.mesh&&(i.mesh.scale.y+=(1-i.mesh.scale.y)*.25,i.mesh.scale.y<.98?requestAnimationFrame(a):i.mesh.scale.y=1)};a()}else if(i.mesh){let a=i.mesh;i.mesh=null;let s=()=>{a.scale.y*=.6,a.scale.y>.02?requestAnimationFrame(s):(Wn.remove(a),sn(a.material))};s()}}else i.type==="moving"&&i.platformInstance&&(i.platformInstance.active=e)}))}function r1(){mr=!1,re.playBalanceStop(),re.playRoll(),Q={...cr},Pt=!0,al=performance.now()/1e3,_i.copy(ce.position),Fr.copy(jn(Q.x,Q.y,Q.z,kt)),fr.copy(ce.quaternion),Kh.negate(),da.setFromAxisAngle(Kh,Math.PI/4),ce.userData.rollAction="roll-back"}function i1(){if(!Pt||!ce)return!1;let r=ce.userData.rollAction;if(r!=="roll"&&r!=="climb"&&r!=="descend"||Nn||ce.userData.rollPushedCrate)return!1;let e=Ye.get(`${cr.x},${cr.y},${cr.z}`);return!(!e||e.broken||e.type==="fragile")}function a1(){let r=fr.clone(),e=jn(cr.x,cr.y,cr.z,kt);al=performance.now()/1e3,_i.copy(ce.position),Fr.copy(e);let t=ce.quaternion.clone();fr.copy(t),da.copy(r).multiply(t.clone().invert()),ip=!1,Nn=null,Q={...cr},aa&&(Vr=aa.moveCount,Or=aa.comboCount,Br=aa.comboTimer,ut={...aa.lastMoveDir},au(),su()),re.playRoll(),ce.userData.rollAction="reverse"}function s1(r,e){let t=r.mesh.position.clone();re.playShakerShake();let n=setInterval(()=>{if(!r.mesh||r.broken){clearInterval(n);return}r.mesh.position.set(t.x+(Math.random()-.5)*.08,t.y+(Math.random()-.5)*.08,t.z+(Math.random()-.5)*.08)},30);setTimeout(()=>{if(clearInterval(n),r.mesh&&!r.broken&&(vp(e),Q.x===r.x&&Q.y===r.y&&Q.z===r.z)){let i=qn(r.x,r.z).find(a=>a.y<Q.y);zt=!0,fi=0,ce.userData.fallTargetY=i?i.y:-10}},600)}function fp(){return ut.x===1?st.ArrowRight||st.KeyD:ut.x===-1?st.ArrowLeft||st.KeyA:ut.z===1?st.ArrowDown||st.KeyS:ut.z===-1?st.ArrowUp||st.KeyW:!1}function gp(r,e){if(Pt||vr||Ft||zt||mr)return;re.ready||re.init();let t=Q.x+r,n=Q.z+e,i=qn(t,n),a=i.find(u=>u.y===Q.y+1&&u.type==="pushable"&&!u.broken);if(a){let u=t+r,m=n+e,x=qn(u,m).some(v=>v.y>=a.y),p=i.find(v=>v.y===Q.y);if(!x&&p){t1(a,u,a.y,m,r,e),ep(t,Q.y,n,r,e,"roll"),ce.userData.rollPushedCrate=!0;return}}let s=qn(Q.x,Q.z).find(u=>u.y===Q.y+1),o=i.find(u=>u.y===Q.y),l=i.find(u=>u.y===Q.y+1),c=i.find(u=>u.y===Q.y-1),h=Q.y,d="roll";if(kt&&l&&l.type!=="bridge"&&i.find(m=>m.y===Q.y+2)&&!s&&(d="wall-climb",h=Q.y+1),d!=="wall-climb")if(kt&&o&&l&&l.type==="bridge")h=Q.y,d="roll";else if(l)!i.find(m=>m.y===Q.y+2)&&!s?(h=Q.y+1,d="climb"):d="blocked";else if(o){let u=i.find(m=>m.y===Q.y+1);u?kt&&u.type==="bridge"?(h=Q.y,d="roll"):d="blocked":(h=Q.y,d="roll")}else if(c)i.find(m=>m.y===Q.y)?d="blocked":(h=Q.y-1,d="descend");else{let u=i.find(m=>m.y<Q.y);u?(h=u.y,d="fall"):(h=-10,d="void")}d!=="blocked"&&ep(t,h,n,r,e,d)}function ep(r,e,t,n,i,a){Pt=!0,cr={...Q},aa={moveCount:Vr,comboCount:Or,comboTimer:Br,lastMoveDir:{...ut}},ce.userData.rollPushedCrate=!1,al=performance.now()/1e3,_i.copy(ce.position);let s=a==="wall-climb",o=s?Q.y+1:a==="fall"||a==="void"?Q.y:e;Fr.copy(jn(s?Q.x:r,o,s?Q.z:t,kt)),fr.copy(ce.quaternion);let l=new b(i,0,-n).normalize();Kh.copy(l),da.setFromAxisAngle(l,Math.PI/2),ip=!1,Nn=Qt&&!s&&a!=="fall"&&a!=="void"?Qt:null,Nn&&(Jh.copy(Nn.position),Fr.x=_i.x+n,Fr.z=_i.z+i);let c=`${Q.x},${Q.y},${Q.z}`;Q.x=s?Q.x:r,Q.y=o,Q.z=s?Q.z:t,Vr++,au(),n===ut.x&&i===ut.z&&Br>0?Or++:Or=1,Br=.6,ut={x:n,z:i},su();let d=`${Q.x},${Q.y},${Q.z}`,u=Ye.get(d);u&&u.type==="ice"?re.playIce():re.playRoll();let m=Ye.get(c);m&&m.type==="fragile"&&vp(c),ce.userData.rollAction=a,ce.userData.targetLandingY=e}function tp(){let r=ce.userData.rollAction,e=ce.userData.targetLandingY,t=`${Q.x},${Q.y},${Q.z}`;if(r==="roll-back"){ce.quaternion.identity(),Pt=!1;return}if(r==="reverse"){Pt=!1;return}if(r==="fall"||r==="void"){if(fp()){e1();return}zt=!0,fi=0,ce.userData.fallTargetY=e,r==="fall"?re.playLeap():re.playFall();return}ns>0&&(ns--,ns===0&&Le("SPEED BOOST EXPIRED",1)),yp(Q.x,Q.y,Q.z);let n=Ye.get(t);if(n){if(n.type==="switch"&&o1(t),n.type==="teleporter"&&l1(t),n.type==="container"&&zr>0){let i=zr;ua+=i,zr=0;let a=document.getElementById("plutonium-hud-bar");a&&(a.style.display="none"),re.playCollect(),us("#00ffaa"),Le(`${i} PLUTONIUM DEPOSITED IN CONTAINER!`,2.5),dp(),Yg(n.x,n.y,n.z);let s=0;on.forEach(l=>{l.type==="plutonium"&&s++});let o=0;Ye.forEach(l=>{l.type==="container"&&o++}),s>0&&o>0&&ua>=s&&cu()}if(n.type==="danger"){re.playDamage(),ll();return}n.type==="booster"&&(ns=4,Le("SPEED BOOST ACTIVE (4 MOVES)!",1.5),re.playBooster()),n.type==="shaker"&&!n.broken&&s1(n,t)}Q.x===pt.x&&Q.y===pt.y&&Q.z===pt.z&&xp(),n&&n.type==="ice"&&!Ft&&setTimeout(()=>{!Pt&&!zt&&!Ft&&gp(ut.x,ut.z)},60)}function vp(r){let e=Ye.get(r);if(!(!e||e.broken)&&(e.broken=!0,re.playBreak(),sl(.25),us("#ff4444"),jg(e.x,e.y,e.z),e.mesh)){let t=e.mesh,n=()=>{t.scale.multiplyScalar(.7),t.scale.x>.05?requestAnimationFrame(n):(Wn.remove(t),sn(t.material))};n()}}function vi(r,e,t,n=!1,i=1){if(!r||!r.material)return;(Array.isArray(r.material)?r.material:[r.material]).forEach(s=>{let o,l,c,h;e===0?(o=!1,l=!1,c=1,h=!1):e<1?(o=!0,l=!0,c=e,h=t):(o=!0,l=!1,c=1,h=!0),s.transparent!==l&&(s.needsUpdate=!0),s.visible=o,s.transparent=l,s.opacity=c,s.depthWrite=h})}function sn(r){r&&(Array.isArray(r)?r.forEach(e=>{e&&typeof e.dispose=="function"&&e.dispose()}):typeof r.dispose=="function"&&r.dispose())}function o1(r){let e=oa.get(r);if(!e)return;let t=!cs.get(r);cs.set(r,t),re.playSwitch(),sl(.12);let n=Ye.get(r);n&&n.pillar&&n.pillar.material.emissive.set(t?"#00ff88":"#4466cc"),e.forEach(i=>{let a=Ye.get(i);if(a)if(a.type==="bridge"){if(a.active=t,t){ps(a,i),a.mesh.scale.y=.01;let s=()=>{a.mesh.scale.y+=(1-a.mesh.scale.y)*.25,a.mesh.scale.y<.98?requestAnimationFrame(s):a.mesh.scale.y=1};s()}else if(a.mesh){let s=a.mesh,o=()=>{s.scale.y*=.6,s.scale.y>.02?requestAnimationFrame(o):(Wn.remove(s),sn(s.material))};o()}}else a.type==="moving"&&a.platformInstance&&(a.platformInstance.active=t)}),Le(t?"Mechanism online":"Mechanism offline",1.2)}function l1(r){let e=Zo.get(r);if(!e)return;let t=Ye.get(e);if(!t||!t.active)return;let[n,i,a]=e.split(",").map(Number);vr=!0,re.playTeleport(),Qm(Q.x,Q.y,Q.z);let s=()=>{if(ce.scale.multiplyScalar(.7),ce.scale.x>.05)requestAnimationFrame(s);else{Q.x=n,Q.y=i,Q.z=a,ce.position.copy(jn(n,i,a,kt)),ce.quaternion.identity(),Qm(n,i,a);let o=()=>{ce.scale.lerp(new b(1,1,1),.3),ce.scale.x<.95?requestAnimationFrame(o):(ce.scale.set(1,1,1),vr=!1,yp(n,i,a),n===pt.x&&i===pt.y&&a===pt.z&&xp())};o()}};s()}function yp(r,e,t){let n=`${r},${e},${t}`,i=on.get(n);if(i&&!i.collected)if(i.collected=!0,re.playCollect(),i.type==="plutonium"){if(us("#d946ef"),i.mesh){Jm(i.mesh.position);let s=i.mesh;i.mesh.material=Vm.clone(),setTimeout(()=>kn.remove(s),200)}zr++,or=te.plutoniumTimeLimit??30,Zh?Le("PLUTONIUM COLLECTED! DEPOSIT IN CONTAINER",3):(Zh=!0,Le("deposit in container",.5));let a=document.getElementById("plutonium-hud-bar");a&&(a.style.display="block")}else{if(us("#ffcc44"),i.mesh){Jm(i.mesh.position);let a=i.mesh;i.mesh.material=km.clone(),setTimeout(()=>kn.remove(a),200)}i.type==="miniprism"?c1():up()}}function c1(){if(kt){Ur=15,re.playShrink();return}kt=!0,Ur=15,re.playShrink(),Le("MINI CUBE! SPEED + CLIMBING",2),document.getElementById("mini-hud-bar").style.display="block";let r=()=>{kt&&(ce.scale.lerp(new b(.5,.5,.5),.25),ce.scale.x>.51?requestAnimationFrame(r):ce.scale.set(.5,.5,.5))};r()}function h1(){if(qn(Q.x,Q.z).find(t=>t.y===Q.y+1)){Ur=.5,Le("TIGHT SPACE - CANNOT GROW!",1);return}kt=!1,re.playGrow(),Le("RESTORED SIZE",1.5),document.getElementById("mini-hud-bar").style.display="none";let e=()=>{kt||(ce.scale.lerp(new b(1,1,1),.25),ce.scale.x<.99?requestAnimationFrame(e):ce.scale.set(1,1,1))};e()}function xp(){let r=0,e=0;if(on.forEach(t=>{t.type==="plutonium"?e++:t.type!=="miniprism"&&!t.collected&&r++}),r===0){let t=0;if(Ye.forEach(n=>{n.type==="container"&&t++}),e>0&&t>0&&ua<e){Le(`DEPOSIT ALL PLUTONIUM FIRST! (${ua}/${e})`,2);return}cu()}}function lu(){ca&&(clearTimeout(ca),ca=null),document.getElementById("complete-overlay").classList.remove("show"),Je?Cp():(sa=(sa+1)%yi.length,tl(sa))}function cu(){Ft=!0,re.playComplete(),$g(),Qo=performance.now()/1e3;let r=Vr<=te.par?3:Vr<=te.par*1.5?2:1;document.getElementById("complete-overlay").classList.add("show"),document.getElementById("complete-text").textContent=Je?"PLAYTEST COMPLETE":`LEVEL ${sa+1} CLEAR`,document.getElementById("star1").classList.remove("earned"),document.getElementById("star2").classList.remove("earned"),document.getElementById("star3").classList.remove("earned"),r>=1&&setTimeout(()=>{document.getElementById("star1").classList.add("earned"),re.playStarEarned(0)},450),r>=2&&setTimeout(()=>{document.getElementById("star2").classList.add("earned"),re.playStarEarned(1)},900),r>=3&&setTimeout(()=>{document.getElementById("star3").classList.add("earned"),re.playStarEarned(2)},1350),ca&&clearTimeout(ca),ca=setTimeout(()=>{lu()},2500)}function ll(){re.playRespawn(),sl(.3),us("#ff3355"),qh&&(te=Dn(qh),dt(te)),Le("LEVEL RESTART",1.2)}function u1(){let n=new di;n.name="Goose Labyrinth",n.world=Math.floor(Math.random()*5);let i=[];for(let x=0;x<41;x++){i[x]=[];for(let p=0;p<41;p++)i[x][p]={visited:!1,active:!1}}let a=[],s=1,o=1;i[s][o].visited=!0,i[s][o].active=!0,a.push({x:s,z:o});let l=[{x:s,z:o}],c=new Set;for(c.add(`${s},${o}`);a.length>0;){let x=a[a.length-1],p=[];if([{dx:2,dz:0},{dx:-2,dz:0},{dx:0,dz:2},{dx:0,dz:-2}].forEach(g=>{let y=x.x+g.dx,_=x.z+g.dz;y>0&&y<40&&_>0&&_<40&&(i[y][_].visited||p.push({x:y,z:_}))}),p.length>0){let g=p[Math.floor(Math.random()*p.length)];i[g.x][g.z].visited=!0,i[g.x][g.z].active=!0,l.push({x:g.x,z:g.z}),c.add(`${g.x},${g.z}`);let y=(x.x+g.x)/2,_=(x.z+g.z)/2;i[y][_].visited=!0,i[y][_].active=!0,l.push({x:y,z:_}),c.add(`${y},${_}`),a.push(g)}else a.pop()}let h=Array.from(c).map(x=>{let[p,v]=x.split(",").map(Number);return{x:p,z:v}});for(;h.length<800;){let x=h[Math.floor(Math.random()*h.length)],p=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],v=p[Math.floor(Math.random()*p.length)],g=x.x+v.dx,y=x.z+v.dz;if(g>0&&g<40&&y>0&&y<40){let _=`${g},${y}`;c.has(_)||(c.add(_),i[g][y].active=!0,h.push({x:g,z:y}))}}let d=l[0],u=0;l.forEach(x=>{let p=Math.abs(x.x-s)+Math.abs(x.z-o);p>u&&(u=p,d=x)}),n.start={x:s,y:0,z:o},n.exit={x:d.x,y:0,z:d.z},n.par=Math.round(h.length*.5),h.forEach(x=>{let p=`${x.x},0,${x.z}`,v=x.x===s&&x.z===o,g=x.x===d.x&&x.z===d.z,y="normal";!v&&!g&&Math.random()<.22&&(y="shaker"),n.blocks.set(p,{x:x.x,y:0,z:x.z,type:y,properties:{}})});let m=[];for(let x=1;x<40;x+=2)for(let p=1;p<40;p+=2)if(i[x][p].active){let v=0;if([{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}].forEach(y=>{x+y.dx>0&&x+y.dx<41&&p+y.dz>0&&p+y.dz<41&&i[x+y.dx][p+y.dz].active&&v++}),v===1){let y=x===s&&p===o,_=x===d.x&&p===d.z;!y&&!_&&m.push({x,z:p})}}let f=Math.min(m.length,8);if(f<3){f=6;let x=h.filter(p=>!(p.x===s&&p.z===o)&&!(p.x===d.x&&p.z===d.z)).sort(()=>.5-Math.random());for(let p=0;p<f;p++)x[p]&&n.prisms.set(`${x[p].x},0,${x[p].z}`,{type:"prism"})}else{let x=m.sort(()=>.5-Math.random());for(let p=0;p<f;p++)n.prisms.set(`${x[p].x},0,${x[p].z}`,{type:"prism"})}return n}function hu(r){let e=(Math.max(1,Math.min(10,r))-1)/9,t=(i,a)=>Math.round(i+(a-i)*e),n=(i,a)=>i+(a-i)*e;return{halfSize:t(5,17),backboneLength:t(14,150),maxFloors:t(0,5),floorChance:n(.05,.4),branches:t(1,16),branchLen:t(2,6),switchGates:t(0,3),teleporters:t(0,3),movers:t(0,4),enemies:t(0,5),prisms:t(3,14),miniprisms:t(0,8),fragileChance:n(0,.3),iceChance:n(.02,.22),shakerChance:n(0,.22),dangerChance:n(0,.2),boosterChance:n(0,.08),parFactor:n(1.3,.65)}}function d1(r){let e=new Map;return r.forEach(t=>{let n=`${t.x},${t.z}`;e.has(n)||e.set(n,new Map),e.get(n).set(t.y,t.type)}),e}function m1(r,e,t,n,i,a){let s=r.get(`${i},${a}`),o=r.get(`${e},${n}`);if(!s)return null;let l=c=>s.get(c)!=="danger";return s.has(t+1)?l(t+1)&&!s.has(t+2)&&!(o&&o.has(t+1))?t+1:null:s.has(t)?l(t)&&!s.has(t+1)?t:null:s.has(t-1)&&l(t-1)&&!s.has(t)?t-1:null}function Xh(r,e){let t=d1(r),n=new Set([`${e.x},${e.y},${e.z}`]),i=[{x:e.x,y:e.y,z:e.z}],a=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],s=0;for(;i.length&&s++<2e5;){let o=i.shift();for(let{dx:l,dz:c}of a){let h=o.x+l,d=o.z+c,u=m1(t,o.x,o.y,o.z,h,d);if(u===null)continue;let m=`${h},${u},${d}`;n.has(m)||(n.add(m),i.push({x:h,y:u,z:d}))}}return n}function p1(r){let e=hu(r),t=Math.min(4,Math.floor((r-1)/2));return uu(e,`Architect \xB7 Lvl ${r}`,t)}function f1(r){let e=Math.max(1,Math.min(10,r.size||5)),t=hu(e);if(r.verticality||(t.maxFloors=0,t.floorChance=0),r.teleporters||(t.teleporters=0),r.switchGates||(t.switchGates=0),r.movers||(t.movers=0),r.ice||(t.iceChance=0),r.enemies||(t.enemies=0),r.collapse||(t.fragileChance=0,t.shakerChance=0),r.danger||(t.dangerChance=0),!r.branching){let i=r.collapse||r.danger;t.branches=i?Math.max(2,Math.round(e/3)):0,t.branchLen=Math.min(t.branchLen,3),t.miniprisms=i?Math.min(t.miniprisms,3):0}t.crates=r.crates?Math.max(1,Math.round(e/3)):0;let n=Math.min(4,Math.floor((e-1)/2));return uu(t,`Architect2 \xB7 Lvl ${e}`,n)}function g1(r){let e=(s,o,l)=>isFinite(s)?Math.max(o,Math.min(l,Math.round(s))):o,t=e(r.size||5,1,10),n=hu(t);r.pathLength!=null&&(n.backboneLength=e(r.pathLength,20,250)),r.arenaSize!=null&&(n.halfSize=e(r.arenaSize,5,20)),r.branchLen!=null&&(n.branchLen=e(r.branchLen,2,10)),r.parTightness!=null&&(n.parFactor=1.4-(e(r.parTightness,1,10)-1)/9*.8),n.moverSpeed=r.moverSpeed!=null?.6+(e(r.moverSpeed,1,10)-1)/9*1.8:1.2,r.verticality?(n.maxFloors=e(r.floors,1,8),n.floorChance=Math.max(n.floorChance,.22)):(n.maxFloors=0,n.floorChance=0),n.branches=r.branching?e(r.branches,1,30):0,n.teleporters=r.teleporters?e(r.teleporters,1,10):0,n.switchGates=r.switchGates?e(r.switchGates,1,10):0,n.movers=r.movers?e(r.movers,1,12):0,n.crates=r.crates?e(r.crates,1,12):0,n.enemies=r.enemies?e(r.enemies,1,15):0,n.prisms=r.prisms?e(r.prisms,1,30):0,n.miniprisms=r.miniprisms?e(r.miniprisms,1,20):0,n.iceChance=0,n.boosterChance=0,n.fragileChance=0,n.shakerChance=0,n.dangerChance=0,n.collapseCount=r.collapse?e(r.collapseTiles,1,30):0,n.iceCount=r.ice?e(r.iceTiles,1,30):0,n.dangerCount=r.danger?e(r.dangerTiles,1,30):0,n.boosterCount=r.boosters?e(r.boosters,1,15):0,n.secretRooms=r.secretRooms?e(r.secretRooms,1,8):0,n.iceCorridors=r.iceCorridors?e(r.iceCorridors,1,8):0,n.plutonium=r.plutonium?e(r.plutonium,1,10):0,n.plutoniumTime=r.plutoniumTime?e(r.plutoniumTime,5,180):30,!n.branches&&(n.collapseCount||n.dangerCount)&&(n.branches=Math.max(2,Math.round((n.collapseCount+n.dangerCount)/3)),n.branchLen=Math.min(n.branchLen,4));let i=e(Math.floor((t-1)/2),0,4),a=uu(n,`Architect3 \xB7 Lvl ${t}`,i);return a.buildBlocksLimit=r.buildLimit!==void 0?r.buildLimit:10,a.plutoniumTimeLimit=n.plutoniumTime,a}function uu(r,e,t){let n=new di;n.name=e,n.world=t;let i=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],a=new Map,s=(R,B,ie={})=>n.blocks.set(`${R.x},${R.y},${R.z}`,{x:R.x,y:R.y,z:R.z,type:B,properties:ie}),o=(R,B)=>Math.abs(R)<=r.halfSize&&Math.abs(B)<=r.halfSize,l=[{x:0,y:0,z:0}];a.set("0,0",0);let c=0,h=0,d=0,u=i[0],m=r.backboneLength,f=(R,B)=>i.some(ie=>o(R+ie.dx,B+ie.dz)&&!a.has(`${R+ie.dx},${B+ie.dz}`));for(;m>0;){let R=i.filter(K=>o(c+K.dx,d+K.dz)&&!a.has(`${c+K.dx},${d+K.dz}`));if(!R.length){let K=!1;for(let he=l.length-1;he>=0;he--)if(f(l[he].x,l[he].z)){c=l[he].x,h=l[he].y,d=l[he].z,u=i[Math.floor(Math.random()*4)],K=!0;break}if(!K)break;continue}let B=R.find(K=>K.dx===u.dx&&K.dz===u.dz);u=B&&Math.random()<.55?B:R[Math.floor(Math.random()*R.length)];let ie=c+u.dx,F=d+u.dz,j=h;if(r.maxFloors>0&&Math.random()<r.floorChance){let K=h+(Math.random()<.5?1:-1);K>=0&&K<=r.maxFloors&&(j=K)}a.set(`${ie},${F}`,j),l.push({x:ie,y:j,z:F}),c=ie,h=j,d=F,m--}l.forEach(R=>s(R,"normal")),n.start={...l[0]};let x=l[0],p=0;l.forEach(R=>{let B=Math.abs(R.x)+Math.abs(R.z)+R.y*2;B>p&&(p=B,x=R)}),n.exit={...x};let v=`${l[0].x},${l[0].y},${l[0].z}`,g=`${n.exit.x},${n.exit.y},${n.exit.z}`,y=[];for(let R=0;R<r.branches;R++){let B=l[1+Math.floor(Math.random()*Math.max(1,l.length-2))],ie=B.x,F=B.y,j=B.z,K=i[Math.floor(Math.random()*4)],he=1+Math.floor(Math.random()*r.branchLen);for(let ue=0;ue<he;ue++){Math.random()<.3&&(K=i[Math.floor(Math.random()*4)]);let E=ie+K.dx,M=j+K.dz;if(!o(E,M)||a.has(`${E},${M}`))break;let I=F;if(r.maxFloors>0&&Math.random()<r.floorChance*.6){let A=F+(Math.random()<.5?1:-1);A>=0&&A<=r.maxFloors&&(I=A)}a.set(`${E},${M}`,I);let k={x:E,y:I,z:M};s(k,"normal"),y.push(k),ie=E,F=I,j=M}}for(let R=0;R<r.switchGates&&l.length>9;R++){let B=5+Math.floor(Math.random()*(l.length-7)),ie=1+Math.floor(Math.random()*2),F=[];for(let he=B;he<Math.min(B+ie,l.length-1);he++){let ue=l[he],E=`${ue.x},${ue.y},${ue.z}`;n.blocks.get(E).type==="normal"&&(s(ue,"bridge"),F.push(E))}if(!F.length)continue;let j=l[Math.max(1,B-1-Math.floor(Math.random()*2))],K=`${j.x},${j.y},${j.z}`;n.blocks.get(K).type==="normal"&&(s(j,"switch"),F.forEach(he=>n.links.push({type:"switch-trigger",from:K,to:he})))}for(let R=0;R<r.teleporters;R++){let B=l[Math.floor(Math.random()*l.length)],ie=l[Math.floor(Math.random()*l.length)],F=`${B.x},${B.y},${B.z}`,j=`${ie.x},${ie.y},${ie.z}`;if(F===j||F===v||j===v||F===g||j===g)continue;let K=n.blocks.get(F),he=n.blocks.get(j);!K||!he||K.type!=="normal"||he.type!=="normal"||(K.type="teleporter",he.type="teleporter",n.links.push({type:"teleporter-link",k1:F,k2:j}))}for(let R=0;R<r.movers;R++){let B=l[2+Math.floor(Math.random()*Math.max(1,l.length-3))],ie=i[Math.floor(Math.random()*4)],F={x:B.x+ie.dx,y:B.y,z:B.z+ie.dz},j={x:B.x+2*ie.dx,y:B.y,z:B.z+2*ie.dz},K={x:B.x+3*ie.dx,y:B.y,z:B.z+3*ie.dz},he=ue=>o(ue.x,ue.z)&&!a.has(`${ue.x},${ue.z}`);he(F)&&he(j)&&he(K)&&(a.set(`${F.x},${F.z}`,F.y),a.set(`${K.x},${K.z}`,K.y),s(F,"moving",{targetX:j.x,targetY:j.y,targetZ:j.z,speed:r.moverSpeed||1.2}),s(K,"normal"),n.prisms.set(`${K.x},${K.y},${K.z}`,{type:"miniprism"}))}let _=R=>({dx:R.dz,dz:R.dx}),C=R=>o(R.x,R.z)&&!a.has(`${R.x},${R.z}`),T=0;for(let R=0;T<(r.crates||0)&&R<(r.crates||0)*40+40;R++){let B=l[2+Math.floor(Math.random()*Math.max(1,l.length-3))],ie=`${B.x},${B.y},${B.z}`;if(ie===v||ie===g)continue;let F=i[Math.floor(Math.random()*4)],j=_(F),K=Math.random()<.5?j:{dx:-j.dx,dz:-j.dz},he=B.y,ue={x:B.x+F.dx,y:he,z:B.z+F.dz},E={x:B.x+2*F.dx,y:he,z:B.z+2*F.dz},M={x:B.x+K.dx,y:he,z:B.z+K.dz},I={x:B.x+2*K.dx,y:he,z:B.z+2*K.dz};[ue,E,M,I].every(C)&&([ue,E,M,I].forEach(k=>a.set(`${k.x},${k.z}`,k.y)),s(ue,"normal"),s({x:ue.x,y:he+1,z:ue.z},"pushable"),s(E,"pressureplate"),s(M,"bridge"),s(I,"normal"),n.links.push({type:"switch-trigger",from:`${E.x},${E.y},${E.z}`,to:`${M.x},${M.y},${M.z}`}),n.prisms.set(`${I.x},${I.y},${I.z}`,{type:"miniprism"}),T++)}let P=l.filter(R=>{let B=`${R.x},${R.y},${R.z}`;return B!==v&&B!==g&&n.blocks.get(B).type==="normal"}).sort(()=>.5-Math.random()),U=Math.min(r.prisms,P.length);for(let R=0;R<U;R++){let B=P[R];n.prisms.set(`${B.x},${B.y},${B.z}`,{type:"prism"})}l.forEach(R=>{let B=`${R.x},${R.y},${R.z}`;if(B===v||B===g||n.prisms.has(B))return;let ie=n.blocks.get(B);ie.type==="normal"&&(Math.random()<r.iceChance*.5?ie.type="ice":Math.random()<r.boosterChance&&(ie.type="booster"))}),y.forEach(R=>{let B=`${R.x},${R.y},${R.z}`;if(n.prisms.has(B))return;let ie=n.blocks.get(B);if(!ie||ie.type!=="normal")return;let F=Math.random();F<r.fragileChance?ie.type="fragile":F<r.fragileChance+r.shakerChance?ie.type="shaker":F<r.fragileChance+r.shakerChance+r.dangerChance?ie.type="danger":F<r.fragileChance+r.shakerChance+r.dangerChance+r.iceChance&&(ie.type="ice")});let N=y.filter(R=>{let B=n.blocks.get(`${R.x},${R.y},${R.z}`);return B&&B.type!=="danger"}).sort(()=>.5-Math.random());for(let R=0;R<Math.min(r.miniprisms,N.length);R++){let B=N[R],ie=`${B.x},${B.y},${B.z}`;n.prisms.has(ie)||n.prisms.set(ie,{type:"miniprism"})}let O=0;for(let R=0;O<(r.secretRooms||0)&&R<(r.secretRooms||0)*40+40;R++){let B=l[2+Math.floor(Math.random()*Math.max(1,l.length-3))],ie=`${B.x},${B.y},${B.z}`;if(ie===v||ie===g)continue;let F=i[Math.floor(Math.random()*4)],j=_(F),K=Math.random()<.5?j:{dx:-j.dx,dz:-j.dz},he=B.y,ue={x:B.x+F.dx,y:he,z:B.z+F.dz},E={x:B.x+2*F.dx,y:he,z:B.z+2*F.dz},M={x:B.x+2*F.dx+K.dx,y:he,z:B.z+2*F.dz+K.dz};[ue,E,M].every(C)&&([ue,E,M].forEach(I=>a.set(`${I.x},${I.z}`,I.y)),s(ue,"normal"),s(E,"normal"),s(M,"normal"),n.prisms.set(`${E.x},${E.y},${E.z}`,{type:"miniprism"}),O++)}let W=()=>l.filter(R=>{let B=`${R.x},${R.y},${R.z}`;return B!==v&&B!==g&&!n.prisms.has(B)&&n.blocks.get(B)&&n.blocks.get(B).type==="normal"}),V=()=>y.filter(R=>{let B=`${R.x},${R.y},${R.z}`;return!n.prisms.has(B)&&n.blocks.get(B)&&n.blocks.get(B).type==="normal"}),$=(R,B,ie)=>{let F=R.sort(()=>.5-Math.random()),j=0;for(let K of F){if(j>=B)break;let he=`${K.x},${K.y},${K.z}`,ue=n.blocks.get(he);!ue||ue.type!=="normal"||n.prisms.has(he)||(ie(ue,K,he),j++)}};if(typeof r.collapseCount=="number"&&r.collapseCount>0){let R=0;$(V(),r.collapseCount,B=>{B.type=R++%2===0?"fragile":"shaker"})}if(typeof r.dangerCount=="number"&&r.dangerCount>0&&$(V(),r.dangerCount,R=>{R.type="danger"}),typeof r.iceCount=="number"&&r.iceCount>0&&$(W().concat(V()),r.iceCount,R=>{R.type="ice"}),typeof r.boosterCount=="number"&&r.boosterCount>0&&$(W(),r.boosterCount,R=>{R.type="booster"}),r.iceCorridors>0){let B=[];for(let j=1;j+3<=l.length;j++)B.push(j);B.sort(()=>.5-Math.random());let ie=new Set,F=0;for(let j of B){if(F>=r.iceCorridors)break;let K=l.slice(j,j+3),he=K[1].x-K[0].x,ue=K[1].z-K[0].z,E=!0;for(let M=0;M<K.length;M++){let I=K[M],k=`${I.x},${I.y},${I.z}`,A=M===0||I.x-K[M-1].x===he&&I.z-K[M-1].z===ue&&I.y===K[0].y,D=n.blocks.get(k);if(ie.has(k)||k===v||k===g||n.prisms.has(k)||!D||D.type!=="normal"||!A){E=!1;break}}E&&(K.forEach(M=>{let I=`${M.x},${M.y},${M.z}`;n.blocks.get(I).type="ice",ie.add(I)}),F++)}}let q=l.slice(Math.floor(l.length*.55)).filter(R=>{let B=`${R.x},${R.y},${R.z}`;return B!==g&&n.blocks.get(B).type==="normal"}).sort(()=>.5-Math.random());for(let R=0;R<Math.min(r.enemies,q.length);R++){let B=q[R];n.enemies.set(`${B.x},${B.y},${B.z}`,{})}if(r.plutonium&&r.plutonium>0){let R=l.filter(F=>{let j=`${F.x},${F.y},${F.z}`;return j!==v&&j!==g&&n.blocks.get(j).type==="normal"&&!n.prisms.has(j)}).sort(()=>.5-Math.random()),B=Math.min(r.plutonium,R.length);for(let F=0;F<B;F++){let j=R[F];n.prisms.set(`${j.x},${j.y},${j.z}`,{type:"plutonium"})}let ie=l.filter(F=>{let j=`${F.x},${F.y},${F.z}`;return j!==v&&j!==g&&n.blocks.get(j).type==="normal"&&!n.prisms.has(j)}).sort(()=>.5-Math.random());if(ie.length>0){let F=ie[0];s(F,"container")}}let J=new Map;if(n.links.forEach(R=>{R.type==="switch-trigger"&&J.set(R.to,R.from)}),J.size){let R=new Map;n.blocks.forEach((ie,F)=>{J.has(F)||R.set(F,ie)});let B=Xh(R,n.start);J.forEach((ie,F)=>{B.has(ie)||(n.links=n.links.filter(j=>!(j.type==="switch-trigger"&&j.to===F)))})}let ee=Xh(n.blocks,n.start);[...n.prisms.entries()].forEach(([R,B])=>{B.type==="prism"&&!ee.has(R)&&n.prisms.delete(R)});let me=0;for(;!ee.has(g)&&me++<40;){let R=!1;if(n.blocks.forEach(B=>{!R&&B.type==="danger"&&(B.type="normal",R=!0)}),!R)break;ee=Xh(n.blocks,n.start)}return n.par=Math.max(6,Math.round(l.length*r.parFactor+U*2)),n}function xr(){te&&(ur.push(mi(te)),ur.length>Xg&&ur.shift(),du())}function Qh(){if(!Je||ft)return;if(!ur.length){Le("NOTHING TO UNDO",1);return}let r=ur.pop(),e=Dn(r);document.getElementById("level-name-input").value=e.name,document.getElementById("world-select").value=e.world,dt(e),ot(),ln(),pu(),du(),Le(`UNDO \u2014 ${ur.length} STEP${ur.length===1?"":"S"} LEFT`,1),re.playUndo()}function du(){let r=document.getElementById("btn-undo");r&&(r.disabled=ur.length===0)}function _p(){if(Je)return;Je=!0,ur=[],du(),document.getElementById("editor-ui").style.display="block",document.getElementById("hud").style.display="none",document.getElementById("controls-hint").style.display="none",Xn.copy(ce?ce.position:new b(0,0,0)),bi=15,Mn=new Lo(50,50,52479,2241348),Mn.position.set(.5,Be-.49,.5),ht.add(Mn);let r=new ai(50,50),e=new Bt({visible:!1});hr=new He(r,e),hr.rotation.x=-Math.PI/2,hr.position.set(.5,Be-.49,.5),ht.add(hr),_e=new He(sr,new Bt({color:65484,wireframe:!0})),ht.add(_e),Lt=new He(new Xt(1,1,1),new Bt({color:65450,wireframe:!0,depthTest:!1})),Lt.visible=!1,ht.add(Lt),It=new Wt,ht.add(It),te||(te=new di,bp(te)),dt(te),ot(),cl(),document.getElementById("btn-toggle-slice").textContent=bn?"Slice: ON":"Slice: OFF",document.getElementById("btn-toggle-slice").className=`editor-btn ${bn?"success":"danger"}`,pu(),ln()}function mu(){Je&&(Je=!1,ms=!1,Yt=null,ol(!1),document.getElementById("editor-ui").style.display="none",document.getElementById("hud").style.display="flex",document.getElementById("editor-tooltip").style.display="none",Mn&&(ht.remove(Mn),Mn=null),hr&&(ht.remove(hr),hr=null),_e&&(ht.remove(_e),_e=null),It&&(ht.remove(It),It=null),Lt&&(ht.remove(Lt),Lt.geometry.dispose(),Lt.material.dispose(),Lt=null),ln(),tl(sa))}function bp(r){for(let e=0;e<5;e++)for(let t=0;t<5;t++)r.blocks.set(`${e},0,${t}`,{x:e,y:0,z:t,type:"normal",properties:{}});r.start={x:0,y:0,z:0},r.exit={x:4,y:0,z:4}}function pu(){let r=document.getElementById("ruler-levels-list");if(r){r.innerHTML="";for(let e=sp;e>=ap;e--){let t=document.createElement("button");t.className=`ruler-level-btn ${e===Be?"active":""}`,t.textContent=e,t.addEventListener("click",()=>{Zt(e-Be)}),r.appendChild(t)}}}function ln(){if(!Je||ft){Ye.forEach(r=>{r.mesh&&(r.mesh.visible=!0,vi(r.mesh,1,!0)),r.pillar&&(r.pillar.visible=!0)}),on.forEach(r=>{r.mesh&&(r.mesh.visible=!0)}),$t.forEach(r=>{r.mesh.visible=!0});return}Ye.forEach(r=>{if(r.mesh)if(bn&&r.y>Be)r.mesh.visible=!1,r.pillar&&(r.pillar.visible=!1);else{r.mesh.visible=!0,r.pillar&&(r.pillar.visible=!0);let e=bn&&r.y<Be,t=r.type==="bridge"&&r.active===!1;e?(r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!1})}),vi(r.mesh,1,!0)):t?r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!0,a.transparent=!1,a.opacity=1})}):(r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!1})}),vi(r.mesh,1,!0))}}),on.forEach((r,e)=>{if(!r.mesh)return;let t=e.split(",").map(Number)[1];bn&&t>Be?r.mesh.visible=!1:(r.mesh.visible=!0,r.mesh.material.transparent=!1,r.mesh.material.opacity=1)}),hs.forEach((r,e)=>{let t=e.split(",").map(Number)[1];bn&&t>Be?r.visible=!1:(r.visible=!0,r.material.transparent=!1,r.material.opacity=1)}),$t.forEach(r=>{let e=Math.round(r.position.y);bn&&e>Be?r.mesh.visible=!1:(r.mesh.visible=!0,r.mesh.material.transparent=!1,r.mesh.material.opacity=1)})}function v1(){es=!es,re.playXrayToggle(es),ln(),vu(),Le(es?"X-RAY VIEW ON":"X-RAY VIEW OFF",1.2)}function y1(){if(!ce)return;let r=ce.position;Ct.position.set(r.x+Math.sin(Ko)*Math.cos(la)*pr,r.y+Math.sin(la)*pr,r.z+Math.cos(Ko)*Math.cos(la)*pr),Ct.lookAt(r)}function x1(){if(Je&&!ft)return;en=!en,re.playPauseToggle(en);let r=document.getElementById("pause-overlay");if(en){if(ce){let e=Ct.position.clone().sub(ce.position);pr=Math.max(3,e.length()),la=Math.asin(Uo.clamp(e.y/pr,-1,1)),Ko=Math.atan2(e.x,e.z)}_n.clear(),xi=null,r&&r.classList.add("show")}else r&&r.classList.remove("show")}function Mp(){Hr=!0,lr=ds,te=Dn(JSON.stringify(xm)),document.getElementById("level-name-input").value=te.name,document.getElementById("world-select").value=te.world,dt(te),Je&&!ft&&ot(),Le("DEMO LEVEL LOADED")}function cl(){let r=document.getElementById("custom-levels-list"),e=++eu;r.innerHTML="";let t=document.createElement("div");t.className="library-item",t.innerHTML='<span style="color:var(--gold);">\u2605 Element Showcase</span>',t.addEventListener("click",()=>{Mp(),document.getElementById("editor-library-panel").style.display="none"}),r.appendChild(t);let n={};try{n=JSON.parse(localStorage.getItem("goose_levels")||"{}")}catch{}Object.keys(n).forEach(i=>{let a=document.createElement("div");a.className="library-item",a.innerHTML='<span></span><button class="delete-btn">\xD7</button>',a.querySelector("span").textContent=i,a.querySelector("span").addEventListener("click",()=>{Hr=!0,te=Dn(n[i]),document.getElementById("level-name-input").value=te.name,document.getElementById("world-select").value=te.world,dt(te),ot(),Le("LEVEL LOADED"),document.getElementById("editor-library-panel").style.display="none"}),a.querySelector(".delete-btn").addEventListener("click",s=>{s.stopPropagation(),delete n[i],localStorage.setItem("goose_levels",JSON.stringify(n)),cl()}),r.appendChild(a)}),_1(r,e)}async function _1(r,e){let t=globalThis.gooseBundledLevels,n=t?Object.keys(t):[];if(!t)try{let i=await fetch("level/manifest.json",{cache:"no-store"});if(i.ok){let a=await i.json();Array.isArray(a)&&(n=a.map(s=>typeof s=="string"?s:s.file).filter(Boolean))}}catch{}if(!n.length)for(let i=1;i<=99;i++)try{if(!(await fetch(`level/${i}.json`,{cache:"no-store"})).ok)break;n.push(`${i}.json`)}catch{break}for(let i of n){if(e!==eu)return;let a=t?.[i];if(!t)try{let c=await fetch(`level/${i}`,{cache:"no-store"});if(!c.ok)continue;a=await c.text()}catch{continue}let s;try{s=JSON.parse(a)}catch{continue}if(e!==eu)return;let o=document.createElement("div");o.className="library-item";let l=document.createElement("span");l.style.color="var(--accent2)",l.textContent="\u{1F4C1} "+(s.name||i),o.append(l),o.querySelector("span").addEventListener("click",()=>{Hr=!0,te=Dn(a),document.getElementById("level-name-input").value=te.name,document.getElementById("world-select").value=te.world,dt(te),ot(),Le("LEVEL LOADED"),document.getElementById("editor-library-panel").style.display="none"}),r.appendChild(o)}}function ot(){if(!It)return;for(;It.children.length;){let e=It.children[0];sn(e.material),It.remove(e)}te.links.forEach(e=>{let t=65535,n,i;if(e.type==="switch-trigger"){t=65416;let[a,s,o]=e.from.split(",").map(Number),[l,c,h]=e.to.split(",").map(Number);n=new b(a,s+.5,o),i=new b(l,c+.5,h)}else if(e.type==="teleporter-link"){t=10049023;let[a,s,o]=e.k1.split(",").map(Number),[l,c,h]=e.k2.split(",").map(Number);n=new b(a,s+.5,o),i=new b(l,c+.5,h)}if(n&&i){let a=new Ke().setFromPoints([n,i]),s=new si(a,new Ga({color:t,dashSize:.3,gapSize:.15}));s.computeLineDistances(),It.add(s)}});let r=new Map;if(te.blocks.forEach(e=>{let t=e.properties&&e.properties.group;t!=null&&(r.has(t)||r.set(t,[]),r.get(t).push(e))}),r.forEach(e=>{if(e.length<2)return;let t=e.reduce((s,o)=>s+o.x,0)/e.length,n=e.reduce((s,o)=>s+o.y,0)/e.length+.5,i=e.reduce((s,o)=>s+o.z,0)/e.length,a=new b(t,n,i);e.forEach(s=>{let o=new Ke().setFromPoints([a,new b(s.x,s.y+.5,s.z)]),l=new si(o,new Ga({color:16755200,dashSize:.18,gapSize:.12,opacity:1,transparent:!1}));l.computeLineDistances(),It.add(l)})}),Yt!==null){let e=new ar(new Xt(1.12,1.12,1.12));te.blocks.forEach(t=>{if(!t.properties||t.properties.group!==Yt)return;let n=t.type==="bridge"?.4:0,i=new ir(e,new fn({color:16759603}));i.position.set(t.x,t.y+n,t.z),It.add(i)})}te.blocks.forEach((e,t)=>{if(e.type==="moving"&&e.properties.targetX!==void 0){let n=new b(e.x,e.y+.5,e.z),i=new b(e.properties.targetX,e.properties.targetY+.5,e.properties.targetZ),a=new Ke().setFromPoints([n,i]),s=new si(a,new fn({color:4500053}));It.add(s)}})}function hl(r){let e=vt.domElement.getBoundingClientRect(),t=new de((r.clientX-e.left)/e.width*2-1,-((r.clientY-e.top)/e.height)*2+1),n=new qa;n.setFromCamera(t,Ct);let i=[...Wn.children,...ui.children,...kn.children],a=n.intersectObjects(i,!1);if(a.length>0){let l=a[0],c=l.face.normal,d=l.object.position.clone().clone();return gr.includes(ye)&&d.add(c),{x:Math.round(d.x),y:Math.round(d.y),z:Math.round(d.z),hitKey:l.object.userData.key,hitType:l.object.userData.type}}let s=new un(new b(0,1,0),-(Be-.5)),o=new b;return n.ray.intersectPlane(s,o)?{x:Math.round(o.x),y:Math.round(Be),z:Math.round(o.z),hitKey:null,hitType:null}:null}function Nr(r){if(r.hitKey&&r.hitType!=="prism"&&r.hitType!=="miniprism"&&r.hitType!=="enemy")return{x:r.x,y:r.y,z:r.z};let e=null;return te.blocks.forEach(t=>{t.x===r.x&&t.z===r.z&&t.y<=r.y&&(e===null||t.y>e)&&(e=t.y)}),{x:r.x,y:e!==null?e:r.y,z:r.z}}function Si(r,e=["block","prism","enemy"]){let t=!1;if(e.includes("enemy")&&te.enemies.has(r)){te.enemies.delete(r);let n=hs.get(r);n&&(kn.remove(n),sn(n.material),n.children.forEach(i=>{i.geometry&&i.geometry.dispose(),sn(i.material)})),hs.delete(r),t=!0}if(e.includes("prism")&&te.prisms.has(r)){te.prisms.delete(r);let n=on.get(r);n&&n.mesh&&(kn.remove(n.mesh),sn(n.mesh.material)),on.delete(r),t=!0}if(e.includes("block")&&te.blocks.has(r)){let n=te.links.some(a=>a.from===r||a.to===r||a.k1===r||a.k2===r);if(te.blocks.delete(r),n)return te.links=te.links.filter(a=>a.from!==r&&a.to!==r&&a.k1!==r&&a.k2!==r),yr?Mi=!0:(dt(te),ot()),!0;let i=Ye.get(r);if(i){if(i.platformInstance){let a=$t.indexOf(i.platformInstance);a>=0&&$t.splice(a,1),i.platformInstance.dispose()}i.mesh&&(Wn.remove(i.mesh),sn(i.mesh.material),i.mesh.children.forEach(a=>{sn(a.material)})),Ye.delete(r)}t=!0,yr||ot()}return t}function ul(r,e,t,n){let i=`${r},${e},${t}`,a=te.blocks.get(i);if(a&&a.type===n)return!1;a&&Si(i,["block"]);let s={x:r,y:e,z:t,type:n,properties:{}};Yt!==null&&(s.properties.group=Yt),te.blocks.set(i,s);let o={...s,broken:!1,active:!0};if(Ye.set(i,o),n==="moving"){let l=new Ja(i,r,e,t,r,e,t,1.5,!0);$t.push(l),o.platformInstance=l}else ps(o,i);return yr||(ln(),Yt!==null&&(re.playGroupAdd(ou(Yt)),pp(),ot())),!0}function Sp(r,e,t,n){let i=`${r},${e},${t}`,a=te.prisms.get(i);if(a&&a.type===n)return!1;a&&Si(i,["prism"]),te.prisms.set(i,{type:n});let s={type:n,collected:!1};return on.set(i,s),op(i,s),ln(),!0}function Ep(r,e,t){let n=`${r},${e},${t}`;return te.enemies.has(n)?!1:(te.enemies.set(n,{}),lp(n),ln(),!0)}function wp(r){te.start={x:r.x,y:r.y,z:r.z},Q={...te.start},ce&&(ce.position.copy(jn(r.x,r.y,r.z,!1)),ce.quaternion.identity()),re.playPlace("start")}function b1(r,e){yr=!0,Mi=!1;let t=!1;for(let n=-25;n<=25;n++)for(let i=-25;i<=25;i++)ul(n,r,i,e)&&(t=!0);yr=!1,Mi?dt(te):t&&ln(),ot()}function M1(r){yr=!0,Mi=!1;let e=!1,t=[];te.blocks.forEach((n,i)=>{n.y===r&&t.push({key:i,kinds:["block"]})}),te.prisms.forEach((n,i)=>{i.split(",").map(Number)[1]===r&&t.push({key:i,kinds:["prism"]})}),te.enemies.forEach((n,i)=>{i.split(",").map(Number)[1]===r&&t.push({key:i,kinds:["enemy"]})}),t.forEach(n=>{Si(n.key,n.kinds)&&(e=!0)}),yr=!1,Mi?dt(te):e&&ln(),ot()}function Tp(){if(!pa||!Un||!yn)return;pa=!1,Lt&&(Lt.visible=!1);let r=Math.min(Un.x,yn.x),e=Math.max(Un.x,yn.x),t=Math.min(Un.z,yn.z),n=Math.max(Un.z,yn.z);xr(),yr=!0,Mi=!1;let i=!1;if(gr.includes(ye)){for(let a=r;a<=e;a++)for(let s=t;s<=n;s++)ul(a,Be,s,ye)&&(i=!0);i&&re.playPlace(ye)}else if(ye==="eraser"){let a=[];te.blocks.forEach((s,o)=>{s.y===Be&&s.x>=r&&s.x<=e&&s.z>=t&&s.z<=n&&a.push({key:o,kinds:["block"]})}),te.prisms.forEach((s,o)=>{let[l,c,h]=o.split(",").map(Number);c===Be&&l>=r&&l<=e&&h>=t&&h<=n&&a.push({key:o,kinds:["prism"]})}),te.enemies.forEach((s,o)=>{let[l,c,h]=o.split(",").map(Number);c===Be&&l>=r&&l<=e&&h>=t&&h<=n&&a.push({key:o,kinds:["enemy"]})}),a.forEach(s=>{Si(s.key,s.kinds)&&(i=!0)}),i&&re.playBreak()}yr=!1,Mi?dt(te):i&&ln(),ot(),Un=null,yn=null}function S1(r){let e=hl(r);if(e){if(st.KeyV){if(gr.includes(ye)){b1(Be,ye),re.playPlace(ye);return}else if(ye==="eraser"){M1(Be),re.playBreak();return}}if(ye==="eraser"){if(e.hitKey){let t=["block"];e.hitType==="prism"||e.hitType==="miniprism"?t=["prism"]:e.hitType==="enemy"&&(t=["enemy"]),Si(e.hitKey,t)&&re.playBreak()}return}if(ye==="linker"){if(jt===null){if(!e.hitKey)return;let a=te.blocks.get(e.hitKey);if(a&&(a.type==="switch"||a.type==="pressureplate"||a.type==="teleporter"||a.type==="moving")){jt=e.hitKey;let s=a.properties&&a.properties.group,o=s!=null;a.type==="moving"?Le(o?"OBJECT SELECTED \u2014 CLICK DESTINATION CELL":"PLATFORM SELECTED \u2014 CLICK DESTINATION CELL"):a.type==="teleporter"?Le("PORTAL SELECTED \u2014 CLICK SECOND PORTAL"):Le(o?"OBJECT SOURCE \u2014 CLICK ANY ELEMENT OF TARGET OBJECT":"SOURCE SELECTED \u2014 CLICK A BRIDGE, MOVER OR GROUPED BLOCK")}else Le("SELECT A SWITCH, PLATE, PORTAL OR MOVING PLATFORM",1.6);return}let t=te.blocks.get(jt),n=e.hitKey?te.blocks.get(e.hitKey):null,i=!1;if(t&&t.type==="moving"&&jt!==e.hitKey){let a=n?n.x:e.x,s=n?n.y:e.y,o=n?n.z:e.z,l=a-t.x,c=s-t.y,h=o-t.z;t.properties.targetX=a,t.properties.targetY=s,t.properties.targetZ=o;let d=t.properties.group,u=1;d!=null&&te.blocks.forEach((m,f)=>{m.properties&&m.properties.group===d&&m.type==="moving"&&f!==jt&&(m.properties.targetX=m.x+l,m.properties.targetY=m.y+c,m.properties.targetZ=m.z+h,u++)}),Le(u>1?`OBJECT DESTINATION SET (${u} MOVERS)`:"PLATFORM DESTINATION SET"),i=!0}else if(t&&n&&jt!==e.hitKey)if(t.type==="switch"||t.type==="pressureplate"){let a=n.properties&&n.properties.group,s=[];if((n.type==="bridge"||n.type==="moving")&&(s=[n]),a!=null){let o=[...te.blocks.values()].filter(l=>l.properties&&l.properties.group===a&&(l.type==="bridge"||l.type==="moving"));o.length>0&&(s=o)}s.length>0?(s.forEach(o=>{let l=`${o.x},${o.y},${o.z}`;te.links.some(c=>c.type==="switch-trigger"&&c.from===jt&&c.to===l)||te.links.push({type:"switch-trigger",from:jt,to:l})}),Le(s.length>1?`OBJECT TRIGGER LINKED (${s.length} ELEMENTS)`:"TRIGGER LINKED"),i=!0):Le("INVALID LINK TARGET \u2014 CLICK A BRIDGE, MOVER OR GROUPED OBJECT",1.6)}else t.type==="teleporter"&&n.type==="teleporter"?(te.links.push({type:"teleporter-link",k1:jt,k2:e.hitKey}),Le("PORTALS LINKED"),i=!0):Le("INVALID LINK TARGET",1.4);jt=null,i?(re.playLinkSuccess(),dt(te),ot()):re.playLinkCancel();return}if(gr.includes(ye))e.y===Be&&ul(e.x,e.y,e.z,ye)&&re.playPlace(ye);else if(ye==="prism"||ye==="miniprism"||ye==="plutonium"){let t=Nr(e);Sp(t.x,t.y,t.z,ye)&&re.playPlace(ye)}else if(ye==="enemy"){let t=Nr(e);Ep(t.x,t.y,t.z)&&re.playPlace("enemy")}else if(ye==="start")wp(Nr(e));else if(ye==="exit"){let t=Nr(e);te.exit={x:t.x,y:t.y,z:t.z},dt(te),re.playPlace("exit")}ot()}}function E1(r){let e=vt.domElement.getBoundingClientRect(),t=new de((r.clientX-e.left)/e.width*2-1,-((r.clientY-e.top)/e.height)*2+1),n=new qa;n.setFromCamera(t,Ct);let i=new un(new b(0,1,0),-(Be-.5)),a=new b;if(n.ray.intersectPlane(i,a)){let s=Math.round(a.x),o=Math.round(Be),l=Math.round(a.z),c=`${s},${o},${l}`;if(ye==="eraser")Si(c)&&re.playBreak();else if(gr.includes(ye))ul(s,o,l,ye)&&re.playPlace(ye);else if(ye==="prism"||ye==="miniprism"||ye==="plutonium"){let h=Nr({x:s,y:o,z:l,hitKey:null});Sp(h.x,h.y,h.z,ye)&&re.playPlace(ye)}else if(ye==="enemy"){let h=Nr({x:s,y:o,z:l,hitKey:null});Ep(h.x,h.y,h.z)&&re.playPlace("enemy")}else if(ye==="start"){let h=Nr({x:s,y:o,z:l,hitKey:null});(te.start.x!==h.x||te.start.y!==h.y||te.start.z!==h.z)&&wp(h)}else if(ye==="exit"){let h=Nr({x:s,y:o,z:l,hitKey:null});(te.exit.x!==h.x||te.exit.y!==h.y||te.exit.z!==h.z)&&(te.exit={x:h.x,y:h.y,z:h.z},dt(te),ot(),re.playPlace("exit"))}}}function fu(){ft=!0,ms=!1,Yt=null,ol(!1),lr=ds,Ap=mi(te),document.getElementById("editor-toolbox").style.display="none",document.getElementById("editor-top-bar").style.display="none",document.getElementById("editor-bottom-bar").innerHTML=`
    <span style="letter-spacing:0.1em; color:var(--green)">PLAYTESTING CUSTOM LEVEL</span>
    <button id="btn-playtest-stop" class="editor-btn danger">STOP PLAYTEST</button>
  `,document.getElementById("editor-instructions").style.display="none",document.getElementById("editor-height-ruler").style.display="none",Mn&&(Mn.visible=!1),_e&&(_e.visible=!1),It&&(It.visible=!1),dt(te),document.getElementById("btn-playtest-stop").addEventListener("click",Cp),re.playPlaytestEnter()}function Cp(){ft=!1,te=Dn(Ap),document.getElementById("editor-toolbox").style.display="flex",document.getElementById("editor-top-bar").style.display="flex",document.getElementById("editor-bottom-bar").innerHTML=`
    <div style="display:flex; align-items:center; gap:12px;">
      <span>EDITING HEIGHT (Y):</span>
      <button id="btn-height-down" class="height-btn">\u25BC</button>
      <span id="height-display" style="font-size:16px; font-weight:bold; color:var(--accent2); width:20px; text-align:center;">${Be}</span>
      <button id="btn-height-up" class="height-btn">\u25B2</button>
      <span style="opacity:0.5; font-size:11px; margin-left:10px;">(Scroll to change)</span>
    </div>
    <div style="display:flex; gap:10px;">
      <button id="btn-playtest" class="editor-btn success">PLAYTEST</button>
      <button id="btn-editor-exit" class="editor-btn">EXIT</button>
    </div>
  `,document.getElementById("editor-instructions").style.display="flex",document.getElementById("editor-height-ruler").style.display="flex",Mn&&(Mn.visible=!0),_e&&(_e.visible=!0),It&&(It.visible=!0),document.getElementById("btn-height-down").addEventListener("click",()=>Zt(-1)),document.getElementById("btn-height-up").addEventListener("click",()=>Zt(1)),document.getElementById("btn-playtest").addEventListener("click",fu),document.getElementById("btn-editor-exit").addEventListener("click",mu),dt(te),ot(),re.playPlaytestExit()}function Zt(r){let e=Be;Be=Math.max(ap,Math.min(sp,Be+r)),Be!==e&&re.playHeightChange(r>0),document.getElementById("height-display").textContent=Be,Mn&&Mn.position.set(.5,Be-.49,.5),hr&&hr.position.set(.5,Be-.49,.5),pu(),ln()}async function w1(){if(globalThis.gooseBundledLevels)return Object.values(globalThis.gooseBundledLevels);let r=[];for(let e=1;e<=200;e++){let t;try{t=await fetch(`level/${e}.json`,{cache:"no-cache"})}catch{break}if(!t.ok)break;let n;try{n=await t.text()}catch{break}let i;try{i=JSON.parse(n)}catch{break}if(!i||!Array.isArray(i.blocks)||!i.start||!i.exit)break;r.push(n)}return r}function tl(r){if(Hr=!1,lr=ds,!yi.length)return;let e=yi.length,t=(r%e+e)%e,n=Dn(yi[t]);dt(n)}function dr(r,e){if(!(Ft||Je&&!ft)){if(Pt&&i1()&&r===-ut.x&&e===-ut.z){a1();return}gp(r,e)}}function Rp(){return(!Je||ft)&&!en}function gu(){let r=document.getElementById("level-name-input").value.trim();r&&(te.name=r),te.world=Number(document.getElementById("world-select").value);let e=document.getElementById("level-build-limit-input").valueAsNumber;te.buildBlocksLimit=Number.isFinite(e)?Math.min(99,Math.max(0,Math.trunc(e))):10}function $o(r){nl.forEach(e=>e.classList.toggle("active",e.dataset.tool===r)),ye=r,jt=null,re.playToolSelect()}function rl(r,e,t,n,i){let a=qn(n,i),s=qn(r,t).find(h=>h.y===e+1),o=a.find(h=>h.y===e+1),l=a.find(h=>h.y===e),c=a.find(h=>h.y===e-1);return o&&o.type!=="pushable"?!a.find(h=>h.y===e+2)&&!s?e+1:null:l&&l.type!=="pushable"?a.find(h=>h.y===e+1)?null:e:c&&c.type!=="pushable"?a.find(h=>h.y===e)?null:e-1:null}function T1(r){let e=r.grid.x,t=r.grid.y,n=r.grid.z,i=Q.x,a=Q.z;if(e===i&&n===a)return null;let s=new Set;s.add(`${e},${t},${n}`);let o=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],l=[];for(let{dx:h,dz:d}of o){let u=e+h,m=n+d,f=rl(e,t,n,u,m);if(f===null)continue;let x=`${u},${f},${m}`;s.has(x)||(s.add(x),l.push({x:u,y:f,z:m,first:{dx:h,dz:d}}))}let c=0;for(;l.length>0&&c++<3e3;){let{x:h,y:d,z:u,first:m}=l.shift();if(h===i&&u===a)return m;for(let{dx:f,dz:x}of o){let p=h+f,v=u+x,g=rl(h,d,u,p,v);if(g===null)continue;let y=`${p},${g},${v}`;s.has(y)||(s.add(y),l.push({x:p,y:g,z:v,first:m}))}}return null}function A1(){let r=Q.x,e=Q.y,t=Q.z,n=new Set;n.add(`${r},${e},${t}`);let i=[{x:r,y:e,z:t,dist:0}],a=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],s={x:pt.x,y:pt.y,z:pt.z,dist:0};for(;i.length>0;){let{x:o,y:l,z:c,dist:h}=i.shift();!(o===pt.x&&c===pt.z||o===r&&c===t)&&h>s.dist&&(s={x:o,y:l,z:c,dist:h});for(let{dx:u,dz:m}of a){let f=o+u,x=c+m,p=rl(o,l,c,f,x);if(p===null)continue;let v=`${f},${p},${x}`;n.has(v)||(n.add(v),i.push({x:f,y:p,z:x,dist:h+1}))}}return`${s.x},${s.y},${s.z}`}function C1(){if(Ft||ma.length===0)return;let r=!0;for(let e of ma){let t=e.grid.x,n=e.grid.y,i=e.grid.z,a=[{x:t+1,y:n+1,z:i},{x:t-1,y:n+1,z:i},{x:t,y:n+1,z:i+1},{x:t,y:n+1,z:i-1}],s=0;for(let o of a){let l=Ye.get(`${o.x},${o.y},${o.z}`);l&&l.type==="pushable"&&s++}if(s<4){r=!1;break}}r&&cu()}function R1(r,e,t){let n=r.grid.x+e,i=r.grid.z+t,a=rl(r.grid.x,r.grid.y,r.grid.z,n,i);if(a===null)return;r.isRolling=!0,r.animStartTime=performance.now()/1e3,r.animStartPos.copy(r.cube.position),r.animEndPos.copy(jn(n,a,i,!1)),r.animStartQuat.copy(r.cube.quaternion);let s=new b(t,0,-e).normalize();r.animDeltaQuat.setFromAxisAngle(s,Math.PI/2),r.grid.x=n,r.grid.y=a,r.grid.z=i,re.playEnemyRoll()}function np(r){if(ha)return;lr--;let e=lr<=0;e?(lr=ds,re.playGameOver()):re.playDamage(),Ip(),ll(),ha=!0,ss=Wg;let t=r?e?`${r.toUpperCase()}! GAME OVER!`:`${r.toUpperCase()}! LIFE LOST \u2014 ${lr} LEFT`:e?"GAME OVER!":`LIFE LOST \u2014 ${lr} LEFT`;Le(t,e?2.2:1.5)}function Ip(){let r=document.getElementById("lives-display");if(!r)return;let e="";for(let t=0;t<ds;t++)e+=`<span class="life-heart${t<lr?" active":""}">\u2665</span>`;r.innerHTML=e}function vu(){if(Je&&!ft){Ye.forEach(r=>{if(r.mesh&&!r.playerPlaced){let e=r.type==="bridge"&&r.active===!1;bn&&r.y<Be?(r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!1})}),vi(r.mesh,1,!0)):e?r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!0,a.transparent=!1,a.opacity=1})}):(r.mesh.traverse(n=>{n.isMesh&&n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(a=>{a.wireframe=!1})}),vi(r.mesh,1,!0))}}),$t.forEach(r=>{if(r.mesh){let e=r.mesh.material;r.mesh.visible=!0,e.transparent!==!1&&(e.needsUpdate=!0),e.transparent=!1,e.opacity=1}});return}if(ce){if(es){Ye.forEach(r=>{r.mesh&&(vi(r.mesh,.5,!1),r.mesh.traverse(e=>{e!==r.mesh&&e.material&&!e.isLineSegments&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n.transparent||(n.needsUpdate=!0),n.visible=!0,n.transparent=!0,n.opacity=.5,n.depthWrite=!1})}))}),$t.forEach(r=>{if(!r.mesh)return;let e=r.mesh.material;r.mesh.visible=!0,e.transparent||(e.needsUpdate=!0),e.transparent=!0,e.opacity=.5,e.depthWrite=!1});return}Ye.forEach(r=>{r.mesh&&(vi(r.mesh,1,!0),r.mesh.traverse(e=>{e!==r.mesh&&e.material&&!e.isLineSegments&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n.transparent!==!1&&(n.needsUpdate=!0),n.visible=!0,n.transparent=!1,n.opacity=1,n.depthWrite=!0})}))}),$t.forEach(r=>{if(!r.mesh)return;let e=r.mesh.material;r.mesh.visible=!0,e.transparent!==!1&&(e.needsUpdate=!0),e.transparent=!1,e.opacity=1,e.depthWrite=!0})}}function Lp(r){requestAnimationFrame(Lp);let e=r/1e3,t=Math.min(I1.getDelta(),.1);if(tu++,tu%6===0&&vu(),Rt){let i=!(Je&&!ft);if(Rt.visible=i,i)if(Rt.position.copy(Ct.position),Ft&&Qo>0){let a=e-Qo;Rt.rotation.y+=t*.45,Rt.rotation.x+=t*.15;let s=1+Math.pow(a*12,2.2);Rt.scale.setScalar(s),Ka.uTime.value=e*10}else{Rt.rotation.y+=t*.01,Rt.rotation.x+=t*.004;let a=1+Math.sin(e*.18)*.14;Rt.scale.setScalar(a);let s=!1;if(zr>0&&!en){let o=te.plutoniumTimeLimit??30;or<=o*.1&&(s=!0)}s?Ka.uTime.value=e*25+(Math.random()<.5?5:0):Ka.uTime.value=e}}if(en&&(!Je||ft)){y1(),vt.render(ht,Ct);return}if(!Je||ft){if(Ft||(Jo+=t,rp+=t),zr>0&&!Ft&&!en)if(or-=t,or<=0){or=0,zr=0;let o=document.getElementById("plutonium-hud-bar");o&&(o.style.display="none"),np("plutonium exploded")}else{let o=te.plutoniumTimeLimit??30;or<=o*.1?(Go-=t,Go<=0&&(re.playPlutoniumWarning(),Go=.25)):Go=0;let l=document.getElementById("plutonium-hud-fill"),c=document.getElementById("plutonium-hud-text");if(l&&c){let h=Math.max(0,Math.min(100,or/o*100));l.style.width=h+"%",c.textContent=`PLUTONIUM: ${or.toFixed(1)}s`}}Br>0&&(Br-=t,Br<=0&&(Or=0,su())),mr&&(fp()?(Yh-=t,Yh<=0&&(mr=!1,zt=!0,fi=0,ce.userData.fallTargetY=ce.userData.targetLandingY,re.playBalanceStop(),re.playFall())):(mr=!1,zt=!0,fi=0,ce.userData.fallTargetY=ce.userData.targetLandingY,re.playBalanceStop(),re.playFall())),el(),kt&&Ur>0&&(Ur-=t,document.getElementById("mini-hud-fill").style.width=Ur/15*100+"%",Ur<=0&&h1()),Xo&&st[Xo]&&!Ft?(ts+=t*1e3,ts>=Zm&&(ts-=Zm,dr($h.x,$h.z))):(Xo=null,ts=0),$t.forEach(o=>o.update(t));let i=kt?.88*.5:.88;if(Pt||zt||vr?Qt=null:(Qt||(Qt=Jg(),Qt&&$m.set(Math.round(ce.position.x-Qt.position.x),.5+i/2,Math.round(ce.position.z-Qt.position.z))),Qt&&!Qt.active&&(Qt=null)),Qt){let o=ce.position.clone();ce.position.copy(Qt.position).add($m),pi.add(ce.position.clone().sub(o)),Q.x=Math.round(ce.position.x),Q.y=Math.round(ce.position.y-.5-i/2),Q.z=Math.round(ce.position.z)}else{let o=Qg();if(o){let l=o.position.clone().sub(o.prevPosition);ce.position.add(l),pi.add(l),Q.x=Math.round(ce.position.x),Q.y=Math.round(ce.position.y-.5-i/2),Q.z=Math.round(ce.position.z);let c=qn(Q.x,Q.z);if(!c.some(h=>h.y===Q.y)){let h=c.find(d=>d.y<Q.y);zt=!0,fi=0,ce.userData.fallTargetY=h?h.y:-10,re.playFall()}}}if(Pt){let o=e-al,l=kt?.08:.13;ns>0&&(l*=.5);let c=Math.min(o/l,1);c=1-Math.pow(1-c,2.5);let h=new b().lerpVectors(_i,Fr,c);h.y+=.88*.25*Math.sin(Math.PI*c),Nn&&h.add(Nn.position).sub(Jh),ce.position.copy(h);let d=fr.clone();d.slerp(new xt().multiplyQuaternions(da,fr),c),ce.quaternion.copy(d),Wh+=t,Wh>.035&&(Wh=0,Zg()),o>=l&&(ce.position.copy(Fr),Nn&&(ce.position.add(Nn.position).sub(Jh),Q.x=Math.round(ce.position.x),Q.z=Math.round(ce.position.z),Nn=null),ce.quaternion.copy(new xt().multiplyQuaternions(da,fr)),Pt=!1,pi.copy(ce.position),tp())}if(zt){fi+=14*t,ce.position.y-=fi*t;let o=kt?.88*.5:.88,l=qn(Q.x,Q.z),c=null;for(let h of l)if(!(h.y>=Q.y)&&ce.position.y<=h.y+.5+o/2){c=h;break}c?(ce.position.y=c.y+.5+o/2,zt=!1,Q.y=c.y,re.playLand(),sl(.18),hp(Q.x,Q.y,Q.z),ce.userData.rollAction="land",tp()):ce.position.y<-8&&ll()}for(let o of ma){if(o.hue=(o.hue+t*1.65)%1,o.cube.material.color.setHSL(o.hue,1,.52),o.cube.material.emissive.setHSL(o.hue,1,.38),o.isRolling){let l=e-o.animStartTime,c=.13*.72,h=Math.min(l/c,1);h=1-Math.pow(1-h,2.5);let d=new b().lerpVectors(o.animStartPos,o.animEndPos,h);d.y+=.88*.25*Math.sin(Math.PI*h),o.cube.position.copy(d);let u=o.animStartQuat.clone();u.slerp(new xt().multiplyQuaternions(o.animDeltaQuat,o.animStartQuat),h),o.cube.quaternion.copy(u),l>=c&&(o.cube.position.copy(o.animEndPos),o.cube.quaternion.copy(new xt().multiplyQuaternions(o.animDeltaQuat,o.animStartQuat)),o.isRolling=!1)}if(!o.isRolling&&!Ft&&(o.moveTimer-=t,o.moveTimer<=0)){o.moveTimer=Gg;let l=T1(o);l&&R1(o,l.dx,l.dz)}if(!ha&&!Ft&&ce){let l=Q.x===o.grid.x&&Q.y===o.grid.y&&Q.z===o.grid.z,c=ce.position.distanceTo(o.cube.position)<.88*1.05;if(l||c){np();break}}}ha&&ce&&(ss-=t,ce.visible=Math.floor(ss*9)%2===0,ss<=0&&(ha=!1,ce.visible=!0)),C1(),!Pt&&!zt&&ce?pi.lerp(ce.position,.08):ce&&pi.lerp(ce.position,.08*.6),qo.lerp(pi,.08*1.2),gi>.001?(Wo.set((Math.random()-.5)*gi,(Math.random()-.5)*gi*.5,0),gi*=.85):(Wo.set(0,0,0),gi=0),il||(kr+=(0-kr)*.12,Dr+=(0-Dr)*.12,Math.abs(kr)<.001&&(kr=0),Math.abs(Dr)<.001&&(Dr=0));let a=new b(7,8.5,8);if(kr!==0||Dr!==0){a.applyAxisAngle(new b(0,1,0),kr);let o=new b(-a.z,0,a.x).normalize();a.applyAxisAngle(o,Dr)}let s=qo.clone().add(a).add(Wo);Ct.position.lerp(s,.08*.7),Ct.lookAt(qo.clone().add(Wo)),ce&&Ho.position.lerp(new b(ce.position.x,ce.position.y-.4,ce.position.z),.1)}else{let i=document.activeElement;if(!(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT"))){let c=new b;Ct.getWorldDirection(c),c.y=0,c.normalize();let h=new b(-c.z,0,c.x);(st.KeyW||st.ArrowUp)&&Xn.addScaledVector(c,14*t),(st.KeyS||st.ArrowDown)&&Xn.addScaledVector(c,-14*t),(st.KeyA||st.ArrowLeft)&&Xn.addScaledVector(h,-14*t),(st.KeyD||st.ArrowRight)&&Xn.addScaledVector(h,14*t),st.KeyQ&&(rs-=2.2*t),st.KeyE&&(rs+=2.2*t)}let s=new b(Xn.x+Math.sin(rs)*Math.cos(os)*bi,Xn.y+Math.sin(os)*bi,Xn.z+Math.cos(rs)*Math.cos(os)*bi);Ct.position.lerp(s,.15),Ct.lookAt(Xn)}for(let i=On.length-1;i>=0;i--){let a=On[i];if(a.userData.age+=t,a.userData.age>=a.userData.life){an.remove(a),a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose(),On.splice(i,1);continue}let s=a.userData.age/a.userData.life;a.position.addScaledVector(a.userData.vel,t),a.userData.vel.y-=4*t,a.material.opacity=1-s,a.scale.setScalar(1-s*.7),a.userData.spin&&(a.rotation.x+=a.userData.spin.x*t,a.rotation.y+=a.userData.spin.y*t,a.rotation.z+=a.userData.spin.z*t)}for(let i=as.length-1;i>=0;i--){let a=as[i];if(a.userData.age+=t,a.userData.age>=a.userData.life){an.remove(a),a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose(),as.splice(i,1);continue}a.material.opacity=.45*(1-a.userData.age/a.userData.life),a.scale.setScalar(.6+.4*(1-a.userData.age/a.userData.life))}for(let i of kn.children)if(i.userData&&i.userData.baseY!==void 0)if(i.userData.isPlutonium){i.position.y=i.userData.baseY,i.rotation.y+=.075,i.rotation.x=0,i.rotation.z=0;let a=.32+.16*(Math.sin(e*6)+1)/2;i.scale.set(a,a,a);let s=(Math.sin(e*6)+1)/2;(Array.isArray(i.material)?i.material:[i.material]).forEach(l=>{l.color.setRGB(s*.5,0,s*.6),l.emissive.setRGB(s*.85,0,s*.93),l.emissiveIntensity=.5+s*2})}else i.position.y=i.userData.baseY+Math.sin(e*2.5+i.position.x*1.3)*.12,i.rotation.y+=.025,i.rotation.x+=.015;if(xn){let i=1+Math.sin(e*2.5)*.08;xn.scale.lerp(new b(i,i,i),.1),xn.rotation.z+=.012,xn.position.y=pt.y+.5+Math.sin(e*3)*.04}let n=e%.4<.2;for(let i of nu){i.rotation.y+=.015,i.rotation.x=0,i.rotation.z=0;let a=.72+.16*(Math.sin(e*6)+1)/2;i.scale.set(a,a,a),(Array.isArray(i.material)?i.material:[i.material]).forEach(o=>{n?(o.color.setRGB(.5,0,.6),o.emissive.setRGB(.85,0,.93),o.emissiveIntensity=2):(o.color.setRGB(.02,0,.02),o.emissive.setRGB(0,0,0),o.emissiveIntensity=0)})}mp(),vt.render(ht,Ct)}function ls(r){jh=r,document.getElementById("help-overlay")?.classList.toggle("open",r)}function Pp(){let r=document.getElementById("build-counter");if(!r)return;let e=te.buildBlocksLimit??10,t=Math.max(0,e-is);r.textContent=`${t} block${t!==1?"s":""}`,r.style.color=t===0?"#ff3355":"#aaa"}function P1(r){if(Pt||zt||vr||Ft)return;let e=te.buildBlocksLimit??10;if(is>=e){re.playLinkCancel(),Le("BLOCK LIMIT REACHED!",1.2);return}let t=ut.x!==0||ut.z!==0?ut.x:0,n=ut.x!==0||ut.z!==0?ut.z:-1,i=Q.x+t,a=Q.y+(r?1:0),s=Q.z+n,o=`${i},${a},${s}`;if(Ye.has(o)){re.playLinkCancel(),Le("BLOCKED!",1);return}let l={x:i,y:a,z:s,type:"normal",properties:{},active:!0,broken:!1,playerPlaced:!0};Ye.set(o,l),ps(l,o),cp(i,a,s),is++,Pp(),re.playSwitch();let c=e-is;Le(`BLOCK PLACED! (${c} LEFT)`,1)}var re,sa,yi,te,qh,Ye,on,$t,Qt,$m,oa,Zo,cs,Q,ce,pt,xn,Pt,mr,vr,zt,Ft,kt,Hr,jh,es,en,Ko,la,pr,_n,xi,Yh,ut,st,Xo,$h,ts,Zm,cr,aa,ns,Vr,is,rp,Or,Br,Jo,Ur,zr,or,ua,nu,Zh,Go,fi,pi,qo,Wo,gi,il,jo,kr,Dr,al,_i,Fr,fr,da,Kh,ip,Nn,Jh,On,as,Wh,Qo,ca,ma,hs,Gg,lr,ds,ha,ss,Wg,Je,ye,Be,Mn,hr,_e,It,bn,ap,sp,Xn,rs,os,bi,ru,Yo,ms,iu,pa,Un,yn,Lt,jt,Yt,ur,Xg,yr,Mi,Qa,eu,gr,ft,Ap,nl,tu,I1,L1,kp=Mr(()=>{Bo();Hh();_m();Mm();Gh();jm();re=new Fo,sa=0,yi=[],te=null,qh=null,Ye=new Map,on=new Map,$t=[],Qt=null,$m=new b,oa=new Map,Zo=new Map,cs=new Map,Q={x:0,y:0,z:0},ce=null,pt={x:0,y:0,z:0},xn=null,Pt=!1,mr=!1,vr=!1,zt=!1,Ft=!1,kt=!1,Hr=!1,jh=!1,es=!1,en=!1,Ko=.72,la=.675,pr=13.6,_n=new Map,xi=null,Yh=0,ut={x:0,z:0},st={},Xo=null,$h={x:0,z:0},ts=0,Zm=300,cr={x:0,y:0,z:0},aa=null,ns=0,Vr=0,is=0,rp=0,Or=0,Br=0,Jo=0,Ur=0,zr=0,or=30,ua=0,nu=[],Zh=!1,Go=0,fi=0,pi=new b(2,0,2),qo=new b(2,0,2),Wo=new b,gi=0,il=!1,jo={x:0,y:0},kr=0,Dr=0,al=0,_i=new b,Fr=new b,fr=new xt,da=new xt,Kh=new b,ip=!1,Nn=null,Jh=new b,On=[],as=[],Wh=0,Qo=0,ca=null,ma=[],hs=new Map,Gg=.38,lr=5,ds=5,ha=!1,ss=0,Wg=2.2,Je=!1,ye="normal",Be=0,Mn=null,hr=null,_e=null,It=null,bn=!1,ap=-3,sp=10,Xn=new b(0,0,0),rs=Math.PI/4,os=.8,bi=15,ru=!1,Yo={x:0,y:0},ms=!1,iu=!1,pa=!1,Un=null,yn=null,Lt=null,jt=null,Yt=null,ur=[],Xg=250,yr=!1,Mi=!1;Qa=null;eu=0;gr=["normal","fragile","ice","switch","bridge","teleporter","moving","pushable","pressureplate","danger","shaker","booster","container"];ft=!1,Ap=null;window.addEventListener("keydown",r=>{if(r.repeat)return;re.init(),st[r.code]=!0;let e=document.activeElement;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return;if(r.code==="KeyH"){ls(!jh);return}if(jh){r.code==="Escape"&&ls(!1);return}if(r.code==="KeyP"){r.preventDefault(),x1();return}if(en)return;if(r.code==="KeyE"||r.code==="KeyQ"){(!Je||ft)&&(r.preventDefault(),P1(r.code==="KeyQ"));return}if(mr){let n=!1;if(ut.x===1&&(r.code==="ArrowLeft"||r.code==="KeyA")&&(n=!0),ut.x===-1&&(r.code==="ArrowRight"||r.code==="KeyD")&&(n=!0),ut.z===1&&(r.code==="ArrowUp"||r.code==="KeyW")&&(n=!0),ut.z===-1&&(r.code==="ArrowDown"||r.code==="KeyS")&&(n=!0),n){r1();return}}if(Je&&!ft){if((r.ctrlKey||r.metaKey)&&r.code==="KeyZ"){r.preventDefault(),Qh();return}if(r.code==="KeyU"){r.preventDefault(),Qh();return}let n=r.code.match(/^Digit(\d)$/);if(n){let i=(parseInt(n[1],10)+9)%10;nl[i]&&$o(nl[i].dataset.tool);return}if(r.code==="KeyX"){$o("eraser");return}if(r.code==="KeyL"){$o("linker");return}if(r.code==="KeyO"){if(r.repeat)return;let i=0;te.blocks.forEach(a=>{a.properties&&typeof a.properties.group=="number"&&a.properties.group>i&&(i=a.properties.group)}),Yt=i+1,re.init(),re.playGroupStart(),ol(!0),pp(),ot();return}if(r.code==="Escape"){jt&&(jt=null,Le("LINK CANCELLED",1),re.playLinkCancel());return}r.code==="KeyR"&&(r.preventDefault(),Zt(1)),r.code==="KeyF"&&(r.preventDefault(),Zt(-1));return}let t={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};switch(t[r.code]&&(Xo=r.code,$h={x:t[r.code][0],z:t[r.code][1]},ts=0),r.code){case"ArrowUp":case"KeyW":r.preventDefault(),dr(0,-1);break;case"ArrowDown":case"KeyS":r.preventDefault(),dr(0,1);break;case"ArrowLeft":case"KeyA":r.preventDefault(),dr(-1,0);break;case"ArrowRight":case"KeyD":r.preventDefault(),dr(1,0);break;case"KeyR":r.preventDefault(),ll();break;case"Space":r.preventDefault(),Ft&&lu();break}});window.addEventListener("keyup",r=>{if(st[r.code]=!1,r.code==="KeyV"&&pa&&Tp(),r.code==="KeyO"&&Yt!==null){let e=ou(Yt);Yt=null,ol(!1),re.playGroupEnd(),e>0&&Le(`OBJECT GROUPED \u2014 ${e} BLOCK${e===1?"":"S"}`,1.5),ot()}});document.querySelectorAll(".ctrl-btn").forEach(r=>{r.addEventListener("pointerdown",e=>{e.preventDefault(),re.init();let t=r.dataset.dir;t==="up"?dr(0,-1):t==="down"?dr(0,1):t==="left"?dr(-1,0):t==="right"&&dr(1,0)})});vt.domElement.addEventListener("mousedown",r=>{if(!(!Je||ft))if(r.button===0){if(st.KeyV&&(gr.includes(ye)||ye==="eraser")){let e=hl(r);e&&(Un={x:e.x,y:Be,z:e.z},yn={x:e.x,y:Be,z:e.z},pa=!0);return}ye==="linker"&&jt===null||xr(),ye!=="linker"&&!st.KeyV&&(ms=!0),S1(r)}else ru=!0,iu=!1,Yo={x:r.clientX,y:r.clientY}});vt.domElement.addEventListener("mousemove",r=>{if(!(!Je||ft))if(ru){let e=r.clientX-Yo.x,t=r.clientY-Yo.y;Math.abs(e)+Math.abs(t)>2&&(iu=!0),rs-=e*.005,os=Math.max(.1,Math.min(Math.PI/2-.1,os+t*.005)),Yo={x:r.clientX,y:r.clientY}}else{let e=hl(r),t=document.getElementById("editor-tooltip");if(pa){if(_e&&(_e.visible=!1),t&&(t.style.display="none"),e){yn={x:e.x,y:Be,z:e.z};let n=Math.min(Un.x,yn.x),i=Math.max(Un.x,yn.x),a=Math.min(Un.z,yn.z),s=Math.max(Un.z,yn.z),o=i-n+1,l=s-a+1,c=(n+i)/2,h=(a+s)/2;Lt&&(Lt.position.set(c,Be,h),Lt.scale.set(o,1.05,l),Lt.material.color.setHex(ye==="eraser"?16724821:65450),Lt.visible=!0)}}else{if(Lt&&(Lt.visible=!1),e&&_e){let n=!(gr.includes(ye)&&e.y!==Be);if(ye==="eraser")_e.material.color.setHex(16724821),_e.scale.set(1,1,1),e.hitType==="bridge"?(_e.geometry=$a,_e.position.set(e.x,e.y+.4,e.z)):e.hitType==="container"?(_e.geometry=qt,_e.scale.set(.8,.8,.8),_e.position.set(e.x,e.y,e.z)):e.hitType==="plutonium"?(_e.geometry=qt,_e.scale.set(.4,.4,.4),_e.position.set(e.x,e.y+1,e.z)):e.hitType==="prism"||e.hitType==="miniprism"?(_e.geometry=Za,e.hitType==="miniprism"&&_e.scale.set(.6,.6,.6),_e.position.set(e.x,e.y+.55,e.z)):e.hitType==="enemy"?(_e.geometry=qt,_e.position.set(e.x,e.y+1,e.z)):(_e.geometry=sr,_e.position.set(e.x,e.y,e.z));else if(ye==="linker")_e.material.color.setHex(16755200),_e.scale.set(1,1,1),e.hitType==="bridge"?(_e.geometry=$a,_e.position.set(e.x,e.y+.4,e.z)):e.hitType==="container"?(_e.geometry=qt,_e.scale.set(.8,.8,.8),_e.position.set(e.x,e.y,e.z)):e.hitType==="plutonium"?(_e.geometry=qt,_e.scale.set(.4,.4,.4),_e.position.set(e.x,e.y+1,e.z)):e.hitType==="prism"||e.hitType==="miniprism"?(_e.geometry=Za,e.hitType==="miniprism"&&_e.scale.set(.6,.6,.6),_e.position.set(e.x,e.y+.55,e.z)):(_e.geometry=sr,_e.position.set(e.x,e.y,e.z));else{let i=65484;ye==="pushable"?i=9132587:ye==="pressureplate"?i=3368703:ye==="danger"?i=16724787:ye==="shaker"?i=5588036:ye==="booster"?i=16763904:ye==="container"?i=10624175:ye==="start"?i=16737792:ye==="exit"?i=65450:ye==="enemy"?i=16711782:ye==="plutonium"&&(i=14239471),Yt!==null&&gr.includes(ye)&&(i=16759603),_e.material.color.setHex(i),_e.scale.set(1,1,1);let a=e.y;ye==="bridge"?(_e.geometry=$a,a=e.y+.4):ye==="container"?(_e.geometry=qt,_e.scale.set(.8,.8,.8),a=e.y):ye==="plutonium"?(_e.geometry=qt,_e.scale.set(.4,.4,.4),a=e.y+1):ye==="prism"||ye==="miniprism"?(_e.geometry=Za,ye==="miniprism"&&_e.scale.set(.6,.6,.6),a=e.y+.55):ye==="start"||ye==="exit"||ye==="enemy"?(_e.geometry=qt,a=e.y+1):_e.geometry=sr,_e.position.set(e.x,a,e.z)}if(_e.visible=n,t&&n){let i=`${ye.toUpperCase()}`;i+=` <span class="tooltip-coord">(${e.x}, ${e.y}, ${e.z})</span>`,e.hitKey&&gr.includes(ye)&&(i+=' <span class="tooltip-stacking">Stacking</span>'),t.innerHTML=i,t.style.left=r.clientX+15+"px",t.style.top=r.clientY+15+"px",t.style.display="block"}else t&&(t.style.display="none")}else _e&&(_e.visible=!1,t&&(t.style.display="none"));ms&&E1(r)}}});window.addEventListener("mouseup",r=>{ru=!1,r.button===0&&(ms=!1,pa&&Tp())});vt.domElement.addEventListener("contextmenu",r=>{if(!Je||(r.preventDefault(),ft||iu))return;let e=hl(r);e&&e.hitKey&&Si(e.hitKey)&&re.playBreak()});window.addEventListener("wheel",r=>{!Je||ft||(r.shiftKey?Zt(r.deltaY<0?1:-1):bi=Math.max(5,Math.min(45,bi+r.deltaY*.01)))});vt.domElement.addEventListener("mousedown",r=>{Rp()&&(r.button===1?(r.preventDefault(),re.init(),v1()):r.button===0&&(il=!0,jo={x:r.clientX,y:r.clientY}))});window.addEventListener("mousemove",r=>{if(!il)return;let e=r.clientX-jo.x,t=r.clientY-jo.y;jo={x:r.clientX,y:r.clientY},kr=Uo.clamp(kr-e*.005,-.6,.6),Dr=Uo.clamp(Dr+t*.004,-.3,.45)});window.addEventListener("mouseup",r=>{r.button===0&&(il=!1)});vt.domElement.addEventListener("auxclick",r=>{r.button===1&&Rp()&&r.preventDefault()});vt.domElement.addEventListener("pointerdown",r=>{en&&_n.set(r.pointerId,{x:r.clientX,y:r.clientY})});vt.domElement.addEventListener("pointermove",r=>{if(!en||!_n.has(r.pointerId))return;let e=_n.get(r.pointerId);if(_n.set(r.pointerId,{x:r.clientX,y:r.clientY}),_n.size>=2){let t=[..._n.values()],n=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);xi!=null&&n>0&&(pr=Math.max(3,Math.min(45,pr*(xi/n)))),xi=n}else Ko-=(r.clientX-e.x)*.008,la=Math.max(.05,Math.min(1.5,la+(r.clientY-e.y)*.008))});window.addEventListener("pointerup",r=>{_n.delete(r.pointerId),_n.size<2&&(xi=null)});window.addEventListener("pointercancel",r=>{_n.delete(r.pointerId),_n.size<2&&(xi=null)});window.addEventListener("wheel",r=>{en&&(r.preventDefault(),pr=Math.max(3,Math.min(45,pr*(r.deltaY>0?1.08:.92))))},{passive:!1});document.getElementById("btn-play-load").addEventListener("click",()=>{re.init(),re.playClick(),cl(),document.getElementById("editor-library-panel").style.display="flex"});document.getElementById("btn-editor-toggle").addEventListener("click",()=>{re.init(),re.playClick(),Je?mu():_p()});document.getElementById("btn-studio").addEventListener("click",()=>{try{gu();let r=mi(te);GoosePuzzle.validate(JSON.parse(r)),location.protocol==="file:"?location.href="studio.html#import="+encodeURIComponent(r):(sessionStorage.setItem("goose-transfer",r),location.href="studio.html#import")}catch(r){alert(r.message)}});nl=Array.from(document.querySelectorAll(".tool-btn"));nl.forEach((r,e)=>{e<10&&(r.title+=` [${(e+1)%10}]`),r.addEventListener("click",()=>$o(r.dataset.tool))});document.getElementById("btn-height-down").addEventListener("click",()=>Zt(-1));document.getElementById("btn-height-up").addEventListener("click",()=>Zt(1));document.getElementById("ruler-up").addEventListener("click",()=>Zt(1));document.getElementById("ruler-down").addEventListener("click",()=>Zt(-1));document.getElementById("btn-toggle-slice").addEventListener("click",()=>{re.init(),bn=!bn,re.playSwitch(),document.getElementById("btn-toggle-slice").textContent=bn?"Slice: ON":"Slice: OFF",document.getElementById("btn-toggle-slice").className=`editor-btn ${bn?"success":"danger"}`,ln()});document.getElementById("btn-playtest").addEventListener("click",fu);document.getElementById("btn-editor-exit").addEventListener("click",mu);document.getElementById("btn-undo").addEventListener("click",()=>{re.init(),Qh()});document.getElementById("btn-demo-level").addEventListener("click",()=>{re.init(),confirm("Load the '\u2605 Element Showcase' demo level? This will overwrite your current design.")&&(xr(),Mp(),Zt(-Be))});{let r=document.getElementById("ai-generator-select"),e=document.getElementById("architect-difficulty"),t=()=>{e.style.display=r.value==="aipro"?"":"none"};r.addEventListener("change",t),t(),document.getElementById("btn-ai-run").addEventListener("click",()=>{re.playClick();let i={aigen:"btn-ai-generate",aipro:"btn-ai-architect",aipro2:"btn-ai-architect2",aipro3:"btn-ai-architect3"}[r.value];i&&document.getElementById(i).click()})}document.getElementById("btn-ai-generate").addEventListener("click",()=>{if(re.init(),confirm("Generate a complex 3D AI Labyrinth? This will overwrite your current design.")){xr();let r=u1();te=r,document.getElementById("level-name-input").value=r.name,document.getElementById("world-select").value=r.world,Zt(-Be),dt(r),ot(),Le("AI LABYRINTH GENERATED"),re.playAIGenerate()}});document.getElementById("btn-ai-architect").addEventListener("click",()=>{re.init();let r=parseInt(document.getElementById("architect-difficulty").value,10)||5;if(confirm(`Generate a difficulty-${r} Architect level? This will overwrite your current design.`)){xr();let e=p1(r);te=e,document.getElementById("level-name-input").value=e.name,document.getElementById("world-select").value=e.world,Zt(-Be),dt(e),ot(),Le(`ARCHITECT LEVEL \u2014 DIFFICULTY ${r}`),re.playAIGenerate()}});document.getElementById("btn-ai-architect2").addEventListener("click",()=>{re.init(),document.getElementById("ai-pro2-modal").style.display="flex"});document.getElementById("btn-ai-pro2-close").addEventListener("click",()=>{document.getElementById("ai-pro2-modal").style.display="none"});{let r=document.getElementById("ai2-size");r.addEventListener("input",()=>{document.getElementById("ai2-size-val").textContent=r.value})}document.getElementById("btn-ai-pro2-generate").addEventListener("click",()=>{re.init();let r=n=>document.getElementById(n).checked,e={size:parseInt(document.getElementById("ai2-size").value,10)||5,verticality:r("ai2-verticality"),branching:r("ai2-branching"),teleporters:r("ai2-teleporters"),switchGates:r("ai2-switchGates"),movers:r("ai2-movers"),crates:r("ai2-crates"),collapse:r("ai2-collapse"),ice:r("ai2-ice"),danger:r("ai2-danger"),enemies:r("ai2-enemies")};xr();let t=f1(e);te=t,document.getElementById("level-name-input").value=t.name,document.getElementById("world-select").value=t.world,Zt(-Be),dt(t),ot(),document.getElementById("ai-pro2-modal").style.display="none",Le(`AI PRO2 \u2014 ${t.name}`),re.playAIGenerate()});document.getElementById("btn-ai-architect3").addEventListener("click",()=>{re.init(),document.getElementById("ai-pro3-modal").style.display="flex"});document.getElementById("btn-ai-pro3-close").addEventListener("click",()=>{document.getElementById("ai-pro3-modal").style.display="none"});{let r=document.getElementById("ai3-size");r.addEventListener("input",()=>{document.getElementById("ai3-size-val").textContent=r.value}),document.querySelectorAll("#ai-pro3-modal .ai3-option input[type=checkbox]").forEach(e=>{let t=e.parentElement.querySelector(".ai3-qty");if(!t)return;let n=()=>{t.disabled=!e.checked};e.addEventListener("change",n),n()})}document.getElementById("btn-ai-pro3-generate").addEventListener("click",()=>{re.init();let r=s=>document.getElementById(s).checked,e=s=>parseInt(document.getElementById(s).value,10),t=s=>r(`ai3-${s}`)?e(`ai3-${s}-n`):!1,n=s=>r(`ai3-${s}`)?e(`ai3-${s}-n`):null,i={size:e("ai3-size")||5,verticality:r("ai3-verticality"),floors:e("ai3-verticality-n"),branching:r("ai3-branching"),branches:e("ai3-branching-n"),collapse:r("ai3-collapse"),collapseTiles:e("ai3-collapse-n"),ice:r("ai3-ice"),iceTiles:e("ai3-ice-n"),danger:r("ai3-danger"),dangerTiles:e("ai3-danger-n"),teleporters:t("teleporters"),switchGates:t("switchGates"),movers:t("movers"),crates:t("crates"),enemies:t("enemies"),boosters:t("boosters"),prisms:t("prisms"),miniprisms:t("miniprisms"),secretRooms:t("secretRooms"),iceCorridors:t("iceCorridors"),plutonium:t("plutonium"),pathLength:n("pathLength"),arenaSize:n("arenaSize"),parTightness:n("parTightness"),branchLen:n("branchLen"),moverSpeed:n("moverSpeed"),plutoniumTime:r("ai3-plutoniumTime")?e("ai3-plutoniumTime-n"):30,buildLimit:r("ai3-buildLimit")?e("ai3-buildLimit-n"):10};xr();let a=g1(i);te=a,document.getElementById("level-name-input").value=a.name,document.getElementById("world-select").value=a.world,document.getElementById("level-build-limit-input")&&(document.getElementById("level-build-limit-input").value=a.buildBlocksLimit??10),Zt(-Be),dt(a),ot(),document.getElementById("ai-pro3-modal").style.display="none",Le(`AI PRO3 \u2014 ${a.name}`),re.playAIGenerate()});document.getElementById("btn-clear-grid").addEventListener("click",()=>{confirm("Clear all blocks in this level?")&&(xr(),te.blocks.clear(),te.prisms.clear(),te.links=[],bp(te),dt(te),ot(),re.playClear())});document.getElementById("btn-save-local").addEventListener("click",()=>{re.playClick();let r=document.getElementById("level-name-input").value.trim();if(!r)return alert("Please specify level name.");gu();let e={};try{e=JSON.parse(localStorage.getItem("goose_levels")||"{}")}catch{}e[r]=mi(te),localStorage.setItem("goose_levels",JSON.stringify(e)),Le("LEVEL SAVED SUCCESSFULLY")});document.getElementById("btn-load-local").addEventListener("click",()=>{re.playClick(),cl(),document.getElementById("editor-library-panel").style.display="flex"});document.getElementById("btn-library-upload").addEventListener("click",()=>{re.playClick(),document.getElementById("import-file-input").click()});document.getElementById("btn-close-library").addEventListener("click",()=>{re.playClick(),document.getElementById("editor-library-panel").style.display="none"});document.getElementById("btn-export-level").addEventListener("click",()=>{re.playClick(),gu();let r=mi(te);document.getElementById("modal-title").textContent="EXPORT LEVEL",document.getElementById("modal-textarea").value=r,document.getElementById("modal-textarea").readOnly=!0,document.getElementById("btn-modal-load").style.display="none",document.getElementById("btn-modal-copy").style.display="block",document.getElementById("btn-modal-download").style.display="block",document.getElementById("btn-modal-upload").style.display="none",document.getElementById("export-import-modal").style.display="flex"});document.getElementById("btn-import-level").addEventListener("click",()=>{re.playClick(),document.getElementById("modal-title").textContent="IMPORT LEVEL",document.getElementById("modal-textarea").value="",document.getElementById("modal-textarea").readOnly=!1,document.getElementById("btn-modal-load").style.display="block",document.getElementById("btn-modal-copy").style.display="none",document.getElementById("btn-modal-download").style.display="none",document.getElementById("btn-modal-upload").style.display="block",document.getElementById("export-import-modal").style.display="flex"});document.getElementById("btn-modal-close").addEventListener("click",()=>{re.playClick(),document.getElementById("export-import-modal").style.display="none"});document.getElementById("btn-modal-copy").addEventListener("click",()=>{re.playClick(),document.getElementById("modal-textarea").select(),document.execCommand("copy"),Le("Copied to clipboard")});document.getElementById("btn-modal-download").addEventListener("click",()=>{re.playClick();let r=document.getElementById("modal-textarea").value,e=new Blob([r],{type:"application/json"}),t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=`${te.name.replace(/[^a-z0-9]/gi,"_").toLowerCase()}.json`,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(t),Le("File downloaded")});document.getElementById("btn-modal-upload").addEventListener("click",()=>{re.playClick(),document.getElementById("import-file-input").click()});document.getElementById("import-file-input").addEventListener("change",r=>{let e=r.target.files[0];if(!e)return;let t=new FileReader;t.onload=n=>{try{Hr=!0;let i=Dn(n.target.result);te=i,document.getElementById("level-name-input").value=i.name,document.getElementById("world-select").value=i.world,dt(i),ot(),document.getElementById("export-import-modal").style.display="none",document.getElementById("editor-library-panel").style.display="none",Le("LEVEL IMPORTED SUCCESSFULLY")}catch{alert("Invalid level JSON file.")}},t.readAsText(e)});document.getElementById("btn-modal-load").addEventListener("click",()=>{try{let r=document.getElementById("modal-textarea").value,e=Dn(r);Je&&!ft&&xr(),te=e,document.getElementById("level-name-input").value=e.name,document.getElementById("world-select").value=e.world,dt(e),ot(),document.getElementById("export-import-modal").style.display="none",Le("LEVEL IMPORTED SUCCESSFULLY")}catch{alert("Invalid level data JSON code.")}});document.getElementById("complete-overlay").addEventListener("click",()=>{Ft&&lu()});tu=0;I1=new Io;window.addEventListener("resize",()=>{Ct.aspect=window.innerWidth/window.innerHeight,Ct.updateProjectionMatrix(),vt.setSize(window.innerWidth,window.innerHeight)});L1=[{name:"Normal",swatch:"background:#2a2a38;border:1px solid #555577;",desc:"Solid ground \u2014 roll across freely."},{name:"Fragile",swatch:"background:#442222;border:1px solid #883333;",desc:"Cracks and collapses moments after you roll off it. No going back."},{name:"Ice",swatch:"background:#335566;border:1px solid #6699aa;",desc:"Slippery \u2014 you keep sliding the same direction until something stops you."},{name:"Switch",swatch:"background:#333344;border:1px solid #6677cc;",desc:"Roll onto it to toggle its linked bridges or moving platforms on/off."},{name:"Bridge",swatch:"background:#334455;border:1px solid #335577;height:10px;margin-top:10px;",desc:"A thin platform that appears or vanishes when its switch is triggered."},{name:"Portal",swatch:"background:#2a2244;border:1px solid #8855dd;",desc:"Teleports you instantly to its linked portal."},{name:"Moving",swatch:"background:#445544;border:1px solid #44aa55;",desc:"Travels between two points and carries you rigidly while you stand on it. It can also shove you out of its path."},{name:"Crate",swatch:"background:#8b5a2b;border:1px solid #ffaa44;",desc:"Push it one cell by rolling into it \u2014 if the space behind is clear."},{name:"Pressure Plate",swatch:"background:#2244aa;border:1px solid #3366ff;",desc:"A momentary switch \u2014 only active while something rests on it."},{name:"Hazard",swatch:"background:#221111;border:1px solid #ff3355;",desc:"Deadly. Touching it sends you back to the start."},{name:"Shaker",swatch:"background:#554444;border:1px solid #887777;",desc:"Trembles and crumbles away right after you step on it."},{name:"Booster",swatch:"background:#223322;border:1px solid #ffcc00;",desc:"Speed pad \u2014 your next few moves are much faster."},{name:"Start",swatch:"background:#ff6600;border-radius:50%;",desc:"Your spawn position."},{name:"Exit",swatch:"background:#00ffaa;border-radius:50%;",desc:"The goal ring \u2014 reach it (with every prism) to clear the level."},{name:"Prism",swatch:"background:#ffdd44;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);",desc:"Collect them all \u2014 usually required to finish a level."},{name:"Mini-Prism",swatch:"background:#00ccff;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:scale(0.7);",desc:"Shrinks you for a short time \u2014 climb walls and squeeze under bridges."},{name:"Plutonium",swatch:"background:#a21caf;box-shadow:0 0 8px #a21caf;border:1px solid #d946ef;border-radius:4px;transform:scale(0.8);",desc:"Purple-black pulsating small cube. Starts a countdown timer once collected."},{name:"Container",swatch:"animation: plutoniumBtnPulse 1.5s ease-in-out infinite; border:1px solid #d946ef; border-radius:4px;",desc:"Purple/black pulsating cube (same colors as Plutonium, but larger and slower rotating). Step on it to deposit your Plutonium before the timer runs out."}];(function(){let e=document.getElementById("help-elements");e&&L1.forEach(l=>{let c=document.createElement("div");c.className="help-el",c.innerHTML=`<span class="help-el-swatch" style="${l.swatch}"></span><div class="help-el-text"><div class="help-el-name">${l.name}</div><div class="help-el-desc">${l.desc}</div></div>`,e.appendChild(c)});let t=document.getElementById("help-overlay");document.getElementById("help-close")?.addEventListener("click",()=>ls(!1)),document.getElementById("help-hint")?.addEventListener("click",()=>ls(!0)),t?.addEventListener("click",l=>{l.target===t&&ls(!1)});let n=document.getElementById("fullscreen-btn"),i=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),a=()=>n?.classList.toggle("active",i());n?.addEventListener("click",()=>{re.init(),re.playClick();let l=i()?(document.exitFullscreen||document.webkitExitFullscreen)?.call(document):(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)?.call(document.documentElement);l&&typeof l.catch=="function"&&l.catch(()=>{})}),document.addEventListener("fullscreenchange",a),document.addEventListener("webkitfullscreenchange",a);let s=document.getElementById("title-splash");s&&(setTimeout(()=>s.classList.add("hide"),1e3),setTimeout(()=>{s.style.display="none"},1700));let o=document.getElementById("intro-splash");o&&(requestAnimationFrame(()=>o.classList.add("show")),setTimeout(()=>o.classList.remove("show"),1e3),setTimeout(()=>{o.style.display="none"},1900))})();document.addEventListener("click",r=>{(r.target.closest("button")||r.target.closest("select"))&&(r.target.closest("#music-ui")||re.playClick())});(async()=>{yi=await w1(),yi.length||console.warn("No /level/*.json files found \u2014 start the game from a web server.");let r=new URLSearchParams(location.search).get("studio");if(r==="edit"||r==="play")try{let e=location.hash.startsWith("#level=")?decodeURIComponent(location.hash.slice(7)):sessionStorage.getItem("goose-transfer");GoosePuzzle.validate(JSON.parse(e)),te=Dn(e),(!Number.isInteger(te.world)||!Vh[te.world])&&(te.world=0),te.name=String(te.name).slice(0,64),Hr=!0,document.getElementById("level-name-input").value=te.name,document.getElementById("world-select").value=te.world,_p();let t=new mn;te.blocks.forEach(n=>t.expandByPoint(new b(n.x,n.y,n.z))),t.getCenter(Xn),bi=Math.min(45,Math.max(12,t.getSize(new b).length()*1.65)),r==="play"&&fu()}catch(e){console.warn("Studio transfer failed",e),tl(0)}else tl(0);requestAnimationFrame(Lp),console.log(`%c\u{1F7E7} GOOSE \u2014 3D & Level Editor Ready (${yi.length} levels)`,"color:#ff6600;font-size:18px;")})()});var Dp=Hp(()=>{(()=>{let r="https://www.enzocage.de/mp3/enzo_cage_carbon/",t=[["enzo_cage_ice.mp3","Ice"],["enzo_cage_ease.mp3","Ease"],["enzo_cage_denmark.mp3","Denmark"],["enzo_cage_can_we_die.mp3","Can We Die"],["enzo_cage_akira.mp3","Akira"],["enzo_cage_vergangenheit.mp3","Vergangenheit"],["enzo_cage_berlin_dark_tower.mp3","Berlin Dark Tower"],["enzo_cage_crystal_drol.mp3","Crystal Drol"],["enzo_cage_puristic.mp3","Puristic"],["enzo_cage_on.mp3","On"],["enzo_cage_pulsefire.mp3","Pulsefire"]].map(([O,W])=>({url:r+O,title:`Enzo Cage \u2013 ${W}`})),n=document.getElementById("music-audio"),i=document.getElementById("music-toggle"),a=document.getElementById("music-panel"),s=document.getElementById("music-list"),o=document.getElementById("music-status"),l=document.getElementById("music-play"),c=document.getElementById("music-prev"),h=document.getElementById("music-next"),d=document.getElementById("music-seek"),u=document.getElementById("music-progress-fill"),m=document.getElementById("music-vol"),f=document.getElementById("music-time"),x=document.getElementById("music-icon-play"),p=document.getElementById("music-icon-pause");if(!n||!i||!a)return;let v=0,g=!1,y=!1,_=!1;n.volume=parseFloat(m.value);function C(){if(s.innerHTML="",t.forEach((O,W)=>{let V=document.createElement("button");V.type="button",V.className="music-row"+(W===v?" active":""),V.innerHTML=`<span class="music-row-num">${String(W+1).padStart(2,"0")}</span><span class="music-row-title">${O.title}</span>`,V.addEventListener("click",()=>P(W)),s.appendChild(V)}),g){let O=s.querySelector(".music-row.active");O&&O.scrollIntoView({block:"nearest"})}}function T(){x.classList.toggle("hidden",g),p.classList.toggle("hidden",!g)}function P(O){v=(O+t.length)%t.length,y=!0,C();let W=t[v];o.textContent=W.title,n.src=W.url,n.play().then(()=>{g=!0,T()}).catch(()=>{g=!1,T(),o.textContent="Tap \u25B6 to play"})}function U(){if(!y||!n.src){P(0);return}g?(n.pause(),g=!1):(n.play().catch(()=>{}),g=!0),T()}function N(O){if(isNaN(O))return"00:00";let W=Math.floor(O/60),V=Math.floor(O%60);return`${String(W).padStart(2,"0")}:${String(V).padStart(2,"0")}`}l.addEventListener("click",U),h.addEventListener("click",()=>P(v+1)),c.addEventListener("click",()=>P(v-1)),n.addEventListener("ended",()=>P(v+1)),n.addEventListener("timeupdate",()=>{if(n.duration){let O=n.currentTime/n.duration*100;d.value=O,u.style.width=O+"%",f.textContent=`${N(n.currentTime)} / ${N(n.duration)}`}}),d.addEventListener("input",O=>{n.duration&&(n.currentTime=n.duration/100*O.target.value,u.style.width=O.target.value+"%")}),m.addEventListener("input",O=>{n.volume=parseFloat(O.target.value)}),n.addEventListener("error",()=>{o.textContent="Playback error"}),i.addEventListener("click",()=>{let O=a.classList.toggle("open");i.classList.toggle("active",O)}),C()})()});globalThis.gooseBundledLevels={"1.json":'{"name":"Labyrox","world":0,"par":400,"start":[16,0,17],"exit":[18,0,17],"blocks":[[1,0,1,"normal",{}],[3,0,1,"normal",{}],[2,0,1,"normal",{}],[5,0,1,"normal",{}],[4,0,1,"normal",{}],[7,0,1,"normal",{}],[6,0,1,"normal",{}],[9,0,1,"normal",{}],[8,0,1,"normal",{}],[9,0,3,"shaker",{}],[9,0,2,"normal",{}],[11,0,3,"normal",{}],[10,0,3,"normal",{}],[11,0,1,"normal",{}],[11,0,2,"normal",{}],[13,0,1,"shaker",{}],[12,0,1,"normal",{}],[15,0,1,"normal",{}],[14,0,1,"normal",{}],[15,0,3,"normal",{}],[15,0,2,"normal",{}],[13,0,3,"normal",{}],[14,0,3,"shaker",{}],[13,0,5,"normal",{}],[13,0,4,"normal",{}],[13,0,7,"normal",{}],[13,0,6,"normal",{}],[11,0,7,"normal",{}],[12,0,7,"normal",{}],[9,0,7,"normal",{}],[10,0,7,"shaker",{}],[9,0,9,"normal",{}],[9,0,8,"shaker",{}],[11,0,9,"normal",{}],[10,0,9,"normal",{}],[13,0,9,"normal",{}],[12,0,9,"normal",{}],[13,0,11,"normal",{}],[13,0,10,"normal",{}],[15,0,11,"normal",{}],[14,0,11,"normal",{}],[15,0,13,"normal",{}],[15,0,12,"normal",{}],[13,0,13,"normal",{}],[14,0,13,"shaker",{}],[13,0,15,"normal",{}],[13,0,14,"normal",{}],[13,0,17,"normal",{}],[13,0,16,"normal",{}],[15,0,17,"normal",{}],[14,0,17,"normal",{}],[17,0,17,"normal",{}],[16,0,17,"normal",{}],[19,0,17,"normal",{}],[18,0,17,"normal",{}],[19,0,19,"normal",{}],[19,0,18,"shaker",{}],[19,0,21,"shaker",{}],[19,0,20,"normal",{}],[19,0,23,"normal",{}],[19,0,22,"normal",{}],[17,0,23,"shaker",{}],[18,0,23,"shaker",{}],[17,0,21,"shaker",{}],[17,0,22,"shaker",{}],[17,0,19,"normal",{}],[17,0,20,"shaker",{}],[15,0,19,"shaker",{}],[16,0,19,"normal",{}],[13,0,19,"normal",{}],[14,0,19,"normal",{}],[13,0,21,"normal",{}],[13,0,20,"normal",{}],[13,0,23,"normal",{}],[13,0,22,"normal",{}],[15,0,23,"normal",{}],[14,0,23,"normal",{}],[15,0,25,"shaker",{}],[15,0,24,"normal",{}],[15,0,27,"normal",{}],[15,0,26,"normal",{}],[17,0,27,"normal",{}],[16,0,27,"normal",{}],[19,0,27,"normal",{}],[18,0,27,"normal",{}],[19,0,29,"normal",{}],[19,0,28,"normal",{}],[19,0,31,"shaker",{}],[19,0,30,"shaker",{}],[19,0,33,"normal",{}],[19,0,32,"normal",{}],[21,0,33,"shaker",{}],[20,0,33,"normal",{}],[23,0,33,"normal",{}],[22,0,33,"normal",{}],[25,0,33,"normal",{}],[24,0,33,"normal",{}],[25,0,35,"normal",{}],[25,0,34,"shaker",{}],[25,0,37,"normal",{}],[25,0,36,"shaker",{}],[23,0,37,"normal",{}],[24,0,37,"shaker",{}],[23,0,35,"normal",{}],[23,0,36,"normal",{}],[21,0,35,"normal",{}],[22,0,35,"normal",{}],[21,0,37,"shaker",{}],[21,0,36,"shaker",{}],[19,0,37,"normal",{}],[20,0,37,"normal",{}],[19,0,39,"normal",{}],[19,0,38,"normal",{}],[17,0,39,"normal",{}],[18,0,39,"normal",{}],[17,0,37,"normal",{}],[17,0,38,"normal",{}],[17,0,35,"normal",{}],[17,0,36,"normal",{}],[19,0,35,"normal",{}],[18,0,35,"normal",{}],[15,0,35,"shaker",{}],[16,0,35,"shaker",{}],[15,0,33,"normal",{}],[15,0,34,"shaker",{}],[13,0,33,"normal",{}],[14,0,33,"normal",{}],[13,0,35,"shaker",{}],[13,0,34,"shaker",{}],[13,0,37,"normal",{}],[13,0,36,"normal",{}],[11,0,37,"normal",{}],[12,0,37,"normal",{}],[11,0,39,"normal",{}],[11,0,38,"normal",{}],[13,0,39,"shaker",{}],[12,0,39,"shaker",{}],[15,0,39,"shaker",{}],[14,0,39,"normal",{}],[15,0,37,"normal",{}],[15,0,38,"normal",{}],[9,0,39,"normal",{}],[10,0,39,"normal",{}],[7,0,39,"shaker",{}],[8,0,39,"normal",{}],[7,0,37,"normal",{}],[7,0,38,"shaker",{}],[7,0,35,"normal",{}],[7,0,36,"normal",{}],[5,0,35,"normal",{}],[6,0,35,"shaker",{}],[5,0,33,"normal",{}],[5,0,34,"normal",{}],[7,0,33,"normal",{}],[6,0,33,"normal",{}],[7,0,31,"normal",{}],[7,0,32,"normal",{}],[5,0,31,"normal",{}],[6,0,31,"normal",{}],[3,0,31,"normal",{}],[4,0,31,"normal",{}],[1,0,31,"normal",{}],[2,0,31,"normal",{}],[1,0,29,"shaker",{}],[1,0,30,"normal",{}],[1,0,27,"normal",{}],[1,0,28,"normal",{}],[3,0,27,"shaker",{}],[2,0,27,"shaker",{}],[3,0,29,"normal",{}],[3,0,28,"normal",{}],[5,0,29,"normal",{}],[4,0,29,"normal",{}],[5,0,27,"normal",{}],[5,0,28,"shaker",{}],[7,0,27,"normal",{}],[6,0,27,"shaker",{}],[7,0,29,"shaker",{}],[7,0,28,"normal",{}],[9,0,29,"normal",{}],[8,0,29,"normal",{}],[11,0,29,"shaker",{}],[10,0,29,"shaker",{}],[11,0,31,"shaker",{}],[11,0,30,"shaker",{}],[11,0,33,"normal",{}],[11,0,32,"normal",{}],[11,0,35,"normal",{}],[11,0,34,"normal",{}],[9,0,35,"normal",{}],[10,0,35,"normal",{}],[9,0,37,"normal",{}],[9,0,36,"normal",{}],[9,0,33,"normal",{}],[9,0,34,"shaker",{}],[9,0,31,"normal",{}],[9,0,32,"normal",{}],[13,0,31,"normal",{}],[12,0,31,"normal",{}],[13,0,29,"normal",{}],[13,0,30,"normal",{}],[15,0,29,"shaker",{}],[14,0,29,"normal",{}],[15,0,31,"normal",{}],[15,0,30,"normal",{}],[17,0,31,"normal",{}],[16,0,31,"shaker",{}],[17,0,33,"normal",{}],[17,0,32,"normal",{}],[17,0,29,"normal",{}],[17,0,30,"normal",{}],[13,0,27,"shaker",{}],[13,0,28,"normal",{}],[13,0,25,"normal",{}],[13,0,26,"normal",{}],[11,0,25,"normal",{}],[12,0,25,"shaker",{}],[9,0,25,"normal",{}],[10,0,25,"shaker",{}],[9,0,27,"normal",{}],[9,0,26,"normal",{}],[11,0,27,"normal",{}],[10,0,27,"normal",{}],[7,0,25,"shaker",{}],[8,0,25,"normal",{}],[5,0,25,"shaker",{}],[6,0,25,"normal",{}],[5,0,23,"shaker",{}],[5,0,24,"normal",{}],[5,0,21,"normal",{}],[5,0,22,"normal",{}],[3,0,21,"normal",{}],[4,0,21,"normal",{}],[1,0,21,"shaker",{}],[2,0,21,"normal",{}],[1,0,23,"shaker",{}],[1,0,22,"normal",{}],[1,0,25,"normal",{}],[1,0,24,"normal",{}],[3,0,25,"normal",{}],[2,0,25,"normal",{}],[3,0,23,"normal",{}],[3,0,24,"normal",{}],[1,0,19,"normal",{}],[1,0,20,"normal",{}],[1,0,17,"normal",{}],[1,0,18,"normal",{}],[3,0,17,"normal",{}],[2,0,17,"normal",{}],[3,0,19,"shaker",{}],[3,0,18,"normal",{}],[5,0,19,"normal",{}],[4,0,19,"normal",{}],[5,0,17,"normal",{}],[5,0,18,"shaker",{}],[5,0,15,"shaker",{}],[5,0,16,"normal",{}],[7,0,15,"normal",{}],[6,0,15,"normal",{}],[9,0,15,"normal",{}],[8,0,15,"normal",{}],[9,0,17,"normal",{}],[9,0,16,"normal",{}],[7,0,17,"normal",{}],[8,0,17,"normal",{}],[7,0,19,"normal",{}],[7,0,18,"shaker",{}],[9,0,19,"shaker",{}],[8,0,19,"normal",{}],[9,0,21,"normal",{}],[9,0,20,"normal",{}],[7,0,21,"normal",{}],[8,0,21,"normal",{}],[7,0,23,"normal",{}],[7,0,22,"normal",{}],[9,0,23,"shaker",{}],[8,0,23,"normal",{}],[11,0,23,"normal",{}],[10,0,23,"normal",{}],[11,0,21,"normal",{}],[11,0,22,"normal",{}],[11,0,19,"shaker",{}],[11,0,20,"shaker",{}],[11,0,17,"shaker",{}],[11,0,18,"normal",{}],[11,0,15,"normal",{}],[11,0,16,"normal",{}],[11,0,13,"normal",{}],[11,0,14,"normal",{}],[9,0,13,"normal",{}],[10,0,13,"shaker",{}],[9,0,11,"normal",{}],[9,0,12,"normal",{}],[7,0,11,"normal",{}],[8,0,11,"normal",{}],[7,0,9,"normal",{}],[7,0,10,"normal",{}],[5,0,9,"normal",{}],[6,0,9,"normal",{}],[3,0,9,"normal",{}],[4,0,9,"shaker",{}],[3,0,7,"normal",{}],[3,0,8,"shaker",{}],[1,0,7,"normal",{}],[2,0,7,"normal",{}],[1,0,9,"normal",{}],[1,0,8,"shaker",{}],[1,0,11,"normal",{}],[1,0,10,"normal",{}],[3,0,11,"normal",{}],[2,0,11,"shaker",{}],[3,0,13,"normal",{}],[3,0,12,"normal",{}],[5,0,13,"normal",{}],[4,0,13,"shaker",{}],[5,0,11,"normal",{}],[5,0,12,"normal",{}],[7,0,13,"shaker",{}],[6,0,13,"shaker",{}],[1,0,13,"normal",{}],[2,0,13,"shaker",{}],[1,0,15,"shaker",{}],[1,0,14,"shaker",{}],[3,0,15,"normal",{}],[2,0,15,"normal",{}],[1,0,5,"shaker",{}],[1,0,6,"shaker",{}],[1,0,3,"normal",{}],[1,0,4,"shaker",{}],[3,0,3,"normal",{}],[2,0,3,"normal",{}],[3,0,5,"normal",{}],[3,0,4,"normal",{}],[5,0,5,"normal",{}],[4,0,5,"normal",{}],[7,0,5,"shaker",{}],[6,0,5,"normal",{}],[7,0,7,"normal",{}],[7,0,6,"normal",{}],[5,0,7,"shaker",{}],[6,0,7,"normal",{}],[9,0,5,"normal",{}],[8,0,5,"normal",{}],[11,0,5,"normal",{}],[10,0,5,"normal",{}],[7,0,3,"shaker",{}],[7,0,4,"normal",{}],[5,0,3,"shaker",{}],[6,0,3,"normal",{}],[11,0,11,"normal",{}],[10,0,11,"normal",{}],[1,0,33,"normal",{}],[1,0,32,"normal",{}],[1,0,35,"normal",{}],[1,0,34,"normal",{}],[1,0,37,"normal",{}],[1,0,36,"normal",{}],[3,0,37,"normal",{}],[2,0,37,"normal",{}],[5,0,37,"shaker",{}],[4,0,37,"normal",{}],[5,0,39,"normal",{}],[5,0,38,"normal",{}],[3,0,39,"shaker",{}],[4,0,39,"normal",{}],[1,0,39,"normal",{}],[2,0,39,"normal",{}],[3,0,35,"normal",{}],[3,0,36,"normal",{}],[3,0,33,"normal",{}],[3,0,34,"normal",{}],[21,0,39,"normal",{}],[20,0,39,"normal",{}],[23,0,39,"normal",{}],[22,0,39,"shaker",{}],[25,0,39,"shaker",{}],[24,0,39,"normal",{}],[27,0,39,"normal",{}],[26,0,39,"normal",{}],[27,0,37,"normal",{}],[27,0,38,"normal",{}],[29,0,37,"normal",{}],[28,0,37,"normal",{}],[29,0,35,"shaker",{}],[29,0,36,"normal",{}],[27,0,35,"normal",{}],[28,0,35,"normal",{}],[27,0,33,"normal",{}],[27,0,34,"normal",{}],[27,0,31,"normal",{}],[27,0,32,"normal",{}],[25,0,31,"shaker",{}],[26,0,31,"shaker",{}],[25,0,29,"shaker",{}],[25,0,30,"normal",{}],[25,0,27,"normal",{}],[25,0,28,"normal",{}],[27,0,27,"normal",{}],[26,0,27,"normal",{}],[29,0,27,"normal",{}],[28,0,27,"normal",{}],[29,0,25,"normal",{}],[29,0,26,"normal",{}],[31,0,25,"shaker",{}],[30,0,25,"normal",{}],[31,0,23,"normal",{}],[31,0,24,"normal",{}],[33,0,23,"normal",{}],[32,0,23,"normal",{}],[33,0,21,"normal",{}],[33,0,22,"normal",{}],[33,0,19,"shaker",{}],[33,0,20,"normal",{}],[31,0,19,"normal",{}],[32,0,19,"normal",{}],[31,0,17,"normal",{}],[31,0,18,"normal",{}],[31,0,15,"normal",{}],[31,0,16,"normal",{}],[29,0,15,"normal",{}],[30,0,15,"normal",{}],[27,0,15,"normal",{}],[28,0,15,"shaker",{}],[27,0,13,"normal",{}],[27,0,14,"normal",{}],[29,0,13,"normal",{}],[28,0,13,"normal",{}],[29,0,11,"normal",{}],[29,0,12,"normal",{}],[29,0,9,"normal",{}],[29,0,10,"normal",{}],[27,0,9,"normal",{}],[28,0,9,"normal",{}],[27,0,7,"normal",{}],[27,0,8,"normal",{}],[29,0,7,"normal",{}],[28,0,7,"shaker",{}],[29,0,5,"shaker",{}],[29,0,6,"shaker",{}],[31,0,5,"normal",{}],[30,0,5,"normal",{}],[31,0,3,"normal",{}],[31,0,4,"shaker",{}],[33,0,3,"normal",{}],[32,0,3,"normal",{}],[33,0,5,"shaker",{}],[33,0,4,"normal",{}],[35,0,5,"normal",{}],[34,0,5,"shaker",{}],[37,0,5,"normal",{}],[36,0,5,"shaker",{}],[37,0,7,"shaker",{}],[37,0,6,"shaker",{}],[37,0,9,"shaker",{}],[37,0,8,"normal",{}],[35,0,9,"normal",{}],[36,0,9,"normal",{}],[33,0,9,"shaker",{}],[34,0,9,"normal",{}],[33,0,11,"normal",{}],[33,0,10,"normal",{}],[31,0,11,"normal",{}],[32,0,11,"normal",{}],[31,0,13,"normal",{}],[31,0,12,"shaker",{}],[33,0,13,"normal",{}],[32,0,13,"normal",{}],[35,0,13,"normal",{}],[34,0,13,"normal",{}],[35,0,15,"normal",{}],[35,0,14,"normal",{}],[33,0,15,"normal",{}],[34,0,15,"shaker",{}],[33,0,17,"normal",{}],[33,0,16,"normal",{}],[35,0,17,"normal",{}],[34,0,17,"shaker",{}],[37,0,17,"normal",{}],[36,0,17,"normal",{}],[37,0,19,"normal",{}],[37,0,18,"normal",{}],[39,0,19,"normal",{}],[38,0,19,"normal",{}],[39,0,17,"shaker",{}],[39,0,18,"normal",{}],[39,0,15,"normal",{}],[39,0,16,"shaker",{}],[39,0,13,"normal",{}],[39,0,14,"normal",{}],[39,0,11,"normal",{}],[39,0,12,"normal",{}],[37,0,11,"normal",{}],[38,0,11,"normal",{}],[37,0,13,"shaker",{}],[37,0,12,"normal",{}],[37,0,15,"normal",{}],[37,0,14,"shaker",{}],[35,0,11,"shaker",{}],[36,0,11,"normal",{}],[39,0,9,"normal",{}],[39,0,10,"normal",{}],[39,0,7,"normal",{}],[39,0,8,"normal",{}],[39,0,5,"normal",{}],[39,0,6,"normal",{}],[39,0,3,"normal",{}],[39,0,4,"normal",{}],[39,0,1,"shaker",{}],[39,0,2,"normal",{}],[37,0,1,"normal",{}],[38,0,1,"normal",{}],[35,0,1,"shaker",{}],[36,0,1,"normal",{}],[33,0,1,"normal",{}],[34,0,1,"normal",{}],[31,0,1,"normal",{}],[32,0,1,"shaker",{}],[29,0,1,"normal",{}],[30,0,1,"shaker",{}],[29,0,3,"normal",{}],[29,0,2,"normal",{}],[27,0,3,"normal",{}],[28,0,3,"normal",{}],[27,0,1,"normal",{}],[27,0,2,"shaker",{}],[25,0,1,"normal",{}],[26,0,1,"normal",{}],[23,0,1,"normal",{}],[24,0,1,"normal",{}],[23,0,3,"normal",{}],[23,0,2,"normal",{}],[21,0,3,"normal",{}],[22,0,3,"normal",{}],[21,0,5,"normal",{}],[21,0,4,"shaker",{}],[19,0,5,"normal",{}],[20,0,5,"normal",{}],[17,0,5,"shaker",{}],[18,0,5,"shaker",{}],[17,0,3,"shaker",{}],[17,0,4,"shaker",{}],[19,0,3,"normal",{}],[18,0,3,"normal",{}],[19,0,1,"normal",{}],[19,0,2,"normal",{}],[21,0,1,"shaker",{}],[20,0,1,"shaker",{}],[17,0,1,"normal",{}],[18,0,1,"normal",{}],[17,0,7,"normal",{}],[17,0,6,"shaker",{}],[17,0,9,"normal",{}],[17,0,8,"normal",{}],[15,0,9,"normal",{}],[16,0,9,"normal",{}],[15,0,7,"normal",{}],[15,0,8,"normal",{}],[15,0,5,"normal",{}],[15,0,6,"normal",{}],[17,0,11,"normal",{}],[17,0,10,"normal",{}],[19,0,11,"normal",{}],[18,0,11,"normal",{}],[19,0,9,"normal",{}],[19,0,10,"normal",{}],[19,0,7,"normal",{}],[19,0,8,"shaker",{}],[21,0,7,"normal",{}],[20,0,7,"shaker",{}],[23,0,7,"shaker",{}],[22,0,7,"normal",{}],[23,0,9,"normal",{}],[23,0,8,"shaker",{}],[23,0,11,"normal",{}],[23,0,10,"normal",{}],[21,0,11,"normal",{}],[22,0,11,"normal",{}],[21,0,9,"normal",{}],[21,0,10,"shaker",{}],[21,0,13,"shaker",{}],[21,0,12,"normal",{}],[19,0,13,"shaker",{}],[20,0,13,"normal",{}],[17,0,13,"normal",{}],[18,0,13,"normal",{}],[17,0,15,"normal",{}],[17,0,14,"normal",{}],[19,0,15,"normal",{}],[18,0,15,"normal",{}],[21,0,15,"normal",{}],[20,0,15,"shaker",{}],[23,0,15,"shaker",{}],[22,0,15,"normal",{}],[23,0,17,"normal",{}],[23,0,16,"shaker",{}],[25,0,17,"normal",{}],[24,0,17,"normal",{}],[27,0,17,"normal",{}],[26,0,17,"shaker",{}],[29,0,17,"normal",{}],[28,0,17,"normal",{}],[29,0,19,"normal",{}],[29,0,18,"shaker",{}],[27,0,19,"shaker",{}],[28,0,19,"shaker",{}],[27,0,21,"normal",{}],[27,0,20,"normal",{}],[25,0,21,"normal",{}],[26,0,21,"normal",{}],[25,0,23,"normal",{}],[25,0,22,"shaker",{}],[23,0,23,"shaker",{}],[24,0,23,"normal",{}],[23,0,25,"normal",{}],[23,0,24,"normal",{}],[23,0,27,"normal",{}],[23,0,26,"normal",{}],[23,0,29,"normal",{}],[23,0,28,"normal",{}],[23,0,31,"shaker",{}],[23,0,30,"normal",{}],[21,0,31,"shaker",{}],[22,0,31,"normal",{}],[21,0,29,"normal",{}],[21,0,30,"normal",{}],[21,0,27,"normal",{}],[21,0,28,"normal",{}],[21,0,25,"normal",{}],[21,0,26,"normal",{}],[21,0,23,"shaker",{}],[21,0,24,"shaker",{}],[21,0,21,"normal",{}],[21,0,22,"normal",{}],[21,0,19,"shaker",{}],[21,0,20,"normal",{}],[23,0,19,"normal",{}],[22,0,19,"normal",{}],[23,0,21,"normal",{}],[23,0,20,"shaker",{}],[25,0,19,"normal",{}],[24,0,19,"normal",{}],[21,0,17,"normal",{}],[21,0,18,"normal",{}],[19,0,25,"normal",{}],[20,0,25,"normal",{}],[17,0,25,"normal",{}],[18,0,25,"normal",{}],[25,0,25,"normal",{}],[24,0,25,"normal",{}],[27,0,25,"shaker",{}],[26,0,25,"shaker",{}],[27,0,23,"normal",{}],[27,0,24,"normal",{}],[29,0,23,"shaker",{}],[28,0,23,"normal",{}],[29,0,21,"shaker",{}],[29,0,22,"normal",{}],[31,0,21,"normal",{}],[30,0,21,"normal",{}],[25,0,15,"normal",{}],[25,0,16,"normal",{}],[25,0,13,"normal",{}],[25,0,14,"shaker",{}],[23,0,13,"normal",{}],[24,0,13,"normal",{}],[25,0,11,"shaker",{}],[25,0,12,"shaker",{}],[25,0,9,"normal",{}],[25,0,10,"normal",{}],[25,0,7,"normal",{}],[25,0,8,"normal",{}],[25,0,5,"normal",{}],[25,0,6,"normal",{}],[27,0,5,"shaker",{}],[26,0,5,"normal",{}],[25,0,3,"normal",{}],[25,0,4,"normal",{}],[23,0,5,"normal",{}],[24,0,5,"normal",{}],[27,0,11,"normal",{}],[26,0,11,"normal",{}],[15,0,15,"normal",{}],[16,0,15,"normal",{}],[35,0,3,"normal",{}],[35,0,2,"normal",{}],[37,0,3,"normal",{}],[36,0,3,"shaker",{}],[39,0,21,"normal",{}],[39,0,20,"normal",{}],[39,0,23,"normal",{}],[39,0,22,"normal",{}],[39,0,25,"normal",{}],[39,0,24,"normal",{}],[37,0,25,"normal",{}],[38,0,25,"normal",{}],[37,0,23,"shaker",{}],[37,0,24,"normal",{}],[35,0,23,"normal",{}],[36,0,23,"normal",{}],[35,0,21,"normal",{}],[35,0,22,"normal",{}],[35,0,19,"normal",{}],[35,0,20,"normal",{}],[37,0,21,"shaker",{}],[36,0,21,"normal",{}],[35,0,25,"shaker",{}],[35,0,24,"shaker",{}],[35,0,27,"normal",{}],[35,0,26,"normal",{}],[35,0,29,"normal",{}],[35,0,28,"normal",{}],[33,0,29,"normal",{}],[34,0,29,"normal",{}],[31,0,29,"normal",{}],[32,0,29,"shaker",{}],[31,0,31,"normal",{}],[31,0,30,"normal",{}],[33,0,31,"normal",{}],[32,0,31,"normal",{}],[33,0,33,"normal",{}],[33,0,32,"shaker",{}],[33,0,35,"normal",{}],[33,0,34,"shaker",{}],[31,0,35,"normal",{}],[32,0,35,"normal",{}],[31,0,37,"shaker",{}],[31,0,36,"normal",{}],[31,0,39,"normal",{}],[31,0,38,"normal",{}],[33,0,39,"normal",{}],[32,0,39,"normal",{}],[35,0,39,"normal",{}],[34,0,39,"normal",{}],[35,0,37,"normal",{}],[35,0,38,"shaker",{}],[37,0,37,"normal",{}],[36,0,37,"normal",{}],[39,0,37,"shaker",{}],[38,0,37,"normal",{}],[39,0,39,"normal",{}],[39,0,38,"normal",{}],[37,0,39,"normal",{}],[38,0,39,"shaker",{}],[39,0,35,"normal",{}],[39,0,36,"normal",{}],[39,0,33,"shaker",{}],[39,0,34,"normal",{}],[37,0,33,"shaker",{}],[38,0,33,"normal",{}],[37,0,35,"normal",{}],[37,0,34,"normal",{}],[35,0,35,"shaker",{}],[36,0,35,"normal",{}],[35,0,33,"shaker",{}],[35,0,34,"normal",{}],[35,0,31,"normal",{}],[35,0,32,"normal",{}],[37,0,31,"normal",{}],[36,0,31,"shaker",{}],[39,0,31,"shaker",{}],[38,0,31,"normal",{}],[39,0,29,"normal",{}],[39,0,30,"shaker",{}],[37,0,29,"normal",{}],[38,0,29,"normal",{}],[37,0,27,"shaker",{}],[37,0,28,"normal",{}],[39,0,27,"normal",{}],[38,0,27,"shaker",{}],[33,0,37,"normal",{}],[34,0,37,"normal",{}],[29,0,39,"shaker",{}],[30,0,39,"normal",{}],[31,0,33,"normal",{}],[31,0,34,"normal",{}],[29,0,33,"normal",{}],[30,0,33,"normal",{}],[29,0,31,"normal",{}],[29,0,32,"normal",{}],[29,0,29,"shaker",{}],[29,0,30,"normal",{}],[27,0,29,"normal",{}],[28,0,29,"shaker",{}],[31,0,27,"shaker",{}],[31,0,28,"normal",{}],[33,0,27,"normal",{}],[32,0,27,"normal",{}],[33,0,25,"normal",{}],[33,0,26,"normal",{}],[31,0,9,"normal",{}],[31,0,10,"normal",{}],[31,0,7,"normal",{}],[31,0,8,"normal",{}],[33,0,7,"normal",{}],[32,0,7,"normal",{}],[35,0,7,"normal",{}],[34,0,7,"normal",{}],[15,0,21,"normal",{}],[15,0,22,"normal",{}],[24,0,7,"shaker",{}],[1,0,2,"moving",{"targetX":8,"targetY":0,"targetZ":2}],[12,0,10,"moving",{"targetX":12,"targetY":0,"targetZ":24}],[22,0,20,"moving",{"targetX":22,"targetY":0,"targetZ":30}],[12,0,32,"moving",{"targetX":16,"targetY":0,"targetZ":32}],[34,0,18,"moving",{"targetX":34,"targetY":0,"targetZ":28}],[30,0,38,"moving",{"targetX":30,"targetY":0,"targetZ":34}],[26,0,6,"moving",{"targetX":26,"targetY":0,"targetZ":10}],[38,0,2,"moving",{"targetX":38,"targetY":0,"targetZ":10}],[2,0,20,"moving",{"targetX":8,"targetY":0,"targetZ":20}],[6,0,39,"moving",{"targetX":6,"targetY":0,"targetZ":36}],[12,0,4,"fragile",{}],[12,0,5,"fragile",{}],[12,0,6,"fragile",{}],[14,0,15,"fragile",{}],[32,0,21,"fragile",{}],[21,1,36,"fragile",{}],[20,0,35,"fragile",{}],[8,0,31,"fragile",{}],[11,0,28,"danger",{}],[20,0,16,"danger",{}],[20,0,6,"danger",{}],[19,0,4,"danger",{}],[30,0,10,"danger",{}],[30,0,31,"danger",{}],[36,0,36,"danger",{}],[11,1,3,"normal",{}],[11,2,3,"normal",{}],[11,1,2,"normal",{}],[11,2,2,"normal",{}],[12,1,2,"normal",{}],[11,1,1,"normal",{}],[5,1,3,"teleporter",{}],[35,1,31,"teleporter",{}],[34,1,32,"moving",{"targetX":34,"targetY":1,"targetZ":36}],[1,1,27,"moving",{"targetX":40,"targetY":1,"targetZ":27}],[0,0,1,"moving",{"targetX":0,"targetY":0,"targetZ":39}],[6,0,10,"moving",{"targetX":2,"targetY":0,"targetZ":10}],[19,1,1,"teleporter",{}],[23,1,35,"teleporter",{}],[39,1,11,"teleporter",{}],[5,1,34,"teleporter",{}],[26,1,5,"teleporter",{}],[32,1,7,"teleporter",{}],[13,1,19,"teleporter",{}],[25,1,27,"teleporter",{}],[2,1,39,"teleporter",{}],[19,1,39,"teleporter",{}],[40,0,39,"moving",{"targetX":40,"targetY":0,"targetZ":1}],[39,0,0,"moving",{"targetX":0,"targetY":0,"targetZ":0}],[1,0,40,"moving",{"targetX":39,"targetY":0,"targetZ":40}],[22,1,1,"moving",{"targetX":22,"targetY":1,"targetZ":38}],[22,0,8,"moving",{"targetX":20,"targetY":0,"targetZ":8}],[9,0,38,"bridge",{}],[36,0,7,"bridge",{}]],"prisms":[[21,0,9,"prism"],[11,0,5,"prism"],[23,0,21,"prism"],[3,0,23,"prism"],[35,0,7,"prism"],[5,0,11,"prism"],[25,0,19,"prism"],[9,0,37,"prism"],[21,0,18,"prism"],[19,0,11,"prism"],[3,0,13,"prism"],[4,1,14,"prism"],[10,0,23,"prism"],[15,0,23,"prism"],[19,0,33,"prism"],[23,0,31,"prism"],[9,0,1,"miniprism"]],"enemies":[],"links":[{"type":"teleporter-link","k1":"5,1,3","k2":"35,1,31"},{"type":"teleporter-link","k1":"23,1,35","k2":"19,1,1"},{"type":"teleporter-link","k1":"5,1,34","k2":"39,1,11"},{"type":"teleporter-link","k1":"32,1,7","k2":"26,1,5"},{"type":"teleporter-link","k1":"25,1,27","k2":"13,1,19"},{"type":"teleporter-link","k1":"19,1,39","k2":"2,1,39"}]}',"2.json":'{"name":"Goose1","world":4,"par":400,"start":[1,0,1],"exit":[39,0,39],"blocks":[[1,0,1,"normal",{}],[1,0,3,"normal",{}],[1,0,2,"shaker",{}],[3,0,3,"normal",{}],[2,0,3,"normal",{}],[5,0,3,"normal",{}],[4,0,3,"normal",{}],[7,0,3,"normal",{}],[6,0,3,"normal",{}],[7,0,5,"normal",{}],[7,0,4,"normal",{}],[5,0,5,"normal",{}],[6,0,5,"shaker",{}],[5,0,7,"normal",{}],[5,0,6,"normal",{}],[7,0,7,"normal",{}],[6,0,7,"normal",{}],[8,0,7,"normal",{}],[9,0,5,"normal",{}],[9,0,6,"normal",{}],[11,0,5,"shaker",{}],[10,0,5,"normal",{}],[11,0,7,"normal",{}],[11,0,6,"normal",{}],[11,0,9,"normal",{}],[11,0,8,"normal",{}],[13,0,9,"normal",{}],[12,0,9,"normal",{}],[15,0,9,"normal",{}],[14,0,9,"normal",{}],[17,0,9,"normal",{}],[16,0,9,"shaker",{}],[17,0,7,"normal",{}],[17,0,8,"normal",{}],[15,0,7,"normal",{}],[16,0,7,"normal",{}],[15,0,5,"shaker",{}],[15,0,6,"normal",{}],[13,0,5,"shaker",{}],[14,0,5,"normal",{}],[13,0,3,"normal",{}],[13,0,4,"shaker",{}],[11,0,3,"normal",{}],[12,0,3,"shaker",{}],[11,0,1,"normal",{}],[11,0,2,"shaker",{}],[13,0,1,"normal",{}],[12,0,1,"shaker",{}],[15,0,1,"normal",{}],[14,0,1,"normal",{}],[15,0,3,"normal",{}],[15,0,2,"normal",{}],[17,0,3,"normal",{}],[16,0,3,"normal",{}],[17,0,1,"shaker",{}],[17,0,2,"normal",{}],[19,0,1,"normal",{}],[18,0,1,"normal",{}],[21,0,1,"normal",{}],[20,0,1,"normal",{}],[23,0,1,"normal",{}],[22,0,1,"normal",{}],[23,0,3,"normal",{}],[23,0,2,"normal",{}],[25,0,3,"normal",{}],[24,0,3,"normal",{}],[25,0,1,"normal",{}],[25,0,2,"shaker",{}],[27,0,1,"normal",{}],[26,0,1,"normal",{}],[29,0,1,"normal",{}],[28,0,1,"normal",{}],[31,0,1,"normal",{}],[30,0,1,"shaker",{}],[33,0,1,"normal",{}],[32,0,1,"normal",{}],[33,0,3,"normal",{}],[33,0,2,"normal",{}],[31,0,3,"shaker",{}],[32,0,3,"shaker",{}],[31,0,5,"shaker",{}],[31,0,4,"normal",{}],[33,0,5,"normal",{}],[32,0,5,"normal",{}],[35,0,5,"normal",{}],[34,0,5,"normal",{}],[35,0,3,"normal",{}],[35,0,4,"normal",{}],[37,0,3,"normal",{}],[36,0,3,"shaker",{}],[37,0,1,"normal",{}],[37,0,2,"normal",{}],[39,0,1,"shaker",{}],[38,0,1,"normal",{}],[39,0,3,"shaker",{}],[39,0,2,"normal",{}],[39,0,5,"normal",{}],[39,0,4,"normal",{}],[39,0,7,"shaker",{}],[39,0,6,"shaker",{}],[37,0,7,"shaker",{}],[38,0,7,"shaker",{}],[37,0,9,"normal",{}],[37,0,8,"normal",{}],[39,0,9,"normal",{}],[38,0,9,"normal",{}],[39,0,11,"normal",{}],[39,0,10,"normal",{}],[37,0,11,"normal",{}],[38,0,11,"shaker",{}],[35,0,11,"normal",{}],[36,0,11,"shaker",{}],[35,0,9,"normal",{}],[35,0,10,"normal",{}],[35,0,7,"normal",{}],[35,0,8,"normal",{}],[33,0,7,"normal",{}],[34,0,7,"normal",{}],[31,0,7,"normal",{}],[32,0,7,"normal",{}],[31,0,9,"normal",{}],[31,0,8,"normal",{}],[29,0,9,"normal",{}],[30,0,9,"normal",{}],[27,0,9,"shaker",{}],[28,0,9,"normal",{}],[27,0,11,"normal",{}],[27,0,10,"normal",{}],[25,0,11,"normal",{}],[26,0,11,"normal",{}],[25,0,9,"normal",{}],[25,0,10,"normal",{}],[25,0,7,"normal",{}],[25,0,8,"normal",{}],[25,0,5,"normal",{}],[25,0,6,"normal",{}],[27,0,5,"normal",{}],[26,0,5,"normal",{}],[27,0,7,"normal",{}],[27,0,6,"normal",{}],[29,0,7,"shaker",{}],[28,0,7,"normal",{}],[29,0,5,"shaker",{}],[29,0,6,"shaker",{}],[29,0,3,"normal",{}],[29,0,4,"normal",{}],[27,0,3,"normal",{}],[28,0,3,"normal",{}],[23,0,5,"normal",{}],[24,0,5,"normal",{}],[23,0,7,"normal",{}],[23,0,6,"normal",{}],[21,0,7,"normal",{}],[22,0,7,"normal",{}],[21,0,9,"normal",{}],[21,0,8,"normal",{}],[19,0,9,"shaker",{}],[20,0,9,"normal",{}],[19,0,11,"normal",{}],[19,0,10,"shaker",{}],[21,0,11,"shaker",{}],[20,0,11,"normal",{}],[23,0,11,"normal",{}],[22,0,11,"shaker",{}],[23,0,9,"normal",{}],[23,0,10,"shaker",{}],[23,0,13,"shaker",{}],[23,0,12,"normal",{}],[21,0,13,"normal",{}],[22,0,13,"normal",{}],[21,0,15,"normal",{}],[21,0,14,"normal",{}],[21,0,17,"normal",{}],[21,0,16,"shaker",{}],[19,0,17,"normal",{}],[20,0,17,"shaker",{}],[19,0,15,"normal",{}],[19,0,16,"shaker",{}],[17,0,15,"shaker",{}],[18,0,15,"shaker",{}],[17,0,17,"shaker",{}],[17,0,16,"normal",{}],[17,0,19,"normal",{}],[17,0,18,"normal",{}],[17,0,21,"shaker",{}],[17,0,20,"normal",{}],[15,0,21,"normal",{}],[16,0,21,"normal",{}],[13,0,21,"normal",{}],[14,0,21,"normal",{}],[11,0,21,"normal",{}],[12,0,21,"shaker",{}],[9,0,21,"normal",{}],[10,0,21,"shaker",{}],[9,0,19,"normal",{}],[9,0,20,"normal",{}],[11,0,19,"normal",{}],[10,0,19,"normal",{}],[13,0,19,"normal",{}],[12,0,19,"normal",{}],[13,0,17,"shaker",{}],[13,0,18,"normal",{}],[15,0,17,"normal",{}],[14,0,17,"normal",{}],[15,0,19,"normal",{}],[15,0,18,"shaker",{}],[15,0,15,"normal",{}],[15,0,16,"normal",{}],[13,0,15,"normal",{}],[14,0,15,"shaker",{}],[11,0,15,"shaker",{}],[12,0,15,"normal",{}],[11,0,13,"normal",{}],[11,0,14,"normal",{}],[9,0,13,"normal",{}],[10,0,13,"normal",{}],[9,0,11,"normal",{}],[9,0,12,"normal",{}],[7,0,11,"normal",{}],[8,0,11,"normal",{}],[7,0,9,"normal",{}],[7,0,10,"normal",{}],[5,0,9,"normal",{}],[6,0,9,"shaker",{}],[3,0,9,"normal",{}],[4,0,9,"normal",{}],[3,0,7,"normal",{}],[3,0,8,"normal",{}],[3,0,5,"normal",{}],[3,0,6,"normal",{}],[1,0,5,"normal",{}],[2,0,5,"normal",{}],[1,0,7,"normal",{}],[1,0,6,"normal",{}],[1,0,9,"normal",{}],[1,0,8,"shaker",{}],[1,0,11,"shaker",{}],[1,0,10,"shaker",{}],[3,0,11,"normal",{}],[2,0,11,"normal",{}],[5,0,11,"normal",{}],[4,0,11,"normal",{}],[5,0,13,"normal",{}],[5,0,12,"shaker",{}],[7,0,13,"normal",{}],[6,0,13,"normal",{}],[7,0,15,"shaker",{}],[7,0,14,"shaker",{}],[9,0,15,"shaker",{}],[8,0,15,"shaker",{}],[9,0,17,"normal",{}],[9,0,16,"normal",{}],[7,0,17,"normal",{}],[8,0,17,"shaker",{}],[7,0,19,"normal",{}],[7,0,18,"shaker",{}],[5,0,19,"normal",{}],[6,0,19,"normal",{}],[5,0,21,"shaker",{}],[5,0,20,"normal",{}],[7,0,21,"normal",{}],[6,0,21,"shaker",{}],[7,0,23,"shaker",{}],[7,0,22,"normal",{}],[9,0,23,"normal",{}],[8,0,23,"normal",{}],[9,0,25,"normal",{}],[9,0,24,"normal",{}],[7,0,25,"normal",{}],[8,0,25,"normal",{}],[7,0,27,"normal",{}],[7,0,26,"shaker",{}],[5,0,27,"shaker",{}],[6,0,27,"normal",{}],[5,0,25,"normal",{}],[5,0,26,"shaker",{}],[3,0,25,"normal",{}],[4,0,25,"normal",{}],[1,0,25,"normal",{}],[2,0,25,"normal",{}],[1,0,23,"shaker",{}],[1,0,24,"normal",{}],[1,0,21,"shaker",{}],[1,0,22,"normal",{}],[1,0,19,"shaker",{}],[1,0,20,"shaker",{}],[3,0,19,"normal",{}],[2,0,19,"normal",{}],[3,0,17,"normal",{}],[3,0,18,"normal",{}],[5,0,17,"normal",{}],[4,0,17,"normal",{}],[5,0,15,"normal",{}],[5,0,16,"normal",{}],[3,0,15,"normal",{}],[4,0,15,"normal",{}],[3,0,13,"normal",{}],[3,0,14,"normal",{}],[1,0,13,"shaker",{}],[2,0,13,"shaker",{}],[1,0,15,"normal",{}],[1,0,14,"shaker",{}],[1,0,17,"normal",{}],[1,0,16,"shaker",{}],[3,0,21,"normal",{}],[3,0,20,"normal",{}],[3,0,23,"normal",{}],[3,0,22,"shaker",{}],[5,0,23,"normal",{}],[4,0,23,"normal",{}],[1,0,27,"normal",{}],[1,0,26,"shaker",{}],[1,0,29,"shaker",{}],[1,0,28,"normal",{}],[3,0,29,"normal",{}],[2,0,29,"shaker",{}],[5,0,29,"normal",{}],[4,0,29,"shaker",{}],[5,0,31,"normal",{}],[5,0,30,"normal",{}],[3,0,31,"normal",{}],[4,0,31,"shaker",{}],[1,0,31,"normal",{}],[2,0,31,"shaker",{}],[1,0,33,"normal",{}],[1,0,32,"normal",{}],[1,0,35,"normal",{}],[1,0,34,"normal",{}],[1,0,37,"normal",{}],[1,0,36,"shaker",{}],[3,0,37,"normal",{}],[2,0,37,"normal",{}],[5,0,37,"normal",{}],[4,0,37,"normal",{}],[5,0,39,"normal",{}],[5,0,38,"shaker",{}],[7,0,39,"normal",{}],[6,0,39,"normal",{}],[7,0,37,"shaker",{}],[7,0,38,"normal",{}],[7,0,35,"normal",{}],[7,0,36,"normal",{}],[7,0,33,"normal",{}],[7,0,34,"normal",{}],[5,0,33,"normal",{}],[6,0,33,"shaker",{}],[3,0,33,"normal",{}],[4,0,33,"normal",{}],[3,0,35,"shaker",{}],[3,0,34,"shaker",{}],[5,0,35,"normal",{}],[4,0,35,"normal",{}],[7,0,31,"normal",{}],[7,0,32,"normal",{}],[7,0,29,"shaker",{}],[7,0,30,"normal",{}],[9,0,29,"shaker",{}],[8,0,29,"shaker",{}],[9,0,31,"normal",{}],[9,0,30,"normal",{}],[9,0,33,"normal",{}],[9,0,32,"normal",{}],[11,0,33,"normal",{}],[10,0,33,"normal",{}],[13,0,33,"normal",{}],[12,0,33,"normal",{}],[13,0,31,"shaker",{}],[13,0,32,"shaker",{}],[15,0,31,"shaker",{}],[14,0,31,"normal",{}],[15,0,33,"shaker",{}],[15,0,32,"normal",{}],[15,0,35,"shaker",{}],[15,0,34,"normal",{}],[15,0,37,"normal",{}],[15,0,36,"normal",{}],[13,0,37,"normal",{}],[14,0,37,"normal",{}],[11,0,37,"normal",{}],[12,0,37,"normal",{}],[11,0,35,"shaker",{}],[11,0,36,"normal",{}],[13,0,35,"normal",{}],[12,0,35,"normal",{}],[9,0,35,"normal",{}],[10,0,35,"normal",{}],[9,0,37,"normal",{}],[9,0,36,"normal",{}],[9,0,39,"normal",{}],[9,0,38,"normal",{}],[11,0,39,"normal",{}],[10,0,39,"normal",{}],[13,0,39,"shaker",{}],[12,0,39,"normal",{}],[15,0,39,"normal",{}],[14,0,39,"normal",{}],[17,0,39,"normal",{}],[16,0,39,"normal",{}],[17,0,37,"normal",{}],[17,0,38,"normal",{}],[17,0,35,"normal",{}],[17,0,36,"normal",{}],[17,0,33,"normal",{}],[17,0,34,"normal",{}],[17,0,31,"normal",{}],[17,0,32,"normal",{}],[19,0,31,"normal",{}],[18,0,31,"normal",{}],[19,0,29,"normal",{}],[19,0,30,"normal",{}],[21,0,29,"normal",{}],[20,0,29,"shaker",{}],[21,0,27,"normal",{}],[21,0,28,"normal",{}],[23,0,27,"normal",{}],[22,0,27,"normal",{}],[23,0,29,"shaker",{}],[23,0,28,"normal",{}],[23,0,31,"normal",{}],[23,0,30,"normal",{}],[23,0,33,"normal",{}],[23,0,32,"shaker",{}],[25,0,33,"normal",{}],[24,0,33,"normal",{}],[27,0,33,"shaker",{}],[26,0,33,"shaker",{}],[27,0,35,"normal",{}],[27,0,34,"normal",{}],[27,0,37,"normal",{}],[27,0,36,"normal",{}],[27,0,39,"normal",{}],[27,0,38,"normal",{}],[29,0,39,"normal",{}],[28,0,39,"normal",{}],[31,0,39,"normal",{}],[30,0,39,"normal",{}],[31,0,37,"normal",{}],[31,0,38,"normal",{}],[31,0,35,"normal",{}],[31,0,36,"normal",{}],[31,0,33,"normal",{}],[31,0,34,"normal",{}],[29,0,33,"normal",{}],[30,0,33,"normal",{}],[29,0,35,"normal",{}],[29,0,34,"normal",{}],[29,0,37,"normal",{}],[29,0,36,"normal",{}],[29,0,31,"normal",{}],[29,0,32,"normal",{}],[31,0,31,"normal",{}],[30,0,31,"shaker",{}],[33,0,31,"shaker",{}],[32,0,31,"normal",{}],[33,0,33,"shaker",{}],[33,0,32,"shaker",{}],[33,0,35,"shaker",{}],[33,0,34,"normal",{}],[33,0,37,"normal",{}],[33,0,36,"shaker",{}],[35,0,37,"normal",{}],[34,0,37,"normal",{}],[35,0,35,"normal",{}],[35,0,36,"shaker",{}],[35,0,33,"shaker",{}],[35,0,34,"normal",{}],[37,0,33,"normal",{}],[36,0,33,"normal",{}],[37,0,35,"normal",{}],[37,0,34,"normal",{}],[37,0,37,"normal",{}],[37,0,36,"normal",{}],[37,0,39,"shaker",{}],[37,0,38,"normal",{}],[39,0,39,"normal",{}],[38,0,39,"shaker",{}],[39,0,37,"normal",{}],[39,0,38,"normal",{}],[39,0,35,"shaker",{}],[39,0,36,"shaker",{}],[39,0,33,"normal",{}],[39,0,34,"shaker",{}],[39,0,31,"normal",{}],[39,0,32,"normal",{}],[39,0,29,"normal",{}],[39,0,30,"normal",{}],[37,0,29,"shaker",{}],[38,0,29,"normal",{}],[37,0,27,"normal",{}],[37,0,28,"shaker",{}],[39,0,27,"normal",{}],[38,0,27,"normal",{}],[39,0,25,"normal",{}],[39,0,26,"shaker",{}],[39,0,23,"normal",{}],[39,0,24,"normal",{}],[39,0,21,"normal",{}],[39,0,22,"normal",{}],[37,0,21,"normal",{}],[38,0,21,"normal",{}],[37,0,19,"normal",{}],[37,0,20,"shaker",{}],[39,0,19,"normal",{}],[38,0,19,"normal",{}],[39,0,17,"normal",{}],[39,0,18,"normal",{}],[39,0,15,"normal",{}],[39,0,16,"shaker",{}],[39,0,13,"normal",{}],[39,0,14,"normal",{}],[37,0,13,"normal",{}],[38,0,13,"normal",{}],[35,0,13,"normal",{}],[36,0,13,"normal",{}],[33,0,13,"shaker",{}],[34,0,13,"normal",{}],[33,0,15,"shaker",{}],[33,0,14,"normal",{}],[31,0,15,"normal",{}],[32,0,15,"normal",{}],[29,0,15,"normal",{}],[30,0,15,"shaker",{}],[29,0,17,"normal",{}],[29,0,16,"normal",{}],[27,0,17,"shaker",{}],[28,0,17,"normal",{}],[27,0,19,"normal",{}],[27,0,18,"normal",{}],[27,0,21,"normal",{}],[27,0,20,"shaker",{}],[27,0,23,"normal",{}],[27,0,22,"normal",{}],[25,0,23,"normal",{}],[26,0,23,"normal",{}],[25,0,21,"normal",{}],[25,0,22,"normal",{}],[25,0,19,"shaker",{}],[25,0,20,"normal",{}],[23,0,19,"normal",{}],[24,0,19,"shaker",{}],[23,0,17,"shaker",{}],[23,0,18,"normal",{}],[23,0,15,"normal",{}],[23,0,16,"normal",{}],[25,0,15,"normal",{}],[24,0,15,"normal",{}],[27,0,15,"normal",{}],[26,0,15,"normal",{}],[27,0,13,"normal",{}],[27,0,14,"normal",{}],[25,0,13,"shaker",{}],[26,0,13,"normal",{}],[29,0,13,"normal",{}],[28,0,13,"normal",{}],[31,0,13,"normal",{}],[30,0,13,"normal",{}],[31,0,11,"normal",{}],[31,0,12,"normal",{}],[33,0,11,"normal",{}],[32,0,11,"normal",{}],[33,0,9,"normal",{}],[33,0,10,"normal",{}],[29,0,11,"shaker",{}],[30,0,11,"normal",{}],[25,0,17,"normal",{}],[25,0,16,"normal",{}],[21,0,19,"normal",{}],[22,0,19,"shaker",{}],[19,0,19,"normal",{}],[20,0,19,"normal",{}],[19,0,21,"shaker",{}],[19,0,20,"normal",{}],[19,0,23,"normal",{}],[19,0,22,"shaker",{}],[19,0,25,"normal",{}],[19,0,24,"normal",{}],[19,0,27,"normal",{}],[19,0,26,"shaker",{}],[17,0,27,"shaker",{}],[18,0,27,"normal",{}],[15,0,27,"normal",{}],[16,0,27,"normal",{}],[15,0,25,"shaker",{}],[15,0,26,"normal",{}],[13,0,25,"normal",{}],[14,0,25,"normal",{}],[11,0,25,"normal",{}],[12,0,25,"normal",{}],[11,0,23,"normal",{}],[11,0,24,"normal",{}],[13,0,23,"normal",{}],[12,0,23,"normal",{}],[15,0,23,"normal",{}],[14,0,23,"normal",{}],[17,0,23,"shaker",{}],[16,0,23,"normal",{}],[17,0,25,"normal",{}],[17,0,24,"normal",{}],[11,0,27,"normal",{}],[11,0,26,"normal",{}],[11,0,29,"normal",{}],[11,0,28,"normal",{}],[11,0,31,"normal",{}],[11,0,30,"normal",{}],[13,0,29,"normal",{}],[12,0,29,"normal",{}],[13,0,27,"normal",{}],[13,0,28,"normal",{}],[15,0,29,"normal",{}],[14,0,29,"shaker",{}],[17,0,29,"normal",{}],[16,0,29,"normal",{}],[9,0,27,"normal",{}],[10,0,27,"normal",{}],[21,0,25,"normal",{}],[20,0,25,"normal",{}],[21,0,23,"normal",{}],[21,0,24,"normal",{}],[23,0,23,"shaker",{}],[22,0,23,"normal",{}],[23,0,25,"normal",{}],[23,0,24,"normal",{}],[25,0,25,"normal",{}],[24,0,25,"normal",{}],[27,0,25,"normal",{}],[26,0,25,"shaker",{}],[27,0,27,"normal",{}],[27,0,26,"normal",{}],[27,0,29,"normal",{}],[27,0,28,"shaker",{}],[27,0,31,"normal",{}],[27,0,30,"normal",{}],[25,0,31,"normal",{}],[26,0,31,"normal",{}],[25,0,29,"normal",{}],[25,0,30,"normal",{}],[25,0,27,"normal",{}],[25,0,28,"normal",{}],[29,0,29,"normal",{}],[28,0,29,"normal",{}],[31,0,29,"normal",{}],[30,0,29,"normal",{}],[31,0,27,"normal",{}],[31,0,28,"normal",{}],[31,0,25,"normal",{}],[31,0,26,"shaker",{}],[29,0,25,"normal",{}],[30,0,25,"normal",{}],[29,0,27,"normal",{}],[29,0,26,"normal",{}],[29,0,23,"normal",{}],[29,0,24,"normal",{}],[29,0,21,"normal",{}],[29,0,22,"normal",{}],[29,0,19,"normal",{}],[29,0,20,"normal",{}],[31,0,19,"normal",{}],[30,0,19,"normal",{}],[33,0,19,"normal",{}],[32,0,19,"normal",{}],[33,0,21,"normal",{}],[33,0,20,"normal",{}],[33,0,23,"shaker",{}],[33,0,22,"shaker",{}],[33,0,25,"normal",{}],[33,0,24,"shaker",{}],[35,0,25,"normal",{}],[34,0,25,"normal",{}],[37,0,25,"shaker",{}],[36,0,25,"normal",{}],[37,0,23,"normal",{}],[37,0,24,"normal",{}],[35,0,23,"normal",{}],[36,0,23,"shaker",{}],[35,0,21,"normal",{}],[35,0,22,"normal",{}],[35,0,19,"normal",{}],[35,0,20,"normal",{}],[35,0,17,"normal",{}],[35,0,18,"normal",{}],[37,0,17,"normal",{}],[36,0,17,"shaker",{}],[37,0,15,"normal",{}],[37,0,16,"normal",{}],[35,0,15,"normal",{}],[36,0,15,"normal",{}],[33,0,17,"normal",{}],[34,0,17,"normal",{}],[31,0,17,"normal",{}],[32,0,17,"normal",{}],[35,0,27,"normal",{}],[35,0,26,"shaker",{}],[35,0,29,"shaker",{}],[35,0,28,"shaker",{}],[33,0,29,"normal",{}],[34,0,29,"normal",{}],[33,0,27,"normal",{}],[33,0,28,"normal",{}],[35,0,31,"normal",{}],[35,0,30,"normal",{}],[37,0,31,"shaker",{}],[36,0,31,"normal",{}],[31,0,23,"normal",{}],[32,0,23,"normal",{}],[31,0,21,"normal",{}],[31,0,22,"normal",{}],[23,0,21,"shaker",{}],[23,0,22,"normal",{}],[21,0,21,"normal",{}],[22,0,21,"normal",{}],[35,0,39,"normal",{}],[36,0,39,"normal",{}],[33,0,39,"normal",{}],[34,0,39,"normal",{}],[25,0,39,"normal",{}],[26,0,39,"normal",{}],[23,0,39,"normal",{}],[24,0,39,"normal",{}],[23,0,37,"shaker",{}],[23,0,38,"normal",{}],[23,0,35,"normal",{}],[23,0,36,"normal",{}],[21,0,35,"normal",{}],[22,0,35,"normal",{}],[21,0,37,"normal",{}],[21,0,36,"normal",{}],[21,0,39,"shaker",{}],[21,0,38,"normal",{}],[19,0,39,"normal",{}],[20,0,39,"normal",{}],[19,0,37,"shaker",{}],[19,0,38,"normal",{}],[19,0,35,"normal",{}],[19,0,36,"shaker",{}],[19,0,33,"normal",{}],[19,0,34,"shaker",{}],[21,0,33,"shaker",{}],[20,0,33,"normal",{}],[21,0,31,"shaker",{}],[21,0,32,"normal",{}],[25,0,35,"normal",{}],[24,0,35,"normal",{}],[25,0,37,"shaker",{}],[25,0,36,"normal",{}],[3,0,39,"shaker",{}],[4,0,39,"normal",{}],[1,0,39,"normal",{}],[2,0,39,"normal",{}],[3,0,27,"normal",{}],[3,0,28,"shaker",{}],[11,0,17,"shaker",{}],[10,0,17,"shaker",{}],[9,0,9,"normal",{}],[8,0,9,"shaker",{}],[11,0,11,"normal",{}],[10,0,11,"shaker",{}],[13,0,11,"normal",{}],[12,0,11,"shaker",{}],[13,0,13,"normal",{}],[13,0,12,"normal",{}],[15,0,13,"normal",{}],[14,0,13,"normal",{}],[15,0,11,"normal",{}],[15,0,12,"normal",{}],[17,0,11,"normal",{}],[16,0,11,"normal",{}],[17,0,13,"shaker",{}],[17,0,12,"normal",{}],[19,0,13,"shaker",{}],[18,0,13,"normal",{}],[19,0,7,"normal",{}],[19,0,8,"normal",{}],[19,0,5,"normal",{}],[19,0,6,"normal",{}],[17,0,5,"normal",{}],[18,0,5,"normal",{}],[21,0,5,"normal",{}],[20,0,5,"normal",{}],[21,0,3,"normal",{}],[21,0,4,"shaker",{}],[19,0,3,"normal",{}],[20,0,3,"shaker",{}],[37,0,5,"shaker",{}],[37,0,6,"normal",{}],[36,0,1,"normal",{}],[9,0,1,"shaker",{}],[10,0,1,"normal",{}],[9,0,3,"normal",{}],[9,0,2,"normal",{}],[7,0,1,"shaker",{}],[8,0,1,"shaker",{}],[5,0,1,"normal",{}],[6,0,1,"normal",{}],[3,0,1,"normal",{}],[4,0,1,"normal",{}],[13,0,7,"normal",{}],[13,0,6,"shaker",{}],[31,0,18,"normal",{}],[15,0,20,"normal",{}],[15,0,22,"normal",{}],[18,0,29,"normal",{}],[26,0,3,"teleporter",{}],[26,0,4,"normal",{}],[24,0,9,"normal",{}],[34,0,1,"normal",{}],[29,0,2,"normal",{}],[31,0,2,"normal",{}],[30,0,2,"normal",{}],[36,0,34,"teleporter",{}],[9,0,7,"teleporter",{}],[6,0,25,"teleporter",{}],[20,0,8,"teleporter",{}],[18,0,39,"teleporter",{}],[16,0,12,"moving",{"targetX":16,"targetY":0,"targetZ":20}],[4,0,28,"moving",{"targetX":10,"targetY":0,"targetZ":28}],[2,0,6,"moving",{"targetX":2,"targetY":0,"targetZ":10}],[1,0,0,"moving",{"targetX":39,"targetY":0,"targetZ":0}],[40,0,1,"moving",{"targetX":40,"targetY":0,"targetZ":39}],[39,0,40,"moving",{"targetX":1,"targetY":0,"targetZ":40}],[0,0,39,"moving",{"targetX":0,"targetY":0,"targetZ":1}],[8,0,22,"moving",{"targetX":14,"targetY":0,"targetZ":22}],[14,0,34,"moving",{}],[24,0,20,"moving",{"targetX":24,"targetY":0,"targetZ":24}],[30,0,3,"moving",{}],[20,0,12,"moving",{}],[28,0,38,"moving",{"targetX":28,"targetY":0,"targetZ":30}],[34,0,36,"moving",{"targetX":34,"targetY":0,"targetZ":30}],[34,0,24,"moving",{"targetX":34,"targetY":0,"targetZ":18}],[28,0,18,"moving",{"targetX":28,"targetY":0,"targetZ":28}]],"prisms":[[13,0,27,"prism"],[29,0,37,"prism"],[23,0,9,"prism"],[9,0,27,"prism"],[17,0,29,"prism"],[27,0,3,"prism"],[15,0,19,"prism"]],"enemies":[[1,0,11]],"links":[{"type":"teleporter-link","k1":"36,0,34","k2":"26,0,3"},{"type":"teleporter-link","k1":"6,0,25","k2":"9,0,7"},{"type":"teleporter-link","k1":"18,0,39","k2":"20,0,8"}]}',"3.json":'{"name":"Spooky Loop","world":4,"par":400,"start":[0,0,0],"exit":[4,0,4],"blocks":[[0,0,0,"normal",{}],[0,0,1,"normal",{}],[0,0,2,"normal",{}],[0,0,3,"normal",{}],[0,0,4,"normal",{}],[1,0,0,"normal",{}],[1,0,1,"normal",{}],[1,0,2,"normal",{}],[1,0,3,"normal",{}],[1,0,4,"normal",{}],[2,0,0,"normal",{}],[2,0,1,"normal",{}],[2,0,2,"normal",{}],[2,0,3,"normal",{}],[2,0,4,"normal",{}],[3,0,0,"normal",{}],[3,0,1,"normal",{}],[3,0,2,"normal",{}],[3,0,3,"normal",{}],[3,0,4,"normal",{}],[4,0,0,"normal",{}],[4,0,1,"normal",{}],[4,0,2,"normal",{}],[4,0,3,"normal",{}],[4,0,4,"normal",{}],[5,0,2,"normal",{}],[6,0,2,"normal",{}],[7,0,2,"normal",{}],[8,0,2,"normal",{}],[9,0,2,"normal",{}],[10,0,2,"normal",{}],[11,0,2,"normal",{}],[12,0,2,"normal",{}],[13,0,2,"normal",{}],[14,0,2,"normal",{}],[2,0,5,"moving",{"targetX":2,"targetY":0,"targetZ":12}],[1,0,12,"normal",{}],[2,0,12,"normal",{}],[3,0,12,"normal",{}],[3,0,13,"normal",{}],[2,0,13,"normal",{}],[1,0,13,"normal",{}],[0,0,13,"normal",{}],[1,0,14,"normal",{}],[2,0,14,"normal",{}],[3,0,14,"normal",{}],[3,0,15,"normal",{}],[2,0,15,"normal",{}],[1,0,15,"normal",{}],[4,0,15,"normal",{}],[4,0,14,"normal",{}],[4,0,13,"normal",{}],[2,0,-1,"moving",{"group":1,"targetX":2,"targetY":0,"targetZ":-9}],[2,0,-2,"moving",{"group":1,"targetX":2,"targetY":0,"targetZ":-10}],[2,0,-3,"moving",{"group":1,"targetX":2,"targetY":0,"targetZ":-11}],[2,0,-4,"moving",{"group":1,"targetX":2,"targetY":0,"targetZ":-12}],[3,0,-4,"moving",{"group":1,"targetX":3,"targetY":0,"targetZ":-12}],[4,0,-4,"moving",{"group":1,"targetX":4,"targetY":0,"targetZ":-12}],[5,0,-4,"moving",{"group":1,"targetX":5,"targetY":0,"targetZ":-12}],[5,0,-5,"moving",{"group":1,"targetX":5,"targetY":0,"targetZ":-13}],[5,0,-6,"moving",{"group":1,"targetX":5,"targetY":0,"targetZ":-14}],[5,0,-15,"normal",{}],[4,0,-15,"normal",{}],[3,0,-15,"normal",{}],[3,0,-16,"normal",{}],[4,0,-16,"normal",{}],[5,0,-16,"normal",{}],[6,0,-16,"normal",{}],[6,0,-15,"normal",{}],[6,0,-17,"normal",{}],[5,0,-17,"normal",{}],[4,0,-17,"normal",{}],[3,0,-17,"normal",{}],[15,0,2,"moving",{"targetX":15,"targetY":0,"targetZ":-16}],[7,0,-16,"shaker",{}],[8,0,-16,"shaker",{}],[9,0,-16,"shaker",{}],[10,0,-16,"shaker",{}],[11,0,-16,"shaker",{}],[12,0,-16,"shaker",{}],[13,0,-16,"shaker",{}],[14,0,-16,"shaker",{}],[1,0,-1,"normal",{}],[1,0,-2,"normal",{}],[1,0,-3,"normal",{}],[2,1,2,"teleporter",{}],[13,1,11,"bridge",{}],[14,1,11,"bridge",{}],[14,1,12,"bridge",{}],[15,1,12,"bridge",{}],[16,1,12,"bridge",{}],[16,1,11,"bridge",{}],[16,1,10,"bridge",{}],[16,1,9,"bridge",{}],[15,1,9,"bridge",{}],[15,1,8,"bridge",{}],[14,1,9,"bridge",{}],[13,1,9,"bridge",{}],[13,1,10,"bridge",{}],[14,1,10,"bridge",{}],[15,1,11,"bridge",{}],[15,1,10,"bridge",{}],[14,2,10,"teleporter",{}],[14,0,-17,"fragile",{}],[15,0,-17,"fragile",{}],[16,0,-17,"fragile",{}],[16,0,-16,"fragile",{}],[16,0,-15,"fragile",{}],[15,0,3,"bridge",{}],[15,0,4,"bridge",{}],[15,0,5,"bridge",{}],[15,0,6,"bridge",{}],[15,0,7,"bridge",{}],[15,0,8,"bridge",{}],[14,0,3,"bridge",{}]],"prisms":[[2,0,14,"prism"],[4,0,-16,"prism"]],"enemies":[[14,0,2]],"links":[{"type":"teleporter-link","k1":"14,2,10","k2":"2,1,2"}]}',"4.json":'{"name":"Popey","world":2,"par":92,"start":[0,0,0],"exit":[-9,2,8],"blocks":[[0,0,0,"normal",{}],[1,0,0,"normal",{}],[2,1,0,"normal",{}],[3,1,0,"normal",{}],[4,1,0,"normal",{}],[4,1,-1,"normal",{}],[4,2,-2,"normal",{}],[5,2,-2,"normal",{}],[6,2,-2,"normal",{}],[6,2,-1,"normal",{}],[5,2,-1,"normal",{}],[5,2,0,"normal",{}],[6,2,0,"normal",{}],[7,2,0,"normal",{}],[8,2,0,"normal",{}],[9,2,0,"normal",{}],[9,1,1,"normal",{}],[9,1,2,"normal",{}],[9,0,3,"normal",{}],[10,0,3,"normal",{}],[10,0,4,"normal",{}],[9,0,4,"normal",{}],[8,0,4,"normal",{}],[7,0,4,"teleporter",{}],[6,0,4,"teleporter",{}],[5,0,4,"normal",{}],[4,0,4,"normal",{}],[3,0,4,"normal",{}],[2,0,4,"normal",{}],[1,1,4,"normal",{}],[0,0,4,"normal",{}],[-1,0,4,"normal",{}],[-1,0,3,"normal",{}],[-2,0,3,"normal",{}],[-2,0,4,"normal",{}],[-3,0,4,"normal",{}],[-4,0,4,"normal",{}],[-4,1,3,"normal",{}],[-4,1,2,"booster",{}],[-5,1,2,"normal",{}],[-6,1,2,"normal",{}],[-7,1,2,"normal",{}],[-8,1,2,"normal",{}],[-9,1,2,"ice",{}],[-9,2,3,"normal",{}],[-9,1,4,"normal",{}],[-9,1,5,"normal",{}],[-9,1,6,"normal",{}],[-10,1,6,"ice",{}],[-10,1,7,"normal",{}],[-10,1,8,"normal",{}],[-10,0,9,"normal",{}],[-9,1,9,"booster",{}],[-8,1,9,"normal",{}],[-8,1,10,"normal",{}],[-7,1,10,"normal",{}],[-7,1,9,"normal",{}],[-7,1,8,"normal",{}],[-7,1,7,"normal",{}],[-7,0,6,"switch",{}],[-7,0,5,"normal",{}],[-6,0,5,"bridge",{}],[-5,0,5,"normal",{}],[-5,0,4,"normal",{}],[-5,1,3,"normal",{}],[-6,1,3,"normal",{}],[-7,1,3,"normal",{}],[-7,1,4,"normal",{}],[-6,2,4,"normal",{}],[-8,2,4,"normal",{}],[-8,2,5,"normal",{}],[-8,2,6,"normal",{}],[-8,2,7,"normal",{}],[-8,2,8,"normal",{}],[-9,2,8,"normal",{}],[4,2,-3,"moving",{"targetX":4,"targetY":2,"targetZ":-4,"speed":1.2}],[4,2,-5,"normal",{}],[4,0,5,"normal",{}],[4,0,6,"normal",{}],[4,0,7,"normal",{}],[4,0,8,"normal",{}],[4,0,9,"normal",{}],[3,0,9,"normal",{}],[2,0,9,"normal",{}],[1,0,9,"normal",{}],[0,0,9,"normal",{}],[-1,0,9,"normal",{}],[-2,0,9,"normal",{}],[-3,0,9,"normal",{}],[-4,0,9,"normal",{}],[-5,0,9,"normal",{}],[-6,0,9,"normal",{}],[-7,0,9,"normal",{}],[-8,0,9,"normal",{}],[-9,0,9,"normal",{}]],"prisms":[[4,2,-5,"miniprism"],[6,2,0,"prism"],[-5,0,4,"prism"],[5,2,-1,"prism"],[4,0,4,"prism"],[1,0,0,"prism"],[-8,1,10,"prism"]],"enemies":[[-8,2,6],[-8,2,7]],"links":[{"type":"switch-trigger","from":"-7,0,6","to":"-6,0,5"},{"type":"teleporter-link","k1":"6,0,4","k2":"7,0,4"}]}',"5.json":'{"name":"Ostbelgien","world":4,"par":126,"start":[0,0,0],"exit":[-12,4,9],"blocks":[[0,0,0,"normal",{}],[0,1,1,"normal",{}],[0,0,2,"ice",{}],[-1,0,2,"normal",{}],[-2,0,2,"normal",{}],[-3,1,2,"normal",{}],[-4,2,2,"ice",{}],[-4,2,3,"normal",{}],[-4,2,4,"normal",{}],[-4,2,5,"normal",{}],[-3,3,5,"ice",{}],[-3,2,4,"normal",{}],[-2,2,4,"normal",{}],[-2,2,3,"ice",{}],[-3,2,3,"normal",{}],[-1,1,3,"normal",{}],[0,0,3,"normal",{}],[0,0,4,"normal",{}],[0,0,5,"normal",{}],[0,0,6,"normal",{}],[0,0,7,"normal",{}],[0,0,8,"normal",{}],[0,0,9,"ice",{}],[0,0,10,"normal",{}],[-1,0,10,"normal",{}],[-2,0,10,"normal",{}],[-3,1,10,"normal",{}],[-3,1,11,"ice",{}],[-3,1,12,"switch",{}],[-3,1,13,"normal",{}],[-4,1,13,"bridge",{}],[-5,1,13,"normal",{}],[-6,1,13,"normal",{}],[-7,0,13,"normal",{}],[-7,1,12,"normal",{}],[-6,2,12,"normal",{}],[-5,2,12,"booster",{}],[-5,2,11,"normal",{}],[-4,3,11,"normal",{}],[-4,3,12,"teleporter",{}],[-4,4,10,"normal",{}],[-4,4,9,"normal",{}],[-5,4,9,"normal",{}],[-6,4,9,"normal",{}],[-7,4,9,"normal",{}],[-8,4,9,"normal",{}],[-9,4,9,"normal",{}],[-10,4,9,"teleporter",{}],[-11,4,9,"normal",{}],[-12,4,9,"normal",{}],[-12,4,8,"normal",{}],[-12,4,7,"booster",{}],[-12,4,6,"normal",{}],[-12,4,5,"ice",{}],[-12,3,4,"ice",{}],[-12,3,3,"teleporter",{}],[-12,3,2,"normal",{}],[-12,3,1,"normal",{}],[-12,3,0,"normal",{}],[-11,3,0,"normal",{}],[-10,3,0,"normal",{}],[-10,3,1,"normal",{}],[-10,4,2,"normal",{}],[-10,5,3,"normal",{}],[-10,5,4,"normal",{}],[-10,5,5,"teleporter",{}],[-10,5,6,"normal",{}],[-10,5,7,"normal",{}],[-10,5,8,"switch",{}],[-9,4,8,"bridge",{}],[-8,5,8,"bridge",{}],[-7,5,8,"normal",{}],[-6,5,8,"normal",{}],[-5,5,8,"normal",{}],[-4,5,8,"ice",{}],[-4,5,7,"normal",{}],[-4,5,6,"normal",{}],[-3,5,6,"normal",{}],[-2,5,6,"normal",{}],[-1,5,6,"normal",{}],[-1,5,7,"booster",{}],[-1,5,8,"normal",{}],[-1,5,9,"booster",{}],[-2,5,9,"booster",{}],[-3,5,9,"normal",{}],[-3,5,8,"switch",{}],[-3,4,7,"bridge",{}],[-2,4,7,"normal",{}],[-2,4,8,"booster",{}],[-1,5,5,"normal",{}],[-2,5,5,"ice",{}],[-1,5,4,"normal",{}],[-5,4,6,"ice",{}],[-6,4,6,"normal",{}],[-7,4,6,"normal",{}],[-8,4,6,"normal",{}],[-9,4,6,"normal",{}],[-9,3,7,"normal",{}],[-8,4,7,"normal",{}],[-7,4,7,"normal",{}],[-6,4,7,"normal",{}],[-5,4,7,"normal",{}],[-9,4,5,"normal",{}],[-8,4,5,"normal",{}],[-7,4,5,"ice",{}],[-6,4,5,"teleporter",{}],[-5,4,5,"normal",{}],[-5,3,4,"booster",{}],[-5,3,3,"normal",{}],[-5,4,2,"normal",{}],[-5,5,1,"normal",{}],[-5,5,0,"booster",{}],[-5,5,-1,"normal",{}],[-5,5,-2,"normal",{}],[-5,5,-3,"normal",{}],[-5,5,-4,"normal",{}],[-5,5,-5,"normal",{}],[-5,5,-6,"normal",{}],[-6,5,-6,"normal",{}],[-7,5,-6,"normal",{}],[-8,4,-6,"normal",{}],[-9,4,-6,"normal",{}],[-10,5,-6,"normal",{}],[-11,4,-6,"normal",{}],[-11,4,-5,"normal",{}],[-11,5,-4,"ice",{}],[-11,4,-3,"normal",{}],[-11,4,-2,"normal",{}],[-12,4,-2,"normal",{}],[-13,5,-2,"normal",{}],[-14,5,-2,"normal",{}],[-14,5,-1,"normal",{}],[-13,4,-1,"normal",{}],[-12,5,-1,"normal",{}],[-11,5,-1,"normal",{}],[-10,5,-1,"ice",{}],[-9,5,-1,"normal",{}],[-9,5,-2,"booster",{}],[-9,4,-3,"normal",{}],[-8,3,-3,"normal",{}],[-7,2,-3,"normal",{}],[-6,2,-3,"teleporter",{}],[-6,2,-4,"normal",{}],[-6,2,-5,"normal",{}],[-7,3,-5,"normal",{}],[-8,2,-5,"normal",{}],[-9,3,-5,"normal",{}],[-10,3,-5,"normal",{}],[-10,3,-4,"normal",{}],[-10,2,-3,"normal",{}],[-10,2,-2,"normal",{}],[-11,4,3,"shaker",{}]],"prisms":[[-5,1,13,"prism"],[-9,3,7,"prism"],[-1,1,3,"prism"],[-10,3,0,"prism"],[-13,5,-2,"prism"],[-5,5,-5,"prism"],[-9,4,-3,"prism"],[-6,4,9,"prism"],[-13,4,-1,"prism"],[-1,5,6,"prism"],[-5,5,-3,"prism"],[-10,4,2,"prism"],[-10,5,7,"prism"],[-11,5,-1,"prism"],[-11,4,3,"miniprism"]],"enemies":[[-9,3,7],[-9,4,-6],[-6,4,6],[-7,2,-3],[-14,5,-2]],"links":[{"type":"switch-trigger","from":"-3,1,12","to":"-4,1,13"},{"type":"switch-trigger","from":"-3,5,8","to":"-3,4,7"},{"type":"switch-trigger","from":"-10,5,8","to":"-9,4,8"},{"type":"switch-trigger","from":"-10,5,8","to":"-8,5,8"},{"type":"teleporter-link","k1":"-6,2,-3","k2":"-4,3,12"},{"type":"teleporter-link","k1":"-6,4,5","k2":"-10,5,5"},{"type":"teleporter-link","k1":"-12,3,3","k2":"-10,4,9"}]}',"6.json":'{"name":"Telefon","world":0,"par":45,"start":[0,0,0],"exit":[6,1,6],"blocks":[[0,0,0,"normal",{}],[0,0,-1,"normal",{}],[0,0,-2,"normal",{}],[0,0,-3,"normal",{}],[0,0,-4,"normal",{}],[0,0,-5,"normal",{}],[0,0,-6,"normal",{}],[1,1,-6,"booster",{}],[2,1,-6,"normal",{}],[2,1,-5,"normal",{}],[2,1,-4,"normal",{}],[2,1,-3,"normal",{}],[2,1,-2,"normal",{}],[2,1,-1,"normal",{}],[2,0,0,"normal",{}],[2,1,1,"normal",{}],[2,1,2,"normal",{}],[2,1,3,"normal",{}],[2,1,4,"normal",{}],[2,1,5,"normal",{}],[2,1,6,"normal",{}],[3,1,6,"normal",{}],[4,1,6,"normal",{}],[5,1,6,"normal",{}],[6,1,6,"normal",{}],[6,1,5,"normal",{}],[6,1,4,"normal",{}],[6,1,3,"normal",{}],[5,1,3,"booster",{}],[5,1,2,"normal",{}],[2,0,-2,"normal",{}],[3,0,-2,"normal",{}],[3,0,-3,"normal",{}],[3,0,-4,"normal",{}],[1,1,-5,"teleporter",{}],[5,1,4,"teleporter",{}]],"prisms":[[0,0,-1,"prism"],[2,1,-6,"prism"],[2,0,0,"prism"],[0,0,-2,"prism"]],"enemies":[[2,1,2]],"links":[{"type":"teleporter-link","k1":"1,1,-5","k2":"5,1,4"}]}',"7.json":'{"name":"Lotte","world":4,"par":126,"start":[0,0,0],"exit":[17,0,-17],"blocks":[[0,0,0,"normal",{}],[1,0,0,"normal",{}],[1,0,-1,"normal",{}],[0,0,-1,"normal",{}],[0,0,-2,"normal",{}],[0,0,-3,"normal",{}],[0,0,-4,"normal",{}],[1,0,-4,"normal",{}],[1,0,-5,"normal",{}],[1,0,-6,"booster",{}],[0,0,-6,"booster",{}],[-1,0,-6,"booster",{}],[-2,0,-6,"booster",{}],[-3,0,-6,"normal",{}],[-4,0,-6,"normal",{}],[-5,0,-6,"normal",{}],[-6,0,-6,"normal",{}],[-6,0,-5,"normal",{}],[-6,0,-4,"normal",{}],[-6,0,-3,"normal",{}],[-6,0,-2,"normal",{}],[-6,0,-1,"normal",{}],[-6,0,0,"normal",{}],[-7,0,0,"switch",{}],[-7,0,-1,"normal",{}],[-7,0,-2,"bridge",{}],[-7,0,-3,"normal",{}],[-7,0,-4,"normal",{}],[-7,0,-5,"normal",{}],[-7,0,-6,"normal",{}],[-7,0,-7,"normal",{}],[-8,0,-7,"normal",{}],[-9,0,-7,"normal",{}],[-10,0,-7,"normal",{}],[-10,0,-6,"normal",{}],[-10,0,-5,"booster",{}],[-10,0,-4,"normal",{}],[-11,0,-4,"normal",{}],[-12,0,-4,"normal",{}],[-12,0,-5,"normal",{}],[-12,0,-6,"normal",{}],[-12,0,-7,"normal",{}],[-12,0,-8,"normal",{}],[-12,0,-9,"normal",{}],[-12,0,-10,"teleporter",{}],[-12,0,-11,"normal",{}],[-12,0,-12,"normal",{}],[-12,0,-13,"normal",{}],[-12,0,-14,"normal",{}],[-11,0,-14,"switch",{}],[-10,0,-14,"bridge",{}],[-9,0,-14,"bridge",{}],[-8,0,-14,"booster",{}],[-7,0,-14,"booster",{}],[-7,0,-13,"normal",{}],[-6,0,-13,"normal",{}],[-5,0,-13,"normal",{}],[-5,0,-12,"normal",{}],[-5,0,-11,"normal",{}],[-6,0,-11,"normal",{}],[-7,0,-11,"normal",{}],[-8,0,-11,"normal",{}],[-9,0,-11,"normal",{}],[-9,0,-10,"normal",{}],[-9,0,-9,"normal",{}],[-9,0,-8,"normal",{}],[-8,0,-8,"normal",{}],[-7,0,-8,"booster",{}],[-6,0,-8,"normal",{}],[-5,0,-8,"normal",{}],[-5,0,-7,"normal",{}],[-4,0,-7,"normal",{}],[-4,0,-8,"normal",{}],[-3,0,-8,"normal",{}],[-2,0,-8,"normal",{}],[-1,0,-8,"teleporter",{}],[0,0,-8,"normal",{}],[1,0,-8,"normal",{}],[2,0,-8,"normal",{}],[3,0,-8,"normal",{}],[4,0,-8,"normal",{}],[5,0,-8,"normal",{}],[6,0,-8,"booster",{}],[7,0,-8,"normal",{}],[8,0,-8,"normal",{}],[8,0,-9,"normal",{}],[8,0,-10,"normal",{}],[8,0,-11,"normal",{}],[8,0,-12,"normal",{}],[8,0,-13,"normal",{}],[8,0,-14,"normal",{}],[8,0,-15,"normal",{}],[7,0,-15,"booster",{}],[6,0,-15,"teleporter",{}],[5,0,-15,"normal",{}],[5,0,-16,"booster",{}],[5,0,-17,"normal",{}],[6,0,-17,"normal",{}],[7,0,-17,"normal",{}],[7,0,-16,"normal",{}],[8,0,-16,"normal",{}],[8,0,-17,"normal",{}],[9,0,-17,"normal",{}],[9,0,-16,"normal",{}],[9,0,-15,"normal",{}],[9,0,-14,"normal",{}],[10,0,-14,"normal",{}],[10,0,-15,"normal",{}],[11,0,-15,"normal",{}],[11,0,-14,"normal",{}],[11,0,-13,"normal",{}],[12,0,-13,"normal",{}],[12,0,-14,"normal",{}],[13,0,-14,"normal",{}],[13,0,-13,"normal",{}],[13,0,-12,"booster",{}],[13,0,-11,"normal",{}],[13,0,-10,"normal",{}],[14,0,-10,"normal",{}],[15,0,-10,"normal",{}],[15,0,-11,"teleporter",{}],[14,0,-11,"normal",{}],[14,0,-12,"normal",{}],[14,0,-13,"normal",{}],[14,0,-14,"normal",{}],[14,0,-15,"normal",{}],[14,0,-16,"normal",{}],[14,0,-17,"normal",{}],[15,0,-17,"normal",{}],[16,0,-17,"normal",{}],[17,0,-17,"normal",{}],[17,0,-16,"normal",{}],[17,0,-15,"switch",{}],[17,0,-14,"bridge",{}],[16,0,-14,"bridge",{}],[15,0,-15,"booster",{}],[16,0,-15,"normal",{}],[16,0,-16,"normal",{}],[15,0,-16,"normal",{}],[15,0,-13,"normal",{}],[16,0,-13,"normal",{}],[17,0,-13,"normal",{}],[17,0,-12,"normal",{}],[16,0,-12,"normal",{}],[15,0,-12,"booster",{}],[16,0,-11,"normal",{}],[17,0,-11,"normal",{}],[17,0,-10,"normal",{}],[17,0,-9,"normal",{}],[17,0,-8,"normal",{}],[7,0,-12,"normal",{}],[6,0,-12,"normal",{}],[5,0,-12,"normal",{}],[5,0,-13,"normal",{}],[5,0,-14,"normal",{}],[-2,0,-7,"normal",{}],[13,0,-17,"normal",{}],[12,0,-17,"normal",{}],[11,0,-17,"normal",{}],[10,0,-17,"normal",{}],[10,0,-13,"normal",{}],[9,0,-13,"normal",{}],[0,0,-5,"normal",{}],[-5,0,-3,"normal",{}],[-4,0,-3,"normal",{}],[-3,0,-3,"normal",{}],[-3,0,-4,"normal",{}],[-3,0,-5,"normal",{}],[1,0,-9,"normal",{}],[-4,0,-11,"normal",{}],[-4,1,-11,"pushable",{}],[-3,0,-11,"pressureplate",{}],[-5,0,-10,"bridge",{}],[-5,0,-9,"normal",{}],[-13,0,-4,"normal",{}],[-13,1,-4,"pushable",{}],[-14,0,-4,"pressureplate",{}],[-12,0,-3,"bridge",{}],[-12,0,-2,"normal",{}],[-13,0,-14,"normal",{}],[-13,1,-14,"pushable",{}],[-14,0,-14,"pressureplate",{}],[-12,0,-15,"bridge",{}],[-12,0,-16,"normal",{}]],"prisms":[[-5,0,-9,"miniprism"],[-12,0,-2,"miniprism"],[-12,0,-16,"miniprism"],[-6,0,-2,"prism"],[-5,0,-13,"prism"],[-6,0,-6,"prism"],[-5,0,-7,"prism"],[0,0,-1,"prism"],[1,0,-4,"prism"],[-4,0,-6,"prism"],[-3,0,-6,"prism"],[-7,0,-3,"prism"],[-12,0,-8,"prism"],[-5,0,-8,"prism"],[-12,0,-6,"prism"],[1,0,-1,"prism"],[-9,0,-7,"prism"],[-4,0,-3,"miniprism"],[-5,0,-3,"miniprism"],[0,0,-5,"miniprism"],[5,0,-14,"miniprism"],[13,0,-17,"miniprism"],[7,0,-12,"miniprism"],[-3,0,-3,"miniprism"],[-2,0,-7,"miniprism"]],"enemies":[[17,0,-8]],"links":[{"type":"switch-trigger","from":"-11,0,-14","to":"-10,0,-14"},{"type":"switch-trigger","from":"-11,0,-14","to":"-9,0,-14"},{"type":"switch-trigger","from":"-7,0,0","to":"-7,0,-2"},{"type":"switch-trigger","from":"17,0,-15","to":"17,0,-14"},{"type":"switch-trigger","from":"17,0,-15","to":"16,0,-14"},{"type":"teleporter-link","k1":"15,0,-11","k2":"-12,0,-10"},{"type":"teleporter-link","k1":"6,0,-15","k2":"-1,0,-8"},{"type":"switch-trigger","from":"-3,0,-11","to":"-5,0,-10"},{"type":"switch-trigger","from":"-14,0,-4","to":"-12,0,-3"},{"type":"switch-trigger","from":"-14,0,-14","to":"-12,0,-15"}]}',"8.json":'{"name":"Bomberman","world":4,"par":126,"start":[0,0,0],"exit":[-10,5,-17],"blocks":[[0,0,0,"normal",{}],[1,0,0,"normal",{}],[2,0,0,"normal",{}],[3,0,0,"normal",{}],[4,0,0,"ice",{}],[4,0,1,"ice",{}],[3,0,1,"normal",{}],[2,0,1,"normal",{}],[1,0,1,"normal",{}],[0,0,1,"normal",{}],[-1,0,1,"normal",{}],[-1,0,0,"normal",{}],[-1,0,-1,"normal",{}],[-1,1,-2,"normal",{}],[-1,1,-3,"normal",{}],[-1,1,-4,"normal",{}],[0,1,-4,"normal",{}],[1,1,-4,"normal",{}],[2,2,-4,"normal",{}],[2,1,-3,"ice",{}],[1,1,-3,"normal",{}],[0,1,-3,"normal",{}],[0,1,-2,"normal",{}],[0,2,-1,"normal",{}],[1,2,-1,"ice",{}],[2,2,-1,"normal",{}],[2,2,-2,"normal",{}],[1,1,-2,"normal",{}],[3,2,-2,"normal",{}],[3,2,-3,"normal",{}],[3,3,-4,"ice",{}],[3,3,-5,"normal",{}],[3,2,-6,"normal",{}],[3,2,-7,"normal",{}],[3,2,-8,"normal",{}],[3,2,-9,"normal",{}],[3,2,-10,"normal",{}],[3,3,-11,"ice",{}],[3,2,-12,"ice",{}],[2,2,-12,"normal",{}],[1,1,-12,"normal",{}],[0,2,-12,"normal",{}],[-1,3,-12,"normal",{}],[-2,2,-12,"normal",{}],[-3,2,-12,"ice",{}],[-4,2,-12,"normal",{}],[-5,3,-12,"normal",{}],[-6,4,-12,"teleporter",{}],[-7,4,-12,"teleporter",{}],[-8,4,-12,"normal",{}],[-9,4,-12,"normal",{}],[-10,5,-12,"normal",{}],[-10,5,-13,"teleporter",{}],[-10,5,-14,"normal",{}],[-10,5,-15,"normal",{}],[-10,5,-16,"normal",{}],[-10,5,-17,"normal",{}],[-9,4,-17,"normal",{}],[-8,3,-17,"normal",{}],[-8,3,-16,"normal",{}],[-8,2,-15,"normal",{}],[-8,2,-14,"ice",{}],[-8,1,-13,"normal",{}],[-9,1,-13,"normal",{}],[-9,1,-14,"normal",{}],[-9,1,-15,"normal",{}],[-9,1,-16,"normal",{}],[-7,1,-13,"normal",{}],[-6,1,-13,"normal",{}],[-5,1,-13,"booster",{}],[-4,2,-13,"normal",{}],[-3,2,-13,"booster",{}],[-2,1,-13,"normal",{}],[-1,2,-13,"normal",{}],[0,3,-13,"normal",{}],[1,2,-13,"switch",{}],[2,3,-13,"bridge",{}],[3,3,-13,"normal",{}],[4,4,-13,"normal",{}],[4,4,-12,"normal",{}],[5,5,-12,"normal",{}],[6,4,-12,"normal",{}],[7,5,-12,"normal",{}],[7,5,-11,"teleporter",{}],[7,5,-10,"teleporter",{}],[7,5,-9,"normal",{}],[6,5,-9,"normal",{}],[6,5,-8,"normal",{}],[6,5,-7,"normal",{}],[6,5,-6,"normal",{}],[6,5,-5,"normal",{}],[6,5,-4,"normal",{}],[6,5,-3,"normal",{}],[6,5,-2,"normal",{}],[7,4,-2,"normal",{}],[8,4,-2,"normal",{}],[9,3,-2,"normal",{}],[9,4,-1,"normal",{}],[9,5,0,"normal",{}],[10,4,0,"normal",{}],[11,4,0,"switch",{}],[11,4,-1,"normal",{}],[12,4,-1,"bridge",{}],[13,4,-1,"bridge",{}],[14,5,-1,"normal",{}],[15,5,-1,"normal",{}],[15,5,-2,"normal",{}],[15,4,-3,"normal",{}],[16,4,-3,"normal",{}],[17,4,-3,"switch",{}],[17,3,-2,"normal",{}],[16,3,-2,"bridge",{}],[16,3,-1,"bridge",{}],[16,3,0,"normal",{}],[16,2,1,"booster",{}],[15,3,1,"normal",{}],[14,3,1,"ice",{}],[13,4,1,"teleporter",{}],[13,5,2,"normal",{}],[13,5,3,"booster",{}],[13,5,4,"normal",{}],[12,5,4,"normal",{}],[11,5,4,"normal",{}],[10,5,4,"normal",{}],[10,5,3,"booster",{}],[10,5,2,"normal",{}],[10,5,1,"normal",{}],[11,4,1,"normal",{}],[12,3,1,"normal",{}],[12,3,0,"normal",{}],[13,3,0,"normal",{}],[14,3,0,"ice",{}],[15,3,0,"normal",{}],[12,2,2,"normal",{}],[12,2,3,"booster",{}],[11,2,3,"normal",{}],[11,2,2,"normal",{}],[9,5,1,"normal",{}],[8,5,1,"normal",{}],[8,5,2,"normal",{}],[8,5,3,"booster",{}],[8,5,4,"normal",{}],[8,5,5,"normal",{}],[7,5,5,"normal",{}],[6,5,5,"ice",{}],[5,5,5,"normal",{}],[4,5,5,"normal",{}],[3,5,5,"normal",{}],[2,5,5,"booster",{}],[1,5,5,"booster",{}],[0,5,5,"normal",{}],[-2,1,-2,"shaker",{}],[-2,1,-3,"danger",{}],[-2,2,-4,"ice",{}],[-2,2,-5,"shaker",{}],[7,5,-3,"ice",{}],[7,5,-4,"fragile",{}],[7,5,-5,"shaker",{}],[7,5,-6,"danger",{}],[9,5,4,"ice",{}],[-7,5,-11,"ice",{}],[-6,5,-11,"fragile",{}],[9,5,3,"normal",{}],[4,4,4,"ice",{}],[4,4,3,"fragile",{}],[4,4,2,"danger",{}],[3,5,6,"moving",{"targetX":3,"targetY":5,"targetZ":7,"speed":1.2}],[3,5,8,"normal",{}],[3,2,-13,"normal",{}],[2,2,-13,"normal",{}]],"prisms":[[3,5,8,"miniprism"],[-1,1,-2,"prism"],[3,2,-8,"prism"],[16,3,0,"prism"],[14,5,-1,"prism"],[0,1,-2,"prism"],[15,5,-2,"prism"],[2,2,-2,"prism"],[-9,1,-15,"prism"],[5,5,-12,"prism"],[9,4,-1,"prism"],[9,5,0,"prism"],[3,2,-9,"prism"],[0,1,-4,"prism"],[11,4,1,"prism"],[7,5,-3,"miniprism"],[7,5,-5,"miniprism"],[4,4,3,"miniprism"],[-7,5,-11,"miniprism"],[-2,2,-4,"miniprism"],[9,5,3,"miniprism"],[7,5,-4,"miniprism"],[4,4,4,"miniprism"]],"enemies":[[15,5,-1]],"links":[{"type":"switch-trigger","from":"1,2,-13","to":"2,3,-13"},{"type":"switch-trigger","from":"11,4,0","to":"12,4,-1"},{"type":"switch-trigger","from":"11,4,0","to":"13,4,-1"},{"type":"teleporter-link","k1":"7,5,-11","k2":"-7,4,-12"},{"type":"teleporter-link","k1":"-6,4,-12","k2":"-10,5,-13"},{"type":"teleporter-link","k1":"13,4,1","k2":"7,5,-10"}]}',"9.json":'{"name":"Goose Labyrinth2","world":4,"par":400,"start":[21,0,19],"exit":[19,0,19],"blocks":[[1,0,1,"normal",{}],[1,0,3,"normal",{}],[1,0,2,"normal",{}],[1,0,5,"normal",{}],[1,0,4,"normal",{}],[1,0,7,"normal",{}],[1,0,6,"normal",{}],[3,0,7,"shaker",{}],[2,0,7,"normal",{}],[3,0,5,"normal",{}],[3,0,6,"normal",{}],[3,0,3,"normal",{}],[3,0,4,"shaker",{}],[5,0,3,"shaker",{}],[4,0,3,"shaker",{}],[5,0,1,"normal",{}],[5,0,2,"normal",{}],[7,0,1,"normal",{}],[6,0,1,"shaker",{}],[9,0,1,"normal",{}],[8,0,1,"normal",{}],[11,0,1,"normal",{}],[10,0,1,"normal",{}],[11,0,3,"normal",{}],[11,0,2,"normal",{}],[13,0,3,"shaker",{}],[12,0,3,"normal",{}],[15,0,3,"normal",{}],[14,0,3,"normal",{}],[17,0,3,"normal",{}],[16,0,3,"normal",{}],[17,0,5,"normal",{}],[17,0,4,"normal",{}],[19,0,5,"shaker",{}],[18,0,5,"normal",{}],[19,0,7,"shaker",{}],[19,0,6,"normal",{}],[17,0,7,"normal",{}],[18,0,7,"normal",{}],[17,0,9,"shaker",{}],[17,0,8,"normal",{}],[15,0,9,"normal",{}],[16,0,9,"normal",{}],[13,0,9,"normal",{}],[14,0,9,"normal",{}],[13,0,7,"normal",{}],[13,0,8,"shaker",{}],[15,0,7,"normal",{}],[14,0,7,"normal",{}],[15,0,5,"normal",{}],[15,0,6,"normal",{}],[13,0,5,"normal",{}],[14,0,5,"normal",{}],[11,0,5,"normal",{}],[12,0,5,"normal",{}],[11,0,7,"shaker",{}],[11,0,6,"normal",{}],[11,0,9,"normal",{}],[11,0,8,"shaker",{}],[11,0,11,"shaker",{}],[11,0,10,"shaker",{}],[11,0,13,"shaker",{}],[11,0,12,"normal",{}],[11,0,15,"normal",{}],[11,0,14,"normal",{}],[13,0,15,"normal",{}],[12,0,15,"shaker",{}],[13,0,13,"normal",{}],[13,0,14,"normal",{}],[15,0,13,"shaker",{}],[14,0,13,"normal",{}],[15,0,11,"normal",{}],[15,0,12,"normal",{}],[17,0,11,"normal",{}],[16,0,11,"normal",{}],[19,0,11,"shaker",{}],[18,0,11,"shaker",{}],[21,0,11,"shaker",{}],[20,0,11,"normal",{}],[23,0,11,"normal",{}],[22,0,11,"normal",{}],[23,0,9,"shaker",{}],[23,0,10,"normal",{}],[25,0,9,"shaker",{}],[24,0,9,"normal",{}],[25,0,7,"shaker",{}],[25,0,8,"shaker",{}],[27,0,7,"normal",{}],[26,0,7,"normal",{}],[27,0,5,"shaker",{}],[27,0,6,"normal",{}],[29,0,5,"normal",{}],[28,0,5,"normal",{}],[31,0,5,"normal",{}],[30,0,5,"normal",{}],[31,0,7,"normal",{}],[31,0,6,"normal",{}],[31,0,9,"normal",{}],[31,0,8,"shaker",{}],[31,0,11,"normal",{}],[31,0,10,"normal",{}],[29,0,11,"normal",{}],[30,0,11,"normal",{}],[29,0,13,"normal",{}],[29,0,12,"normal",{}],[27,0,13,"normal",{}],[28,0,13,"normal",{}],[27,0,11,"normal",{}],[27,0,12,"normal",{}],[25,0,11,"normal",{}],[26,0,11,"normal",{}],[25,0,13,"normal",{}],[25,0,12,"shaker",{}],[23,0,13,"normal",{}],[24,0,13,"normal",{}],[23,0,15,"normal",{}],[23,0,14,"shaker",{}],[25,0,15,"normal",{}],[24,0,15,"normal",{}],[27,0,15,"normal",{}],[26,0,15,"shaker",{}],[27,0,17,"shaker",{}],[27,0,16,"normal",{}],[29,0,17,"normal",{}],[28,0,17,"normal",{}],[29,0,19,"normal",{}],[29,0,18,"normal",{}],[29,0,21,"normal",{}],[29,0,20,"normal",{}],[31,0,21,"shaker",{}],[30,0,21,"normal",{}],[31,0,23,"shaker",{}],[31,0,22,"normal",{}],[33,0,23,"normal",{}],[32,0,23,"normal",{}],[35,0,23,"normal",{}],[34,0,23,"normal",{}],[37,0,23,"shaker",{}],[36,0,23,"normal",{}],[37,0,21,"normal",{}],[37,0,22,"normal",{}],[39,0,21,"normal",{}],[38,0,21,"normal",{}],[39,0,23,"normal",{}],[39,0,22,"normal",{}],[39,0,25,"shaker",{}],[39,0,24,"shaker",{}],[39,0,27,"shaker",{}],[39,0,26,"normal",{}],[37,0,27,"normal",{}],[38,0,27,"shaker",{}],[37,0,25,"normal",{}],[37,0,26,"normal",{}],[35,0,25,"shaker",{}],[36,0,25,"normal",{}],[33,0,25,"normal",{}],[34,0,25,"shaker",{}],[33,0,27,"shaker",{}],[33,0,26,"shaker",{}],[35,0,27,"normal",{}],[34,0,27,"normal",{}],[35,0,29,"shaker",{}],[35,0,28,"shaker",{}],[37,0,29,"normal",{}],[36,0,29,"normal",{}],[39,0,29,"normal",{}],[38,0,29,"normal",{}],[39,0,31,"normal",{}],[39,0,30,"shaker",{}],[39,0,33,"normal",{}],[39,0,32,"shaker",{}],[39,0,35,"normal",{}],[39,0,34,"normal",{}],[37,0,35,"normal",{}],[38,0,35,"normal",{}],[37,0,33,"normal",{}],[37,0,34,"shaker",{}],[35,0,33,"normal",{}],[36,0,33,"shaker",{}],[35,0,35,"normal",{}],[35,0,34,"normal",{}],[35,0,37,"normal",{}],[35,0,36,"normal",{}],[35,0,39,"normal",{}],[35,0,38,"normal",{}],[33,0,39,"normal",{}],[34,0,39,"normal",{}],[33,0,37,"normal",{}],[33,0,38,"shaker",{}],[31,0,37,"normal",{}],[32,0,37,"shaker",{}],[31,0,35,"normal",{}],[31,0,36,"normal",{}],[29,0,35,"shaker",{}],[30,0,35,"shaker",{}],[29,0,37,"normal",{}],[29,0,36,"normal",{}],[29,0,39,"normal",{}],[29,0,38,"normal",{}],[31,0,39,"shaker",{}],[30,0,39,"normal",{}],[27,0,39,"normal",{}],[28,0,39,"normal",{}],[25,0,39,"shaker",{}],[26,0,39,"normal",{}],[23,0,39,"normal",{}],[24,0,39,"normal",{}],[21,0,39,"normal",{}],[22,0,39,"normal",{}],[19,0,39,"shaker",{}],[20,0,39,"shaker",{}],[17,0,39,"normal",{}],[18,0,39,"normal",{}],[17,0,37,"normal",{}],[17,0,38,"normal",{}],[17,0,35,"normal",{}],[17,0,36,"normal",{}],[19,0,35,"normal",{}],[18,0,35,"shaker",{}],[19,0,37,"normal",{}],[19,0,36,"normal",{}],[21,0,37,"normal",{}],[20,0,37,"normal",{}],[21,0,35,"normal",{}],[21,0,36,"normal",{}],[23,0,35,"normal",{}],[22,0,35,"normal",{}],[23,0,33,"shaker",{}],[23,0,34,"normal",{}],[23,0,31,"shaker",{}],[23,0,32,"normal",{}],[23,0,29,"normal",{}],[23,0,30,"normal",{}],[21,0,29,"normal",{}],[22,0,29,"shaker",{}],[21,0,31,"normal",{}],[21,0,30,"normal",{}],[19,0,31,"normal",{}],[20,0,31,"normal",{}],[19,0,33,"shaker",{}],[19,0,32,"normal",{}],[17,0,33,"shaker",{}],[18,0,33,"normal",{}],[15,0,33,"normal",{}],[16,0,33,"normal",{}],[15,0,35,"normal",{}],[15,0,34,"normal",{}],[13,0,35,"normal",{}],[14,0,35,"normal",{}],[13,0,33,"normal",{}],[13,0,34,"normal",{}],[13,0,31,"normal",{}],[13,0,32,"normal",{}],[15,0,31,"normal",{}],[14,0,31,"shaker",{}],[15,0,29,"normal",{}],[15,0,30,"normal",{}],[13,0,29,"normal",{}],[14,0,29,"normal",{}],[11,0,29,"normal",{}],[12,0,29,"normal",{}],[9,0,29,"shaker",{}],[10,0,29,"normal",{}],[9,0,31,"normal",{}],[9,0,30,"normal",{}],[7,0,31,"normal",{}],[8,0,31,"normal",{}],[5,0,31,"normal",{}],[6,0,31,"normal",{}],[3,0,31,"normal",{}],[4,0,31,"normal",{}],[3,0,29,"normal",{}],[3,0,30,"normal",{}],[5,0,29,"normal",{}],[4,0,29,"normal",{}],[5,0,27,"normal",{}],[5,0,28,"normal",{}],[3,0,27,"shaker",{}],[4,0,27,"shaker",{}],[3,0,25,"normal",{}],[3,0,26,"normal",{}],[1,0,25,"normal",{}],[2,0,25,"normal",{}],[1,0,27,"normal",{}],[1,0,26,"normal",{}],[1,0,29,"normal",{}],[1,0,28,"normal",{}],[1,0,31,"normal",{}],[1,0,30,"normal",{}],[1,0,33,"shaker",{}],[1,0,32,"normal",{}],[3,0,33,"shaker",{}],[2,0,33,"shaker",{}],[3,0,35,"normal",{}],[3,0,34,"normal",{}],[5,0,35,"normal",{}],[4,0,35,"normal",{}],[5,0,33,"shaker",{}],[5,0,34,"shaker",{}],[7,0,33,"shaker",{}],[6,0,33,"normal",{}],[9,0,33,"normal",{}],[8,0,33,"shaker",{}],[9,0,35,"normal",{}],[9,0,34,"normal",{}],[9,0,37,"shaker",{}],[9,0,36,"shaker",{}],[11,0,37,"normal",{}],[10,0,37,"normal",{}],[11,0,39,"normal",{}],[11,0,38,"normal",{}],[13,0,39,"normal",{}],[12,0,39,"normal",{}],[13,0,37,"normal",{}],[13,0,38,"normal",{}],[15,0,37,"normal",{}],[14,0,37,"normal",{}],[15,0,39,"normal",{}],[15,0,38,"normal",{}],[9,0,39,"shaker",{}],[10,0,39,"normal",{}],[7,0,39,"normal",{}],[8,0,39,"normal",{}],[5,0,39,"normal",{}],[6,0,39,"normal",{}],[3,0,39,"shaker",{}],[4,0,39,"normal",{}],[3,0,37,"normal",{}],[3,0,38,"normal",{}],[5,0,37,"normal",{}],[4,0,37,"shaker",{}],[7,0,37,"normal",{}],[6,0,37,"normal",{}],[7,0,35,"normal",{}],[7,0,36,"normal",{}],[1,0,37,"normal",{}],[2,0,37,"shaker",{}],[1,0,35,"normal",{}],[1,0,36,"shaker",{}],[1,0,39,"shaker",{}],[1,0,38,"normal",{}],[11,0,35,"normal",{}],[11,0,36,"shaker",{}],[11,0,33,"normal",{}],[11,0,34,"normal",{}],[11,0,31,"shaker",{}],[11,0,32,"normal",{}],[1,0,23,"normal",{}],[1,0,24,"normal",{}],[1,0,21,"normal",{}],[1,0,22,"normal",{}],[1,0,19,"normal",{}],[1,0,20,"normal",{}],[3,0,19,"normal",{}],[2,0,19,"shaker",{}],[5,0,19,"normal",{}],[4,0,19,"normal",{}],[5,0,17,"shaker",{}],[5,0,18,"shaker",{}],[7,0,17,"shaker",{}],[6,0,17,"normal",{}],[7,0,15,"shaker",{}],[7,0,16,"normal",{}],[7,0,13,"normal",{}],[7,0,14,"normal",{}],[9,0,13,"shaker",{}],[8,0,13,"normal",{}],[9,0,11,"normal",{}],[9,0,12,"normal",{}],[7,0,11,"normal",{}],[8,0,11,"normal",{}],[5,0,11,"shaker",{}],[6,0,11,"normal",{}],[5,0,9,"normal",{}],[5,0,10,"normal",{}],[3,0,9,"normal",{}],[4,0,9,"normal",{}],[1,0,9,"normal",{}],[2,0,9,"normal",{}],[1,0,11,"shaker",{}],[1,0,10,"normal",{}],[1,0,13,"normal",{}],[1,0,12,"normal",{}],[3,0,13,"normal",{}],[2,0,13,"normal",{}],[3,0,11,"normal",{}],[3,0,12,"normal",{}],[3,0,15,"normal",{}],[3,0,14,"normal",{}],[3,0,17,"normal",{}],[3,0,16,"normal",{}],[1,0,17,"normal",{}],[2,0,17,"normal",{}],[1,0,15,"normal",{}],[1,0,16,"normal",{}],[5,0,15,"normal",{}],[4,0,15,"normal",{}],[5,0,13,"shaker",{}],[5,0,14,"normal",{}],[7,0,9,"normal",{}],[6,0,9,"normal",{}],[9,0,9,"normal",{}],[8,0,9,"normal",{}],[9,0,7,"normal",{}],[9,0,8,"normal",{}],[9,0,5,"normal",{}],[9,0,6,"normal",{}],[9,0,3,"normal",{}],[9,0,4,"normal",{}],[7,0,3,"shaker",{}],[8,0,3,"shaker",{}],[7,0,5,"normal",{}],[7,0,4,"normal",{}],[5,0,5,"shaker",{}],[6,0,5,"normal",{}],[5,0,7,"shaker",{}],[5,0,6,"normal",{}],[7,0,7,"shaker",{}],[6,0,7,"normal",{}],[9,0,15,"normal",{}],[9,0,14,"normal",{}],[9,0,17,"normal",{}],[9,0,16,"normal",{}],[11,0,17,"shaker",{}],[10,0,17,"shaker",{}],[13,0,17,"normal",{}],[12,0,17,"normal",{}],[13,0,19,"normal",{}],[13,0,18,"normal",{}],[11,0,19,"normal",{}],[12,0,19,"normal",{}],[9,0,19,"normal",{}],[10,0,19,"shaker",{}],[9,0,21,"normal",{}],[9,0,20,"normal",{}],[7,0,21,"shaker",{}],[8,0,21,"normal",{}],[5,0,21,"normal",{}],[6,0,21,"shaker",{}],[5,0,23,"normal",{}],[5,0,22,"shaker",{}],[7,0,23,"normal",{}],[6,0,23,"normal",{}],[9,0,23,"normal",{}],[8,0,23,"normal",{}],[11,0,23,"normal",{}],[10,0,23,"normal",{}],[11,0,21,"shaker",{}],[11,0,22,"normal",{}],[13,0,21,"normal",{}],[12,0,21,"normal",{}],[15,0,21,"normal",{}],[14,0,21,"normal",{}],[17,0,21,"normal",{}],[16,0,21,"normal",{}],[17,0,19,"normal",{}],[17,0,20,"normal",{}],[19,0,19,"normal",{}],[18,0,19,"shaker",{}],[19,0,21,"normal",{}],[19,0,20,"shaker",{}],[19,0,23,"normal",{}],[19,0,22,"normal",{}],[19,0,25,"shaker",{}],[19,0,24,"normal",{}],[21,0,25,"normal",{}],[20,0,25,"normal",{}],[21,0,23,"shaker",{}],[21,0,24,"shaker",{}],[21,0,21,"normal",{}],[21,0,22,"normal",{}],[23,0,21,"shaker",{}],[22,0,21,"normal",{}],[23,0,19,"normal",{}],[23,0,20,"normal",{}],[21,0,19,"shaker",{}],[22,0,19,"normal",{}],[21,0,17,"normal",{}],[21,0,18,"shaker",{}],[23,0,17,"normal",{}],[22,0,17,"normal",{}],[25,0,17,"shaker",{}],[24,0,17,"normal",{}],[25,0,19,"normal",{}],[25,0,18,"shaker",{}],[25,0,21,"shaker",{}],[25,0,20,"normal",{}],[25,0,23,"normal",{}],[25,0,22,"normal",{}],[23,0,23,"normal",{}],[24,0,23,"normal",{}],[23,0,25,"shaker",{}],[23,0,24,"normal",{}],[25,0,25,"normal",{}],[24,0,25,"normal",{}],[27,0,25,"normal",{}],[26,0,25,"normal",{}],[27,0,27,"shaker",{}],[27,0,26,"shaker",{}],[27,0,29,"normal",{}],[27,0,28,"normal",{}],[29,0,29,"normal",{}],[28,0,29,"shaker",{}],[29,0,27,"normal",{}],[29,0,28,"normal",{}],[29,0,25,"normal",{}],[29,0,26,"shaker",{}],[29,0,23,"normal",{}],[29,0,24,"shaker",{}],[27,0,23,"normal",{}],[28,0,23,"shaker",{}],[27,0,21,"shaker",{}],[27,0,22,"shaker",{}],[27,0,19,"shaker",{}],[27,0,20,"shaker",{}],[31,0,25,"normal",{}],[30,0,25,"normal",{}],[31,0,27,"normal",{}],[31,0,26,"normal",{}],[31,0,29,"normal",{}],[31,0,28,"normal",{}],[33,0,29,"normal",{}],[32,0,29,"shaker",{}],[33,0,31,"normal",{}],[33,0,30,"normal",{}],[35,0,31,"shaker",{}],[34,0,31,"shaker",{}],[37,0,31,"normal",{}],[36,0,31,"shaker",{}],[33,0,33,"normal",{}],[33,0,32,"normal",{}],[33,0,35,"normal",{}],[33,0,34,"normal",{}],[31,0,33,"shaker",{}],[32,0,33,"normal",{}],[29,0,33,"shaker",{}],[30,0,33,"normal",{}],[27,0,33,"normal",{}],[28,0,33,"shaker",{}],[27,0,31,"normal",{}],[27,0,32,"normal",{}],[25,0,31,"normal",{}],[26,0,31,"normal",{}],[25,0,33,"normal",{}],[25,0,32,"normal",{}],[25,0,35,"normal",{}],[25,0,34,"shaker",{}],[25,0,37,"normal",{}],[25,0,36,"normal",{}],[23,0,37,"normal",{}],[24,0,37,"normal",{}],[27,0,37,"normal",{}],[26,0,37,"shaker",{}],[27,0,35,"shaker",{}],[27,0,36,"normal",{}],[25,0,29,"normal",{}],[25,0,30,"shaker",{}],[25,0,27,"normal",{}],[25,0,28,"shaker",{}],[23,0,27,"normal",{}],[24,0,27,"normal",{}],[21,0,27,"normal",{}],[22,0,27,"normal",{}],[19,0,27,"normal",{}],[20,0,27,"normal",{}],[19,0,29,"normal",{}],[19,0,28,"shaker",{}],[17,0,29,"normal",{}],[18,0,29,"normal",{}],[17,0,27,"shaker",{}],[17,0,28,"normal",{}],[17,0,25,"normal",{}],[17,0,26,"shaker",{}],[15,0,25,"normal",{}],[16,0,25,"normal",{}],[15,0,27,"shaker",{}],[15,0,26,"normal",{}],[13,0,27,"normal",{}],[14,0,27,"normal",{}],[13,0,25,"normal",{}],[13,0,26,"normal",{}],[11,0,25,"normal",{}],[12,0,25,"normal",{}],[11,0,27,"normal",{}],[11,0,26,"normal",{}],[9,0,27,"normal",{}],[10,0,27,"normal",{}],[7,0,27,"normal",{}],[8,0,27,"normal",{}],[7,0,29,"normal",{}],[7,0,28,"shaker",{}],[7,0,25,"normal",{}],[7,0,26,"shaker",{}],[5,0,25,"shaker",{}],[6,0,25,"normal",{}],[9,0,25,"shaker",{}],[8,0,25,"normal",{}],[13,0,23,"normal",{}],[13,0,24,"normal",{}],[15,0,23,"normal",{}],[14,0,23,"normal",{}],[17,0,23,"shaker",{}],[16,0,23,"normal",{}],[17,0,31,"normal",{}],[17,0,30,"normal",{}],[29,0,31,"normal",{}],[28,0,31,"normal",{}],[31,0,31,"normal",{}],[30,0,31,"shaker",{}],[21,0,15,"normal",{}],[21,0,16,"normal",{}],[21,0,13,"normal",{}],[21,0,14,"normal",{}],[19,0,13,"normal",{}],[20,0,13,"normal",{}],[17,0,13,"normal",{}],[18,0,13,"normal",{}],[17,0,15,"normal",{}],[17,0,14,"normal",{}],[15,0,15,"normal",{}],[16,0,15,"normal",{}],[15,0,17,"shaker",{}],[15,0,16,"normal",{}],[15,0,19,"normal",{}],[15,0,18,"normal",{}],[17,0,17,"normal",{}],[16,0,17,"normal",{}],[19,0,17,"normal",{}],[18,0,17,"shaker",{}],[19,0,15,"normal",{}],[19,0,16,"normal",{}],[3,0,23,"normal",{}],[4,0,23,"normal",{}],[3,0,21,"normal",{}],[3,0,22,"normal",{}],[7,0,19,"normal",{}],[7,0,20,"shaker",{}],[21,0,33,"shaker",{}],[20,0,33,"normal",{}],[37,0,39,"normal",{}],[36,0,39,"normal",{}],[37,0,37,"normal",{}],[37,0,38,"normal",{}],[39,0,37,"normal",{}],[38,0,37,"shaker",{}],[39,0,39,"normal",{}],[39,0,38,"shaker",{}],[39,0,19,"normal",{}],[39,0,20,"normal",{}],[37,0,19,"normal",{}],[38,0,19,"shaker",{}],[35,0,19,"normal",{}],[36,0,19,"normal",{}],[35,0,21,"normal",{}],[35,0,20,"normal",{}],[33,0,21,"normal",{}],[34,0,21,"normal",{}],[33,0,19,"normal",{}],[33,0,20,"normal",{}],[33,0,17,"normal",{}],[33,0,18,"normal",{}],[35,0,17,"normal",{}],[34,0,17,"normal",{}],[35,0,15,"normal",{}],[35,0,16,"normal",{}],[35,0,13,"normal",{}],[35,0,14,"shaker",{}],[33,0,13,"normal",{}],[34,0,13,"normal",{}],[33,0,11,"normal",{}],[33,0,12,"normal",{}],[33,0,9,"normal",{}],[33,0,10,"normal",{}],[35,0,9,"normal",{}],[34,0,9,"normal",{}],[35,0,7,"normal",{}],[35,0,8,"normal",{}],[37,0,7,"normal",{}],[36,0,7,"normal",{}],[37,0,5,"shaker",{}],[37,0,6,"normal",{}],[35,0,5,"normal",{}],[36,0,5,"shaker",{}],[35,0,3,"normal",{}],[35,0,4,"normal",{}],[35,0,1,"normal",{}],[35,0,2,"shaker",{}],[33,0,1,"normal",{}],[34,0,1,"shaker",{}],[33,0,3,"normal",{}],[33,0,2,"normal",{}],[33,0,5,"normal",{}],[33,0,4,"normal",{}],[33,0,7,"normal",{}],[33,0,6,"normal",{}],[31,0,3,"shaker",{}],[32,0,3,"shaker",{}],[29,0,3,"normal",{}],[30,0,3,"shaker",{}],[29,0,1,"normal",{}],[29,0,2,"normal",{}],[31,0,1,"normal",{}],[30,0,1,"normal",{}],[27,0,1,"normal",{}],[28,0,1,"normal",{}],[25,0,1,"normal",{}],[26,0,1,"shaker",{}],[25,0,3,"normal",{}],[25,0,2,"normal",{}],[27,0,3,"shaker",{}],[26,0,3,"normal",{}],[23,0,3,"normal",{}],[24,0,3,"shaker",{}],[21,0,3,"normal",{}],[22,0,3,"normal",{}],[21,0,1,"normal",{}],[21,0,2,"shaker",{}],[23,0,1,"normal",{}],[22,0,1,"normal",{}],[19,0,1,"normal",{}],[20,0,1,"normal",{}],[17,0,1,"normal",{}],[18,0,1,"normal",{}],[15,0,1,"normal",{}],[16,0,1,"normal",{}],[13,0,1,"normal",{}],[14,0,1,"normal",{}],[19,0,3,"normal",{}],[19,0,2,"normal",{}],[21,0,5,"normal",{}],[21,0,4,"normal",{}],[23,0,5,"normal",{}],[22,0,5,"normal",{}],[23,0,7,"normal",{}],[23,0,6,"normal",{}],[21,0,7,"normal",{}],[22,0,7,"normal",{}],[21,0,9,"normal",{}],[21,0,8,"normal",{}],[19,0,9,"normal",{}],[20,0,9,"normal",{}],[25,0,5,"normal",{}],[24,0,5,"normal",{}],[37,0,1,"normal",{}],[36,0,1,"normal",{}],[37,0,3,"normal",{}],[37,0,2,"normal",{}],[39,0,3,"normal",{}],[38,0,3,"normal",{}],[39,0,5,"normal",{}],[39,0,4,"normal",{}],[39,0,7,"normal",{}],[39,0,6,"normal",{}],[39,0,9,"normal",{}],[39,0,8,"normal",{}],[39,0,11,"normal",{}],[39,0,10,"normal",{}],[37,0,11,"normal",{}],[38,0,11,"normal",{}],[35,0,11,"normal",{}],[36,0,11,"normal",{}],[37,0,13,"normal",{}],[37,0,12,"shaker",{}],[37,0,15,"shaker",{}],[37,0,14,"shaker",{}],[37,0,17,"normal",{}],[37,0,16,"normal",{}],[39,0,17,"normal",{}],[38,0,17,"normal",{}],[39,0,15,"normal",{}],[39,0,16,"normal",{}],[39,0,13,"normal",{}],[39,0,14,"normal",{}],[37,0,9,"normal",{}],[37,0,10,"normal",{}],[39,0,1,"normal",{}],[39,0,2,"normal",{}],[31,0,13,"normal",{}],[32,0,13,"normal",{}],[31,0,15,"shaker",{}],[31,0,14,"normal",{}],[33,0,15,"normal",{}],[32,0,15,"normal",{}],[31,0,17,"normal",{}],[31,0,16,"normal",{}],[31,0,19,"shaker",{}],[31,0,18,"normal",{}],[29,0,15,"normal",{}],[30,0,15,"shaker",{}],[27,0,9,"normal",{}],[27,0,10,"normal",{}],[29,0,9,"normal",{}],[28,0,9,"normal",{}],[29,0,7,"normal",{}],[29,0,8,"shaker",{}],[13,0,11,"shaker",{}],[14,0,11,"normal",{}],[3,0,1,"normal",{}],[4,0,1,"normal",{}],[38,0,34,"normal",{}],[23,1,39,"moving",{"targetX":23,"targetY":1,"targetZ":2}],[18,2,20,"bridge",{}],[18,2,21,"bridge",{}],[19,2,22,"bridge",{}],[19,2,23,"bridge",{}],[20,2,23,"bridge",{}],[20,2,22,"bridge",{}],[21,2,21,"bridge",{}],[21,2,19,"bridge",{}],[20,2,18,"bridge",{}],[20,2,16,"bridge",{}],[19,2,16,"bridge",{}],[18,2,16,"bridge",{}],[17,2,16,"bridge",{}],[16,2,17,"bridge",{}],[16,2,19,"bridge",{}],[17,2,20,"bridge",{}],[17,2,21,"bridge",{}],[19,2,21,"bridge",{}],[20,2,20,"bridge",{}],[20,2,19,"bridge",{}],[19,2,18,"bridge",{}],[18,2,18,"bridge",{}],[18,2,19,"bridge",{}],[19,2,19,"bridge",{}],[21,2,18,"bridge",{}],[20,2,21,"bridge",{}],[21,2,22,"bridge",{}],[22,2,23,"bridge",{}],[22,2,22,"bridge",{}],[23,2,22,"bridge",{}],[23,2,21,"bridge",{}],[23,2,19,"bridge",{}],[23,2,18,"bridge",{}],[22,2,16,"bridge",{}],[20,2,15,"bridge",{}],[19,2,15,"bridge",{}],[18,2,15,"bridge",{}],[18,2,17,"bridge",{}],[19,2,20,"bridge",{}],[24,2,21,"bridge",{}],[24,2,20,"bridge",{}],[25,2,19,"bridge",{}],[24,2,18,"bridge",{}],[23,2,17,"bridge",{}],[21,2,17,"bridge",{}],[20,2,17,"bridge",{}],[19,2,17,"bridge",{}],[17,2,19,"bridge",{}],[18,2,22,"bridge",{}],[21,2,23,"bridge",{}],[25,2,18,"bridge",{}],[24,2,17,"bridge",{}],[21,2,16,"bridge",{}],[24,2,19,"bridge",{}],[24,2,16,"bridge",{}],[23,2,16,"bridge",{}],[23,2,20,"bridge",{}],[25,2,16,"bridge",{}],[25,2,14,"bridge",{}],[24,2,14,"bridge",{}],[22,2,17,"bridge",{}],[22,2,21,"bridge",{}],[22,2,20,"bridge",{}],[21,2,20,"bridge",{}],[22,2,19,"bridge",{}],[22,2,18,"bridge",{}],[16,2,18,"bridge",{}],[15,2,17,"bridge",{}],[15,2,18,"bridge",{}],[15,2,19,"bridge",{}],[17,2,15,"bridge",{}],[17,2,14,"bridge",{}],[16,2,16,"bridge",{}],[16,2,21,"bridge",{}],[16,2,22,"bridge",{}],[16,2,23,"bridge",{}],[17,2,23,"bridge",{}],[17,2,22,"bridge",{}],[16,2,20,"bridge",{}],[17,2,24,"bridge",{}],[18,2,23,"bridge",{}],[17,2,18,"bridge",{}],[17,2,17,"bridge",{}],[20,2,24,"bridge",{}],[21,2,26,"bridge",{}],[22,2,28,"bridge",{}],[22,2,29,"bridge",{}],[22,2,25,"bridge",{}],[21,2,24,"bridge",{}],[22,2,26,"bridge",{}],[23,2,26,"bridge",{}],[23,2,25,"bridge",{}],[23,2,24,"bridge",{}],[22,2,27,"bridge",{}],[23,2,23,"bridge",{}],[22,2,24,"bridge",{}],[24,2,23,"bridge",{}],[25,2,22,"bridge",{}],[25,2,20,"bridge",{}],[25,2,21,"bridge",{}],[25,2,24,"bridge",{}],[25,2,26,"bridge",{}],[25,2,27,"bridge",{}],[25,2,25,"bridge",{}],[24,2,26,"bridge",{}],[24,2,28,"bridge",{}],[25,2,28,"bridge",{}],[25,2,23,"bridge",{}],[26,2,21,"bridge",{}],[26,2,18,"bridge",{}],[26,2,20,"bridge",{}],[26,2,22,"bridge",{}],[26,2,23,"bridge",{}],[26,2,25,"bridge",{}],[27,2,26,"bridge",{}],[28,2,26,"bridge",{}],[28,2,25,"bridge",{}],[28,2,24,"bridge",{}],[27,2,24,"bridge",{}],[24,2,25,"bridge",{}],[26,2,24,"bridge",{}],[24,2,24,"bridge",{}],[24,2,22,"bridge",{}],[23,2,27,"bridge",{}],[23,2,28,"bridge",{}],[23,2,30,"bridge",{}],[23,2,29,"bridge",{}],[22,2,30,"bridge",{}],[23,2,31,"bridge",{}],[24,2,31,"bridge",{}],[24,2,30,"bridge",{}],[25,2,29,"bridge",{}],[24,2,27,"bridge",{}],[24,2,29,"bridge",{}],[25,2,17,"bridge",{}],[24,2,15,"bridge",{}],[23,2,13,"bridge",{}],[23,2,12,"bridge",{}],[23,2,11,"bridge",{}],[22,2,11,"bridge",{}],[22,2,13,"bridge",{}],[25,2,15,"bridge",{}],[25,2,13,"bridge",{}],[25,2,12,"bridge",{}],[24,2,12,"bridge",{}],[24,2,11,"bridge",{}],[21,2,15,"bridge",{}],[23,2,9,"bridge",{}],[23,2,8,"bridge",{}],[23,2,14,"bridge",{}],[23,2,10,"bridge",{}],[22,2,10,"bridge",{}],[22,2,12,"bridge",{}],[23,2,15,"bridge",{}],[22,2,15,"bridge",{}],[22,2,14,"bridge",{}],[25,2,10,"bridge",{}],[26,2,6,"bridge",{}],[26,2,5,"bridge",{}],[27,2,4,"bridge",{}],[27,2,5,"bridge",{}],[27,2,6,"bridge",{}],[27,2,7,"bridge",{}],[27,2,8,"bridge",{}],[28,2,7,"bridge",{}],[28,2,6,"bridge",{}],[26,2,7,"bridge",{}],[25,2,8,"bridge",{}],[25,2,9,"bridge",{}],[24,2,8,"bridge",{}],[24,2,7,"bridge",{}],[24,2,6,"bridge",{}],[23,2,6,"bridge",{}],[22,2,6,"bridge",{}],[22,2,7,"bridge",{}],[21,2,11,"bridge",{}],[21,2,13,"bridge",{}],[22,2,8,"bridge",{}],[21,2,6,"bridge",{}],[21,2,7,"bridge",{}],[24,2,10,"bridge",{}],[24,2,9,"bridge",{}],[22,2,5,"bridge",{}],[27,2,3,"bridge",{}],[28,2,1,"bridge",{}],[27,2,1,"bridge",{}],[27,2,2,"bridge",{}],[25,2,6,"bridge",{}],[23,2,5,"bridge",{}],[21,2,4,"bridge",{}],[21,2,5,"bridge",{}],[23,2,7,"bridge",{}],[23,2,4,"bridge",{}],[22,2,3,"bridge",{}],[23,2,3,"bridge",{}],[24,2,5,"bridge",{}],[25,2,5,"bridge",{}],[25,2,4,"bridge",{}],[24,2,4,"bridge",{}],[21,2,33,"bridge",{}],[21,2,34,"bridge",{}],[22,2,33,"bridge",{}],[23,2,32,"bridge",{}],[24,2,32,"bridge",{}],[22,2,31,"bridge",{}],[22,2,32,"bridge",{}],[22,2,34,"bridge",{}],[23,2,34,"bridge",{}],[23,2,33,"bridge",{}],[21,2,31,"bridge",{}],[23,2,35,"bridge",{}],[24,2,36,"bridge",{}],[25,2,36,"bridge",{}],[25,2,35,"bridge",{}],[25,2,34,"bridge",{}],[24,2,34,"bridge",{}],[24,2,33,"bridge",{}],[22,2,35,"bridge",{}],[23,2,36,"bridge",{}],[21,2,35,"bridge",{}],[21,2,36,"bridge",{}],[21,2,37,"bridge",{}],[22,2,37,"bridge",{}],[23,2,37,"bridge",{}],[20,2,37,"bridge",{}],[20,2,38,"bridge",{}],[21,2,38,"bridge",{}],[22,2,38,"bridge",{}],[23,2,38,"bridge",{}],[24,2,38,"bridge",{}],[24,2,37,"bridge",{}],[20,2,39,"bridge",{}],[19,2,39,"bridge",{}],[22,2,39,"bridge",{}],[23,2,39,"bridge",{}],[24,2,39,"bridge",{}],[25,2,38,"bridge",{}],[25,2,39,"bridge",{}],[27,2,38,"bridge",{}],[29,2,38,"bridge",{}],[30,2,38,"bridge",{}],[28,2,38,"bridge",{}],[25,2,37,"bridge",{}],[22,2,36,"bridge",{}],[20,2,34,"bridge",{}],[24,2,35,"bridge",{}],[26,2,37,"bridge",{}],[26,2,38,"bridge",{}],[19,2,34,"bridge",{}],[18,2,34,"bridge",{}],[17,2,34,"bridge",{}],[16,2,34,"bridge",{}],[15,2,34,"bridge",{}],[15,2,35,"bridge",{}],[14,2,35,"bridge",{}],[13,2,35,"bridge",{}],[12,2,35,"bridge",{}],[11,2,35,"bridge",{}],[11,2,36,"bridge",{}],[10,2,36,"bridge",{}],[9,2,36,"bridge",{}],[8,2,35,"bridge",{}],[15,2,21,"bridge",{}],[14,2,21,"bridge",{}],[13,2,21,"bridge",{}],[12,2,21,"bridge",{}],[11,2,21,"bridge",{}],[10,2,21,"bridge",{}],[9,2,21,"bridge",{}],[8,2,21,"bridge",{}],[7,2,21,"bridge",{}],[6,2,21,"bridge",{}],[5,2,21,"bridge",{}],[4,2,21,"bridge",{}],[3,2,21,"bridge",{}],[20,2,11,"bridge",{}],[18,2,12,"bridge",{}],[17,2,12,"bridge",{}],[16,2,12,"bridge",{}],[15,2,12,"bridge",{}],[14,2,12,"bridge",{}],[13,2,12,"bridge",{}],[12,2,12,"bridge",{}],[11,2,12,"bridge",{}],[10,2,12,"bridge",{}],[9,2,12,"bridge",{}],[8,2,12,"bridge",{}],[7,2,12,"bridge",{}],[6,2,12,"bridge",{}],[5,2,13,"bridge",{}],[4,2,13,"bridge",{}],[19,2,11,"bridge",{}],[18,2,11,"bridge",{}],[19,2,12,"bridge",{}],[21,2,12,"bridge",{}],[21,2,29,"bridge",{}],[20,2,29,"bridge",{}],[19,2,29,"bridge",{}],[18,2,29,"bridge",{}],[17,2,29,"bridge",{}],[16,2,29,"bridge",{}],[15,2,29,"bridge",{}],[14,2,29,"bridge",{}],[13,2,29,"bridge",{}],[12,2,29,"bridge",{}],[11,2,29,"bridge",{}],[10,2,29,"bridge",{}],[9,2,29,"bridge",{}],[8,2,29,"bridge",{}],[7,2,29,"bridge",{}],[6,2,29,"bridge",{}],[5,2,29,"bridge",{}],[4,2,29,"bridge",{}],[26,2,14,"bridge",{}],[26,2,13,"bridge",{}],[27,2,13,"bridge",{}],[28,2,13,"bridge",{}],[29,2,13,"bridge",{}],[30,2,13,"bridge",{}],[31,2,13,"bridge",{}],[32,2,13,"bridge",{}],[33,2,13,"bridge",{}],[34,2,13,"bridge",{}],[35,2,13,"bridge",{}],[36,2,13,"bridge",{}],[27,2,22,"bridge",{}],[28,2,22,"bridge",{}],[29,2,22,"bridge",{}],[30,2,22,"bridge",{}],[31,2,22,"bridge",{}],[32,2,22,"bridge",{}],[33,2,22,"bridge",{}],[34,2,22,"bridge",{}],[35,2,22,"bridge",{}],[36,2,22,"bridge",{}],[37,2,22,"bridge",{}],[38,2,22,"bridge",{}],[25,2,33,"bridge",{}],[26,2,33,"bridge",{}],[27,2,33,"bridge",{}],[28,2,33,"bridge",{}],[29,2,33,"bridge",{}],[30,2,32,"bridge",{}],[31,2,32,"bridge",{}],[32,2,32,"bridge",{}],[33,2,32,"bridge",{}],[34,2,32,"bridge",{}],[35,2,32,"bridge",{}],[36,2,32,"bridge",{}],[33,2,31,"bridge",{}],[33,2,30,"bridge",{}],[33,2,29,"bridge",{}],[32,2,28,"bridge",{}],[34,2,21,"bridge",{}],[35,2,20,"bridge",{}],[35,2,19,"bridge",{}],[35,2,18,"bridge",{}],[35,2,17,"bridge",{}],[35,2,21,"bridge",{}],[33,2,28,"bridge",{}],[9,2,28,"bridge",{}],[9,2,27,"bridge",{}],[9,2,26,"bridge",{}],[9,2,25,"bridge",{}],[9,2,20,"bridge",{}],[10,2,20,"bridge",{}],[10,2,19,"bridge",{}],[10,2,18,"bridge",{}],[11,2,18,"bridge",{}],[11,2,17,"bridge",{}],[11,2,16,"bridge",{}],[13,2,11,"bridge",{}],[14,2,10,"bridge",{}],[14,2,9,"bridge",{}],[15,2,8,"bridge",{}],[15,2,7,"bridge",{}],[15,2,6,"bridge",{}],[16,2,5,"bridge",{}],[16,2,4,"bridge",{}],[8,2,36,"bridge",{}],[7,2,35,"bridge",{}],[7,2,36,"bridge",{}],[6,2,36,"bridge",{}],[5,2,35,"bridge",{}],[4,2,35,"bridge",{}],[3,2,35,"bridge",{}],[2,2,36,"bridge",{}],[2,2,37,"bridge",{}],[1,2,38,"bridge",{}],[2,2,39,"bridge",{}],[2,2,38,"bridge",{}],[10,2,35,"bridge",{}],[10,2,37,"bridge",{}],[9,2,38,"bridge",{}],[9,2,39,"bridge",{}],[9,2,40,"bridge",{}],[2,2,21,"bridge",{}],[2,2,22,"bridge",{}],[0,2,22,"bridge",{}],[0,2,23,"bridge",{}],[1,2,24,"bridge",{}],[1,2,23,"bridge",{}],[1,2,22,"bridge",{}],[1,2,21,"bridge",{}],[3,2,29,"bridge",{}],[2,2,29,"bridge",{}],[1,2,28,"bridge",{}],[1,2,27,"bridge",{}],[0,2,27,"bridge",{}],[0,2,26,"bridge",{}],[-1,2,26,"bridge",{}],[-1,2,27,"bridge",{}],[-1,2,28,"bridge",{}],[2,2,13,"bridge",{}],[1,2,14,"bridge",{}],[1,2,13,"bridge",{}],[0,2,13,"bridge",{}],[0,2,14,"bridge",{}],[0,2,15,"bridge",{}],[0,2,16,"bridge",{}],[-1,2,16,"bridge",{}],[0,2,17,"bridge",{}],[0,2,25,"bridge",{}],[4,2,15,"bridge",{}],[4,2,14,"bridge",{}],[3,2,13,"bridge",{}],[3,2,12,"bridge",{}],[2,2,12,"bridge",{}],[4,2,10,"bridge",{}],[5,2,10,"bridge",{}],[6,2,11,"bridge",{}],[6,2,10,"bridge",{}],[5,2,9,"bridge",{}],[4,2,8,"bridge",{}],[4,2,7,"bridge",{}],[3,2,7,"bridge",{}],[4,2,6,"bridge",{}],[4,2,5,"bridge",{}],[4,2,4,"bridge",{}],[14,2,6,"bridge",{}],[13,2,6,"bridge",{}],[11,2,6,"bridge",{}],[10,2,6,"bridge",{}],[9,2,6,"bridge",{}],[9,2,5,"bridge",{}],[8,2,5,"bridge",{}],[12,2,7,"bridge",{}],[13,2,7,"bridge",{}],[14,2,7,"bridge",{}],[12,2,6,"bridge",{}],[14,2,8,"bridge",{}],[14,2,11,"bridge",{}],[26,2,8,"bridge",{}],[29,2,6,"bridge",{}],[30,2,6,"bridge",{}],[31,2,6,"bridge",{}],[32,2,6,"bridge",{}],[33,2,6,"bridge",{}],[34,2,6,"bridge",{}],[35,2,6,"bridge",{}],[35,2,5,"bridge",{}],[35,2,4,"bridge",{}],[36,2,4,"bridge",{}],[36,2,5,"bridge",{}],[37,2,5,"bridge",{}],[37,2,4,"bridge",{}],[37,2,14,"bridge",{}],[37,2,13,"bridge",{}],[37,2,12,"bridge",{}],[36,2,11,"bridge",{}],[37,2,11,"bridge",{}],[37,2,10,"bridge",{}],[38,2,10,"bridge",{}],[38,2,9,"bridge",{}],[39,2,9,"bridge",{}],[40,2,9,"bridge",{}],[41,2,9,"bridge",{}],[42,2,9,"bridge",{}],[42,2,8,"bridge",{}],[43,2,8,"bridge",{}],[43,2,7,"bridge",{}],[42,2,6,"bridge",{}],[41,2,5,"bridge",{}],[40,2,5,"bridge",{}],[39,2,5,"bridge",{}],[39,2,4,"bridge",{}],[39,2,26,"bridge",{}],[39,2,25,"bridge",{}],[39,2,24,"bridge",{}],[39,2,23,"bridge",{}],[39,2,22,"bridge",{}],[39,2,21,"bridge",{}],[39,2,20,"bridge",{}],[40,2,19,"bridge",{}],[41,2,19,"bridge",{}],[42,2,19,"bridge",{}],[43,2,19,"bridge",{}],[36,2,33,"bridge",{}],[37,2,33,"bridge",{}],[38,2,33,"bridge",{}],[39,2,33,"bridge",{}],[39,2,32,"bridge",{}],[40,2,32,"bridge",{}],[41,2,32,"bridge",{}],[41,2,31,"bridge",{}],[42,2,31,"bridge",{}],[42,2,30,"bridge",{}],[41,2,30,"bridge",{}],[40,2,30,"bridge",{}],[40,2,29,"bridge",{}],[40,2,28,"bridge",{}],[41,2,28,"bridge",{}],[35,2,33,"bridge",{}],[35,2,34,"bridge",{}],[35,2,35,"bridge",{}],[35,2,36,"bridge",{}],[35,2,37,"bridge",{}],[36,2,37,"bridge",{}],[35,2,38,"bridge",{}],[35,2,39,"bridge",{}],[34,2,39,"bridge",{}],[34,2,40,"bridge",{}],[34,2,41,"bridge",{}],[13,2,30,"bridge",{}],[13,2,31,"bridge",{}],[13,2,32,"bridge",{}],[13,2,22,"bridge",{}],[13,2,23,"bridge",{}],[13,2,24,"bridge",{}],[6,2,30,"bridge",{}],[6,2,31,"bridge",{}],[10,2,40,"bridge",{}],[9,2,41,"bridge",{}],[10,2,41,"bridge",{}],[11,2,41,"bridge",{}],[11,2,42,"bridge",{}],[12,2,42,"bridge",{}],[13,2,42,"bridge",{}],[14,2,42,"bridge",{}],[15,2,42,"bridge",{}],[15,2,41,"bridge",{}],[16,2,41,"bridge",{}],[16,2,40,"bridge",{}],[16,2,39,"bridge",{}],[15,2,39,"bridge",{}],[25,2,40,"bridge",{}],[25,2,41,"bridge",{}],[26,2,42,"bridge",{}],[27,2,42,"bridge",{}],[28,2,42,"bridge",{}],[28,2,41,"bridge",{}],[29,2,42,"bridge",{}],[26,2,41,"bridge",{}]],"prisms":[[5,0,13,"prism"],[19,0,15,"prism"],[33,0,35,"prism"],[31,0,19,"prism"],[5,0,25,"prism"],[1,0,35,"prism"],[3,0,11,"prism"],[37,0,31,"prism"]],"enemies":[],"links":[]}',"10.json":'{"name":"Felix","world":4,"par":126,"start":[0,0,0],"exit":[-17,0,17],"blocks":[[0,0,0,"normal",{}],[1,0,0,"normal",{}],[2,0,0,"normal",{}],[3,0,0,"normal",{}],[3,0,-1,"normal",{}],[3,0,-2,"normal",{}],[3,0,-3,"normal",{}],[3,0,-4,"teleporter",{}],[3,0,-5,"normal",{}],[3,0,-6,"normal",{}],[4,0,-6,"normal",{}],[5,0,-6,"normal",{}],[6,0,-6,"normal",{}],[6,0,-7,"normal",{}],[5,0,-7,"normal",{}],[5,0,-8,"normal",{}],[5,0,-9,"normal",{}],[5,0,-10,"normal",{}],[5,0,-11,"booster",{}],[5,0,-12,"normal",{}],[5,0,-13,"normal",{}],[4,0,-13,"normal",{}],[3,0,-13,"teleporter",{}],[3,0,-14,"normal",{}],[4,0,-14,"normal",{}],[5,0,-14,"normal",{}],[6,0,-14,"normal",{}],[7,0,-14,"normal",{}],[8,0,-14,"normal",{}],[9,0,-14,"booster",{}],[10,0,-14,"normal",{}],[11,0,-14,"normal",{}],[12,0,-14,"normal",{}],[12,0,-15,"normal",{}],[13,0,-15,"normal",{}],[14,0,-15,"normal",{}],[14,0,-14,"normal",{}],[14,0,-13,"normal",{}],[14,0,-12,"normal",{}],[14,0,-11,"normal",{}],[14,0,-10,"normal",{}],[15,0,-10,"normal",{}],[16,0,-10,"normal",{}],[17,0,-10,"normal",{}],[17,0,-9,"normal",{}],[17,0,-8,"normal",{}],[17,0,-7,"normal",{}],[17,0,-6,"normal",{}],[16,0,-6,"normal",{}],[15,0,-6,"normal",{}],[14,0,-6,"normal",{}],[13,0,-6,"normal",{}],[13,0,-5,"normal",{}],[13,0,-4,"normal",{}],[13,0,-3,"normal",{}],[14,0,-3,"normal",{}],[15,0,-3,"normal",{}],[16,0,-3,"normal",{}],[17,0,-3,"normal",{}],[17,0,-2,"normal",{}],[17,0,-1,"normal",{}],[17,0,0,"teleporter",{}],[17,0,1,"normal",{}],[17,0,2,"normal",{}],[17,0,3,"normal",{}],[17,0,4,"normal",{}],[17,0,5,"normal",{}],[16,0,5,"normal",{}],[16,0,6,"normal",{}],[16,0,7,"booster",{}],[16,0,8,"booster",{}],[17,0,8,"normal",{}],[17,0,7,"normal",{}],[17,0,6,"normal",{}],[17,0,9,"normal",{}],[17,0,10,"booster",{}],[17,0,11,"normal",{}],[16,0,11,"booster",{}],[15,0,11,"normal",{}],[14,0,11,"normal",{}],[13,0,11,"normal",{}],[12,0,11,"normal",{}],[11,0,11,"normal",{}],[11,0,10,"normal",{}],[11,0,9,"normal",{}],[11,0,8,"normal",{}],[11,0,7,"normal",{}],[10,0,7,"normal",{}],[9,0,7,"booster",{}],[8,0,7,"normal",{}],[7,0,7,"normal",{}],[6,0,7,"normal",{}],[5,0,7,"booster",{}],[5,0,8,"normal",{}],[5,0,9,"normal",{}],[4,0,9,"normal",{}],[3,0,9,"normal",{}],[2,0,9,"normal",{}],[1,0,9,"normal",{}],[0,0,9,"normal",{}],[-1,0,9,"normal",{}],[-2,0,9,"normal",{}],[-3,0,9,"normal",{}],[-4,0,9,"normal",{}],[-5,0,9,"normal",{}],[-6,0,9,"normal",{}],[-7,0,9,"normal",{}],[-7,0,10,"teleporter",{}],[-8,0,10,"normal",{}],[-8,0,11,"normal",{}],[-8,0,12,"normal",{}],[-8,0,13,"normal",{}],[-9,0,13,"normal",{}],[-9,0,12,"normal",{}],[-9,0,11,"normal",{}],[-10,0,11,"normal",{}],[-11,0,11,"normal",{}],[-12,0,11,"normal",{}],[-12,0,10,"normal",{}],[-12,0,9,"normal",{}],[-13,0,9,"normal",{}],[-14,0,9,"normal",{}],[-15,0,9,"normal",{}],[-16,0,9,"teleporter",{}],[-17,0,9,"normal",{}],[-17,0,10,"normal",{}],[-16,0,10,"normal",{}],[-15,0,10,"normal",{}],[-14,0,10,"normal",{}],[-14,0,11,"normal",{}],[-13,0,11,"normal",{}],[-13,0,10,"normal",{}],[-13,0,12,"booster",{}],[-12,0,12,"normal",{}],[-11,0,12,"normal",{}],[-10,0,12,"normal",{}],[-10,0,13,"normal",{}],[-11,0,13,"normal",{}],[-11,0,14,"normal",{}],[-11,0,15,"normal",{}],[-11,0,16,"normal",{}],[-10,0,16,"booster",{}],[-10,0,17,"teleporter",{}],[-11,0,17,"normal",{}],[-12,0,17,"normal",{}],[-13,0,17,"normal",{}],[-14,0,17,"normal",{}],[-15,0,17,"normal",{}],[-16,0,17,"normal",{}],[-17,0,17,"normal",{}],[-17,0,16,"normal",{}],[15,0,5,"normal",{}],[15,1,5,"pushable",{}],[14,0,5,"pressureplate",{}],[16,0,4,"bridge",{}],[16,0,3,"normal",{}],[10,0,11,"normal",{}],[10,1,11,"pushable",{}],[9,0,11,"pressureplate",{}],[11,0,12,"bridge",{}],[11,0,13,"normal",{}]],"prisms":[[16,0,3,"miniprism"],[11,0,13,"miniprism"],[16,0,6,"prism"],[-12,0,9,"prism"],[11,0,7,"prism"],[13,0,-5,"prism"],[3,0,-1,"prism"],[13,0,-4,"prism"],[3,0,9,"prism"],[4,0,-13,"prism"],[11,0,-14,"prism"],[7,0,-14,"prism"],[-10,0,12,"prism"],[13,0,-6,"prism"],[3,0,-3,"prism"],[14,0,11,"prism"]],"enemies":[],"links":[{"type":"teleporter-link","k1":"17,0,0","k2":"-16,0,9"},{"type":"teleporter-link","k1":"3,0,-13","k2":"-7,0,10"},{"type":"teleporter-link","k1":"3,0,-4","k2":"-10,0,17"},{"type":"switch-trigger","from":"14,0,5","to":"16,0,4"},{"type":"switch-trigger","from":"9,0,11","to":"11,0,12"}]}',"11.json":'{"name":"One Bad","world":4,"par":126,"start":[0,0,0],"exit":[-17,0,17],"blocks":[[0,0,0,"normal",{}],[0,0,-1,"normal",{}],[1,0,-1,"normal",{}],[1,0,-2,"normal",{}],[1,0,-3,"normal",{}],[1,0,-4,"normal",{}],[0,0,-4,"booster",{}],[-1,0,-4,"teleporter",{}],[-2,0,-4,"normal",{}],[-2,0,-3,"normal",{}],[-2,0,-2,"normal",{}],[-2,0,-1,"normal",{}],[-2,0,0,"normal",{}],[-2,0,1,"teleporter",{}],[-2,0,2,"normal",{}],[-2,0,3,"booster",{}],[-2,0,4,"normal",{}],[-3,0,4,"normal",{}],[-4,0,4,"booster",{}],[-5,0,4,"normal",{}],[-6,0,4,"normal",{}],[-6,0,3,"booster",{}],[-6,0,2,"normal",{}],[-7,0,2,"normal",{}],[-8,0,2,"normal",{}],[-9,0,2,"normal",{}],[-10,0,2,"normal",{}],[-10,0,3,"normal",{}],[-10,0,4,"normal",{}],[-10,0,5,"normal",{}],[-11,0,5,"normal",{}],[-12,0,5,"normal",{}],[-13,0,5,"normal",{}],[-14,0,5,"normal",{}],[-14,0,4,"normal",{}],[-14,0,3,"normal",{}],[-15,0,3,"normal",{}],[-16,0,3,"switch",{}],[-17,0,3,"bridge",{}],[-17,0,4,"normal",{}],[-17,0,5,"normal",{}],[-17,0,6,"switch",{}],[-17,0,7,"normal",{}],[-17,0,8,"bridge",{}],[-17,0,9,"bridge",{}],[-17,0,10,"normal",{}],[-17,0,11,"normal",{}],[-17,0,12,"normal",{}],[-17,0,13,"normal",{}],[-17,0,14,"normal",{}],[-17,0,15,"normal",{}],[-16,0,15,"normal",{}],[-16,0,14,"normal",{}],[-16,0,13,"normal",{}],[-15,0,13,"booster",{}],[-14,0,13,"booster",{}],[-13,0,13,"normal",{}],[-12,0,13,"booster",{}],[-12,0,12,"normal",{}],[-13,0,12,"normal",{}],[-14,0,12,"normal",{}],[-15,0,12,"normal",{}],[-15,0,11,"normal",{}],[-15,0,10,"normal",{}],[-15,0,9,"normal",{}],[-15,0,8,"normal",{}],[-15,0,7,"normal",{}],[-16,0,7,"normal",{}],[-16,0,6,"booster",{}],[-15,0,6,"normal",{}],[-15,0,5,"normal",{}],[-15,0,4,"normal",{}],[-16,0,4,"normal",{}],[-16,0,5,"normal",{}],[-14,0,6,"normal",{}],[-14,0,7,"normal",{}],[-14,0,8,"normal",{}],[-14,0,9,"normal",{}],[-14,0,10,"normal",{}],[-13,0,10,"normal",{}],[-12,0,10,"normal",{}],[-11,0,10,"normal",{}],[-10,0,10,"normal",{}],[-9,0,10,"normal",{}],[-9,0,11,"normal",{}],[-9,0,12,"teleporter",{}],[-10,0,12,"normal",{}],[-11,0,12,"normal",{}],[-11,0,13,"normal",{}],[-11,0,14,"normal",{}],[-11,0,15,"normal",{}],[-11,0,16,"normal",{}],[-11,0,17,"normal",{}],[-12,0,17,"normal",{}],[-13,0,17,"normal",{}],[-14,0,17,"normal",{}],[-15,0,17,"normal",{}],[-15,0,16,"normal",{}],[-15,0,15,"normal",{}],[-15,0,14,"normal",{}],[-14,0,14,"normal",{}],[-13,0,14,"normal",{}],[-12,0,14,"normal",{}],[-12,0,15,"normal",{}],[-12,0,16,"normal",{}],[-13,0,16,"normal",{}],[-14,0,16,"normal",{}],[-14,0,15,"normal",{}],[-13,0,15,"normal",{}],[-16,0,16,"normal",{}],[-17,0,16,"normal",{}],[-17,0,17,"normal",{}],[-16,0,17,"teleporter",{}],[-10,0,17,"normal",{}],[-9,0,17,"booster",{}],[-8,0,17,"normal",{}],[-7,0,17,"normal",{}],[-6,0,17,"booster",{}],[-5,0,17,"normal",{}],[-4,0,17,"normal",{}],[-3,0,17,"normal",{}],[-2,0,17,"normal",{}],[-1,0,17,"normal",{}],[0,0,17,"normal",{}],[1,0,17,"normal",{}],[2,0,17,"teleporter",{}],[3,0,17,"teleporter",{}],[3,0,16,"normal",{}],[4,0,16,"normal",{}],[4,0,17,"normal",{}],[5,0,17,"normal",{}],[6,0,17,"normal",{}],[7,0,17,"switch",{}],[7,0,16,"bridge",{}],[7,0,15,"normal",{}],[7,0,14,"normal",{}],[8,0,14,"normal",{}],[9,0,14,"normal",{}],[10,0,14,"normal",{}],[11,0,14,"normal",{}],[12,0,14,"normal",{}],[13,0,14,"normal",{}],[14,0,14,"booster",{}],[15,0,14,"normal",{}],[16,0,14,"normal",{}],[17,0,14,"normal",{}],[17,0,15,"normal",{}],[17,0,16,"normal",{}],[16,0,16,"normal",{}],[15,0,16,"normal",{}],[15,0,15,"normal",{}],[7,0,13,"moving",{"targetX":7,"targetY":0,"targetZ":12,"speed":1.2}],[7,0,11,"normal",{}]],"prisms":[[7,0,11,"miniprism"],[-12,0,16,"prism"],[-3,0,17,"prism"],[13,0,14,"prism"],[4,0,17,"prism"],[-14,0,16,"prism"],[-10,0,10,"prism"],[1,0,-4,"prism"],[-13,0,14,"prism"],[-14,0,10,"prism"],[-14,0,17,"prism"],[-17,0,10,"prism"],[-12,0,5,"prism"],[-2,0,-4,"prism"],[-10,0,17,"prism"]],"enemies":[[-13,0,15]],"links":[{"type":"switch-trigger","from":"7,0,17","to":"7,0,16"},{"type":"switch-trigger","from":"-16,0,3","to":"-17,0,3"},{"type":"switch-trigger","from":"-17,0,6","to":"-17,0,8"},{"type":"switch-trigger","from":"-17,0,6","to":"-17,0,9"},{"type":"teleporter-link","k1":"-2,0,1","k2":"2,0,17"},{"type":"teleporter-link","k1":"-9,0,12","k2":"-16,0,17"},{"type":"teleporter-link","k1":"3,0,17","k2":"-1,0,-4"}]}'};kp();Dp();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
