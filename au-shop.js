(()=>{
 const offline=false;
// fzstd 0.1.1
/*MIT License

Copyright (c) 2020 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
const fz=(()=>{const self={},module=undefined,exports=undefined,define=undefined;!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(['fzstd',f]):(typeof self!='undefined'?self:this).fzstd=f()}(function(){var _e={};"use strict";var r=ArrayBuffer,t=Uint8Array,e=Uint16Array,n=Int16Array,a=Uint32Array,s=Int32Array,i=function(r,e,n){if(t.prototype.slice)return t.prototype.slice.call(r,e,n);(null==e||e<0)&&(e=0),(null==n||n>r.length)&&(n=r.length);var a=new t(n-e);return a.set(r.subarray(e,n)),a},o=function(r,e,n,a){if(t.prototype.fill)return t.prototype.fill.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;++n)r[n]=e;return r},u=function(r,e,n,a){if(t.prototype.copyWithin)return t.prototype.copyWithin.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;)r[e++]=r[n++]};_e.ZstdErrorCode={InvalidData:0,WindowSizeTooLarge:1,InvalidBlockType:2,FSEAccuracyTooHigh:3,DistanceTooFarBack:4,UnexpectedEOF:5};var h=["invalid zstd data","window size too large (>2046MB)","invalid block type","FSE accuracy too high","match distance too far back","unexpected EOF"],f=function(r,t,e){var n=Error(t||h[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,f),!e)throw n;return n},l=function(r,t,e){for(var n=0,a=0;n<e;++n)a|=r[t++]<<(n<<3);return a},v=function(r,t){return(r[t]|r[t+1]<<8|r[t+2]<<16|r[t+3]<<24)>>>0},c=function(r,e){var n=r[0]|r[1]<<8|r[2]<<16;if(3126568==n&&253==r[3]){var a=r[4],i=a>>5&1,o=a>>2&1,u=3&a,h=a>>6;8&a&&f(0);var c=6-i,b=3==u?4:u,y=l(r,c,b),p=h?1<<h:i,w=l(r,c+=b,p)+(1==h&&256),g=w;if(!i){var d=1<<10+(r[5]>>3);g=d+(d>>3)*(7&r[5])}g>2145386496&&f(1);var m=new t((1==e?w||g:e?0:g)+12);return m[0]=1,m[4]=4,m[8]=8,{b:c+p,y:0,l:0,d:y,w:e&&1!=e?e:m.subarray(12),e:g,o:new s(m.buffer,0,3),u:w,c:o,m:Math.min(131072,g)}}if(25481893==(n>>4|r[3]<<20))return v(r,4)+8;f(0)},b=function(r){for(var t=0;1<<t<=r;++t);return t-1},y=function(a,s,i){var o=4+(s<<3),u=5+(15&a[s]);u>i&&f(3);for(var h=1<<u,l=h,v=-1,c=-1,y=-1,p=h,w=new r(512+(h<<2)),g=new n(w,0,256),d=new e(w,0,256),m=new e(w,512,h),z=512+(h<<1),E=new t(w,z,h),k=new t(w,z+h);v<255&&l>0;){var A=b(l+1),T=o>>3,x=(1<<A+1)-1,F=(a[T]|a[T+1]<<8|a[T+2]<<16)>>(7&o)&x,S=(1<<A)-1,B=x-l-1,I=F&S;if(I<B?(o+=A,F=I):(o+=A+1,F>S&&(F-=B)),g[++v]=--F,-1==F?(l+=F,E[--p]=v):l-=F,!F)do{var U=o>>3;c=(a[U]|a[U+1]<<8)>>(7&o)&3,o+=2,v+=c}while(3==c)}(v>255||l)&&f(0);for(var D=0,M=(h>>1)+(h>>3)+3,W=h-1,O=0;O<=v;++O){var j=g[O];if(j<1)d[O]=-j;else for(y=0;y<j;++y){E[D]=O;do{D=D+M&W}while(D>=p)}}for(D&&f(0),y=0;y<h;++y){var C=d[E[y]]++,H=k[y]=u-b(C);m[y]=(C<<H)-h}return[o+7>>3,{b:u,s:E,n:k,t:m}]},p=function(r,n){var a=0,s=-1,i=new t(292),u=r[n],h=i.subarray(0,256),l=i.subarray(256,268),v=new e(i.buffer,268);if(u<128){var c=y(r,n+1,6),p=c[1],w=c[0]<<3,g=r[n+=u];g||f(0);for(var d=0,m=0,z=p.b,E=z,k=(++n<<3)-8+b(g);!((k-=z)<w);){var A=k>>3;if(h[++s]=p.s[d+=(r[A]|r[A+1]<<8)>>(7&k)&(1<<z)-1],(k-=E)<w)break;h[++s]=p.s[m+=(r[A=k>>3]|r[A+1]<<8)>>(7&k)&(1<<E)-1],z=p.n[d],d=p.t[d],E=p.n[m],m=p.t[m]}++s>255&&f(0)}else{for(s=u-127;a<s;a+=2){var T=r[++n];h[a]=T>>4,h[a+1]=15&T}++n}var x=0;for(a=0;a<s;++a)(I=h[a])>11&&f(0),x+=I&&1<<I-1;var F=b(x)+1,S=1<<F,B=S-x;for(B&B-1&&f(0),h[s++]=b(B)+1,a=0;a<s;++a){var I;++l[h[a]=(I=h[a])&&F+1-I]}var U=new t(S<<1),D=U.subarray(0,S),M=U.subarray(S);for(v[F]=0,a=F;a>0;--a){var W=v[a];o(M,a,W,v[a-1]=W+l[a]*(1<<F-a))}for(v[0]!=S&&f(0),a=0;a<s;++a){var O=h[a];if(O){var j=v[O];o(D,a,j,v[O]=j+(1<<F-O))}}return[n,{n:M,b:F,s:D}]},w=y(new t([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],g=y(new t([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],d=y(new t([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],m=function(r,t){for(var e=r.length,n=new s(e),a=0;a<e;++a)n[a]=t,t+=1<<r[a];return n},z=new t(new s([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),E=m(z,0),k=new t(new s([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),A=m(k,3),T=function(r,t,e){var n=r.length,a=t.length,s=r[n-1],i=(1<<e.b)-1,o=-e.b;s||f(0);for(var u=0,h=e.b,l=(n<<3)-8+b(s)-h,v=-1;l>o&&v<a;){var c=l>>3;t[++v]=e.s[u=(u<<h|(r[c]|r[c+1]<<8|r[c+2]<<16)>>(7&l))&i],l-=h=e.n[u]}l==o&&v+1==a||f(0)},x=function(r,t,e){var n=6,a=t.length+3>>2,s=a<<1,i=a+s;T(r.subarray(n,n+=r[0]|r[1]<<8),t.subarray(0,a),e),T(r.subarray(n,n+=r[2]|r[3]<<8),t.subarray(a,s),e),T(r.subarray(n,n+=r[4]|r[5]<<8),t.subarray(s,i),e),T(r.subarray(n),t.subarray(i),e)},F=function(r,n,a){var s,u=n.b,h=r[u],l=h>>1&3;n.l=1&h;var v=h>>3|r[u+1]<<5|r[u+2]<<13,c=(u+=3)+v;if(1==l){if(u>=r.length)return;return n.b=u+1,a?(o(a,r[u],n.y,n.y+=v),a):o(new t(v),r[u])}if(!(c>r.length)){if(0==l)return n.b=c,a?(a.set(r.subarray(u,c),n.y),n.y+=v,a):i(r,u,c);if(2==l){var m=r[u],F=3&m,S=m>>2&3,B=m>>4,I=0,U=0;F<2?1&S?B|=r[++u]<<4|(2&S&&r[++u]<<12):B=m>>3:(U=S,S<2?(B|=(63&r[++u])<<4,I=r[u]>>6|r[++u]<<2):2==S?(B|=r[++u]<<4|(3&r[++u])<<12,I=r[u]>>2|r[++u]<<6):(B|=r[++u]<<4|(63&r[++u])<<12,I=r[u]>>6|r[++u]<<2|r[++u]<<10)),++u;var D=a?a.subarray(n.y,n.y+n.m):new t(n.m),M=D.length-B;if(0==F)D.set(r.subarray(u,u+=B),M);else if(1==F)o(D,r[u++],M);else{var W=n.h;if(2==F){var O=p(r,u);I+=u-(u=O[0]),n.h=W=O[1]}else W||f(0);(U?x:T)(r.subarray(u,u+=I),D.subarray(M),W)}var j=r[u++];if(j){255==j?j=32512+(r[u++]|r[u++]<<8):j>127&&(j=j-128<<8|r[u++]);var C=r[u++];3&C&&f(0);for(var H=[g,d,w],L=2;L>-1;--L){var Z=C>>2+(L<<1)&3;if(1==Z){var q=new t([0,0,r[u++]]);H[L]={s:q.subarray(2,3),n:q.subarray(0,1),t:new e(q.buffer,0,1),b:0}}else 2==Z?(u=(s=y(r,u,9-(1&L)))[0],H[L]=s[1]):3==Z&&(n.t||f(0),H[L]=n.t[L])}var G=n.t=H,J=G[0],K=G[1],N=G[2],P=r[c-1];P||f(0);var Q=(c<<3)-8+b(P)-N.b,R=Q>>3,V=0,X=(r[R]|r[R+1]<<8)>>(7&Q)&(1<<N.b)-1,Y=(r[R=(Q-=K.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<K.b)-1,$=(r[R=(Q-=J.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<J.b)-1;for(++j;--j;){var _=N.s[X],rr=N.n[X],tr=J.s[$],er=J.n[$],nr=K.s[Y],ar=K.n[Y],sr=1<<nr,ir=sr+((r[R=(Q-=nr)>>3]|r[R+1]<<8|r[R+2]<<16|r[R+3]<<24)>>>(7&Q)&sr-1);R=(Q-=k[tr])>>3;var or=A[tr]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<k[tr])-1);R=(Q-=z[_])>>3;var ur=E[_]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<z[_])-1);if(R=(Q-=rr)>>3,X=N.t[X]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<rr)-1),R=(Q-=er)>>3,$=J.t[$]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<er)-1),R=(Q-=ar)>>3,Y=K.t[Y]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<ar)-1),ir>3)n.o[2]=n.o[1],n.o[1]=n.o[0],n.o[0]=ir-=3;else{var hr=ir-(0!=ur);hr?(ir=3==hr?n.o[0]-1:n.o[hr],hr>1&&(n.o[2]=n.o[1]),n.o[1]=n.o[0],n.o[0]=ir):ir=n.o[0]}for(L=0;L<ur;++L)D[V+L]=D[M+L];M+=ur;var fr=(V+=ur)-ir;if(fr<0){var lr=-fr,vr=n.e+fr;for(lr>or&&(lr=or),L=0;L<lr;++L)D[V+L]=n.w[vr+L];V+=lr,or-=lr,fr=0}for(L=0;L<or;++L)D[V+L]=D[fr+L];V+=or}if(V!=M)for(;M<D.length;)D[V++]=D[M++];else V=D.length;a?n.y+=V:D=i(D,0,V)}else if(a){if(n.y+=B,M)for(L=0;L<B;++L)D[L]=D[M+L]}else M&&(D=i(D,M));return n.b=c,D}f(2)}},S=function(r,e){if(1==r.length)return r[0];for(var n=new t(e),a=0,s=0;a<r.length;++a){var i=r[a];n.set(i,s),s+=i.length}return n};function B(r,t){for(var e=[],n=+!t,a=0,s=0;r.length;){var i=c(r,n||t);if("object"==typeof i){for(n?(t=null,i.w.length==i.u&&(e.push(t=i.w),s+=i.u)):(e.push(t),i.e=0);!i.l;){var o=F(r,i,t);o||f(5),t?i.e=i.y:(e.push(o),s+=o.length,u(i.w,0,o.length),i.w.set(o,i.w.length-o.length))}a=i.b+4*i.c}else a=i;r=r.subarray(a)}return S(e,s)}_e.decompress=B;var I=function(){function r(r){this.ondata=r,this.c=[],this.l=0,this.z=0}return r.prototype.push=function(r,e){if("number"==typeof this.s){var n=Math.min(r.length,this.s);r=r.subarray(n),this.s-=n}var a=r.length+this.l;if(!this.s){if(e){if(!a)return void this.ondata(new t(0),!0);a<5&&f(5)}else if(a<18)return this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),"number"==typeof(this.s=c(r)))return this.push(r,e)}if("number"!=typeof this.s){if(a<(this.z||3))return e&&f(5),this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),!this.z&&a<(this.z=2&r[this.s.b]?4:3+(r[this.s.b]>>3|r[this.s.b+1]<<5|r[this.s.b+2]<<13)))return e&&f(5),this.c.push(r),void(this.l=a);for(this.z=0;;){var s=F(r,this.s);if(!s){e&&f(5);var i=r.subarray(this.s.b);return this.s.b=0,this.c.push(i),void(this.l+=i.length)}if(this.ondata(s,!1),u(this.s.w,0,s.length),this.s.w.set(s,this.s.w.length-s.length),this.s.l){var o=r.subarray(this.s.b);return this.s=4*this.s.c,void this.push(o,e)}}}else e&&f(5)},r}();_e.Decompress=I;return _e})
return self.fzstd})();
 // AU09 restores exactly the source GLB bytes, including floats, seams and tangents.
 function unpack1009(input){
   const header=new DataView(input);
   if(header.getUint32(0,true)!==0x39305541)return input;
   const size=header.getUint32(4,true),ops=header.getUint32(8,true),offset=12+12*ops;
   if(size+offset!==input.byteLength||ops>65536)throw Error("Ukuran data model tidak cocok");
   const raw=new Uint8Array(input,offset),out=raw.slice();
   let end=0;
   for(let i=0;i<ops;i++){
     const p=i*12+12,s=header.getUint32(p,true),n=header.getUint32(p+4,true),w=header.getUint32(p+8,true);
     if(s<end||s+n>size||![2,8,12,16].includes(w)||n%w)throw Error("Urutan data model tidak valid");
     const rows=n/w;
     if(w===2){
       let x=0;
       for(let j=0;j<rows;j++){x=(x+raw[s+j]+256*raw[s+rows+j])&65535;out[s+2*j]=x;out[s+2*j+1]=x>>>8}
     }else{
       for(let j=0;j<w;j++)for(let k=0,a=s+j*rows,b=s+j;k<rows;k++,b+=w)out[b]=raw[a+k];
     }
     end=s+n;
   }
   return out.buffer
 }
 // GLB V1022. All model revisions share three immutable PNG byte ranges.
 let sharedPNG;
 function surfaces22(){
   if(!sharedPNG)sharedPNG=auData('models/surface.bin?v=10220').then(async response=>{
     if(!response.ok)throw Error('HTTP '+response.status);
     const bytes=new Uint8Array(await response.arrayBuffer());
     if(bytes.length!==69672)throw Error('Ukuran tekstur tidak sesuai');
     if(globalThis.crypto?.subtle){
       const sha=await crypto.subtle.digest('SHA-256',bytes);
       if(Array.from(new Uint8Array(sha),x=>x.toString(16).padStart(2,'0')).join('')!=='2cbfc102debc25697e058d1110aad163e8647f985f7e920d26e3a041a2f8738f')throw Error('Tekstur tidak cocok');
     }
     return bytes
   }).catch(error=>{sharedPNG=null;throw error});
   return sharedPNG
 }
 async function restore22(bytes){
   const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
   if(bytes.length<8||v.getUint32(0,true)!==0x32325541)return unpack1009(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length));
   const count=v.getUint32(4,true),start=8+12*count;
   if(count<1||count>64||start+12>bytes.length||v.getUint32(start,true)!==0x39305541)throw Error('Struktur data model rusak');
   const table=await surfaces22(),stream=bytes.slice(start);
   let min=12+12*v.getUint32(start+8,true);
   for(let j=0;j<count;j++){
     const p=j*12+8,dest=v.getUint32(p,true),src=v.getUint32(p+4,true),len=v.getUint32(p+8,true);
     if(dest<min||dest+len>stream.length||src+len>table.length)throw Error('Rentang gambar di luar berkas');
     stream.set(table.subarray(src,src+len),dest);min=dest+len
   }
   return unpack1009(stream.buffer)
 }
 async function decode1009(response){
   const dat=await response.arrayBuffer();
   if(dat.byteLength<4)throw Error('Arsip kosong');
   if(new DataView(dat).getUint32(0,true)===0xfd2fb528){
     const bytes=fz.decompress(new Uint8Array(dat));
     return restore22(bytes)
   }
   return unpack1009(await new Response(new Blob([dat]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())
 }
 const buffers81=new Map();let used81=0;
 async function read(sku,signal){
   if(signal?.aborted)throw signal.reason;
   // Avoid repeated transfer and decompression after editing a material or changing editions.
   if(buffers81.has(sku)){
     const hit=buffers81.get(sku);buffers81.delete(sku);buffers81.set(sku,hit);
     return hit.slice(0)
   }
   if(!/^auren-\d{3}$/.test(sku))throw Error('SKU');
   if(!offline)surfaces22().catch(()=>{});
   const response=await auData('models/'+sku+(offline?'.glb':'.bin?v=10220'),{signal});
   if(!response.ok)throw Error('HTTP '+response.status);
   const bytes=(offline?await response.arrayBuffer():await decode1009(response));
   const head=new DataView(bytes);
   if(head.getUint32(0,true)!==0x46546c67||head.getUint32(4,true)!==2||head.getUint32(8,true)!==bytes.byteLength)throw Error("GLB");
   if(bytes.byteLength<=8*1024*1024&&!signal?.aborted){
      while(buffers81.size&&(buffers81.size>=6||used81+bytes.byteLength>16*1024*1024)){
        const oldest=buffers81.keys().next().value;
        used81-=buffers81.get(oldest).byteLength;buffers81.delete(oldest)
      }
      if(!buffers81.has(sku)){buffers81.set(sku,bytes.slice(0));used81+=bytes.byteLength}
   }
   return bytes
 }
 window.AurenMesh={read,decode1009};
 document.addEventListener("click",async event=>{
   const b=event.target.closest("[data-glb40]"); if(!b||b.disabled)return;
   const sku=b.dataset.glb40,initial=b.textContent;
   b.disabled=true;b.textContent="Memuat…";
   try{
     await window.engine81?.();const src=await read(sku),latest=b.hasAttribute("data-glb55"),hd=b.hasAttribute("data-hd43");
     const pro1018=b.hasAttribute("data-glb1018"),pro1013=b.hasAttribute("data-glb1013"),pro1012=b.hasAttribute("data-glb1012"),pro1011=b.hasAttribute("data-glb1011"),pro1010=b.hasAttribute("data-glb1010"),pro1009=b.hasAttribute("data-glb1009"),pro1008=b.hasAttribute("data-glb1008"),pro1007=b.hasAttribute("data-glb1007"),pro1006=b.hasAttribute("data-glb1006"),pro1005=b.hasAttribute("data-glb1005"),pro1004=b.hasAttribute("data-glb1004"),pro1003=b.hasAttribute("data-glb1003"),pro1002=b.hasAttribute("data-glb1002"),pro1001=b.hasAttribute("data-glb1001"),pro1000=b.hasAttribute("data-glb1000"),pro500=b.hasAttribute("data-glb500"),pro300=b.hasAttribute("data-glb300"),top150=b.hasAttribute("data-glb150"),pro=b.hasAttribute("data-glb81"),next=b.hasAttribute("data-glb80"),buf=pro1018?(await Auren1018.model(src,sku)).output:pro1013?(await Auren1013.model(src,sku)).output:pro1012?(await Auren1012.model(src,sku)).output:pro1011?(await Auren1011.model(src,sku)).output:pro1010?(await Auren1010.model(src,sku)).output:pro1009?(await Auren1009.model(src,sku)).output:pro1008?(await Auren1008.model(src,sku)).output:pro1007?(await Auren1007.model(src,sku)).output:pro1006?(await Auren1006.model(src,sku)).output:pro1005?(await Auren1005.model(src,sku)).output:pro1004?(await Auren1004.model(src,sku)).output:pro1003?(await Auren1003.model(src,sku)).output:pro1002?(await Auren1002.model(src,sku)).output:pro1001?(await Auren1001.model(src,sku)).output:pro1000?(await Auren1000.model(src,sku)).output:pro500?(await Auren500.model(src,sku)).output:pro300?(await Auren300.model(src,sku)).output:top150?(await Auren150.model(src,sku)).output:pro?(await Auren81.model(src,sku)).output:next?(await Auren80.model(src,sku)).output:latest?(await Auren55.model(src,sku)).output:hd?Auren43.buildGLB(src).output:src,a=document.createElement("a");
     a.href=URL.createObjectURL(new Blob([buf],{type:"model/gltf-binary"}));
     a.download=sku+(pro1018?"-V1018.glb":pro1013?"-V1013.glb":pro1012?"-V1012.glb":pro1011?"-V1011.glb":pro1010?"-V1010.glb":pro1009?"-V1009.glb":pro1008?"-V1008.glb":pro1007?"-V1007.glb":pro1006?"-V1006.glb":pro1005?"-V1005.glb":pro1004?"-V1004.glb":pro1003?"-V1003.glb":pro1002?"-V1002.glb":pro1001?"-V1001.glb":pro1000?"-V1000.glb":pro500?"-V500.glb":pro300?"-V300.glb":top150?"-V150.glb":pro?"-V81.glb":next?"-V80.glb":latest?"-V55.glb":hd?'-V43.glb':'.glb');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);b.textContent=initial
   }catch{b.textContent="Gagal · coba lagi";b.title="Gunakan server lokal dan peramban terbaru."}
   finally{b.disabled=false}
 })
})();

;
// 1,000 synthetic buyer profiles for demonstration only; no real people or contact channels.
const DEMO_BUYERS = (() => {
 const first=["Aditya","Aisyah","Andi","Anisa","Ari","Aulia","Bagas","Bintang","Citra","Daffa","Dewi","Dimas","Fajar","Farah","Fikri","Fitri","Gita","Hana","Indra","Intan","Kevin","Laila","Maya","Nadia","Naufal","Putri","Raka","Rani","Rizky","Salsabila","Taufik","Tiara","Vina","Wahyu","Yusuf","Zahra"];
 const last=["Pratama","Putri","Saputra","Wijaya","Ramadhan","Permata","Maulana","Lestari","Hidayat","Kusuma","Ananda","Firmansyah","Pangestu","Wulandari","Nugroho","Pertiwi","Setiawan","Utami","Akbar","Siregar","Mahendra","Safitri","Kurniawan","Amalia"];
 const cities=["Makassar","Jakarta","Bandung","Surabaya","Yogyakarta","Semarang","Denpasar","Medan","Malang","Balikpapan","Palembang","Manado","Pekanbaru","Banjarmasin","Mataram","Pontianak"];
 const rng=(n)=>((n*9301+49297)%233280)/233280;
 const buyers=[];
 for(let i=1;i<=1000;i++){
   const a=Math.floor(rng(i)*first.length), b=Math.floor(rng(i+1001)*last.length), city=Math.floor(rng(i+2001)*cities.length);
   const orders=1+Math.floor(rng(i+3001)*8), spend=(250000+Math.floor(rng(i+4001)*48)*125000)*orders;
   const date=new Date(Date.UTC(2025,0,1)+Math.floor(rng(i+5001)*670)*86400000);
   buyers.push({id:"AUR-BUY-"+String(i).padStart(4,"0"),name:first[a]+" "+last[b],email:"pembeli"+String(i).padStart(4,"0")+"@example.test",phone:"+62 8XX-XXX-"+String(1000+i).slice(-4),city:cities[city],joined:date.toISOString().slice(0,10),orders,spend});
 }
 return buyers;
})();


// Seller and courier records are intentionally synthetic demo data.
const DEMO_SELLERS = () => [...new Set(CATALOG.map(p=>p.brand))].map((brand,i)=>({
 id:"AUR-SELL-"+String(i+1).padStart(3,"0"),
 name:brand+" Official Demo Store",
 brand,
 email:"seller"+String(i+1).padStart(3,"0")+"@example.test",
 city:["Jakarta","Bandung","Surabaya","Makassar","Yogyakarta"][i%5],
 status:"Aktif · demo",
 products:CATALOG.filter(p=>p.brand===brand).length,
 note:"Penjual contoh; bukan toko/mitra terverifikasi"
}));
const DEMO_COURIERS = [
 {id:"AUR-CR-001",name:"AUREN Express Demo",service:"Reguler",eta:"2–5 hari",coverage:"Kota besar Indonesia",status:"Tersedia · demo"},
 {id:"AUR-CR-002",name:"Nusantara Cargo Demo",service:"Kargo",eta:"3–7 hari",coverage:"Antarkota dan antarpulau",status:"Tersedia · demo"},
 {id:"AUR-CR-003",name:"Kilat Cepat Demo",service:"Ekspres",eta:"1–2 hari",coverage:"Area terpilih",status:"Tersedia · demo"},
 {id:"AUR-CR-004",name:"SameDay Demo Courier",service:"Same-day",eta:"Hari yang sama",coverage:"Area metropolitan terpilih",status:"Tersedia · demo"},
 {id:"AUR-CR-005",name:"Pickup Point Demo",service:"Ambil di titik",eta:"Sesuai jadwal",coverage:"Titik pengambilan demo",status:"Tersedia · demo"}
];


/*! pako.min.js
(The MIT License)

Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
const KEY="auren-demo-v2",RATE=16000,buyerDirectoryPDF="assets/pembeli-demo.pdf";
const [CATALOG,productPhotos,previousCatalogDefaults]=(()=>{
const raw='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',alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
let byte=0,bits=0,i=0;
const bytes=new Uint8Array(Math.floor(raw.replace(/=+$/,"").length*6/8));
for(const char of raw){
 const index=alphabet.indexOf(char);if(index<0)break;
 byte=(byte<<6)|index;bits+=6;
 if(bits>=8){bits-=8;bytes[i++]=byte>>>bits}
}
const module={exports:{}},exports=module.exports;
!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).pako=e()}}(function(){return function r(o,s,f){function l(t,e){if(!s[t]){if(!o[t]){var i="function"==typeof require&&require;if(!e&&i)return i(t,!0);if(d)return d(t,!0);var n=new Error("Cannot find module '"+t+"'");throw n.code="MODULE_NOT_FOUND",n}var a=s[t]={exports:{}};o[t][0].call(a.exports,function(e){return l(o[t][1][e]||e)},a,a.exports,r,o,s,f)}return s[t].exports}for(var d="function"==typeof require&&require,e=0;e<f.length;e++)l(f[e]);return l}({1:[function(e,t,i){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;i.assign=function(e){for(var t,i,n=Array.prototype.slice.call(arguments,1);n.length;){var a=n.shift();if(a){if("object"!=typeof a)throw new TypeError(a+"must be non-object");for(var r in a)t=a,i=r,Object.prototype.hasOwnProperty.call(t,i)&&(e[r]=a[r])}}return e},i.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var a={arraySet:function(e,t,i,n,a){if(t.subarray&&e.subarray)e.set(t.subarray(i,i+n),a);else for(var r=0;r<n;r++)e[a+r]=t[i+r]},flattenChunks:function(e){var t,i,n,a,r,o;for(t=n=0,i=e.length;t<i;t++)n+=e[t].length;for(o=new Uint8Array(n),t=a=0,i=e.length;t<i;t++)r=e[t],o.set(r,a),a+=r.length;return o}},r={arraySet:function(e,t,i,n,a){for(var r=0;r<n;r++)e[a+r]=t[i+r]},flattenChunks:function(e){return[].concat.apply([],e)}};i.setTyped=function(e){e?(i.Buf8=Uint8Array,i.Buf16=Uint16Array,i.Buf32=Int32Array,i.assign(i,a)):(i.Buf8=Array,i.Buf16=Array,i.Buf32=Array,i.assign(i,r))},i.setTyped(n)},{}],2:[function(e,t,i){"use strict";var f=e("./common"),a=!0,r=!0;try{String.fromCharCode.apply(null,[0])}catch(e){a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){r=!1}for(var l=new f.Buf8(256),n=0;n<256;n++)l[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function d(e,t){if(t<65534&&(e.subarray&&r||!e.subarray&&a))return String.fromCharCode.apply(null,f.shrinkBuf(e,t));for(var i="",n=0;n<t;n++)i+=String.fromCharCode(e[n]);return i}l[254]=l[254]=1,i.string2buf=function(e){var t,i,n,a,r,o=e.length,s=0;for(a=0;a<o;a++)55296==(64512&(i=e.charCodeAt(a)))&&a+1<o&&56320==(64512&(n=e.charCodeAt(a+1)))&&(i=65536+(i-55296<<10)+(n-56320),a++),s+=i<128?1:i<2048?2:i<65536?3:4;for(t=new f.Buf8(s),a=r=0;r<s;a++)55296==(64512&(i=e.charCodeAt(a)))&&a+1<o&&56320==(64512&(n=e.charCodeAt(a+1)))&&(i=65536+(i-55296<<10)+(n-56320),a++),i<128?t[r++]=i:(i<2048?t[r++]=192|i>>>6:(i<65536?t[r++]=224|i>>>12:(t[r++]=240|i>>>18,t[r++]=128|i>>>12&63),t[r++]=128|i>>>6&63),t[r++]=128|63&i);return t},i.buf2binstring=function(e){return d(e,e.length)},i.binstring2buf=function(e){for(var t=new f.Buf8(e.length),i=0,n=t.length;i<n;i++)t[i]=e.charCodeAt(i);return t},i.buf2string=function(e,t){var i,n,a,r,o=t||e.length,s=new Array(2*o);for(i=n=0;i<o;)if((a=e[i++])<128)s[n++]=a;else if(4<(r=l[a]))s[n++]=65533,i+=r-1;else{for(a&=2===r?31:3===r?15:7;1<r&&i<o;)a=a<<6|63&e[i++],r--;1<r?s[n++]=65533:a<65536?s[n++]=a:(a-=65536,s[n++]=55296|a>>10&1023,s[n++]=56320|1023&a)}return d(s,n)},i.utf8border=function(e,t){var i;for((t=t||e.length)>e.length&&(t=e.length),i=t-1;0<=i&&128==(192&e[i]);)i--;return i<0?t:0===i?t:i+l[e[i]]>t?i:t}},{"./common":1}],3:[function(e,t,i){"use strict";t.exports=function(e,t,i,n){for(var a=65535&e|0,r=e>>>16&65535|0,o=0;0!==i;){for(i-=o=2e3<i?2e3:i;r=r+(a=a+t[n++]|0)|0,--o;);a%=65521,r%=65521}return a|r<<16|0}},{}],4:[function(e,t,i){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],5:[function(e,t,i){"use strict";var s=function(){for(var e,t=[],i=0;i<256;i++){e=i;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[i]=e}return t}();t.exports=function(e,t,i,n){var a=s,r=n+i;e^=-1;for(var o=n;o<r;o++)e=e>>>8^a[255&(e^t[o])];return-1^e}},{}],6:[function(e,t,i){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],7:[function(e,t,i){"use strict";t.exports=function(e,t){var i,n,a,r,o,s,f,l,d,c,u,h,b,m,w,k,_,g,v,p,x,y,S,E,Z;i=e.state,n=e.next_in,E=e.input,a=n+(e.avail_in-5),r=e.next_out,Z=e.output,o=r-(t-e.avail_out),s=r+(e.avail_out-257),f=i.dmax,l=i.wsize,d=i.whave,c=i.wnext,u=i.window,h=i.hold,b=i.bits,m=i.lencode,w=i.distcode,k=(1<<i.lenbits)-1,_=(1<<i.distbits)-1;e:do{b<15&&(h+=E[n++]<<b,b+=8,h+=E[n++]<<b,b+=8),g=m[h&k];t:for(;;){if(h>>>=v=g>>>24,b-=v,0===(v=g>>>16&255))Z[r++]=65535&g;else{if(!(16&v)){if(0==(64&v)){g=m[(65535&g)+(h&(1<<v)-1)];continue t}if(32&v){i.mode=12;break e}e.msg="invalid literal/length code",i.mode=30;break e}p=65535&g,(v&=15)&&(b<v&&(h+=E[n++]<<b,b+=8),p+=h&(1<<v)-1,h>>>=v,b-=v),b<15&&(h+=E[n++]<<b,b+=8,h+=E[n++]<<b,b+=8),g=w[h&_];i:for(;;){if(h>>>=v=g>>>24,b-=v,!(16&(v=g>>>16&255))){if(0==(64&v)){g=w[(65535&g)+(h&(1<<v)-1)];continue i}e.msg="invalid distance code",i.mode=30;break e}if(x=65535&g,b<(v&=15)&&(h+=E[n++]<<b,(b+=8)<v&&(h+=E[n++]<<b,b+=8)),f<(x+=h&(1<<v)-1)){e.msg="invalid distance too far back",i.mode=30;break e}if(h>>>=v,b-=v,(v=r-o)<x){if(d<(v=x-v)&&i.sane){e.msg="invalid distance too far back",i.mode=30;break e}if(S=u,(y=0)===c){if(y+=l-v,v<p){for(p-=v;Z[r++]=u[y++],--v;);y=r-x,S=Z}}else if(c<v){if(y+=l+c-v,(v-=c)<p){for(p-=v;Z[r++]=u[y++],--v;);if(y=0,c<p){for(p-=v=c;Z[r++]=u[y++],--v;);y=r-x,S=Z}}}else if(y+=c-v,v<p){for(p-=v;Z[r++]=u[y++],--v;);y=r-x,S=Z}for(;2<p;)Z[r++]=S[y++],Z[r++]=S[y++],Z[r++]=S[y++],p-=3;p&&(Z[r++]=S[y++],1<p&&(Z[r++]=S[y++]))}else{for(y=r-x;Z[r++]=Z[y++],Z[r++]=Z[y++],Z[r++]=Z[y++],2<(p-=3););p&&(Z[r++]=Z[y++],1<p&&(Z[r++]=Z[y++]))}break}}break}}while(n<a&&r<s);n-=p=b>>3,h&=(1<<(b-=p<<3))-1,e.next_in=n,e.next_out=r,e.avail_in=n<a?a-n+5:5-(n-a),e.avail_out=r<s?s-r+257:257-(r-s),i.hold=h,i.bits=b}},{}],8:[function(e,t,i){"use strict";var z=e("../utils/common"),R=e("./adler32"),N=e("./crc32"),O=e("./inffast"),C=e("./inftrees"),I=1,D=2,T=0,U=-2,F=1,n=852,a=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function r(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new z.Buf16(320),this.work=new z.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function o(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=F,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new z.Buf32(n),t.distcode=t.distdyn=new z.Buf32(a),t.sane=1,t.back=-1,T):U}function s(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,o(e)):U}function f(e,t){var i,n;return e&&e.state?(n=e.state,t<0?(i=0,t=-t):(i=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=i,n.wbits=t,s(e))):U}function l(e,t){var i,n;return e?(n=new r,(e.state=n).window=null,(i=f(e,t))!==T&&(e.state=null),i):U}var d,c,u=!0;function H(e){if(u){var t;for(d=new z.Buf32(512),c=new z.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(C(I,e.lens,0,288,d,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;C(D,e.lens,0,32,c,0,e.work,{bits:5}),u=!1}e.lencode=d,e.lenbits=9,e.distcode=c,e.distbits=5}function j(e,t,i,n){var a,r=e.state;return null===r.window&&(r.wsize=1<<r.wbits,r.wnext=0,r.whave=0,r.window=new z.Buf8(r.wsize)),n>=r.wsize?(z.arraySet(r.window,t,i-r.wsize,r.wsize,0),r.wnext=0,r.whave=r.wsize):(n<(a=r.wsize-r.wnext)&&(a=n),z.arraySet(r.window,t,i-n,a,r.wnext),(n-=a)?(z.arraySet(r.window,t,i-n,n,0),r.wnext=n,r.whave=r.wsize):(r.wnext+=a,r.wnext===r.wsize&&(r.wnext=0),r.whave<r.wsize&&(r.whave+=a))),0}i.inflateReset=s,i.inflateReset2=f,i.inflateResetKeep=o,i.inflateInit=function(e){return l(e,15)},i.inflateInit2=l,i.inflate=function(e,t){var i,n,a,r,o,s,f,l,d,c,u,h,b,m,w,k,_,g,v,p,x,y,S,E,Z=0,B=new z.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(i=e.state).mode&&(i.mode=13),o=e.next_out,a=e.output,f=e.avail_out,r=e.next_in,n=e.input,s=e.avail_in,l=i.hold,d=i.bits,c=s,u=f,y=T;e:for(;;)switch(i.mode){case F:if(0===i.wrap){i.mode=13;break}for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(2&i.wrap&&35615===l){B[i.check=0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0),d=l=0,i.mode=2;break}if(i.flags=0,i.head&&(i.head.done=!1),!(1&i.wrap)||(((255&l)<<8)+(l>>8))%31){e.msg="incorrect header check",i.mode=30;break}if(8!=(15&l)){e.msg="unknown compression method",i.mode=30;break}if(d-=4,x=8+(15&(l>>>=4)),0===i.wbits)i.wbits=x;else if(x>i.wbits){e.msg="invalid window size",i.mode=30;break}i.dmax=1<<x,e.adler=i.check=1,i.mode=512&l?10:12,d=l=0;break;case 2:for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(i.flags=l,8!=(255&i.flags)){e.msg="unknown compression method",i.mode=30;break}if(57344&i.flags){e.msg="unknown header flags set",i.mode=30;break}i.head&&(i.head.text=l>>8&1),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0)),d=l=0,i.mode=3;case 3:for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.head&&(i.head.time=l),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,B[2]=l>>>16&255,B[3]=l>>>24&255,i.check=N(i.check,B,4,0)),d=l=0,i.mode=4;case 4:for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.head&&(i.head.xflags=255&l,i.head.os=l>>8),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0)),d=l=0,i.mode=5;case 5:if(1024&i.flags){for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.length=l,i.head&&(i.head.extra_len=l),512&i.flags&&(B[0]=255&l,B[1]=l>>>8&255,i.check=N(i.check,B,2,0)),d=l=0}else i.head&&(i.head.extra=null);i.mode=6;case 6:if(1024&i.flags&&(s<(h=i.length)&&(h=s),h&&(i.head&&(x=i.head.extra_len-i.length,i.head.extra||(i.head.extra=new Array(i.head.extra_len)),z.arraySet(i.head.extra,n,r,h,x)),512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h,i.length-=h),i.length))break e;i.length=0,i.mode=7;case 7:if(2048&i.flags){if(0===s)break e;for(h=0;x=n[r+h++],i.head&&x&&i.length<65536&&(i.head.name+=String.fromCharCode(x)),x&&h<s;);if(512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h,x)break e}else i.head&&(i.head.name=null);i.length=0,i.mode=8;case 8:if(4096&i.flags){if(0===s)break e;for(h=0;x=n[r+h++],i.head&&x&&i.length<65536&&(i.head.comment+=String.fromCharCode(x)),x&&h<s;);if(512&i.flags&&(i.check=N(i.check,n,h,r)),s-=h,r+=h,x)break e}else i.head&&(i.head.comment=null);i.mode=9;case 9:if(512&i.flags){for(;d<16;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l!==(65535&i.check)){e.msg="header crc mismatch",i.mode=30;break}d=l=0}i.head&&(i.head.hcrc=i.flags>>9&1,i.head.done=!0),e.adler=i.check=0,i.mode=12;break;case 10:for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}e.adler=i.check=L(l),d=l=0,i.mode=11;case 11:if(0===i.havedict)return e.next_out=o,e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,2;e.adler=i.check=1,i.mode=12;case 12:if(5===t||6===t)break e;case 13:if(i.last){l>>>=7&d,d-=7&d,i.mode=27;break}for(;d<3;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}switch(i.last=1&l,d-=1,3&(l>>>=1)){case 0:i.mode=14;break;case 1:if(H(i),i.mode=20,6!==t)break;l>>>=2,d-=2;break e;case 2:i.mode=17;break;case 3:e.msg="invalid block type",i.mode=30}l>>>=2,d-=2;break;case 14:for(l>>>=7&d,d-=7&d;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if((65535&l)!=(l>>>16^65535)){e.msg="invalid stored block lengths",i.mode=30;break}if(i.length=65535&l,d=l=0,i.mode=15,6===t)break e;case 15:i.mode=16;case 16:if(h=i.length){if(s<h&&(h=s),f<h&&(h=f),0===h)break e;z.arraySet(a,n,r,h,o),s-=h,r+=h,f-=h,o+=h,i.length-=h;break}i.mode=12;break;case 17:for(;d<14;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(i.nlen=257+(31&l),l>>>=5,d-=5,i.ndist=1+(31&l),l>>>=5,d-=5,i.ncode=4+(15&l),l>>>=4,d-=4,286<i.nlen||30<i.ndist){e.msg="too many length or distance symbols",i.mode=30;break}i.have=0,i.mode=18;case 18:for(;i.have<i.ncode;){for(;d<3;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.lens[A[i.have++]]=7&l,l>>>=3,d-=3}for(;i.have<19;)i.lens[A[i.have++]]=0;if(i.lencode=i.lendyn,i.lenbits=7,S={bits:i.lenbits},y=C(0,i.lens,0,19,i.lencode,0,i.work,S),i.lenbits=S.bits,y){e.msg="invalid code lengths set",i.mode=30;break}i.have=0,i.mode=19;case 19:for(;i.have<i.nlen+i.ndist;){for(;k=(Z=i.lencode[l&(1<<i.lenbits)-1])>>>16&255,_=65535&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(_<16)l>>>=w,d-=w,i.lens[i.have++]=_;else{if(16===_){for(E=w+2;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l>>>=w,d-=w,0===i.have){e.msg="invalid bit length repeat",i.mode=30;break}x=i.lens[i.have-1],h=3+(3&l),l>>>=2,d-=2}else if(17===_){for(E=w+3;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}d-=w,x=0,h=3+(7&(l>>>=w)),l>>>=3,d-=3}else{for(E=w+7;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}d-=w,x=0,h=11+(127&(l>>>=w)),l>>>=7,d-=7}if(i.have+h>i.nlen+i.ndist){e.msg="invalid bit length repeat",i.mode=30;break}for(;h--;)i.lens[i.have++]=x}}if(30===i.mode)break;if(0===i.lens[256]){e.msg="invalid code -- missing end-of-block",i.mode=30;break}if(i.lenbits=9,S={bits:i.lenbits},y=C(I,i.lens,0,i.nlen,i.lencode,0,i.work,S),i.lenbits=S.bits,y){e.msg="invalid literal/lengths set",i.mode=30;break}if(i.distbits=6,i.distcode=i.distdyn,S={bits:i.distbits},y=C(D,i.lens,i.nlen,i.ndist,i.distcode,0,i.work,S),i.distbits=S.bits,y){e.msg="invalid distances set",i.mode=30;break}if(i.mode=20,6===t)break e;case 20:i.mode=21;case 21:if(6<=s&&258<=f){e.next_out=o,e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,O(e,u),o=e.next_out,a=e.output,f=e.avail_out,r=e.next_in,n=e.input,s=e.avail_in,l=i.hold,d=i.bits,12===i.mode&&(i.back=-1);break}for(i.back=0;k=(Z=i.lencode[l&(1<<i.lenbits)-1])>>>16&255,_=65535&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(k&&0==(240&k)){for(g=w,v=k,p=_;k=(Z=i.lencode[p+((l&(1<<g+v)-1)>>g)])>>>16&255,_=65535&Z,!(g+(w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}l>>>=g,d-=g,i.back+=g}if(l>>>=w,d-=w,i.back+=w,i.length=_,0===k){i.mode=26;break}if(32&k){i.back=-1,i.mode=12;break}if(64&k){e.msg="invalid literal/length code",i.mode=30;break}i.extra=15&k,i.mode=22;case 22:if(i.extra){for(E=i.extra;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.length+=l&(1<<i.extra)-1,l>>>=i.extra,d-=i.extra,i.back+=i.extra}i.was=i.length,i.mode=23;case 23:for(;k=(Z=i.distcode[l&(1<<i.distbits)-1])>>>16&255,_=65535&Z,!((w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(0==(240&k)){for(g=w,v=k,p=_;k=(Z=i.distcode[p+((l&(1<<g+v)-1)>>g)])>>>16&255,_=65535&Z,!(g+(w=Z>>>24)<=d);){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}l>>>=g,d-=g,i.back+=g}if(l>>>=w,d-=w,i.back+=w,64&k){e.msg="invalid distance code",i.mode=30;break}i.offset=_,i.extra=15&k,i.mode=24;case 24:if(i.extra){for(E=i.extra;d<E;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}i.offset+=l&(1<<i.extra)-1,l>>>=i.extra,d-=i.extra,i.back+=i.extra}if(i.offset>i.dmax){e.msg="invalid distance too far back",i.mode=30;break}i.mode=25;case 25:if(0===f)break e;if(h=u-f,i.offset>h){if((h=i.offset-h)>i.whave&&i.sane){e.msg="invalid distance too far back",i.mode=30;break}h>i.wnext?(h-=i.wnext,b=i.wsize-h):b=i.wnext-h,h>i.length&&(h=i.length),m=i.window}else m=a,b=o-i.offset,h=i.length;for(f<h&&(h=f),f-=h,i.length-=h;a[o++]=m[b++],--h;);0===i.length&&(i.mode=21);break;case 26:if(0===f)break e;a[o++]=i.length,f--,i.mode=21;break;case 27:if(i.wrap){for(;d<32;){if(0===s)break e;s--,l|=n[r++]<<d,d+=8}if(u-=f,e.total_out+=u,i.total+=u,u&&(e.adler=i.check=i.flags?N(i.check,a,u,o-u):R(i.check,a,u,o-u)),u=f,(i.flags?l:L(l))!==i.check){e.msg="incorrect data check",i.mode=30;break}d=l=0}i.mode=28;case 28:if(i.wrap&&i.flags){for(;d<32;){if(0===s)break e;s--,l+=n[r++]<<d,d+=8}if(l!==(4294967295&i.total)){e.msg="incorrect length check",i.mode=30;break}d=l=0}i.mode=29;case 29:y=1;break e;case 30:y=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=o,e.avail_out=f,e.next_in=r,e.avail_in=s,i.hold=l,i.bits=d,(i.wsize||u!==e.avail_out&&i.mode<30&&(i.mode<27||4!==t))&&j(e,e.output,e.next_out,u-e.avail_out)?(i.mode=31,-4):(c-=e.avail_in,u-=e.avail_out,e.total_in+=c,e.total_out+=u,i.total+=u,i.wrap&&u&&(e.adler=i.check=i.flags?N(i.check,a,u,e.next_out-u):R(i.check,a,u,e.next_out-u)),e.data_type=i.bits+(i.last?64:0)+(12===i.mode?128:0)+(20===i.mode||15===i.mode?256:0),(0===c&&0===u||4===t)&&y===T&&(y=-5),y)},i.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,T},i.inflateGetHeader=function(e,t){var i;return e&&e.state?0==(2&(i=e.state).wrap)?U:((i.head=t).done=!1,T):U},i.inflateSetDictionary=function(e,t){var i,n=t.length;return e&&e.state?0!==(i=e.state).wrap&&11!==i.mode?U:11===i.mode&&R(1,t,n,0)!==i.check?-3:j(e,t,n,n)?(i.mode=31,-4):(i.havedict=1,T):U},i.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":1,"./adler32":3,"./crc32":5,"./inffast":7,"./inftrees":9}],9:[function(e,t,i){"use strict";var I=e("../utils/common"),D=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],T=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],F=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,i,n,a,r,o,s){var f,l,d,c,u,h,b,m,w,k=s.bits,_=0,g=0,v=0,p=0,x=0,y=0,S=0,E=0,Z=0,B=0,A=null,z=0,R=new I.Buf16(16),N=new I.Buf16(16),O=null,C=0;for(_=0;_<=15;_++)R[_]=0;for(g=0;g<n;g++)R[t[i+g]]++;for(x=k,p=15;1<=p&&0===R[p];p--);if(p<x&&(x=p),0===p)return a[r++]=20971520,a[r++]=20971520,s.bits=1,0;for(v=1;v<p&&0===R[v];v++);for(x<v&&(x=v),_=E=1;_<=15;_++)if(E<<=1,(E-=R[_])<0)return-1;if(0<E&&(0===e||1!==p))return-1;for(N[1]=0,_=1;_<15;_++)N[_+1]=N[_]+R[_];for(g=0;g<n;g++)0!==t[i+g]&&(o[N[t[i+g]]++]=g);if(0===e?(A=O=o,h=19):1===e?(A=D,z-=257,O=T,C-=257,h=256):(A=U,O=F,h=-1),_=v,u=r,S=g=B=0,d=-1,c=(Z=1<<(y=x))-1,1===e&&852<Z||2===e&&592<Z)return 1;for(;;){for(b=_-S,o[g]<h?(m=0,w=o[g]):o[g]>h?(m=O[C+o[g]],w=A[z+o[g]]):(m=96,w=0),f=1<<_-S,v=l=1<<y;a[u+(B>>S)+(l-=f)]=b<<24|m<<16|w|0,0!==l;);for(f=1<<_-1;B&f;)f>>=1;if(0!==f?(B&=f-1,B+=f):B=0,g++,0==--R[_]){if(_===p)break;_=t[i+o[g]]}if(x<_&&(B&c)!==d){for(0===S&&(S=x),u+=v,E=1<<(y=_-S);y+S<p&&!((E-=R[y+S])<=0);)y++,E<<=1;if(Z+=1<<y,1===e&&852<Z||2===e&&592<Z)return 1;a[d=B&c]=x<<24|y<<16|u-r|0}}return 0!==B&&(a[u+B]=_-S<<24|64<<16|0),s.bits=x,0}},{"../utils/common":1}],10:[function(e,t,i){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],11:[function(e,t,i){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],"/lib/inflate.js":[function(e,t,i){"use strict";var c=e("./zlib/inflate"),u=e("./utils/common"),h=e("./utils/strings"),b=e("./zlib/constants"),n=e("./zlib/messages"),a=e("./zlib/zstream"),r=e("./zlib/gzheader"),m=Object.prototype.toString;function o(e){if(!(this instanceof o))return new o(e);this.options=u.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new a,this.strm.avail_out=0;var i=c.inflateInit2(this.strm,t.windowBits);if(i!==b.Z_OK)throw new Error(n[i]);if(this.header=new r,c.inflateGetHeader(this.strm,this.header),t.dictionary&&("string"==typeof t.dictionary?t.dictionary=h.string2buf(t.dictionary):"[object ArrayBuffer]"===m.call(t.dictionary)&&(t.dictionary=new Uint8Array(t.dictionary)),t.raw&&(i=c.inflateSetDictionary(this.strm,t.dictionary))!==b.Z_OK))throw new Error(n[i])}function s(e,t){var i=new o(t);if(i.push(e,!0),i.err)throw i.msg||n[i.err];return i.result}o.prototype.push=function(e,t){var i,n,a,r,o,s=this.strm,f=this.options.chunkSize,l=this.options.dictionary,d=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?b.Z_FINISH:b.Z_NO_FLUSH,"string"==typeof e?s.input=h.binstring2buf(e):"[object ArrayBuffer]"===m.call(e)?s.input=new Uint8Array(e):s.input=e,s.next_in=0,s.avail_in=s.input.length;do{if(0===s.avail_out&&(s.output=new u.Buf8(f),s.next_out=0,s.avail_out=f),(i=c.inflate(s,b.Z_NO_FLUSH))===b.Z_NEED_DICT&&l&&(i=c.inflateSetDictionary(this.strm,l)),i===b.Z_BUF_ERROR&&!0===d&&(i=b.Z_OK,d=!1),i!==b.Z_STREAM_END&&i!==b.Z_OK)return this.onEnd(i),!(this.ended=!0);s.next_out&&(0!==s.avail_out&&i!==b.Z_STREAM_END&&(0!==s.avail_in||n!==b.Z_FINISH&&n!==b.Z_SYNC_FLUSH)||("string"===this.options.to?(a=h.utf8border(s.output,s.next_out),r=s.next_out-a,o=h.buf2string(s.output,a),s.next_out=r,s.avail_out=f-r,r&&u.arraySet(s.output,s.output,a,r,0),this.onData(o)):this.onData(u.shrinkBuf(s.output,s.next_out)))),0===s.avail_in&&0===s.avail_out&&(d=!0)}while((0<s.avail_in||0===s.avail_out)&&i!==b.Z_STREAM_END);return i===b.Z_STREAM_END&&(n=b.Z_FINISH),n===b.Z_FINISH?(i=c.inflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===b.Z_OK):n!==b.Z_SYNC_FLUSH||(this.onEnd(b.Z_OK),!(s.avail_out=0))},o.prototype.onData=function(e){this.chunks.push(e)},o.prototype.onEnd=function(e){e===b.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=u.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},i.Inflate=o,i.inflate=s,i.inflateRaw=function(e,t){return(t=t||{}).raw=!0,s(e,t)},i.ungzip=s},{"./utils/common":1,"./utils/strings":2,"./zlib/constants":4,"./zlib/gzheader":6,"./zlib/inflate":8,"./zlib/messages":10,"./zlib/zstream":11}]},{},[])("/lib/inflate.js")});

return JSON.parse(module.exports.inflateRaw(bytes,{to:"string"}))
})();
;
// Generated by studio-src/direct.mjs using the storefront as source.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function sourceUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
}
function imageUrl(value) {
  if (typeof value === "string" && /^data:image\/(?:webp|png|jpe?g|gif|avif);base64,[A-Za-z0-9+/=]+$/i.test(value)) return value;
  return sourceUrl(value);
}
function catalogPhoto(p) {
  return p && (Object.hasOwn(productPhotos, p.img) ? productPhotos[p.img] : imageUrl(p.img)) || "";
}
// The original media path remains canonical for SKU matching and offline fallback.
// The catalog has its own tightly framed covers. Full-size galleries load on demand.
function productRendition(src,size="full"){
  if(!/^media\/[a-f0-9]{18}\.webp$/.test(src))return "";
  if(size==="card"&&window.auHost){const cover=parent.aurenCovers?.[src.slice(6)];if(cover)return cover}
  return size==="full"  && document.documentElement.hasAttribute("data-standard") ? src : size+src.slice(5);
}
function productPixels(src,size){
  const next=productRendition(src,size);
  return next?'srcset="'+next+' 1x"':"";
}
function loadProductPhoto(image,src){
  const next=productRendition(src);
  if(next)image.srcset=next+" 1x";
  else image.removeAttribute("srcset");
  image.src=src;
}
const rp=n=>"Rp "+Math.round(Number(n)||0).toLocaleString("id-ID");
const base=()=>({schemaVersion:4,products:CATALOG.map((p,i)=>({...p,stock:p.stock??(7+i%11),active:true})),cart:{},favorites:[],compare:[],orders:[],reviews:{},profile:null,recentlyViewed:[],promotions:[],addresses:[]});
let storageReadOnly = false;
let storageBaseline = null;
let conflictBackupKey = null;
const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
function preserveStorageCopy(key, raw) {
  const existing = localStorage.getItem(key);
  if (existing === raw) return;
  const destination = existing === null ? key : key + "-" + crypto.randomUUID();
  localStorage.setItem(destination, raw);
}
function load(){
  const fallback = base();
  if(window.auHost)return window.auHost.boot(fallback);
  let raw;
  try { raw = localStorage.getItem(KEY); storageBaseline = raw; } catch { storageReadOnly = true; return fallback; }
  if (raw === null) return fallback;
  const preserve = suffix => {
    try { preserveStorageCopy(KEY + suffix, raw); }
    catch { storageReadOnly = true; }
  };
  let saved;
  try {
    saved = JSON.parse(raw);
    if (!isRecord(saved)) throw new Error("Invalid local data");
  } catch {
    preserve("-corrupt-backup");
    return fallback;
  }
  if (Number(saved.schemaVersion) > 4) {
    storageReadOnly = true;
    return fallback;
  }
  let repaired = false;
  function list(value, valid) {
    if (value === undefined) return [];
    if (!Array.isArray(value)) { repaired = true; return []; }
    const rows = value.filter(valid);
    if (rows.length !== value.length) repaired = true;
    return rows;
  }
  function record(value) {
    if (isRecord(value)) return value;
    if (value !== undefined && value !== null) repaired = true;
    return {};
  }
  const productById = new Map(fallback.products.map(p => [p.id,p]));
  const cleanProducts = list(saved.products, p => isRecord(p) && typeof p.id === "string" &&
    (productById.has(p.id) || (typeof p.name === "string" && typeof p.cat === "string" && typeof p.brand === "string")));
  const products = cleanProducts.map(product => {
    const source = productById.get(product.id);
    if (!source) return product;
    const merged = {...source, ...product};
    for (const [key, previous] of Object.entries(previousCatalogDefaults[product.id] || {})) {
      if (JSON.stringify(product[key]) === JSON.stringify(previous)) merged[key] = source[key];
    }
    return merged;
  });
  const orders = list(saved.orders, o => isRecord(o) && typeof o.id === "string" &&
    typeof o.status === "string" && isRecord(o.customer) && Array.isArray(o.items))
    .map(o => ({...o, items:list(o.items, isRecord)}));
  const reviews = Object.fromEntries(Object.entries(record(saved.reviews)).map(([id, rows]) =>
    [id, list(rows, isRecord)]));
  const cart = {};
  for (const [id, value] of Object.entries(record(saved.cart))) {
    const amount = Number(value);
    if (Number.isSafeInteger(amount) && amount > 0) Object.defineProperty(cart, id, {value:amount,enumerable:true,writable:true,configurable:true});
    if (value !== amount || !(Number.isSafeInteger(amount) && amount > 0)) repaired = true;
  }
  const stringId = value => typeof value === "string";
  const migrated = {...fallback, ...saved, schemaVersion:4, products:products.length ? products : fallback.products, cart,
    favorites:list(saved.favorites,stringId), compare:list(saved.compare,stringId), orders, reviews,
    profile:isRecord(saved.profile) ? saved.profile : null, recentlyViewed:list(saved.recentlyViewed,stringId),
    promotions:list(saved.promotions,isRecord), addresses:list(saved.addresses,isRecord)};
  if (Number(saved.schemaVersion || 0) < 4) preserve("-pre-v4-backup");
  else if (repaired) preserve("-corrupt-backup");
  return migrated;
}

let db=load(),category="",adminRole=null,adminTab="dashboard",cartPage="cart",currentOrder=null,editId=null,toastTimer;
const AUREN_CHECKOUT_VOUCHERS={
    AUREN10:{code:"AUREN10",percent:10,min:0,max:150000,label:"Diskon 10% untuk keranjang demo"},
    AUREN15:{code:"AUREN15",percent:15,min:1000000,max:200000,label:"Diskon 15% · minimum belanja Rp1.000.000"},
    WELCOME20:{code:"WELCOME20",percent:20,min:1500000,max:100000,label:"Diskon 20% pengguna baru · minimum Rp1.500.000"}
  };
const AUREN_DEMO_CAMPAIGNS=[
 {id:"AUR-FS-001",productId:"auren-001",discountPercent:15,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:8,enabled:true,label:"Power on the move"},
 {id:"AUR-FS-004",productId:"auren-004",discountPercent:15,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:12,enabled:true,label:"Everyday carry"},
 {id:"AUR-FS-014",productId:"auren-014",discountPercent:10,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:8,enabled:true,label:"Desk essentials"},
 {id:"AUR-FS-029",productId:"auren-029",discountPercent:15,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:5,enabled:true,label:"Studio clarity"},
 {id:"AUR-FS-038",productId:"auren-038",discountPercent:10,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:3,enabled:true,label:"Live production"},
 {id:"AUR-FS-052",productId:"auren-052",discountPercent:20,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:8,enabled:true,label:"Everyday audio"},
 {id:"AUR-FS-062",productId:"auren-062",discountPercent:10,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:3,enabled:true,label:"Play without limits"},
 {id:"AUR-FS-085",productId:"auren-085",discountPercent:15,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:5,enabled:true,label:"Precision workflow"},
 {id:"AUR-FS-094",productId:"auren-094",discountPercent:20,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:6,enabled:true,label:"Room-filling sound"},
 {id:"AUR-FS-095",productId:"auren-095",discountPercent:15,startsAt:"2026-12-02T00:00:00+07:00",endsAt:"2026-12-31T23:59:59+07:00",promoStock:4,enabled:true,label:"Light up the game"}
];
const defaultPromotions = () => AUREN_DEMO_CAMPAIGNS.map(x => ({...x,demo:true}));
if(!Array.isArray(db.promotions)||!db.promotions.length){db.promotions=defaultPromotions();}
if(!Array.isArray(db.addresses))db.addresses=[];


// The existing profile and unassigned local addresses stay in their original keys.
function aurenProfileId(){
  return DEMO_BUYERS.find(b=>b.id===db.activeProfileId)?.id || "AUR-LOCAL";
}

const products=()=>db.products.filter(p=>p.active!==false),get=id=>db.products.find(p=>p.id===id);
const entries=()=>Object.entries(db.cart).filter(([id,q])=>get(id)&&q>0),qty=()=>entries().reduce((a,[,q])=>a+q,0);
const promotionIsCurrent=(promo,now)=>promo && promo.enabled!==false &&
  Number(promo.discountPercent)>0 && Number(promo.discountPercent)<100 &&
  (promo.promoStock==null || Number(promo.promoStock)>0) &&
  new Date(promo.startsAt).getTime()<=now && now<new Date(promo.endsAt).getTime();
const activePromotionFor=id=>(db.promotions||[]).find(promo=>promo?.productId===id && promotionIsCurrent(promo,Date.now()));
const effectivePriceUSD=p=>{const promo=p&&activePromotionFor(p.id);return promo?Number(p.priceUSD)*(1-Number(promo.discountPercent)/100):Number(p?.priceUSD)||0;};
const subtotal=()=>entries().reduce((a,[id,q])=>a+Math.round(effectivePriceUSD(get(id))*RATE)*q,0);
const price=p=>{const current=effectivePriceUSD(p),base=Number(p.priceUSD)||0;return activePromotionFor(p.id)?`<span class="sale-price">${rp(current*RATE)}</span> <del class="sale-old">${rp(base*RATE)}</del>`:p.priceMaxUSD?`${rp(current*RATE)} – ${rp(p.priceMaxUSD*RATE)}`:rp(current*RATE)};

function save() {
  try {
    if (storageReadOnly && !conflictBackupKey) {
      notify("Data lokal asli dipertahankan. Perubahan sesi ini hanya tersimpan di memori.");
      return;
    }
    db.schemaVersion = 4;
    const snapshot = JSON.stringify(db);
    if (!conflictBackupKey && localStorage.getItem(KEY) !== storageBaseline) {
      storageReadOnly = true;
      conflictBackupKey = KEY + "-conflict-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    }
    if (conflictBackupKey) {
      showStorageConflict();
      localStorage.setItem(conflictBackupKey,snapshot);
      return;
    }
    if (snapshot !== storageBaseline) {
      localStorage.setItem(KEY,snapshot);
      storageBaseline = snapshot;
    }
  } catch { notify("Penyimpanan browser penuh atau tidak tersedia. Ekspor cadangan data melalui Pengaturan admin."); }
}



function aurenCommit(){
  if(storageReadOnly) return false;
  const before=storageBaseline;
  save();
  return !storageReadOnly && (before!==storageBaseline || storageBaseline===JSON.stringify(db));
}
function aurenWrite(field,value) {
  if(window.auHost&&field==="cart")return window.auHost.commit(value);
  const old=db[field];
  db[field]=value;
  if(aurenCommit())return true;
  db[field]=old;
  return false;
}

function aurenLimit(p){
  if(!p||p.active===false)return 0;
  const promo=activePromotionFor(p.id);
  const stock=Math.max(0,Math.floor(Number(p.stock)||0));
  return promo?.promoStock==null?stock:Math.min(stock,Math.max(0,Math.floor(Number(promo.promoStock)||0)));
}
function aurenStockNote(p){
  const limit=aurenLimit(p);
  if(!p||p.active===false)return "Produk tidak aktif";
  if(!limit)return "Stok habis";
  return limit<Number(p.stock)?`Kuota promo ${limit} unit`:`Stok ${limit} unit`;
}

function notify(text){console.warn(text)}
function showStorageConflict(){notify("Perubahan terdeteksi di tab lain.")}
function aurenCartUpdate(id){document.dispatchEvent(new CustomEvent("auren-cart-updated",{detail:{id,quantity:db.cart[id],totalUnits:qty()}}))}
;
// Personal inventory lives in the existing demo store. Drafts remain shared.
(() => {
  "use strict";
  // Resolve the profile only once while evaluating many alternatives.
  let active, owner;
  function isOwned(id){
    if(!owner || active!==db.activeProfileId){
      active=db.activeProfileId;
      owner=aurenProfileId();
    }
    const list = db.deskOwned?.[owner];
    return Array.isArray(list) && list.includes(id);
  }
  function setOwned(id, owned){
    if(typeof id !== "string" || !get(id) || typeof owned !== "boolean")return false;
    const key = aurenProfileId();
    const previous = db.deskOwned ?? {};
    if(typeof previous!=="object" || Array.isArray(previous))return false;
    const list = previous[key] ?? [];
    if(!Array.isArray(list))return false;
    if(list.includes(id) === owned)return true;
    const next = owned ? [...list,id] : list.filter(item=>item!==id);
    return aurenWrite("deskOwned",{...previous,[key]:next});
  }
  window.aurenDesk = Object.freeze({isOwned,setOwned});
})();

;
// All physical measurements are independent of pricing and inventory.
(() => {
  "use strict";
  const reference = new Map(CATALOG.map(p=>[p.id,p]));
  const records = {
 "auren-004":{
  "w":58.7,
  "d":106.7,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth langsung. Penerima Logi Bolt USB-A atau USB-C dijual terpisah.",
  "source":"https://support.logi.com/hc/id/articles/16171133096087-Specification-Pebble-Mouse-2-M350s"
 },
 "auren-005":{
  "w":60,
  "d":99,
  "ports":[
   "a"
  ],
  "note":"Gunakan penerima nano USB-A 2,4 GHz. Mouse ini tidak mendukung Bluetooth.",
  "source":"https://support.logi.com/hc/en-hk/articles/360023302074-M185-Technical-Specifications"
 },
 "auren-006":{
  "w":61,
  "d":108.2,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Ukuran standar. Untuk koneksi USB, sesuaikan port dengan penerima Logi Bolt.",
  "source":"https://support.logi.com/hc/en-my/articles/4414480412567-Specification-Signature-M650"
 },
 "auren-007":{
  "w":70,
  "d":108,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Model tangan kanan. Pilih Bluetooth atau penerima Logi Bolt sesuai port.",
  "source":"https://support.logi.com/hc/en-us/articles/5127068017303-Specification-LIFT-Vertical-Ergonomic-Mouse"
 },
 "auren-008":{
  "w":99.8,
  "d":132.5,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Trackball tetap di tempat. USB memakai penerima Logi Bolt. Kabel USB-C untuk mengisi daya.",
  "source":"https://support.logi.com/hc/id/articles/25066383214871-Specification-MX-Ergo-S"
 },
 "auren-009":{
  "w":100,
  "d":134,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Trackball tetap di tempat. Pilih Bluetooth atau penerima Logi Bolt.",
  "source":"https://support.logi.com/hc/en-001/articles/23439097895831-Specification-ERGO-M575S"
 },
 "auren-010":{
  "w":59.4,
  "d":104.8,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Pakai Bluetooth langsung atau beli penerima Logi Bolt terpisah.",
  "source":"https://support.logi.com/hc/en-au/articles/4404835601431-Specification-POP-Mouse"
 },
 "auren-083":{
  "w":88.35,
  "d":128.15,
  "ports":[
   "bt",
   "c"
  ],
  "note":"Bluetooth langsung atau penerima Logi Bolt USB-C. Periksa konektor pada paket Developer.",
  "source":"https://support.logi.com/hc/en-gb/articles/43003644660375-Specification-MX-Master-4-Special-Edition"
 },
 "auren-084":{
  "w":56.85,
  "d":121.67,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Ukuran saat dibuka. Penerima Logi Bolt dijual terpisah untuk varian ritel.",
  "source":"https://support.logi.com/hc/en-au/articles/40741530569111-Specification-Mobi-Fold"
 },
 "auren-085":{
  "w":88.35,
  "d":128.15,
  "ports":[
   "bt",
   "c"
  ],
  "note":"Pilih Bluetooth atau penerima Logi Bolt USB-C yang disertakan.",
  "source":"https://support.logi.com/hc/id/articles/28321406604439-Spesifikasi-MX-Master-4"
 },
 "auren-086":{
  "w":88.35,
  "d":128.15,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Pilih Bluetooth di Mac. Penerima Logi Bolt dijual terpisah.",
  "source":"https://support.logi.com/hc/id/articles/28321560647831-Spesifikasi-MX-Master-4-for-Mac"
 },
 "auren-087":{
  "w":74.3,
  "d":121.8,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Ukuran dengan bantalan. Penerima Logi Bolt dijual terpisah pada paket AS.",
  "source":"https://support.logi.com/hc/id/articles/39622404864151-Spesifikasi-Signature-Comfort-Plus-M850-L"
 },
 "auren-088":{
  "w":74.3,
  "d":121.8,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Ukuran tanpa bantalan. Penerima Logi Bolt dijual terpisah pada paket AS.",
  "source":"https://support.logi.com/hc/id/articles/39622455726999-Spesifikasi-Signature-Comfort-M840-L"
 },
 "auren-089":{
  "w":79,
  "d":120,
  "ports":[
   "bt",
   "a"
  ],
  "note":"Gunakan Bluetooth, penerima Unifying USB-A atau kabel bawaan ke port USB-A.",
  "source":"https://support.logi.com/hc/en-us/articles/360023303394-MX-Vertical-Technical-Specifications"
 },
 "auren-090":{
  "w":65,
  "d":100.5,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth langsung atau penerima Logi Bolt yang dijual terpisah.",
  "source":"https://support.logi.com/hc/en-nz/articles/12895017855127-Specification-MX-Anywhere-3S"
 },
 "auren-091":{
  "w":55,
  "d":95,
  "ports":[
   "a"
  ],
  "note":"Varian Misty Garden memakai penerima USB-A 2,4 GHz.",
  "source":"https://www.microcenter.com/product/709542/design-collection-wireless-mouse-misty-garden"
 },
 "auren-092":{
  "w":65,
  "d":100.5,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Pilih Bluetooth di Mac. Penerima Logi Bolt dijual terpisah.",
  "source":"https://support.logi.com/hc/es-mx/articles/12895142964887-Specification-MX-Anywhere-3S-for-Mac"
 },
 "auren-093":{
  "w":70,
  "d":108,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Pilih Bluetooth di Mac. Penerima Logi Bolt dijual terpisah.",
  "source":"https://logitechcenter.com/en/produits/lift-vertical-ergonomic-mouse-mac/"
 },
 "auren-001":{
  "ports":[
   "none"
  ],
  "note":"Power bank diletakkan mendatar. Port pengisian tidak menambah port data komputer.",
  "source":"https://www.anker.com/products/a1695-anker-power-bank-25000mah-165w",
  "w":156.97,
  "d":53.85
 },
 "auren-002":{
  "ports":[
   "none"
  ],
  "note":"Pengisi daya dipasang ke stopkontak. Ketiga port USB-C hanya untuk pengisian.",
  "source":"https://www.anker.com/products/a2687-anker-prime-charger-160w-3-ports-gan"
 },
 "auren-003":{
  "ports":[
   "none"
  ],
  "note":"Hubungkan ke stopkontak dan sisakan ruang kabel. Port daya tidak meneruskan data.",
  "source":"https://www.anker.com/products/a2345-anker-prime-charger-250w-6-ports-ganprime",
  "w":106.2,
  "d":92.5
 },
 "auren-029":{
  "ports":[
   "c"
  ],
  "note":"Pasang pada monitor. Gunakan USB-C yang mendukung transfer data untuk video.",
  "source":"https://www.logitech.com/assets/70085/mx_brio_ww_web_qsg.pdf"
 },
 "auren-030":{
  "ports":[
   "a"
  ],
  "note":"Pasang pada monitor. Kabel USB-C ke USB-A memakai satu port USB-A komputer. Cek isi paket.",
  "source":"https://www.logitech.com/assets/70295/brio_4k_getting_started_%28ww%29.pdf"
 },
 "auren-031":{
  "ports":[
   "c",
   "other"
  ],
  "note":"Pakai port USB-C berfitur UVC untuk webcam atau periksa jaringan untuk streaming nirkabel. Ukur dudukannya.",
  "source":"https://www.logitech.com/en-us/shop/p/mevo-core.961-000508"
 },
 "auren-032":{
  "ports":[
   "c"
  ],
  "note":"Ukuran alas saat terlipat. Sisakan ruang untuk gerak lengan kamera.",
  "source":"https://www.logitech.com/content/dam/logitech/en/business/pdf/reach-datasheet.pdf",
  "w":190,
  "d":190
 },
 "auren-033":{
  "ports":[
   "a"
  ],
  "note":"Jepit pada monitor lalu sambungkan kabel USB-A ke komputer.",
  "source":"https://www.logitech.com/assets/65985/c920s-web-qsg.pdf"
 },
 "auren-034":{
  "ports":[
   "c"
  ],
  "note":"Pasang pada monitor. Pilih USB-C yang mendukung transfer data video.",
  "source":"https://www.logitech.com/en-us/shop/p/streamcam.960-001286"
 },
 "auren-035":{
  "ports":[
   "c"
  ],
  "note":"Gunakan penjepit monitor dan kabel USB-C untuk video.",
  "source":"https://www.logitech.com/assets/66219/2/brio-500.pdf"
 },
 "auren-036":{
  "ports":[
   "a"
  ],
  "note":"Sambungkan USB-A. Bila memakai tripod, ukur kaki tripod secara terpisah.",
  "source":"https://secure.logitech.com/assets/64889/c922-pro-stream-webcam.pdf"
 },
 "auren-037":{
  "ports":[
   "c"
  ],
  "note":"Jepit pada monitor dan gunakan port USB-C dengan dukungan data.",
  "source":"https://www.logitech.com/en-us/shop/p/brio-300-webcam.960-001497"
 },
 "auren-038":{
  "ports":[
   "other"
  ],
  "note":"Mode jaringan atau webcam USB membutuhkan konfigurasi berbeda. Periksa ujung kabel dan ukuran dudukan.",
  "source":"https://help.mevo.com/hc/en-us/articles/34334977986708-Mevo-Wired-and-Wireless-Webcam-Mode"
 },
 "auren-039":{
  "ports":[
   "a"
  ],
  "note":"Jepit pada monitor lalu sambungkan ke USB-A.",
  "source":"https://www.logitech.com/assets/70027/brio_100_web_qsg.pdf"
 },
 "auren-040":{
  "ports":[
   "a"
  ],
  "note":"Pasang pada monitor dan gunakan USB-A.",
  "source":"https://support.logi.com/hc/id/articles/360023462093-Logitech-HD-Webcam-C270-Technical-Specifications"
 },
 "auren-041":{
  "ports":[
   "other"
  ],
  "note":"Paket tiga kamera. Periksa jaringan dan tempat masing-masing dudukan.",
  "source":"https://www.logitech.com/en-us/shop/p/mevo-start-3-pack.961-000500"
 },
 "auren-042":{
  "ports":[
   "c"
  ],
  "note":"Pasang pada monitor. Untuk 4K gunakan kabel dan port USB-C dengan dukungan USB 3.0.",
  "source":"https://hub.sync.logitech.com/mxbrio/post/specifications---mx-brio-705-for-business-88LwcV7T2Mw1zRY"
 },
 "auren-043":{
  "ports":[
   "other"
  ],
  "note":"Periksa jumlah kamera dalam paket, koneksi jaringan dan ruang dudukan.",
  "source":"https://www.logitech.com/en-us/business/shop/p/mevo-start-for-business-camera"
 },
 "auren-044":{
  "ports":[
   "other"
  ],
  "note":"Pilih mode streaming dan cek sambungan video, daya serta panjang lensa bersama dudukan.",
  "source":"https://www.logitech.com/en-us/business/shop/p/mevo-core-for-business-camera.961-000521"
 },
 "auren-045":{
  "ports":[
   "a"
  ],
  "note":"Jepit pada monitor. Kabel bawaan memakai USB-A komputer untuk daya dan kontrol lampu.",
  "source":"https://support.logi.com/hc/id/articles/4418106727447-Specification-Litra-Glow"
 },
 "auren-046":{
  "ports":[
   "bt",
   "other"
  ],
  "note":"Bluetooth mengontrol lampu. Siapkan sumber daya terpisah dan periksa ujung kabel untuk kontrol USB.",
  "source":"https://www.logitech.com/en-us/shop/p/litra-beam-lx-led-light.946-000013"
 },
 "auren-047":{
  "ports":[
   "a",
   "none"
  ],
  "note":"Alas berdiameter 15 cm. Gunakan USB-A atau adaptor daya eksternal untuk kontrol pada lampu.",
  "source":"https://support.logi.com/hc/en-001/articles/18358195437079-Specification-Litra-Beam",
  "w":150,
  "d":150
 },
 "auren-048":{
  "ports":[
   "a"
  ],
  "note":"Jepit pada monitor. Kabel video memakai satu USB-A.",
  "source":"https://www.logitech.com/en-us/business/shop/p/c930e-business-webcam.960-000971"
 },
 "auren-049":{
  "ports":[
   "bt",
   "c",
   "jack"
  ],
  "note":"Headphone bisa memakai Bluetooth, kabel USB-C, atau kabel USB-C ke jack audio 3,5 mm.",
  "source":"https://support.logi.com/hc/id/articles/42514498800535-Spesifikasi-Zone-Vibe-Pro"
 },
 "auren-050":{
  "ports":[
   "bt",
   "c"
  ],
  "note":"Headset mendukung Bluetooth. USB-C memakai penerima pada paket yang menyediakannya.",
  "source":"https://hub.sync.logitech.com/zone-wireless-2-es/post/specifications---zone-wireless-2-es-for-business-57sEBMFh1xfUCNL"
 },
 "auren-051":{
  "ports":[
   "c",
   "a"
  ],
  "note":"Headset memakai USB-C. Untuk USB-A, pasang adaptor bawaan.",
  "source":"https://hub.sync.logitech.com/zone-wired-2/post/how-do-i-connect-my-zone-wired-2-headset-nPmkNXfyVnmiepq"
 },
 "auren-052":{
  "ports":[
   "bt"
  ],
  "note":"Hubungkan audio melalui Bluetooth. Kabel pengisian tidak dihitung sebagai koneksi audio.",
  "source":"https://www.logitech.com/en-us/shop/p/zone-vibe-100-wireless.981-001256"
 },
 "auren-053":{
  "ports":[
   "jack"
  ],
  "note":"Earphone memakai jack audio 3,5 mm. Perlu adaptor jika komputer hanya memiliki USB.",
  "source":"https://pro.ultimateears.com/products/universal-cable-black-50"
 },
 "auren-054":{
  "ports":[
   "jack"
  ],
  "note":"Earphone memakai jack audio 3,5 mm. Perlu adaptor jika komputer hanya memiliki USB.",
  "source":"https://pro.ultimateears.com/products/universal-cable-black-50"
 },
 "auren-055":{
  "ports":[
   "bt"
  ],
  "note":"Hubungkan audio melalui Bluetooth. Kabel pengisian tidak dihitung sebagai koneksi audio.",
  "source":"https://www.logitech.com/en-us/shop/p/zone-300-wireless-headset.981-001406"
 },
 "auren-056":{
  "ports":[
   "jack"
  ],
  "note":"Earphone memakai jack audio 3,5 mm. Perlu adaptor jika komputer hanya memiliki USB.",
  "source":"https://pro.ultimateears.com/products/universal-cable-black-50"
 },
 "auren-057":{
  "ports":[
   "bt",
   "c",
   "a"
  ],
  "note":"Pilih Bluetooth atau penerima USB-C. Gunakan adaptor bawaan untuk USB-A.",
  "source":"https://www.logitech.com/assets/66309/zone-950.pdf"
 },
 "auren-058":{
  "ports":[
   "a"
  ],
  "note":"Kabel USB-A membawa audio dan mikrofon headset melalui satu port.",
  "source":"https://www.logitech.com/en-us/shop/p/h390-usb-headset.981-000014"
 },
 "auren-059":{
  "ports":[
   "a"
  ],
  "note":"Kabel USB-A membawa audio dan mikrofon headset melalui satu port.",
  "source":"https://www.logitech.com/en-us/shop/p/h340-usb-pc-noise-cancelling-mic.981-000507"
 },
 "auren-060":{
  "ports":[
   "bt",
   "other"
  ],
  "note":"Bluetooth untuk audio langsung. Mode LIGHTSPEED memerlukan penerima USB, periksa jenis colokannya.",
  "source":"https://www.logitech.com/en-us/shop/p/g325-lightspeed-headset.981-001522"
 },
 "auren-061":{
  "ports":[
   "a"
  ],
  "note":"Kabel USB-A membawa audio dan mikrofon headset melalui satu port.",
  "source":"https://www.logitech.com/en-us/shop/p/h540-usb-computer-noise-cancelling.981-000510"
 },
 "auren-062":{
  "ports":[
   "other"
  ],
  "note":"Perlu stasiun basis. Periksa kabel daya dan sambungan sesuai komputer atau konsol.",
  "source":"https://www.logitech.com/en-us/shop/p/a50-x-astro-wireless-headset.939-002132"
 },
 "auren-063":{
  "ports":[
   "jack"
  ],
  "note":"Periksa dukungan mikrofon pada jack kombinasi 3,5 mm. Jack terpisah dapat memerlukan adaptor.",
  "source":"https://www.logitech.com/en-us/shop/p/h151-stereo-headset.981-000587"
 },
 "auren-064":{
  "ports":[
   "jack"
  ],
  "note":"Periksa dukungan mikrofon pada jack kombinasi 3,5 mm. Jack terpisah dapat memerlukan adaptor.",
  "source":"https://www.logitech.com/en-us/shop/p/h111-stereo-headset.981-000612"
 },
 "auren-065":{
  "ports":[
   "a"
  ],
  "note":"Kabel USB-A membawa audio dan mikrofon headset melalui satu port.",
  "source":"https://www.logitech.com/en-us/business/shop/p/960-usb-pc-mac-headset.981-000836"
 },
 "auren-066":{
  "ports":[
   "jack"
  ],
  "note":"Model ini menggunakan kabel 3,5 mm. Cocokkan kabel headset dengan varian yang dibeli.",
  "source":"https://www.logitech.com/en-us/shop/p/zone-learn-wired-headset.981-001395"
 },
 "auren-094":{
  "ports":[
   "bt",
   "jack",
   "a"
  ],
  "note":"Pilih Bluetooth, jack 3,5 mm, atau kabel data USB-A ke micro-USB terpisah. Sediakan ruang untuk subwoofer.",
  "source":"https://www.logitech.com/assets/65953/2/z407-bluetooth-computer-speakers-with-subwoofer.pdf"
 },
 "auren-095":{
  "ports":[
   "bt",
   "jack",
   "other"
  ],
  "note":"Pilih Bluetooth, jack 3,5 mm atau USB sesuai kabel. Ukur kedua satelit dan subwoofer secara terpisah.",
  "source":"https://www.logitech.com/assets/65439/2/g560.pdf"
 },
 "auren-096":{
  "ports":[
   "jack",
   "other"
  ],
  "note":"Gunakan jack 3,5 mm atau periksa keluaran RCA. Sediakan ruang untuk subwoofer dan pengontrol.",
  "source":"https://www.logitech.com/en-us/shop/p/z533-multimedia-speaker-system.980-001053"
 },
 "auren-097":{
  "ports":[
   "jack",
   "other"
  ],
  "note":"Selain jack 3,5 mm tersedia masukan optik dan RCA. Perhitungkan posisi subwoofer.",
  "source":"https://www.logitech.com/en-us/shop/p/z625-gaming-speakers.980-001258"
 },
 "auren-098":{
  "ports":[
   "bt",
   "jack"
  ],
  "note":"Pilih Bluetooth atau jack 3,5 mm. Sisakan ruang di kedua sisi monitor untuk sepasang speaker.",
  "source":"https://www.logitech.com/en-us/shop/p/z207-stereo-speakers-bluetooth.980-001294"
 },
 "auren-099":{
  "ports":[
   "other",
   "jack"
  ],
  "note":"Jack 3,5 mm tunggal untuk masukan stereo. Untuk 5.1, cek jalur digital atau enam kanal dan posisi speaker.",
  "source":"https://www.logitech.com/en-us/shop/p/z906-surround-sound-system.980-000467"
 },
 "auren-100":{
  "ports":[
   "jack"
  ],
  "note":"Gunakan keluaran audio 3,5 mm. Ukur kedua speaker, pengontrol dan subwoofer secara terpisah.",
  "source":"https://www.logitech.com/en-us/shop/p/z313-speaker-system-subwoofer.980-000382"
 },
 "auren-012":{
  "w":401,
  "d":147,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://support.logi.com/hc/id/articles/34718634702103-Spesifikasi-Alto-Keys-K98M"
 },
 "auren-013":{
  "w":430.8,
  "d":142.9,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://www.logitech.com/content/dam/support/keyboards/k980-solar/signature-slim-solar-plus-ww-qsg.pdf#page=10"
 },
 "auren-014":{
  "w":430.2,
  "d":131.63,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://support.logi.com/hc/en-ph/articles/13750828873623-Specification-MX-Keys-S"
 },
 "auren-015":{
  "w":433.85,
  "d":131.55,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://support.logi.com/hc/id/articles/5216332603799-Spesifikasi-MX-Mechanical"
 },
 "auren-017":{
  "w":430.8,
  "d":142.9,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://www.logitech.com/en-us/shop/p/signature-slim-solar-plus-for-mac.920-013787"
 },
 "auren-018":{
  "w":456,
  "d":233,
  "ports":[
   "bt",
   "a"
  ],
  "note":"Bluetooth atau penerima Unifying USB-A. Sandaran tangan termasuk dalam ukuran.",
  "source":"https://www.logitech.com/en-us/shop/p/k860-split-ergonomic.920-009166"
 },
 "auren-019":{
  "w":375.9,
  "d":218.9,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://support.logi.com/hc/id/articles/17176652037783-Spesifikasi-Wave-Keys"
 },
 "auren-020":{
  "w":295.99,
  "d":131.95,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://support.logi.com/hc/ko/articles/4409094334231-Specification-MX-Keys-Mini"
 },
 "auren-021":{
  "w":312.6,
  "d":131.55,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://www.logitech.com/en-us/shop/p/mx-mechanical-mini"
 },
 "auren-022":{
  "w":430,
  "d":132,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://support.logi.com/hc/en-hk/articles/22756235868567-Specification-MX-Keys-S-for-Mac"
 },
 "auren-023":{
  "w":312.6,
  "d":131.55,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://support.logi.com/hc/cs/articles/8341383994391-Specification-MX-Mechanical-Mini-for-Mac"
 },
 "auren-024":{
  "w":433.8,
  "d":134.8,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://support.logi.com/hc/ja/articles/19189479934999-%E4%BB%95%E6%A7%98-K950"
 },
 "auren-025":{
  "w":295.99,
  "d":131.95,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://www.logitech.com/en-us/shop/p/mx-keys-mini-for-mac.920-010389"
 },
 "auren-026":{
  "w":321.2,
  "d":138.47,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Bluetooth atau Logi Bolt. Cocokkan port dengan penerima USB-A atau USB-C yang kamu gunakan.",
  "source":"https://www.logitech.com/en-us/shop/p/pop-keys-wireless-mechanical.920-011233"
 },
 "auren-027":{
  "w":250,
  "d":105,
  "ports":[
   "bt"
  ],
  "note":"Bluetooth LE. Tidak memakai port USB.",
  "source":"https://support.logi.com/hc/en-ca/articles/22241304466711-Specification-Keys-To-Go-2"
 },
 "auren-028":{
  "w":279.5,
  "d":124.2,
  "ports":[
   "bt",
   "a",
   "c"
  ],
  "note":"Gunakan Bluetooth atau penerima Logi Bolt yang dijual terpisah. Pilih port sesuai tipe penerima.",
  "source":"https://support.logi.com/hc/id/articles/16170852473751-Spesifikasi-Pebble-Keys-2-K380s"
 }
};
  const transient = new Map();
  function storeKey(kind){
    return "auren.measure.1."+encodeURIComponent(aurenProfileId())+"."+kind;
  }
  function read(kind){
    const key=storeKey(kind);
    try{
      const raw=transient.get(key)??localStorage.getItem(key);
      const o=raw&&JSON.parse(raw);
      if(o && typeof o==="object" && !Array.isArray(o))return o;
    }catch{}
    return {};
  }
  function write(kind,data){
    const key=storeKey(kind);
    try{
      const raw=JSON.stringify(data);
      if(transient.get(key)===raw)return false;
      if(localStorage.getItem(key)!==raw)localStorage.setItem(key,raw);
      transient.delete(key);
      return true;
    }catch{
      transient.set(key,JSON.stringify(data));
      return false;
    }
  }
  function item(slot,p){
    const ref=reference.get(p.id);
    const match=ref&&["name","model","cat","variant","manufacturerSku","img"].every(k=>ref[k]===p[k]) &&
      JSON.stringify(ref.specs)===JSON.stringify(p.specs);
    const spec=(match&&records[p.id])||{ports:[],note:"Periksa spesifikasi untuk varian ini."};
    return {...spec,id:p.id,key:slot.key,cat:p.cat,name:p.name,variant:p.variant||"",
      photo:catalogPhoto(p),owned:window.aurenDesk.isOwned(p.id)};
  }
  window.aurenPlan=Object.freeze({read,write,item});
})();

;
// AUREN · Request a single 3840 px rendition only on explicit inspection.
// The offline edition includes precomputed WebPs. The web edition uses this
// same script as a worker, with a canvas fallback for older browsers.
(()=>{
  const target=3840
  function render(canvas,pic,w,h){
    if(Math.max(w,h)!==1920) throw Error("Sumber tidak sesuai")
    canvas.width=w*2
    canvas.height=h*2
    const ctx=canvas.getContext("2d")
    ctx.imageSmoothingEnabled=true
    ctx.imageSmoothingQuality="high"
    ctx.drawImage(pic,0,0,canvas.width,canvas.height)
  }
  if(typeof document==="undefined"){
    self.onmessage=async({data})=>{
      let bitmap
      try{
        const src=new URL(data)
        if(src.origin!==self.location.origin || !/\/full\/[a-f0-9]{18}\.webp$/.test(src.pathname))throw Error()
        const response=await fetch(src,{mode:"same-origin"})
        if(!response.ok)throw Error()
        bitmap=await createImageBitmap(await response.blob())
        const canvas=new OffscreenCanvas(1,1)
        render(canvas,bitmap,bitmap.width,bitmap.height)
        bitmap.close()
        bitmap=null
        self.postMessage(await canvas.convertToBlob({type:"image/webp",quality:.94}))
      }catch{self.postMessage(null)}
      finally{bitmap?.close()}
    }
    return
  }
  const script=document.currentScript?.src
  async function read(src){
    const pic=new Image()
    pic.decoding="async"
    await new Promise((resolve,reject)=>{
      pic.onload=resolve
      pic.onerror=reject
      pic.src=src
    })
    if(pic.decode)await pic.decode()
    return pic
  }
  async function localResize(src,token){
    const pic=await read(src)
    if(token.aborted)return
    const canvas=document.createElement("canvas")
    try{
      render(canvas,pic,pic.naturalWidth,pic.naturalHeight)
      return await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",.94))
    }finally{canvas.width=canvas.height=1}
  }
  async function resize(src,token){if(location.origin!==new URL(document.baseURI).origin){
      return new Promise(resolve=>{
        const child=document.createElement('iframe'),channel=new MessageChannel(),url=new URL('foto-dalam.html',document.baseURI);
        child.hidden=true;child.title='Pemrosesan foto 4K';child.setAttribute('aria-hidden','true');
        const cancel=()=>end(null);
        function end(blob){clearTimeout(timer);child.remove();channel.port1.close();token.removeEventListener('abort',cancel);resolve(blob)}
        const timer=setTimeout(cancel,22000);
        channel.port1.onmessage=e=>end(e.data instanceof Blob?e.data:null);
        child.onload=()=>child.contentWindow?.postMessage(src,url.origin,[channel.port2]);
        child.onerror=cancel;token.addEventListener('abort',cancel,{once:true});
        child.src=url.href;document.body.append(child)
      })
    }

    if(script && location.protocol!=="file:" && window.Worker && window.OffscreenCanvas && window.createImageBitmap){
      const result=await new Promise(resolve=>{
        let worker,timer
        const finish=blob=>{
          clearTimeout(timer)
          worker?.terminate()
          token.removeEventListener("abort",cancel)
          resolve(blob)
        }
        const cancel=()=>finish(null)
        try{
          worker=new Worker(script)
          token.addEventListener("abort",cancel)
          worker.onmessage=e=>finish(e.data)
          worker.onerror=e=>{e.preventDefault();cancel()}
          timer=setTimeout(cancel,16000)
          worker.postMessage(new URL(src,document.baseURI).href)
        }catch{cancel()}
      })
      if(result||token.aborted)return result
    }
    return localResize(src,token)
  }
  window.aurenUHD=function(host){
    const tools=host.querySelector(".ph-tools")
    const bar=document.createElement("div")
    bar.className="uhd-bar"
    bar.hidden=true
    bar.innerHTML='<button class="uhd-toggle" type="button" aria-label="Foto 4K" aria-pressed="false" title="Lihat foto yang diperbesar menjadi 3.840 piksel">Foto 4K</button><a class="uhd-save" hidden download aria-label="Unduh foto 4K" title="Unduh foto 4K"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"/></svg></a>'
    const status=document.createElement("span")
    status.className="uhd-note"
    status.setAttribute("role","status")
    const button=bar.querySelector("button"),save=bar.querySelector("a")
    ;(tools||host).append(bar)
    ;(host.querySelector("header p")||bar).append(status)
    const archive=document.documentElement.hasAttribute("data-uhd")
    let pic,source,controller,selected,original,objectURL
    function release(note=""){
      controller?.abort()
      controller=null
      if(selected && pic.getAttribute("srcset")===selected){
        if(original)pic.setAttribute("srcset",original)
        else pic.removeAttribute("srcset")
      }
      selected=null
      if(objectURL)URL.revokeObjectURL(objectURL)
      objectURL=null
      save.hidden=true
      save.removeAttribute("href")
      button.setAttribute("aria-pressed","false")
      button.removeAttribute("aria-busy")
      status.textContent=note
    }
    const failed=()=>release("Foto 4K belum tersedia")
    // Keep the canonical src and existing gallery fallback intact.
    function onError(e){
      if(selected && e.target===pic && pic.getAttribute("srcset")===selected){
        e.stopImmediatePropagation()
        failed()
      }
    }
    window.addEventListener("error",onError,true)
    button.onclick=async()=>{
      if(controller){release();return}
      controller=new AbortController()
      const {signal}=controller
      button.setAttribute("aria-busy","true")
      status.textContent="Menyiapkan foto 4K…"
      try{
        let url,ext="webp"
        if(archive)url=source.replace("media/","uhd/")
        else{
          const blob=await resize(productRendition(source),signal)
          if(signal.aborted)return
          if(!blob)throw Error()
          if(blob.type==="image/png")ext="png"
          url=objectURL=URL.createObjectURL(blob)
        }
        const large=await read(url)
        if(signal.aborted)return
        const w=large.naturalWidth,h=large.naturalHeight
        if(Math.max(w,h)!==target)throw Error()
        original=pic.getAttribute("srcset")
        selected=url+" 1x"
        pic.setAttribute("srcset",selected)
        save.download="AUREN-"+source.slice(6,-5)+"-4K."+ext
        save.href=url
        save.hidden=false
        button.setAttribute("aria-pressed","true")
        button.removeAttribute("aria-busy")
        status.textContent=w+" × "+h+" px · diperbesar"
      }catch{if(!signal.aborted)failed()}
    }
    return {
      select(image,src){
        if(image===pic && source===src)return
        release()
        pic=image
        source=src
        bar.hidden=!/^media\/[a-f0-9]{18}\.webp$/.test(src) ||
          (!archive && productRendition(src)!==src.replace("media/","full/"))
      },
      close(){
        release()
        window.removeEventListener("error",onError,true)
        bar.remove()
        status.remove()
      }
    }
  }
})()

;
/* AUREN dedicated product page controller. Uses the existing catalog/cart/review data. */
(() => {
  const $ = (s,root=document) => root.querySelector(s);
  let currentProductId = null;
  let galleryImages = [];
  let galleryIndex = 0;
  let selectedQuantity = 1;

  const productImage = p => {
    const raw = p ? (catalogPhoto(p)) : "";
    return String(raw);
  };
  const escapeHtml = value => typeof esc === "function" ? esc(value ?? "") :
    String(value ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const imageAssetKey = raw => {
    try {
      const url = new URL(raw);
      if (["resource.logitech.com","resource.logitechg.com","www.logitech.com","www.logitechg.com","www.logicool.co.jp"].includes(url.hostname)) {
        const dam = url.pathname.indexOf("/content/dam/");
        if (dam >= 0) return "logitech:" + url.pathname.slice(dam) + url.search;
      }
      if (url.hostname === "cdn.shopify.com") {
        for (const param of ["width", "height", "format"]) url.searchParams.delete(param);
      }
      url.hash = "";
      return url.href;
    } catch { return raw; }
  };
  const detailPhotos = {
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1_3.jpg?v=1773643751&width=960": "media/c80b62db3290f20020.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1.jpg?v=1773643751&width=960": "media/59d65380584d0fa7a8.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1_4.jpg?v=1773643751&width=960": "media/b8dc791a738ba68ca9.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1_1.jpg?v=1773643751&width=960": "media/1433126271ab0b99cc.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1_5.jpg?v=1773624213&width=960": "media/acdc468ed0ad6ceb54.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A1695H11_MRC_PRC_Rich_image_EN_V1_2.jpg?v=1773624213&width=960": "media/5117eca58a03db9e14.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2687141_Rich_image_TD02_US_1.jpg?v=1763092809&width=960": "media/161a1efde4d46e5709.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2687141_Rich_image_TD03_US.jpg?v=1769417003&width=960": "media/3d24f9de4dbc9b619d.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2687141_Rich_image_TD04_US_V1.jpg?v=1769417003&width=960": "media/d5f7a2987ca8233c13.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2687141_Rich_image_TD06_US_V1_220a8171-1e87-4e6a-896d-254c36429275.jpg?v=1779274580&width=960": "media/1dad5bd4979f979d9b.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Richimage_TD02_US_1600x2000px_V1.jpg?v=1762164302&width=960": "media/7f82aba051a468e0fc.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Richimage_TD03_US_1600x2000px_V1.jpg?v=1762164302&width=960": "media/d52f3c98e2a57a2176.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Richimage_TD04_US_1600x2000px_V1.jpg?v=1762164302&width=960": "media/af715787109df6d7a5.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Richimage_TD05_US_1600x2000px_V1.jpg?v=1762164302&width=960": "media/6f0858536151cab092.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Richimage_TD06_US_1600x2000px_V1.jpg?v=1762164302&width=960": "media/087dd56c88bfad2968.webp",
 "https://cdn.shopify.com/s/files/1/0493/9834/9974/files/A2345141_Rich_image_TD06_US_V1.jpg?v=1763642454&width=960": "media/e839b075f48e677b41.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-lifestyle-gallery-2-new.jpg": "media/39824fbdcc9c4909fe.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-lifestyle-gallery-3-new2.jpg": "media/5daee7fb21fcc37e69.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-sustainability-gallery-5.jpg": "media/06a77b15cd10b874b5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-top-front-3qtr-angle-gallery-8.png": "media/91e61fd642f50cdde9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-profile-angle-gallery-7.png": "media/cd557c9dcdcf0f838c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-top-back-3qtr-angle-gallery-9.png": "media/ac5b0f0bec407d7da9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pebble-mouse-2-m350s/edgykatrina/pebble-mouse-2-m350s-edgykatrina-coffee-cat-bottom-angle-gallery-10.png": "media/b26f93ccec7936ee5d.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/2025-update-assets/m185-grey-3qtr-angle-2.png": "media/78ecb7c219234cdd45.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/2025-update-assets/m185-grey-profile-angle-3.png": "media/7cf6623414f266121b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m185/gallery/2025-update-assets/m185-grey-front-3qtr-angle-4.png": "media/439361304c0282039e.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-on-a-desk-top-view-mouse-graphite-medium-2.jpg": "media/44782f44b3856bad8d.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/hand-using-m650-mouse-graphite-medium-on-a-desk-6.jpg": "media/9799c204379c60bb5e.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-resycled-plastic-graphite-medium-4.png": "media/8dc729dddfb14d86ee.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-graphite-medium-3qtr-front-angle-gallery-8.png": "media/c17ec4b514fa8ac00f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-graphite-medium-profile-angle-gallery-7.png": "media/9e2e98a3011f97063a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-graphite-medium-3qtr-back-angle-gallery-3.png": "media/d98ea12064bb6dc9fc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m650/update-2025/gallery/graphite-medium/m650-graphite-medium-bottom-angle-gallery-5.png": "media/1a755acb3afd11484a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-vertical-ergonomic-mouse/migration-assets-for-delorean-2025/gallery/lift-mouse-graphite-right-side-view-2.png": "media/827a1d11b495f9573d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-vertical-ergonomic-mouse/migration-assets-for-delorean-2025/gallery/lift-mouse-graphite-front-view-3.png": "media/f8b87823d32ebadff0.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-vertical-ergonomic-mouse/migration-assets-for-delorean-2025/gallery/lift-mouse-graphite-left-side-view-4.png": "media/4f44d4c3ae7919ca65.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-vertical-ergonomic-mouse/migration-assets-for-delorean-2025/gallery/lift-mouse-graphite-bottom-view-5.png": "media/b4a2cadc2a7c56ad29.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-5.png": "media/02b8335a59e9fb23d2.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-3.png": "media/4a033fe12c31c05393.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-4.png": "media/97610689d4fca0b6db.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-2.png": "media/9b5c789734bbf6a4fa.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-6.png": "media/4c53da5ba24f0c8579.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-ergo-s-wireless-trackball-mouse/gallery/mx-ergo-s-graphite-gallery-7.png": "media/2606d562fe457e4d7b.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-m575sp-black-blue-ball-gallery-4.png": "media/572a5e5a356f440ae4.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-m575sp-black-blue-ball-gallery-3.png": "media/81b0122eb505658f1a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-m575sp-black-blue-ball-gallery-2.png": "media/dc61d3ca48dc88326a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-m575sp-black-blue-ball-gallery-5.png": "media/1ec2a0b1a869c633e5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-black-blue-ball-gallery-6.png": "media/f0a7469099514f5da6.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/m575s-ergo-wireless-trackball/gallery/ergo-m575s-black-blue-ball-gallery-7.png": "media/d4921442ad9654593f.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-rose-lifestyle-gallery-2.jpg": "media/a00f8326928e447c65.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-rose-lifestyle-gallery-3.jpg": "media/ca13ee9a4f6513838d.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-rose-sustainability-gallery-4.jpg": "media/04f12cbceac5ef5e44.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-3qtr-top-angle-rose-gallery-2.png": "media/f932faf1e0c5ddcb45.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-profile-angle-rose-gallery-7.png": "media/468f8bb965bee91030.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-3qtr-back-angle-rose-gallery-8.png": "media/e5fda9e700ac808cfe.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-3qtr-open-angle-rose-gallery-9.png": "media/2ffcd4fd7dacbdc58b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/pop-wireless-mouse/2026-refresh/gallery/pop-mouse-bottom-angle-rose-gallery-10.png": "media/57ebf46797f7ad9204.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-lifestyle-gallery-2-new2.jpg": "media/82a4421c28140760a0.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-lifestyle-gallery-3-new.jpg": "media/5d27b06b32e6515575.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-3qtr-front-left-tilt-gallery-8-new2.png": "media/d970dc2b1562628740.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-wib-gallery-9.png": "media/43c8adfdcf297c0131.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-3qtr-front-left-angle-gallery-7-new.png": "media/53d263f2d5792c376b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keypad/gallery/mx-keypad-graphite-top-back-angle-gallery-10.png": "media/e77c63b4bbd89c4b86.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/alto-keys-k98m-graphite-gallery-sustainability.jpg": "media/a9685ae27047c8a9ed.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/alto-keys-k98m-graphite-gallery-lifestyle3.jpg": "media/32678779deb8717d9b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/new/alto-keys-k98m-graphite-gallery2-us.png": "media/414d663707c0a74bfe.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/new/alto-keys-k98m-graphite-gallery3-us.png": "media/6679ab40e9a570477c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/new/alto-keys-k98m-graphite-gallery4-us.png": "media/2fb6afa68662ba9d2c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/alto-keys-k98m/gallery/graphite/new/alto-keys-k98m-graphite-gallery5-us.png": "media/a74a56a83d57502036.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/man-sitting-on-a-desk-using-signature-slim-solar-plus-wireless-keyboard-k980-graphite-2.png": "media/d9acc4b95a7717bca4.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/signature-slim-solar-plus-wireless-keyboard-k980-graphite-1-new.png": "media/ce50e90fbabae08286.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/gallery-images/signature-slim-solar-plus-wireless-keyboard-k980-graphite-typing-view-6.png": "media/46638b0dfe918c8549.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/gallery-images/signature-slim-solar-plus-wireless-keyboard-k980-graphite-side-4.png": "media/199489c4209d5956fc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/gallery-images/signature-slim-solar-plus-wireless-keyboard-k980-graphite-3-qtr-right-3.png": "media/df5bda3aaa72fea71d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard/gallery-images/signature-slim-solar-plus-wireless-keyboard-k980-graphite-3-qtr-left-5.png": "media/3d1579735ca22ee7ff.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/migration-assets-for-delorean-2025/gallery/person-using-mx-keys-s-with-backlighting-graphite.png": "media/e460150b65c350934e.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/migration-assets-for-delorean-2025/gallery/mx-keys-s-graphite-wireless-keyboard-desk-setup.jpg": "media/185e801b75f55a4683.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/migration-assets-for-delorean-2025/gallery/mx-keys-s-fob-view-graphite-us.png": "media/5eec7817893c0b9fb4.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/migration-assets-for-delorean-2025/gallery/mx-keys-s-bty-view-graphite-us.png": "media/c75b791171b730c5c1.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/product-gallery/graphite/mx-keys-s-keyboard-3qtr-graphite-us.png": "media/8c3ac2b92ed46d09e8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/product-gallery/graphite/mx-keys-s-keyboard-bottom-graphite-us.png": "media/6524779e401132dd43.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s/product-gallery/graphite/mx-keys-s-keyboard-side-graphite-us.png": "media/0b3dd199a40f28f92a.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/migration-assets-for-delorean-2025/gallery/person-typing-with-mx-mechanical.png": "media/fb795992016c278232.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/migration-assets-for-delorean-2025/gallery/mx-mechanical-and-mx-master-3s.png": "media/6aa9fc0ac51224398e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/migration-assets-for-delorean-2025/gallery/mx-mechanical-fob-view-graphite-us.png": "media/8c9b24009ef2c10b79.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/migration-assets-for-delorean-2025/gallery/mx-mechanical-bob-view-graphite-us.png": "media/0ed26ee0fec6505297.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/migration-assets-for-delorean-2025/gallery/person-using-mx-creative-console-on-lightroom-pale-gray.jpg": "media/6a0a7e36069b9f2d18.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/migration-assets-for-delorean-2025/gallery/mx-creative-console-adobecreative-cloud-pale-gray.jpg": "media/946bb9d22c1474b454.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/gallery/2025/mx-creative-console-3qtr-front-left-tilt-view-pale-gray-2.png": "media/03786144b27e59aec9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/gallery/2025/mx-creative-console-in-the-box-graphite-2-1.png": "media/1a652b8d2bed89dd4b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/gallery/2025/mx-creative-console-3qtr-front-left-view-pale-gray-2.png": "media/e8665a540ca0afc151.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-creative-console/buy/migration-assets-for-delorean-2025/gallery/mx-creative-console-back-view-pale-gray-1.png": "media/04fe1520c6129c828e.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/man-sitting-on-a-desk-using-signature-slim-solar%2Bfor-mac-wireless-keyboard-k980-off-white-2.png": "media/a6ad48ed934236cdc7.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/signature-slim-solar%2Bfor-mac-wireless-keyboard-k980-off-white-1-new.png": "media/c45b77c9030f2f1926.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/gallery-images/signature-slim-solar+for-mac-wireless-keyboard-k980-off-white-typing-view-6.png": "media/4e3bb7463bad9bae0b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/gallery-images/signature-slim-solar+for-mac-wireless-keyboard-k980-off-white-side-4.png": "media/25d0afaf1364fc4b2d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/gallery-images/signature-slim-solar+for-mac-wireless-keyboard-k980-off-white-3-qtr-right-3.png": "media/1303e7efff135db5d0.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/solar-k980-keyboard-for-mac/off-white/gallery-images/signature-slim-solar+for-mac-wireless-keyboard-k980-off-white-3-qtr-left-5.png": "media/90d73b304a22c9a480.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/k860-ergo/gallery/ergo-k860-gallery-02.png": "media/5ed457d1df9803d812.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/k860-ergo/gallery/ergo-k860-gallery-03.png": "media/38f4173ea7da840ddb.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/k860-ergo/gallery/ergo-k860-gallery-04.png": "media/daf7a8d8f58d278b6b.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-person-using-offwhite-lifestyle-gallery-2.png": "media/f997b933d39cec98ca.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-offwhite-lifestyle-gallery-3.png": "media/b26fe9c333ee63c98c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-3qtr-top-angle-offwhite-gallery-6.png": "media/0d24f88b06395c8683.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-3qtr-left-offwhite-gallery-2.png": "media/9da75ee12fb5eb1cdb.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-3qtr-bottom-offwhite-gallery-3.png": "media/0b33ad8ecc4a0d7850.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-profile-angle-offwhite-gallery-4.png": "media/021fbe6c5bc329e430.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/wave-keys/2025/wave-keys-profile-with-leg-open-offwhite-gallery-5.png": "media/baf2159f0433614054.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini/gallery/us/mx-keys-mini-front-graphite-us.png": "media/3ce2b3186e6221c66a.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini/gallery/us/mx-keys-mini-3q-flat-graphite-us.png": "media/16df0abfb5ec8078d4.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini/gallery/us/mx-keys-mini-3q-tilted-graphite-us.png": "media/c4c04eb9cbed5d18d3.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini/gallery/mx-keys-mini-3q-bottom-graphite.png": "media/461fa749d4b4116423.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini/gallery/mx-keys-mini-profile-graphite.png": "media/646684831b7ead1296.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/gallery/mx-mechanical-mini/mx-mechanical-mini-keyboard-top-side-view-graphite-us.png": "media/94e41cea4964c303eb.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/gallery/mx-mechanical-mini/mx-mechanical-mini-keyboard-3qtr-graphite-us.png": "media/0a80a96d635c14f829.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical/gallery/mx-mechanical-mini/mx-mechanical-mini-keyboard-bottom-graphite-us.png": "media/bb7d6dd835cecf1ee6.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s-for-mac/buy/gallery/mx-key-s-for-mac-pale-grey-gallery-2-us.png": "media/ae0eb86bab09ee47c0.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s-for-mac/buy/gallery/mx-key-s-for-mac-pale-grey-gallery-3-us.png": "media/cdb22a63582a03e959.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s-for-mac/buy/gallery/mx-key-s-for-mac-pale-grey-gallery-4-us.png": "media/f6d65b2ea286f5ab30.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-s-for-mac/buy/gallery/mx-key-s-for-mac-pale-grey-gallery-5.png": "media/567a86b2163d7c14cb.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical-mini-mac/gallery/space-gray/mx-mechanical-mini-for-mac-keyboard-top-tilt-view-space-grey-us.png": "media/e11627c46fcdee4019.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical-mini-mac/gallery/space-gray/mx-mechanical-mini-for-mac-keyboard-top-side-view-space-grey-us.png": "media/ace9fa40a883d76ccc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-mechanical-mini-mac/gallery/space-gray/mx-mechanical-mini-for-mac-keyboard-bottom-view-space-grey-us.png": "media/de871b2b801a7fdc55.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/signature-slim-k950/gallery/k950-graphite-gallery2-amr-us.png": "media/16f0d7cc3f3824d9b7.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/signature-slim-k950/gallery/k950-graphite-gallery3-amr-us.png": "media/8b50834ba29d5c47fd.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/signature-slim-k950/gallery/k950-graphite-gallery4-amr-us.png": "media/f31ed73a85cde4667c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/signature-slim-k950/gallery/k950-graphite-gallery5-amr-us.png": "media/ab5e9f5af38583b6c7.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini-for-mac/gallery/us/mx-keys-mini-front-mac-us.png": "media/0b2cbce6a879ab7983.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini-for-mac/gallery/us/mx-keys-mini-3q-flat-mac-us.png": "media/2f48f77f02d1ec54f1.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini-for-mac/gallery/us/mx-keys-mini-3q-tilted-mac-us.png": "media/3b5d43453f85d24ab8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini-for-mac/gallery/mx-keys-mini-3q-bottom-mac.png": "media/92618c435364b92900.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/mx-keys-mini-for-mac/gallery/mx-keys-mini-profile-mac.png": "media/8e17930a33c4fc1cba.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-cosmo-2.png": "media/e50f06169b3737eb09.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-cosmo-3.png": "media/c49c2a12f5bbe148ef.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-cosmo-4.png": "media/a25d804b4711169156.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-cosmo-5.png": "media/39e839d23c1c2174c3.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pop-keys-wireless-mechanical/gallery/wave-2/pop-keys-gallery-cosmo-6.png": "media/f158d73c7f458d32ec.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/person-open-keys-to-go-lilac.jpg": "media/7f147470c3ffbd363d.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/person-holding-keys-to-go-2-lilac-lifestyle-gallery.png": "media/676383aac50c40eb2f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/gallery/keys-to-go-2-lilac-gallery-2.png": "media/303be172e1eda0b1e6.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/gallery/keys-to-go-2-lilac-gallery-3.png": "media/7eaabf84ef4a86dd58.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/gallery/keys-to-go-2-lilac-gallery-4.png": "media/ec00accf074dabf42e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/gallery/keys-to-go-2-lilac-gallery-5.png": "media/432aa12c7e35fc4852.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mobility/keys-to-go2-universal/gallery/keys-to-go-2-lilac-gallery-6.png": "media/8eb415519961234c75.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-lifestyle-gallery-2-new.jpg": "media/799b623eb2c99c3f7e.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-lifestyle-gallery-2.jpg": "media/a262f473da4f4b0f2f.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-sustainability-gallery-4.jpg": "media/7644c81a81f495e6c9.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-lifestyle-gallery-5.jpg": "media/393828714d27888db2.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-3qtr-angle-gallery-8.png": "media/3e4ad3e143bad0ed08.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-3qtr2-angle-gallery-9.png": "media/7e62d77f69abbcb0c6.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-bottom-angle-gallery-10.png": "media/24615e39e0fd6fb788.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/keyboards/pebble-keys-2-k380s/2026/gallery/tonal-rose/pebble-keys-k380s-2-tonal-rose-profile-angle-gallery-7.png": "media/513df1b0f24daf3ede.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio/buy/migration-assets-for-delorean-2025/gallery/mx-brio-3qtr-front-left-low-tilt-pale-gray.png": "media/9214fbdf142603b49c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio/buy/migration-assets-for-delorean-2025/gallery/mx-brio-in-the-box-pale-gray.png": "media/1975f2e3093fdcac88.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio/buy/migration-assets-for-delorean-2025/gallery/mx-brio-3qtr-front-left-close-pale-gray.png": "media/f149093f690f04337b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio/buy/migration-assets-for-delorean-2025/gallery/mx-brio-profile-pale-gray.png": "media/5df2a8850a8d4e328e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio/buy/migration-assets-for-delorean-2025/gallery/close-up-mx-brio-mount-on-monitor-pale-gray.png": "media/31ce761d6e539e06fd.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/4k-pro-webcam/gallery/4k-pro-gallery-2.png": "media/e77923e9c58d82ede7.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/4k-pro-webcam/gallery/4k-pro-gallery-3.png": "media/ad68683541344c1ebe.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/4k-pro-webcam/gallery/4k-pro-gallery-4.png": "media/07c8efc3c8905aec08.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/4k-pro-webcam/gallery/4k-pro-gallery-5.png": "media/4fa2b420c8e44c791a.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-lifestyle-gallery-2.png": "media/b4ae3ec53112012343.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-lifestyle-gallery-3.png": "media/87a5aa1f3ade215c45.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-front-angle-gallery-1.png": "media/f8f9adf09891f2666d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-in-the-box-gallery-5.png": "media/d431f3af13d9d36965.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-3qtr-front-left-angle-with-lens-gallery-7.png": "media/56fc29ebd102c342ab.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/mevo-core/gallery/mevo-core-camera-back-angle-with-lens-gallery-8.png": "media/88ec29a9d719a793f8.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/cameras/reach-overhead-content-camera/gallery/logitech-reach-base-gallery-2.png": "media/3bc0a112820c955c1c.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/cameras/reach-overhead-content-camera/gallery/logitech-reach-base-gallery-3.png": "media/c0f55e8a32a46347d7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/cameras/reach-overhead-content-camera/gallery/logitech-reach-base-gallery-4.png": "media/c7fa5ae41e47ca4d3c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/cameras/reach-overhead-content-camera/gallery/logitech-reach-base-gallery-5.png": "media/4f9f7323fe8332f77d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/cameras/reach-overhead-content-camera/gallery/logitech-reach-base-gallery-6.png": "media/b9c3c699af31fee898.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/c920s/gallery/c920s-gallery-2.png": "media/d4217428af9e5ad80b.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/c920s/gallery/c920s-gallery-3.png": "media/6702bd0a8bf13b8b9a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/c920s/gallery/c920s-gallery-4.png": "media/093ed55e35cfac94b7.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/streamcam/gallery/streamcam-gallery-2-graphite.png": "media/c59983d703a616b0d9.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/streamcam/gallery/streamcam-gallery-3-graphite.png": "media/38258528b70ec372bc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/streamcam/gallery/streamcam-gallery-4-graphite.png": "media/47cef9dfe254975134.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/streamcam/gallery/streamcam-gallery-5-graphite.png": "media/73808b9bee4247679a.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-2.png": "media/d7a2615b3d04d44ea9.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-3.png": "media/a408567be641258013.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-4.png": "media/ad0357815d77fdf2bb.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-8.png": "media/a3430a4933e4627d6c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-6.png": "media/b04e3fc312ce87bb9a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-500/gallery/brio-500-gallery-graphite-7.png": "media/f02f83712d5633ccf1.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/c922/gallery/c922-gallery-2.png": "media/f914728f2ab2b26d74.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/c922/gallery/c922-gallery-3.png": "media/e67fc2289683bef01d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/c922/gallery/c922-gallery-4.png": "media/93a9843c393085c42b.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-300/gallery/brio-300-gallery-graphite-2.png": "media/976578e77e6a27e031.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-300/gallery/brio-300-gallery-graphite-3.png": "media/cf664ce2c3b59c6f3f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-300/gallery/brio-300-gallery-graphite-4.png": "media/90e76f4451e4450593.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-300/gallery/brio-300-gallery-graphite-5.png": "media/7f6a4b0618af79f46e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-300/gallery/brio-300-gallery-graphite-6.png": "media/8db7a3ac0945dd4354.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start/person-using-mevo-start-camera-2.jpg": "media/641559c1caab56a2b8.webp",
 "https://resource.logitech.com/w_544%2Ch_544%2Car_1%2Cc_fill%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start/person-using-mevo-start-camera-3.jpg": "media/7d1eb7a64aa600efaa.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start/mevo-start-camera-back-view-4.png": "media/d584126c242272597d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start/mevo-start-camera-btm-view-5.png": "media/62bc9ced32883e3886.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start/mevo-start-camera-namr-box-content-6.png": "media/521adf470ea1067efc.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-100/gallery/brio-100-gallery-graphite-2.png": "media/3ac0390cc8e39221c1.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-100/gallery/brio-100-gallery-graphite-3.png": "media/d950df1030d7ea6247.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-100/gallery/brio-100-gallery-graphite-4.png": "media/ded563b7d371142b90.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-100/gallery/brio-100-gallery-graphite-5.png": "media/25fd5d6e877d8171d5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/webcams/brio-100/gallery/brio-100-gallery-graphite-6.png": "media/3f3f3b6b0dd9a40b6a.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/products/logitech/webcams/c270-hd-webcam/gallery/c270-hd-webcam-2-0224.png": "media/a3e44a6032f33221df.webp",
 "https://resource.logitech.com/w_544%2Ch_466%2Car_7%3A6%2Cc_pad%2Cq_auto%2Cf_auto%2Cdpr_1.0/d_transparent.gif/content/dam/products/logitech/webcams/c270-hd-webcam/gallery/c270-hd-webcam-3-0224.png": "media/62c8e4309acdc002d7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/products/logitech/webcams/c270-hd-webcam/gallery/c270-hd-webcam-4-0224.png": "media/728de5c87396d00aff.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start-3-pack/person-using-mevo-start-camera-2.jpg": "media/bc35e8938ad6ee11a1.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start-3-pack/person-using-mevo-start-camera-3.jpg": "media/31ddb07e2b7c3ddc45.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start/gallery/mevo-start-3-pack/mevo-start-camera-3-pack-box-content-4.png": "media/9a3fb84364ff002be9.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-2.png?v=1": "media/4ec062997e1bf752a0.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-3.png?v=1": "media/db902d300bfb6ddc8c.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-4.png?v=1": "media/c85eb57d30c978d307.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-5.png?v=1": "media/8ee6186010b1a389e4.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-6.png?v=1": "media/71be1d89802182bcde.webp",
 "https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/webcams/mx-brio-705/gallery/mx-brio-705-for-business-7.png?v=1": "media/44c17a4b29629e83cc.webp",
 "https://resource.logitech.com/w_1440,h_660,ar_24:11,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start-for-business-camera/mevo-start-for-business-camera-introduction-image.jpg": "media/8582033ae74329a10b.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-start-for-business-camera/mevo-start-for-business-camera-feature-hero.jpg": "media/c4831aa1f45e038a80.webp",
 "https://resource.logitech.com/w_1440,h_660,ar_24:11,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/mevo-core-for-business-camera-introduction-image.jpg": "media/a6e6488196384ce290.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/mevo-core-for-business-camera-feature-hero.jpg": "media/c54c20523ce7764568.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/gallery/mevo-core-for-business-camera-back-angle-with-lens-gallery-2.png": "media/88ec29a9d719a793f8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/gallery/mevo-core-for-business-camera-3qtr-front-left-angle-gallery-3.png": "media/a91e432b48cb6392bc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/gallery/mevo-core-for-business-camera-3qtr-front-left-angle-with-lens-gallery-4.png": "media/56fc29ebd102c342ab.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/streaming/mevo-core-for-business-camera/gallery/mevo-core-for-business-camera-back-door-open-with-lens-gallery-5.png": "media/3426e3addeab25ad4b.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/lighting/litra-glow/gallery/litra-glow-streaming-light-3-4-front-view-graphite.png": "media/2ca548702bc9053c89.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/lighting/litra-glow/gallery/litra-glow-streaming-light-side-view-graphite.png": "media/14ebc4b84a561239e9.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/lighting/litra-glow/gallery/litra-glow-streaming-light-3-4-back-view-graphite.png": "media/c2548a4dbb7c274158.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/lighting/litra-glow/gallery/litra-glow-streaming-light-back-view-graphite.png": "media/9e955a53dd207613ed.webp",
 "https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-6.png": "media/dc43d93ce73c251fd9.webp",
 "https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-4.png": "media/82cc96ff6b81be4624.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-3.png": "media/a5f2c87278b155070c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-7.png": "media/ea78b3f9f3992ff614.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/banners/gallery/litra-beam-lx-gallery-9.png": "media/34736784c321d10618.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-1.png": "media/8900bd279a50de67ed.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-2.png": "media/6151fff0577fa7ab77.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/plp-cameras-lighting/pdp-litra-beam-lx-led-light/litra-beam-gallery-8.png": "media/feb0f33a126ab9a35f.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/litra-beam-g/gallery/litra-beam-gallery-1.png": "media/446de77d82906dd23b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/litra-beam-g/gallery/litra-beam-gallery-2.png": "media/adf8421f01174dd795.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/litra-beam-g/gallery/litra-beam-gallery-3.png": "media/40cbe4200c79242787.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/litra-beam-g/gallery/litra-beam-gallery-4.png": "media/c87117349f542c8c79.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/litra-beam-g/gallery/litra-beam-gallery-6.png": "media/cb8c43deda333daedd.webp",
 "https://resource.logitech.com/w_797,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/c930e/c930e-feature-2.png?v=1": "media/d9def0d3aec1ea25d5.webp",
 "https://resource.logitech.com/w_1001,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/c930e/c930e-feature-2-new.jpg?v=1": "media/0b9abb5f91164c4ef0.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-lifestyle-gallery-2.jpg": "media/8876c580cce2eb2051.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-lifestyle-gallery-3.jpg": "media/6f761d69ee2af25bf1.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-front-angle-gallery-7.png": "media/dfbd59d01a098df265.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-3qtr-front-left-angle-gallery-8.png": "media/22e17912c692d2cd68.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-side-angle-gallery-9.png": "media/f9898bb15ef7a84115.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-pro/gallery/graphite/zone-vibe-pro-headset-graphite-back-angle-gallery-10.png": "media/65821e53e96cca72bf.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wireless-2-es-b2c/gallery/graphite/b2c-zone-wireless-2-es-headset-graphite-lifestyle-gallery-2.png": "media/2144984cf6d15d3a3d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wireless-2-es-b2c/gallery/graphite/b2c-zone-wireless-2-es-headset-graphite-3qtr-back-left-angle-gallery-2.png": "media/3a769aa68c1bc90beb.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wireless-2-es-b2c/gallery/graphite/b2c-zone-wireless-2-es-headset-graphite-3qtr-back-left-angle-gallery-4.png": "media/35292a9b5f0be33a54.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wireless-2-es-b2c/gallery/graphite/b2c-zone-wireless-2-es-headset-graphite-in-the-box-gallery-5.png": "media/fd98de0b5889f032d9.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wired-2-b2c/gallery/b2c-zone-wired2-headset-graphite-gallery2-new.jpg": "media/2dab808b3d0bdc57ab.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wired-2-b2c/gallery/b2c-zone-wired2-headset-graphite-gallery3-new.jpg": "media/cdbce7d4e472e97498.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wired-2-b2c/gallery/b2c-zone-wired2-headset-graphite-gallery4.png": "media/9453a41e21a67249ff.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wired-2-b2c/gallery/b2c-zone-wired2-headset-graphite-gallery5.png": "media/a0c7579460d81d2012.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-wired-2-b2c/gallery/b2c-zone-wired2-headset-graphite-gallery6.png": "media/3afa1fe1c3e55f3f6a.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-2-updated.png": "media/2a868ec8b468f44d16.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/zone-vibe-100-engineered-for-work.jpg": "media/f6151e7ca81311972b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-3.png": "media/4637598d8c6824ecff.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-4.png": "media/3a33afa7789cf2548c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-5.png": "media/1ca87c7955726a6f2f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-6.png": "media/131fe0096858af9524.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-package.png": "media/739f16d404470478c8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-vibe-100/gallery/zone-vibe-100-gallery-graphite-7.png": "media/22261fda50a8bf271a.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-150-in-ear-monitors/gallery/ue-150-in-ear-monitors-lifestyle-gallery-2.jpg": "media/21fa46b36291bf3f5a.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-150-in-ear-monitors/gallery/ue-150-in-ear-monitors-lifestyle-gallery-3.jpg": "media/0b1d2c3b4e7a892fe5.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-150-in-ear-monitors/gallery/ue-150-in-ear-monitors-lifestyle-gallery-4.jpg": "media/5030e027d1e8b17926.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-150-in-ear-monitors/gallery/ue-150-in-ear-monitors-product-gallery-7.png": "media/21e4004106046ada67.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-150-in-ear-monitors/gallery/ue-150-in-ear-monitors-product-gallery-8.png": "media/dd703cbe1e11d5866a.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-250-in-ear-monitors/gallery/ue-250-in-ear-monitors-lifestyle-gallery-2.jpg": "media/29bd6faf45090c9429.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-250-in-ear-monitors/gallery/ue-250-in-ear-monitors-lifestyle-gallery-3.jpg": "media/1721b3bd29d14fc2c8.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-250-in-ear-monitors/gallery/ue-250-in-ear-monitors-lifestyle-gallery-4.jpg": "media/f53daf0f73a3a5d820.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-250-in-ear-monitors/gallery/ue-250-in-ear-monitors-product-gallery-5.png": "media/fcf790f7c79e081dc6.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-250-in-ear-monitors/gallery/ue-250-in-ear-monitors-product-gallery-7.png": "media/df09bff51063078bdc.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-300/zone-300-features-1-stay-connected.png": "media/0a7c8fab9a9691fec7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-300/gallery/zone-300-graphite-2.png": "media/c69497eada5ed103e5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-300/gallery/zone-300-graphite-3.png": "media/0f162148fef2e1577d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-300/gallery/zone-300-graphite-4.png": "media/7cb8bdbe132d7a0015.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-300/gallery/zone-300-graphite-5.png": "media/5eb5ef06cc4e8f1018.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-350-in-ear-monitors/gallery/ue-350-ear-monitor-gallery2.jpg": "media/b5293c8dbeef217665.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-350-in-ear-monitors/gallery/ue-350-ear-monitor-gallery3.jpg": "media/45542b127b00a40cef.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-350-in-ear-monitors/gallery/ue-350-ear-monitor-gallery4.jpg": "media/434b2b8b598c5b8f87.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/ue/en/products/in-ear-monitors/ue-350-in-ear-monitors/gallery/ue-350-ear-monitor-gallery1a.png": "media/85833644a60fe28e26.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-950/gallery/zone-950-graphite-2.png": "media/e10d3ac4add1176c3f.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-950/gallery/zone-950-graphite-3.png": "media/0d87b729df81b561b7.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-950/gallery/zone-950-graphite-4.png": "media/90508c00f94379d611.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-950/gallery/zone-950-graphite-5.png": "media/f6900dcfda66a9f227.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/zone-950/gallery/zone-950-graphite-6.png": "media/2cbaf8ea506182a311.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/h390-fit-better.png": "media/aabf52994c0a1b0b39.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/gallery/h390-topview-usba-gallery-black.png": "media/8b2f8aabdc5a4d545f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/gallery/h390-sideview-gallery-black.png": "media/1a8e8f6d46fd12f470.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/gallery/h390-sideview-angle-gallery-black.png": "media/79e691b7505e331b41.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/gallery/h390-frontview-usba-gallery-black.png": "media/cc9fba353fa576e972.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/new-gallery/h390-gallery-black-6-1.png": "media/d8de7775c8dce173c2.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/h390-usb-headset/new-gallery/h390-gallery-black-7.png": "media/03c0b955fe8c8eac11.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h340/gallery/2024-update/h340-headset-mic-gallery-02.png": "media/eaa5b64e3c47bab91a.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h340/gallery/2024-update/h340-headset-mic-gallery-03.png": "media/ffe1767f5c8666e836.webp",
 "https://resource.logitechg.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-user-has-on-ear-black-lifestyle-gallery-2.jpg": "media/b146a4be50e7ab7105.webp",
 "https://resource.logitechg.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-user-has-on-ear-front-view-black-lifestyle-gallery-3-update.jpg": "media/a741e61d4223353e5b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-3qtr-black-right-angle-black-gallery-4.png": "media/4ce85cc01393590b5c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-in-the-box-black-gallery-5-new.png": "media/6d7cdbdf273488e0c9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-front-angle-black-gallery-7.png": "media/7c562a92208b1d6c5e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g325-pdp/gallery/g325-lightspeed-profile-left-black-gallery-8.png": "media/4fce37c30606e88514.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h540/gallery/h540-gallery-02.png": "media/ed5f7de26ee01b2e89.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h540/gallery/h540-gallery-03.png": "media/ec22bb4fc2e33e3d6b.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h540/gallery/h540-gallery-04.png": "media/47f0f05a324ec6a761.webp",
 "https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-2.png": "media/407f4631497cba7e21.webp",
 "https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-3.png": "media/9e362c49b5d0510b00.webp",
 "https://resource.logitechg.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-4.png": "media/dcf1eab7a6d2b01511.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-6.png": "media/68b6e7afc33190d8c5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/astro-a50-x-broadcast.png": "media/10005d546ec1a6fdab.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-7.png": "media/e08292c56ef52b5770.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/astro-a50-x/product-gallery/astro-a50-x-white-gallery-8.png": "media/22678bc9e07d8524bf.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h151/gallery/h151-gallery-02.png": "media/68af3fd1c7ab10d43d.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h151/gallery/h151-gallery-03.png": "media/a500a3bdd8ea3368d9.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h111/gallery/h111-gallery-02.png": "media/df00abde81a49ca2e9.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h111/gallery/h111-gallery-03.png": "media/c3b20b23a2b9021e60.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/h111/gallery/h111-gallery-04.png": "media/102f216c451734bcab.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/960-usb-pc-mac-headset/gallery/h960-gallery-02.png": "media/7ac2ca2a84645f104c.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/video-conferencing/960-usb-pc-mac-headset/gallery/h960-gallery-03.png": "media/e70ab677a974fc8498.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/headsets/logitech-zone-learn/gallery/zone-learn-over-ear-headset-gallery-2.png": "media/184ed8df7793dcc65c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/headsets/logitech-zone-learn/gallery/zone-learn-over-ear-headset-gallery-5.png": "media/7f1483b3762605ca02.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/signature-comfort-plus-combo-mk880-graphite-lifestyle-gallery-2.png": "media/a9b519c1a1a9437c91.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/signature-comfort-plus-combo-mk880-graphite-lifestyle-gallery-3.png": "media/0bd53fb30935a97d91.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/us/signature-comfort-plus-combo-mk880-graphite-typing-angle-gallery-7-us.png": "media/6e764ecc8be328f168.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/us/signature-comfort-plus-combo-mk880-graphite-3-qtr-angle-gallery-8-us.png": "media/21f0880378166e4a88.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/us/signature-comfort-plus-combo-mk880-graphite-top-down-angle-gallery-9-us.png": "media/52e60f0243fdf7ad83.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-comfort-plus-mk880/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-top-angle-gallery-10.png": "media/b776bc156703ad7885.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-2.png": "media/dfd0f28eebd1677654.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-3.png": "media/72af980c9387e039bd.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-5.png": "media/b83ea6680646c58ede.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-6.png": "media/b4ba4f8a27dfff96d5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-7.png": "media/ea877ecc4c10511573.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-and-lift-hard-combo/gallery/us/wave-keys-lift-mouse-combo-gallery-graphite-8.png": "media/da7d2a1ed1dea5625a.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-2.png": "media/ec6034163a1b4662c1.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-3.png": "media/910157b62639c5b729.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-4.png": "media/db3e6284f1d5ecfaeb.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-5.png": "media/88436d89a84af520bf.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-6.png": "media/79bcf262b0e18a3e69.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-7.png": "media/7417f31328bc53565c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-key-and-lift-combo-for-mac/gallery/us/wave-keys-lift-mouse-combo-mac-gallery-off-white-8.png": "media/f72adb1c7aebe4b98a.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mx-keys-s-combo/product-gallery/graphite/mx-keys-s-combo-keyboard-front-view-graphite-us.png": "media/0da553a9e6ae55ab19.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mx-keys-s-combo/product-gallery/graphite/mx-keys-s-combo-keyboard-bty2-graphite-us.png": "media/0d051ec50a154eeb57.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mx-keys-s-combo-for-mac/buy/gallery/mx-key-s-combo-mac-space-grey-gallery-4-us.png": "media/a65ff6354c30b6d504.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mx-keys-s-combo-for-mac/buy/gallery/mx-key-s-combo-mac-space-grey-gallery-2-us.png": "media/7a56fda5b2c75621d9.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mx-keys-s-combo-for-mac/buy/gallery/mx-key-s-combo-mac-space-grey-gallery-1-us.png": "media/79f36d3bf808338023.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk250/gallery/delorean-gallery-images/desktop-mk-250-graphite-lifestyle-1.jpg": "media/0ecd4c1d76f97cba79.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk250/gallery/delorean-gallery-images/us/mk-250-graphite-typing-view-2-us.png": "media/df9692bfec27c16fe5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk250/gallery/delorean-gallery-images/us/mk-250-graphite-bty-view-3-us.png": "media/d94e37cdc745eec6c4.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk250/gallery/delorean-gallery-images/us/mk-250-graphite-3qtr-left-view-4-us.png": "media/20f8923625a75e970e.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk250/gallery/delorean-gallery-images/hands-typing-on-mk-250-graphite-lifestyle-2.jpg": "media/587de7096d9fd76dfc.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/signature-slim-combo-mk955/update-2025/gallery/graphite/mk955-graphite-combo-lifestyle1.jpg": "media/2765a8cae2a6ea4569.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-slim-combo-mk955/update-2025/gallery/graphite/mk955-graphite-combo-topslant-gallery2.png": "media/9b1f74482ba2db1f4d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-slim-combo-mk955/update-2025/gallery/graphite/mk955-graphite-combo-sidetop-gallery3.png": "media/e64f8cb4b4f25fcd60.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-slim-combo-mk955/update-2025/gallery/graphite/mk955-graphite-combo-side-gallery4.png": "media/ecc4dab8703883ccde.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/signature-slim-combo-mk955/update-2025/gallery/graphite/mk955-graphite-combo-mice-gallery5.png": "media/70ee9d88104c70db21.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/pop-icon-combo/2026-update/gallery/rose-off-white/pop-icon-combo-rose-off-white-lifestyle-gallery-2.jpg": "media/8a420e0cbf55821035.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pop-icon-combo/2026-update/gallery/rose-off-white/pop-icon-combo-typing-angle-rose-off-white-gallery-7-us.png": "media/c97791f82b9b69ae0c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pop-icon-combo/2026-update/gallery/rose-off-white/pop-icon-combo-3qtr-angle-rose-off-white-gallery-8-us.png": "media/4a3621074e1150fe65.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pop-icon-combo/2026-update/gallery/rose-off-white/pop-icon-combo-bottom-angle-rose-gallery-9.png": "media/f5974a895d61717f22.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pop-icon-combo/2026-update/gallery/rose-off-white/pop-icon-combo-profile-angle-rose-gallery-10.png": "media/101bb862b60d57f0b5.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/casa-pop-up-desk-opened-on-a-kitchen-table.jpg": "media/3c23bac057af0eff9d.webp",
 "https://resource.logitech.com/w_422,h_220,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/casa-buy-key-feature-2.jpg": "media/de111090d587c00951.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/gallery/casa-pop-up-desk-with-laptop-back-view-bohemian-blush-us.png": "media/035e007aaa0ae1195d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/gallery/casa-pop-up-desk-3qtr-view-bohemian-blush-us.png": "media/265a754f7a006ef7ba.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/gallery/casa-pop-up-desk-open-view-bohemian-blush-us.png": "media/4ea37801016d3af2d7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/gallery/casa-pop-up-desk-top-view-bohemian-blush-us.png": "media/c059c204082c881706.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/casa-pop-up-desk/migration-assets-for-delorean-2025/gallery/casa-pop-up-desk-close-view-bohemian-blush-us.png": "media/21046dcd5ab7b0b53a.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk540-mouse-keyboard-combo/gallery/mk540-us-gallery2.png": "media/3b92318e9626f65069.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk540-mouse-keyboard-combo/gallery/mk540-us-gallery3.png": "media/b8246a86f8fe7daf3f.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk540-mouse-keyboard-combo/gallery/mk540-us-gallery4.png": "media/882ae3ba9232a7784d.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk850-keyboard-mouse/gallery/mk850-gallery-2-new.png": "media/671f999e26d4b0ec53.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk850-keyboard-mouse/gallery/mk850-gallery-3-new.png": "media/594eb7c9deb3ecf2bc.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk850-keyboard-mouse/gallery/mk850-gallery-4-new.png": "media/719a5ad6b735579259.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-mk670/gallery/wave-keys-mk670-combo-fob-graphite-gallery-us.png": "media/3f7b4c3a8988b97002.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-mk670/gallery/wave-keys-mk670-combo-bty2-graphite-gallery-us.png": "media/808ff5b2eb33ad67ad.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-mk670/gallery/wave-keys-mk670-combo-profile-graphite-gallery-us.png": "media/32587a1b3dbf8b7258.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-mk670/gallery/wave-keys-mk670-combo-3qtr-back-graphite-gallery.png": "media/510a0988e203c02f32.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/wave-keys-mk670/gallery/wave-keys-mk670-combo-left-profile-graphite-gallery.png": "media/35d6af6f16e4e11d64.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/2026/mk470-slim-combo-offwhite-lifestyle-gallery1.jpg": "media/448496eead2debf5b3.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/2026/mk470-slim-combo-offwhite-lifestyle-gallery2-new.jpg": "media/9eb867f1561b14f882.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/2026/mk470-slim-combo-offwhite-lifestyle-gallery3.jpg": "media/345cbfff0047ea9037.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/mk470-gallery-offwhite-matt-us-02.png": "media/a67613315a7779df16.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/mk470-gallery-offwhite-matt-us-03.png": "media/e5308ba8d979d72eba.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/mk470-gallery-offwhite-matt-us-04.png": "media/df4def3eef91081f8c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/mk470-gallery-offwhite-matt-us-05.png": "media/89f2b06d214c60246a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk470-slim-wireless-combo/gallery-images/mk470-gallery-offwhite-matt-us-06.png": "media/d9c711e4cb405ea7d5.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk270/gallery/mk270-gallery-2-new.png": "media/a4ba020fdd9f41f746.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk270/gallery/mk270-gallery-3-new.png": "media/22ed9145a18fd5b6d9.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk270/gallery/mk270-gallery-4-new.png": "media/2246b95bb12be7fecc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk270/gallery/mk270-gallery-5-new.png": "media/a63d02fa8ce5b694a9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk270/gallery/mk270-gallery-6-new.png": "media/1264f7152a4bfbc803.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-lifestyle-gallery-5.jpg": "media/abb0d4d1128ad6a180.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-lifestyle-gallery-3-new.jpg": "media/6d1777b7842335451d.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-lifestyle-gallery-4.jpg": "media/4f0f31df0f02597090.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-3qtr-angle-gallery-7-us.png": "media/c8cfeda753fd0f48db.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-3qtr-angle-gallery-8-us.png": "media/f3be47236b6c682216.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-bottom-angle-gallery-9.png": "media/c43bb190f305fb3e34.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/pebble-2-combo/2026-refresh/gallery/tonal-graphite/pebble-2-combo-tonal-graphite-profile-angle-gallery-10.png": "media/af443d6fab95b63166.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/combos/mk295-keyboard-mouse-combo/gallery/mk295-white-gallery-02-new.png": "media/97a4041d0a0b08c677.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk295-keyboard-mouse-combo/gallery/mk295-white-gallery-03-new.png": "media/16763a9abf9c1e2c79.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk295-keyboard-mouse-combo/gallery/mk295-white-gallery-04-new.png": "media/6e963badd450361110.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/combos/mk295-keyboard-mouse-combo/gallery/mk295-white-gallery-05-new.png": "media/beedb2d1d1d2dc5b80.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-lifestyle-gallery-2.jpg": "media/7cd397fa8e2283efd4.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-lifestyle-gallery-3-new2.jpg": "media/20908352d098ca978d.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-lifestyle-gallery-4-new.jpg": "media/0fc37142c91ed6e18a.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-lifestyle-gallery-5.jpg": "media/04b188c296edd65e1c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-3qtr-angle-gallery-7.png": "media/a1f8cdce254d3791a7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-vertical-vertical-3qtr-angle-gallery-8.png": "media/213ad5696317aa3638.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-3qtr-top-back-angle-gallery-9.png": "media/26a5bdda18dd831f2f.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-front-angle-gallery-10.png": "media/c040d8f612765c4942.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-special-edition/gallery/mx-master-4-se-developer-bottom-angle-gallery-11.png": "media/3367cbcd0b5f3d0c05.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-graphite-lifestyle-gallery-2.png": "media/97fc1de8926aee9ea9.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-graphite-3qtr-open-angle-light-gallery-7.png": "media/f47f8ff5f54e9d72d2.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-graphite-3qtr-fold-angle-gallery-8.png": "media/43484c5993ae1e615c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-graphite-profile-fold-angle-gallery-9.png": "media/d63702048bfdef8896.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mobi-fold-mouse/gallery/mobi-fold-graphite-bottom-angle-gallery-10.png": "media/d0fda2f130d3d28361.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-lifestyle-gallery-2-new2.png": "media/86734c304b14294a8a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-front-3qtr-angle-gallery-10.png": "media/2ebbffd82c64e81ce5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-software-angle-gallery-7.png": "media/3c1ea60ef04c40f14a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-3qtr-angle-gallery-8.png": "media/2e44929043d5697d61.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-front-angle-gallery-9.png": "media/1da38ce5a53fc094cc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-profile-angle-gallery-11.png": "media/821cdafc1eb6ec13a1.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4/gallery/mx-master-4-graphite-bottom-angle-gallery-12.png": "media/726a9aaeeca365473e.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-offer-lifestyle-gallery-3.png": "media/c1c24e06864d3f7e28.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-lifestyle-gallery-4-2.png": "media/b6fd7aa1e32c5f6a23.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-front-3qtr-angle-gallery-10.png": "media/6943263d98f98e7460.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-software-angle-gallery-7.png": "media/7b0a18d95637b066dd.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-3qtr-angle-gallery-8.png": "media/0fb9f39c3a4b6ab57b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-front-angle-gallery-9.png": "media/ec33f28d0e989d6bc0.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-profile-angle-gallery-11.png": "media/3ea6b59dc5842572e7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-4-mac/gallery/mx-master-4-mac-space-black-bottom-angle-gallery-12.png": "media/3ab0de89a5b4d9f9ed.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-lifestyle-gallery-2.jpg": "media/44b8b9116af25927e8.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-lifestyle-gallery-3.jpg": "media/a24359d79452a79250.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-lifestyle-gallery-4.jpg": "media/cb6367d6f14468bcba.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-3qtr-front.png": "media/c18fef95a5783a6719.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-profile.png": "media/961fd31fcf7d0ccb37.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-3qtr-rear.png": "media/e2222fc4586c435784.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-fob.png": "media/5a861ab2a292713afe.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-plus-m850l/gallery/graphite/signature-comfort-plus-m850-l-mouse-graphite-bottom.png": "media/bc7e770132175c11e0.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-lifestyle-gallery-2.jpg": "media/8c27149ebe56466d63.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-lifestyle-gallery-3.jpg": "media/003c761d9e32387a08.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-lifestyle-gallery-4.jpg": "media/6741ab532c53ddc0f0.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-3qtr-front.png": "media/49772809788504a6cc.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-profile.png": "media/5ba3c911a97ce9d5fe.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-3qtr-rear.png": "media/b0ee63a699818afe67.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/signature-comfort-m840l/gallery/graphite/signature-comfort-m840-l-mouse-graphite-fob.png": "media/1c8cbcc7e624687d5b.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-vertical/gallery/mx-vertical-gallery-01-new.png": "media/ca615d4549f28215c3.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-vertical/gallery/mx-vertical-gallery-02.png": "media/679d15ab825dd83014.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-vertical/gallery/mx-vertical-gallery-03.png": "media/5903a3c32a3cfb0173.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-vertical/gallery/mx-vertical-gallery-05.png": "media/feee76798849e829a0.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-3qtr-front-black.png": "media/c81a4249264e27a85c.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-fob-black.png": "media/4b061366e93896accd.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-front-view-black.png": "media/5c54001deaed2ed29a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-side-left-black.png": "media/80987e6a5d3656d460.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-side-right-black.png": "media/0616b64ef97f089e0a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-3qtr-back-black.png": "media/4da995a7934ab526ae.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s/product-gallery/black/mx-anywhere-3s-mouse-bottom-view-black.png": "media/8c13069c201d88b64e.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/design-collection-limited-edition/2026/gallery-assets/misty-garden/design-collection-limited-edition-lifestyle-gallery-2.jpg": "media/30d309ee8cc92bd769.webp",
 "https://resource.logitech.com/w_544,h_544,ar_1,c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/design-collection-limited-edition/2026/gallery-assets/misty-garden/design-collection-limited-edition-misty-garden-lifestyle-gallery-3.png": "media/e9ab2fc43798875734.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/design-collection-limited-edition/2026/gallery-assets/misty-garden/design-collection-limited-edition-misty-garden-wt-bty-gallery-2.png": "media/936dbbe7a372543f06.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/design-collection-limited-edition/2026/gallery-assets/misty-garden/design-collection-limited-edition-misty-garden-wt-profile-gallery-3.png": "media/5a5642b83f7dbbbdb6.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/design-collection-limited-edition/fy24/gallery/design-collection-limited-edition-white-gallery-bottom.png": "media/2faad3cd4e84a50625.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-04-us.png": "media/82b0d1dfcf1b8d1c3c.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-02-us.png": "media/724d7bbc47c7ce44d6.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-03-us.png": "media/85975b3ab787ba3eaf.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-05-us.png": "media/92d4906440d691494c.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-06-us.png": "media/7b8cb323fa00dd3859.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/mx-anywhere-3s-for-mac/buy/gallery/mx-anywhere-3s-mac-pale-grey-gallery-7-us.png": "media/e94d36959e0a788ed0.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/lift-for-mac/gallery/lift-mac-gallery-2.png": "media/6dee8e9d1cfe9dd3c8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-for-mac/gallery/lift-mac-gallery-3.png": "media/14380fb7cc3bde79c8.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-for-mac/gallery/lift-mac-gallery-4.png": "media/8b59fa39e254255928.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/mice/lift-for-mac/gallery/lift-mac-gallery-5.png": "media/41997bc564f8f49f52.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z407-bluetooth-speakers/gallery/z407-gallery-02.png": "media/f4806cdea28b82ff8b.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/z407-bluetooth-speakers/gallery/z407-gallery-03.png": "media/b6d44eb82e5c1a7045.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/z407-bluetooth-speakers/gallery/z407-gallery-04.png": "media/ede13df0263f3bac1d.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/z407-bluetooth-speakers/gallery/z407-gallery-05.png": "media/5b02d5eac7314cc1e0.webp",
 "https://www.logitechg.com/content/dam/gaming/en/products/g560/2025-update/g560-front-angle-gallery-4.png": "media/f1e7863402f1777b64.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g560/2025-update/g560-in-the-box-gallery-5.png": "media/9158c9a28539846630.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g560/2025-update/g560-back-angle-gallery-7.png": "media/7508a59d0e7b41b618.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g560/2025-update/g560-speakers-3qtr-front-angle-gallery-8.png": "media/b7205667620d1858a5.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/gaming/en/products/g560/2025-update/g560-speakers-3qtr-back-angle-gallery-9.png": "media/2702f8dec8a6af6abc.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z533/gallery/z533-gallery-2.png": "media/d106ba793b80195257.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z533/gallery/z533-gallery-3.png": "media/a59c3f06c1c4909dd2.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z533/gallery/z533-gallery-4.png": "media/8ec39d39aaa12f0896.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z625/gallery/z625-gallery-2-new.png": "media/d4bfb74e15e1b4b22e.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z625/gallery/z625-gallery-3.png": "media/bdbcf5f4c8f0fa5bb7.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z625/gallery/z625-gallery-4.png": "media/959ba749f924f4038b.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z207/gallery/z207-black-gallery-2.png": "media/48a845cd5f68bc970f.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z207/gallery/z207-black-gallery-3.png": "media/e20e7cb6f0a3f81c07.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z207/gallery/z207-black-gallery-4.png": "media/bcacc13cabb1273e6a.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/z207/gallery/z207-black-gallery-5.png": "media/beb3794880229f5db4.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z906/gallery/z906-gallery-2.png": "media/6261ccc2c6da5f2c45.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/z906/gallery/z906-gallery-3-v2.png": "media/a294bf63b1be8998d0.webp",
 "https://resource.logitech.com/w_880,c_limit,q_auto,f_auto/d_transparent.gif/content/dam/logitech/en/products/speakers/z906/gallery/z906-gallery-4.png": "media/3ebe2a6e766ca0e89d.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z313/gallery/z313-gallery-2.png": "media/550ae5918140c62b53.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z313/gallery/z313-gallery-03.png": "media/a15cecc2185b0d5ae0.webp",
 "https://resource.logitech.com/w_544,h_466,ar_7:6,c_pad,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/speakers/computer-speakers/z313/gallery/z313-gallery-04.png": "media/81f1c341d90cb211dc.webp"
};

  // Match transformed manufacturer URLs from older catalogs to the same bundled photograph.
  const photoByAsset = new Map();
  for (const bank of [productPhotos, detailPhotos]) {
    for (const [url, photo] of Object.entries(bank)) photoByAsset.set(imageAssetKey(url), photo);
  }
  const catalogPhotoOwners = new Map();
  const photoRows = product => [
    ...(Array.isArray(product.gallery) ? product.gallery : []),
    ...(Array.isArray(product.images) ? product.images : [])
  ];
  const photoUrl = row => imageUrl(typeof row==="string" ? row : row?.url || row?.src);
  const identity = value => String(value ?? "").trim().toLowerCase();
  for (const product of CATALOG) {
    for (const row of [product.img,...photoRows(product)]) {
      const url=photoUrl(row);
      if (!url) continue;
      const key=imageAssetKey(url);
      const asset=photoByAsset.get(key) || key;
      if (!catalogPhotoOwners.has(asset)) catalogPhotoOwners.set(asset,new Set());
      catalogPhotoOwners.get(asset).add(product.id);
    }
  }
  const availableImages = p => {
    if (!p) return [];
    const matchesRow=row=>typeof row==="string" || (row && (!row.productId || row.productId===p.id) &&
      (!row.variant || identity(row.variant)===identity(p.variant)) &&
      (!(row.manufacturerSku || row.sku) || identity(row.manufacturerSku || row.sku)===identity(p.manufacturerSku)));
    const owned=photoRows(p).filter(matchesRow);
    // Some saved galleries explicitly identify the variant or SKU of an individual photo.
    const selected=owned.filter(row=>typeof row==="object" && (row.variant || row.manufacturerSku || row.sku));
    const candidates=[...selected,p.img,...owned];
    const photos=[];
    const seen=new Set();
    for (const candidate of candidates) {
      const url=photoUrl(candidate);
      if (!url) continue;
      const key=imageAssetKey(url);
      const src=photoByAsset.get(key) || url;
      const owners=catalogPhotoOwners.get(src);
      if ((owners && !owners.has(p.id)) || seen.has(key) || seen.has(src)) continue;
      seen.add(key); seen.add(src); photos.push(src);
    }
    return photos;
  };
  window.aurenProductPhotos=availableImages;
  // Match local photos by SKU before the promotional page and previews render.
  const originals=new Map(CATALOG.map(p=>[p.id,p]));
  window.aurenGallery=p=>{
    if (!p) return [];
    const source=originals.get(p.id);
    const changed=source && ["brand","name","variant","manufacturerSku","img"].some(k=>source[k]!==p[k]);
    const photos=window.aurenProductPhotos(changed ? {...p,gallery:[],images:[]} : p);
    const local=photos.filter(src=>/^(?:media|assets)\/[\w.-]+$/i.test(src)||/^data:image\//i.test(src));
    // Preserve an administrator's custom cover without preloading any remote gallery.
    if(!local.length && photos.includes(catalogPhoto(p))) return [catalogPhoto(p)];
    return local;
  };
  if(document.documentElement.hasAttribute('data-direct-studio'))return;
  const imageTag = (url,name) => `<img ${productPixels(url,"card")} src="${escapeHtml(url)}" alt="${escapeHtml(name)}" data-image-status="loading" width="800" height="800" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.dataset.imageStatus='loaded'" onerror="this.dataset.imageStatus='failed';const thumb=this.closest('.product-thumb');if(thumb){thumb.hidden=true;const rail=thumb.parentElement;if(rail&&!rail.querySelector('.product-thumb:not([hidden])'))rail.hidden=true;}else{this.style.display='none';const fallback=this.parentElement?.querySelector('.image-fallback');if(fallback)fallback.style.display='grid';}"><span class="image-fallback" role="status">FOTO TIDAK TERSEDIA</span>`;
  const formatPrice = p => typeof price === "function" ? price(p) : `Rp${Math.round((Number(p.priceUSD)||0)*16000).toLocaleString("id-ID")}`;
  // Editorial copy stays independent of the stored catalog and of local admin edits.
  const summaries = {
    "auren-001": "Power bank ini bisa mengisi hingga empat perangkat sekaligus dengan daya total hingga 165 W. Dua kabel USB-C sudah menyatu dengan bodinya.",
    "auren-002": "Pengisi daya ini memiliki tiga port USB-C dan layar untuk memantau pengisian. Daya total hingga 160 W terbagi sesuai jumlah port yang digunakan.",
    "auren-003": "Stasiun pengisian ini menyediakan empat port USB-C dan dua USB-A dengan daya total hingga 250 W. Pantau pengisian lewat layar LCD.",
    "auren-004": "Mouse Bluetooth tipis ini punya tombol tengah yang bisa kamu atur lewat Logi Options+. Gunakan Easy-Switch untuk berpindah di antara tiga perangkat.",
    "auren-005": "Mouse nirkabel ini bisa digunakan dengan tangan kanan maupun kiri. Cukup colokkan penerima USB ke laptop untuk mulai bekerja.",
    "auren-006": "Mouse nirkabel ini cocok untuk tangan kecil hingga sedang. SmartWheel membantu kamu menggulir baris demi baris atau melaju cepat di dokumen panjang.",
    "auren-007": "Mouse vertikal ini memosisikan tangan kanan seperti saat berjabat tangan. Sudut genggamnya 57° dan ukurannya cocok untuk tangan kecil hingga sedang.",
    "auren-008": "Gerakkan kursor dengan ibu jari lewat bola kendali pada mouse nirkabel ini. Kamu bisa memiringkannya 20° dan mengatur fungsi enam tombol.",
    "auren-009": "Putar bola kendali dengan ibu jari untuk menggerakkan kursor tanpa menggeser mouse di meja. kamu juga bisa mengatur fungsi tiga tombolnya.",
    "auren-010": "Mouse Bluetooth ringkas ini bisa terhubung ke tiga perangkat. Atur tombol atas untuk membuka pilihan emoji atau menjalankan pintasan favorit.",
    "auren-011": "Papan tombol ini memberi akses cepat ke perintah aplikasi seperti VS Code dan IntelliJ. Atur pintasan pada tiap tombol LCD lewat perangkat lunak yang sesuai.",
    "auren-012": "Keyboard mekanis nirkabel ini memiliki 98 tombol dengan lampu putih. Bantalan di dalamnya membantu meredam getaran saat kamu mengetik.",
    "auren-013": "Keyboard nirkabel ini mengisi daya dari sinar matahari atau cahaya lampu. Gunakan Easy-Switch untuk berpindah di antara tiga perangkat.",
    "auren-014": "Tombol cekung pada keyboard nirkabel ini mengikuti bentuk ujung jari. Lampunya menyala saat tangan mendekat dan menyesuaikan diri dengan cahaya ruangan.",
    "auren-015": "Keyboard mekanis nirkabel ini memadukan tombol berprofil rendah dengan papan angka. Lampu tombol menyala saat tanganmu mendekat.",
    "auren-016": "Konsol ini memadukan tombol LCD dan kenop putar nirkabel. Atur pintasan lewat Logi Options+ untuk membuka alat di Photoshop atau Premiere Pro.",
    "auren-017": "Keyboard nirkabel dengan tata letak Mac ini mengisi daya dari cahaya matahari atau lampu. Kamu bisa berganti perangkat lewat tombol Easy-Switch.",
    "auren-018": "Keyboard melengkung ini memiliki dua kelompok tombol dan bantalan pergelangan tangan. Pilih satu dari tiga sudut kemiringan untuk mengetik.",
    "auren-019": "Keyboard nirkabel ini memiliki susunan tombol bergelombang dan bantalan tangan tiga lapis. Hubungkan lewat Bluetooth atau penerima Logi Bolt.",
    "auren-020": "Keyboard ringkas ini memiliki tombol cekung dengan lampu yang menyala saat tangan mendekat. Gunakan tombol fungsi untuk mendikte atau membisukan mikrofon.",
    "auren-021": "Keyboard mekanis mini ini memiliki tombol berprofil rendah dan lampu otomatis. Tekan Easy-Switch untuk berpindah di antara tiga perangkat.",
    "auren-022": "Keyboard nirkabel ini memiliki tata letak khusus Mac dan tombol cekung berlampu. Kamu bisa menghubungkan hingga tiga Mac atau iPad lewat Bluetooth.",
    "auren-023": "Keyboard mekanis mini untuk Mac ini memakai sakelar Tactile Quiet berprofil rendah. Lampu tombol menyala saat tangan mendekat.",
    "auren-024": "Keyboard ukuran penuh ini memberi sensasi mengetik seperti pada laptop. Tekan Easy-Switch untuk berpindah antara komputer, tablet, dan ponsel.",
    "auren-025": "Keyboard ringkas untuk Mac ini memiliki tombol cekung dan lampu otomatis. Atur fungsi tombol lewat Logi Options+ atau pasangkan ke iPad lewat Bluetooth.",
    "auren-026": "Keyboard mekanis ini punya tombol bundar ala mesin tik. Atur tombol emoji sesuai selera atau gunakan pintasan Fn untuk mengambil tangkapan layar.",
    "auren-027": "Keyboard tipis ini bisa dipasangkan dengan tablet, ponsel, dan laptop. Penutup bawaannya melindungi tombol saat kamu membawanya dalam tas.",
    "auren-028": "Keyboard Bluetooth ringkas ini memiliki tombol berprofil rendah dan pintasan yang bisa disesuaikan. Gunakan Easy-Switch untuk berpindah di antara tiga perangkat.",
    "auren-029": "Webcam ini mendukung video 4K hingga 30 fps atau 1080p hingga 60 fps. Gunakan Show Mode untuk memperlihatkan benda di meja saat rapat.",
    "auren-030": "Webcam 4K ini menyesuaikan gambar dengan cahaya ruangan. Tiga pilihan sudut pandang memungkinkan kamu mengatur seberapa luas area yang terlihat.",
    "auren-031": "Kamera nirkabel ini merekam video 4K pada 30 fps dan menyiarkan video 1080p pada 60 fps. Kamu bisa mengendalikannya lewat ponsel atau tablet.",
    "auren-032": "Gunakan kamera berlengan fleksibel ini untuk menunjukkan objek di meja dari atas. Atur posisinya dengan satu tangan atau putar kamera hingga 360°.",
    "auren-033": "Webcam ini merekam video Full HD 1080p dengan fokus otomatis dan suara stereo. Tutup lensa dengan penutup privasi saat kamera tidak digunakan.",
    "auren-034": "Webcam USB-C ini mendukung siaran langsung 1080p pada 60 fps. Kamera menyesuaikan bingkai secara otomatis agar kamu tetap di tengah gambar.",
    "auren-035": "Gunakan webcam 1080p ini untuk rapat video. Aktifkan Show Mode saat ingin memperlihatkan sketsa atau benda di atas meja.",
    "auren-036": "Pilih 1080p pada 30 fps untuk menonjolkan detail saat siaran langsung. Untuk gerakan yang lebih mulus, gunakan 720p pada 60 fps.",
    "auren-037": "Sambungkan webcam 1080p ini ke port USB-C untuk panggilan video. Setelah rapat, putar penutup lensa untuk menjaga privasi.",
    "auren-038": "Siarkan video 1080p secara nirkabel dan atur tayangan lewat aplikasi. Rekaman juga bisa disimpan di kartu microSD.",
    "auren-039": "Webcam 1080p ini menyesuaikan pencahayaan wajah secara otomatis saat panggilan video. Mikrofon sudah terpasang di bodi kamera.",
    "auren-040": "Jepit webcam 720p ini di tepi layar untuk panggilan video. Bidang pandang 55° cocok untuk menampilkan satu orang.",
    "auren-041": "Pasang tiga kamera nirkabel ini di sudut berbeda untuk menyiarkan acara. Pilih sudut yang ingin ditampilkan lewat aplikasi Mevo Multicam.",
    "auren-042": "Untuk rapat video, pilih resolusi 4K pada 30 fps agar detail terlihat jelas. Beralihlah ke 1080p pada 60 fps untuk gerakan yang lebih mulus.",
    "auren-043": "Kelola siaran langsung 1080p lewat aplikasi Mevo Studio. Saat acara berlangsung, kamu bisa berpindah kamera atau memperbesar gambar.",
    "auren-044": "Kamera nirkabel ini mendukung siaran langsung hingga 4K. Gunakan lensa Micro Four Thirds sesuai sudut pandang yang dibutuhkan.",
    "auren-045": "Lampu LED ini menyebarkan cahaya lembut ke wajah saat tampil di kamera. Atur kecerahan dan warna cahaya lewat G HUB.",
    "auren-046": "Sisi depan lampu menerangi wajah saat siaran langsung. Atur warna lampu belakang lewat G HUB untuk memberi aksen pada latar.",
    "auren-047": "Lampu LED ini memberi cahaya lembut dan merata saat kamu merekam video. Gunakan G HUB untuk mengatur kecerahan dan memilih nuansa hangat atau sejuk.",
    "auren-048": "Bidang pandang 90° membantu menampilkan beberapa peserta rapat dalam satu layar. Gunakan perbesaran digital hingga 4 kali untuk menyorot pembicara.",
    "auren-049": "Headphone nirkabel ini menyesuaikan peredaman bising saat kamu mendengarkan musik. Aktifkan mode transparansi untuk mendengar suara sekitar.",
    "auren-050": "Hubungkan headset nirkabel ini ke laptop dan ponsel sekaligus. Kamu bisa beralih di antara keduanya untuk menerima panggilan.",
    "auren-051": "Headset berkabel ini meredam suara sekitar saat rapat. Lewat Logi Tune, kamu bisa mengatur volume suaramu sendiri yang terdengar di headset.",
    "auren-052": "Gunakan headphone Bluetooth ini untuk rapat dan mendengarkan musik. Lipat mikrofon saat selesai berbicara.",
    "auren-053": "Earphone berkabel ini memakai satu speaker mini untuk memutar musik. Bentuknya yang masuk ke telinga membantu meredam suara sekitar.",
    "auren-054": "Earphone berkabel dengan dua speaker mini ini bisa dipakai untuk memantau audio di studio. Desainnya membantu meredam suara sekitar hingga 26 dB.",
    "auren-055": "Dua mikrofon membantu meredam suara latar saat kamu menelepon. Headset Bluetooth ini bisa terhubung ke dua perangkat sekaligus.",
    "auren-056": "Earphone berkabel ini memadukan tiga speaker mini untuk mendengarkan musik atau bermain gim. Bentuknya mengikuti lekuk telinga untuk meredam suara luar.",
    "auren-057": "Empat mikrofon membantu mengurangi suara latar saat rapat daring. Headset nirkabel ini juga meredam kebisingan yang kamu dengar.",
    "auren-058": "Sambungkan headset ke port USB-A untuk rapat di komputer. Gunakan tombol di kabel untuk mengatur volume atau mematikan mikrofon.",
    "auren-059": "Colokkan headset ke port USB-A untuk menelepon atau mendengarkan musik. Mikrofonnya membantu mengurangi suara latar saat kamu berbicara.",
    "auren-060": "Headset untuk bermain gim ini mendukung koneksi nirkabel LIGHTSPEED dan Bluetooth. Mikrofon terintegrasi membantu meredam suara latar saat bermain.",
    "auren-061": "Hubungkan headset ke komputer lewat USB-A untuk panggilan suara. Tombol di sisi penutup telinga mengatur volume dan mematikan mikrofon.",
    "auren-062": "Gunakan satu headset nirkabel untuk bermain di Xbox, PS5, PC atau Mac. Penghubung PLAYSYNC dalam paket memudahkan kamu berpindah antarperangkat.",
    "auren-063": "Headset stereo ini terhubung lewat colokan audio 3,5 mm. Putar mikrofon hingga 180° untuk memilih posisi yang nyaman saat berbicara.",
    "auren-064": "Gunakan headset stereo ini pada perangkat dengan port audio 3,5 mm. Kabel sepanjang 235 cm memudahkan kamu menjangkau komputer di bawah meja.",
    "auren-065": "Headset USB-A ini dilengkapi kabel sepanjang 240 cm untuk panggilan di komputer. Sesuaikan posisi mikrofon dan gunakan tombol di kabel untuk mengatur suara.",
    "auren-066": "Headset berkabel ini dirancang untuk ukuran kepala anak. Bantalan telinga dan kabelnya bisa diganti jika mulai aus.",
    "auren-067": "Pasangkan keyboard dan mouse lewat Bluetooth tanpa penerima USB. Keyboard memiliki sandaran telapak tangan dan mouse dilengkapi bantalan.",
    "auren-068": "Keyboard bergelombang ini punya bantalan empuk untuk telapak tangan. Mouse vertikal dalam paketnya dirancang untuk tangan kecil hingga sedang.",
    "auren-069": "Paket untuk Mac ini memadukan keyboard bergelombang dan mouse vertikal. Tata letak tombolnya mengikuti keyboard Mac.",
    "auren-070": "Paket ini berisi keyboard dengan tombol rendah dan mouse MX Master 3S. Letakkan sandaran telapak tangan di depan keyboard saat mengetik.",
    "auren-071": "Keyboard dalam paket ini punya tata letak khusus Mac dan lampu tombol otomatis. Kamu juga mendapat mouse MX Master 3S untuk Mac dan sandaran telapak tangan.",
    "auren-072": "Keyboard ringkas ini tetap punya deretan tombol angka di sisi kanan. Hubungkan keyboard dan mouse lewat Bluetooth tanpa memakai port USB.",
    "auren-073": "Gunakan satu keyboard dan mouse untuk bergantian bekerja di dua komputer. Lewat Logi Options+, kamu bisa menjalankan beberapa perintah dengan satu tombol.",
    "auren-074": "Keyboard dan mouse Bluetooth ini punya tombol yang bisa kamu atur sendiri. Roda gulir pada mouse memudahkan kamu menelusuri halaman panjang.",
    "auren-075": "Penyangga laptop ini bisa dilipat menjadi wadah berbentuk buku. Setelah bekerja, simpan keyboard dan touchpad nirkabel di dalamnya.",
    "auren-076": "Keyboard ukuran penuh dan mouse ini memakai satu penerima USB. Bentuk mouse cocok untuk tangan kiri maupun kanan.",
    "auren-077": "Keyboard melengkung ini dilengkapi sandaran telapak tangan yang empuk. Kamu bisa menggunakan satu mouse untuk bergantian bekerja di tiga perangkat.",
    "auren-078": "Paket ini memadukan keyboard bergelombang dengan mouse Signature M550 L. Bentuk mouse dirancang untuk tangan berukuran sedang hingga besar.",
    "auren-079": "Keyboard tipis dan mouse ringkas ini hemat tempat di meja kecil. Keduanya dirancang agar suara ketikan dan klik lebih pelan.",
    "auren-080": "Keyboard ukuran penuh ini punya papan angka dan delapan tombol media. Cukup pasang satu penerima USB untuk memakai keyboard dan mouse ringkasnya.",
    "auren-081": "Keyboard dan mouse Bluetooth yang ramping ini mudah dibawa. Gunakan tombol Easy-Switch untuk berpindah di antara tiga perangkat.",
    "auren-082": "Paket keyboard dan mouse nirkabel ini cocok untuk ruang kerja bersama. Menurut Logitech, SilentTouch mengurangi suara ketikan dan klik hingga 90%.",
    "auren-083": "Mouse nirkabel edisi khusus ini tampil dengan desain bertema Developer. Seperti versi standar, mouse ini memberi respons berupa getaran.",
    "auren-084": "Buka lipatan mouse Bluetooth ini untuk menyalakannya dan lipat kembali untuk mematikannya. Kamu bisa menggulir baris demi baris atau melaju cepat.",
    "auren-085": "Mouse nirkabel ini menyediakan menu pintasan berbentuk lingkaran. Kamu bisa mengatur getarannya dan memakai roda MagSpeed untuk menggulir dokumen panjang.",
    "auren-086": "Mouse untuk macOS ini dilengkapi roda gulir MagSpeed dan getaran yang bisa diatur. Buka menu Actions Ring untuk mengakses pintasan saat bekerja.",
    "auren-087": "Mouse Bluetooth ini memiliki bantalan telapak tangan dan pegangan samping. Kamu bisa berpindah di antara tiga perangkat lewat Easy-Switch.",
    "auren-088": "Mouse untuk tangan kanan ini punya sandaran ibu jari dan pegangan karet. Roda gulirnya bisa bergerak baris demi baris atau menelusuri halaman dengan cepat.",
    "auren-089": "Mouse vertikal ini memiliki kemiringan 57°. Saat menggerakkan kursor, genggam bagian sampingnya dengan posisi tangan seperti berjabat tangan.",
    "auren-090": "Mouse nirkabel ringkas ini mudah dibawa untuk bekerja di berbagai tempat. Sensornya bisa membaca gerakan di beragam permukaan, termasuk kaca.",
    "auren-091": "Mouse nirkabel bermotif Misty Garden ini dirancang untuk tangan kecil. Ukurannya yang ringkas menyisakan ruang gerak di meja sempit.",
    "auren-092": "Mouse ringkas untuk macOS ini dirancang agar suara klik lebih pelan. Sensornya bisa mengikuti gerakan tangan di berbagai permukaan, termasuk kaca.",
    "auren-093": "Mouse vertikal bersudut 57° ini cocok untuk tangan kecil hingga sedang. Gunakan Easy-Switch untuk berpindah di antara tiga perangkat Mac atau iPad.",
    "auren-094": "Sepasang speaker komputer ini dilengkapi subwoofer untuk nada rendah. Kamu bisa mengatur suara lewat pengendali nirkabel dari jarak hingga 20 meter.",
    "auren-095": "Speaker untuk bermain gim ini dilengkapi lampu warna-warni. Kamu bisa mengatur cahaya agar mengikuti tampilan layar atau irama musik.",
    "auren-096": "Paket speaker dengan subwoofer ini bisa terhubung ke tiga perangkat. Tersedia satu sambungan audio 3,5 mm dan dua sambungan RCA.",
    "auren-097": "Speaker bersertifikat THX ini dilengkapi subwoofer untuk nada rendah. Pilih sambungan optik, RCA, atau 3,5 mm sesuai keluaran audio perangkatmu.",
    "auren-098": "Sepasang speaker stereo ini bisa terhubung ke dua perangkat lewat Bluetooth. Tersedia juga sambungan kabel 3,5 mm untuk komputer atau pemutar musik.",
    "auren-099": "Lima speaker dan satu subwoofer menghadirkan suara dari berbagai arah. Kamu bisa menghubungkan hingga enam perangkat lewat sambungan analog atau digital.",
    "auren-100": "Hubungkan speaker dan subwoofer ini ke keluaran audio 3,5 mm di komputer. Gunakan pengendali berkabel untuk mengatur volume atau memasang headphone."
  };
  function detailSummary(p) {
    const source = CATALOG.find(item => item.id === p.id);
    const sameProduct = source && ["name","brand","cat","variant","manufacturerSku","desc","fullDescription"]
      .every(key => p[key] === source[key]);
    if (sameProduct && Object.hasOwn(summaries,p.id)) return summaries[p.id];
    if (source && p.fullDescription !== source.fullDescription && p.desc === source.desc && p.fullDescription) return p.fullDescription;
    return p.desc || p.fullDescription || "Deskripsi belum tersedia dalam data katalog.";
  }
  window.aurenProductSummary = detailSummary;
  const specGroups = p => {
    const entries = Object.entries(p.specs || {});
    if (p.manufacturerSku && !entries.some(([key])=>key==="SKU produsen")) {
      entries.push(["SKU produsen",p.manufacturerSku]);
    }
    const groups = [
      ["Informasi umum", entries.filter(([k]) => /merek|model|varian|kategori|warna|jenis|sku produsen/i.test(k))],
      ["Spesifikasi teknis", entries.filter(([k]) => !/merek|model|varian|kategori|warna|jenis|sku produsen|koneksi|bluetooth|usb|port|wireless|wi.?fi|dimensi|berat|kompat|isi|include|aksesori/i.test(k))],
      ["Konektivitas", entries.filter(([k]) => /koneksi|bluetooth|usb|port|wireless|wi.?fi/i.test(k))],
      ["Dimensi & kompatibilitas", entries.filter(([k]) => /dimensi|berat|kompat|isi|include|aksesori/i.test(k))]
    ].filter(([,rows])=>rows.length);
    if(!groups.length) return `<div class="product-spec-group"><div class="product-spec-title">Informasi katalog</div><div class="product-spec-row"><span>Spesifikasi</span><span>Belum tersedia dalam data katalog.</span></div></div>`;
    return groups.map(([title,rows])=>`<section class="product-spec-group"><div class="product-spec-title">${title}</div>${rows.map(([k,v])=>`<div class="product-spec-row" data-spec-key="${escapeHtml(k)}" tabindex="-1"><span>${escapeHtml(k)}</span><span>${escapeHtml(v)}</span></div>`).join("")}</section>`).join("");
  };
  const relatedProducts = p => {
    const pool = products().filter(x=>x.id!==p.id);
    const ranked = pool.map(x=>({...x,_score:(x.cat===p.cat?3:0)+(x.brand===p.brand?2:0)}))
      .sort((a,b)=>b._score-a._score || a.name.localeCompare(b.name));
    return ranked.slice(0,4);
  };


  function productReadouts(p) {
    const entries = Object.entries(p.specs || {}).filter(([key,value]) =>
      key.trim() && key.length <= 64 && (typeof value === "string" || typeof value === "number") &&
      String(value).trim() && String(value).length <= 84);
    const technical = entries.filter(([key]) => !/^(mata uang|jenis harga|varian foto|varian katalog)$/i.test(key));
    // Avoid repeating the variant directly below the same value in the heading.
    const candidates = technical.length ? technical : p.manufacturerSku
      ? [["SKU produsen",p.manufacturerSku]]
      : entries.filter(([key]) => /^varian (foto|katalog)$/i.test(key));
    if (!candidates.length) return "";
    // Prefer actual measured or named features. Never abbreviate a qualified manufacturer value.
    const priority = ([key,value]) => {
      if (/^(kapasitas total|output maksimum total|total daya maksimum|layout|sensor|driver|daya|sistem|resolusi.*|capture video)$/i.test(key)) return 0;
      if (/^(dimensi|berat)$/i.test(key)) return String(value).length <= 12 ? 1 : 2;
      if (/^(switch|port|koneksi|input|kontrol|jangkauan)$/i.test(key) || String(value).length <= 30) return 3;
      return 4;
    };
    const items = candidates.sort((a,b) => priority(a)-priority(b)).slice(0,3);
    const arrow = '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 3l9 9M5 12h7V5"/></svg>';
    return `<div class="product-spec-strip" role="group" aria-label="Sorotan spesifikasi">
      <p class="spec-strip-label">Sorotan spesifikasi</p>
      <div class="spec-strip-choices" style="--spec-columns:${items.length}">${items.map(([key,value]) =>
        `<button type="button" class="spec-shortcut" data-spec-key="${escapeHtml(key)}" aria-controls="productSpecs" aria-label="${escapeHtml('Lihat '+key+' '+value+' pada daftar spesifikasi')}"><small>${escapeHtml(key)}</small>${arrow}<strong>${escapeHtml(value)}</strong></button>`
      ).join("")}</div></div>`;
  }
  function categoryPosition(p) {
    const group = products().filter(item => item.cat === p.cat);
    const index = group.findIndex(item => item.id === p.id);
    if (index < 0) return "";
    const label = 'Perangkat ke-' + (index+1) + ' dari ' + group.length + ' dalam kategori ' + p.cat;
    return `<span class="product-file-index" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}">${String(index+1).padStart(2,'0')} / ${String(group.length).padStart(2,'0')}</span>`;
  }
  $("#productPageContent").addEventListener("click", event => {
    const trigger = event.target.closest(".spec-shortcut");
    if (!trigger) return;
    const specs = document.getElementById("productSpecs");
    const row = Array.from(specs.querySelectorAll(".product-spec-row[data-spec-key]"))
      .find(item => item.dataset.specKey === trigger.dataset.specKey);
    if (!row) return;
    specs.querySelector(".is-referred")?.classList.remove("is-referred");
    trigger.parentElement.querySelector("[aria-current]")?.removeAttribute("aria-current");
    row.classList.add("is-referred");
    trigger.setAttribute("aria-current","location");
    row.focus({preventScroll:true});
    row.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  });


  // Only show model-specific features for the matching catalog variant.
  function catalogVariant(p,id) {
    if (p.id!==id) return null;
    const source=CATALOG.find(item=>item.id===id);
    return source && ["brand","name","variant","manufacturerSku"].every(key=>source[key]===p[key]) ? source : null;
  }
  function liftStory(p) {
    const source=catalogVariant(p,"auren-007");
    if(!source || source.img!==p.img || p.specs?.["Sudut kemiringan"]!=="57°")return "";
    const photos=availableImages(source).filter(src=>galleryImages.includes(src));
    const original=photos[0];
    if(!original)return "";
    const angle=file=>{
      const url=source.gallery.find(src=>typeof src==="string" && src.endsWith("/"+file));
      const photo=url && photoByAsset.get(imageAssetKey(url));
      return photos.includes(photo)?photo:null;
    };
    const profile=angle("lift-mouse-graphite-front-view-3.png");
    const grip=angle("lift-mouse-graphite-left-side-view-4.png");
    // Both drawings use the intrinsic coordinate system of their own photograph.
    // Keep drawings off the fallback image if an angle was removed or failed.
    const diagram=profile ? `<svg class="lift-diagram" viewBox="0 0 800 691" fill="none" aria-hidden="true">
      <path d="M779 580 H578 L754 309" pathLength="1"/>
      <path d="M661 580 A83 83 0 0 0 623.2 510.4" pathLength="1"/>
      <circle cx="578" cy="580" r="6"/><text x="710" y="519">57°</text>
    </svg>`:"";
    const controls=grip ? `<svg class="lift-annotations" viewBox="0 0 460 397" fill="none" aria-hidden="true">
      <path d="M185 162 L129 106 H90 M284 208 L325 264 H367" pathLength="1"/>
      <circle cx="185" cy="162" r="4"/><circle cx="284" cy="208" r="4"/>
      <text x="78" y="111">01</text><text x="379" y="269">02</text>
    </svg>`:"";
    // The last photograph belongs to the Wave Keys and Lift Graphite bundle.
    // It is used as a desk example only, never as a second variant or a bundle offer.
    const scenes=[
      [original,"Desain","Lift untuk tangan kanan","Bodi Lift Graphite melengkung dari punggung mouse hingga ke sandaran ibu jari. Ukurannya dirancang untuk tangan kecil hingga sedang."],
      [profile,"Ergonomi","Kemiringan 57°","Telapak tangan bertumpu miring, seperti saat berjabat tangan. Roda gulir berada di antara kedua tombol utama.",diagram],
      [grip,"Detail","Di ujung ibu jari","Dua tombol samping berada tepat di atas lekukan bertekstur yang menopang ibu jari.",controls],
      ["media/dfd0f28eebd1677654.webp","Pengalaman","Lift di meja kerja","Letakkan mouse di sisi kanan keyboard. Sisakan ruang agar tangan bisa bergerak bebas saat menggulir dokumen atau beralih jendela."]
    ];
    const picture=i=>`<div class="lift-visual" data-scene="${i}">
      <img ${productPixels(scenes[i][0]||original)} data-lift-photo="${escapeHtml(original)}" src="${escapeHtml(scenes[i][0]||original)}" alt="" width="800" height="691" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      ${scenes[i][4]||""}</div>`;
    const offer=`<div class="lift-offer">
      <small>Logitech Lift · Graphite</small>
      <div id="liftStoryPrice" aria-live="polite"></div>
      <small id="liftStoryQuantity"></small>
      <button id="liftStoryBuy" type="button">Checkout demo <span aria-hidden="true">↗</span></button>
      <small>Harga untuk mouse. Keyboard dijual terpisah.</small>
    </div>`;
    return `<div id="liftStory" role="group" aria-label="Bentuk dan genggaman Logitech Lift">
      <div class="lift-stage" aria-hidden="true">${scenes.map((_,i)=>`<div class="lift-frame${i===0?" is-active":""}">${picture(i)}</div>`).join("")}</div>
      <div class="lift-steps">${scenes.map(([,label,title,copy],i)=>`
        <article class="lift-step${i===0?" is-active":""}" data-lift-step="${i}">
          <div class="lift-inline" aria-hidden="true">${picture(i)}</div>
          <span class="lift-number">0${i+1} / 04 <b>${label}</b></span>
          <h3>${title}</h3><p>${copy}</p>
          ${i===2&&controls?'<div class="lift-key"><span><b>01</b> Tombol samping</span><span><b>02</b> Sandaran ibu jari</span></div>':""}
          ${i===3?offer:""}
        </article>`).join("")}
      </div>
    </div>`;
  }

  let releaseLiftStory=()=>{};
  function bindLiftStory() {
    releaseLiftStory();
    const story=$("#liftStory");
    if (!story) return;
    const stage=$(".lift-stage",story);
    const steps=[...story.querySelectorAll(".lift-step")];
    const frames=[...stage.children];
    let frame=0, active=0;
    const update=()=>{
      frame=0;
      const box=story.getBoundingClientRect();
      if (!box.height || box.bottom<0 || box.top>innerHeight)return;
      const rect=stage.getBoundingClientRect();
      // Read native scroll position only. An inline mobile illustration follows each heading.
      const center=rect.height ? rect.top+rect.height/2 : innerHeight*.49;
      const index=steps.findIndex(step=>step.getBoundingClientRect().bottom>center);
      const next=index<0 ? steps.length-1 : index;
      if(next===active)return;
      for(const node of [steps[active],frames[active]])node.classList.remove("is-active");
      active=next;
      for(const node of [steps[active],frames[active]])node.classList.add("is-active");
    };
    const schedule=()=>{ if (!frame) frame=requestAnimationFrame(update); };
    const observer=typeof ResizeObserver==="function" ? new ResizeObserver(schedule) : null;
    observer?.observe(story);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    schedule();
    releaseLiftStory=()=>{
      observer?.disconnect();
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      cancelAnimationFrame(frame);
      releaseLiftStory=()=>{};
    };
  }

  const galleryTitle = p => `${p.name}, foto ${galleryIndex+1} dari ${galleryImages.length}`;
  const renderGallery = p => {
    const count = galleryImages.length;
    if (!count) return '<div class="detail-mat"><div class="bento-empty" role="status">Foto belum tersedia</div></div>';
    return `<div class="detail-mat" role="group" aria-label="Galeri foto ${escapeHtml(p.name)}">
      <button type="button" class="bento-photo" data-bento-index="${galleryIndex}" aria-haspopup="dialog" aria-label="Perbesar ${escapeHtml(galleryTitle(p))}">
        <img ${productPixels(galleryImages[galleryIndex])} src="${escapeHtml(galleryImages[galleryIndex])}" alt="${escapeHtml(galleryTitle(p))}" width="800" height="800" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" data-image-status="loading" onload="this.dataset.imageStatus='loaded'">
        <span class="detail-expand" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></span>
      </button>
      ${catalogVariant(p,"auren-028") ? '<button type="button" id="detailEasySwitch" aria-haspopup="dialog"><span aria-hidden="true"></span>Coba Easy-Switch</button>' : ""}
      ${count>1 ? `<div class="detail-gallery-toolbar">
        <div class="detail-thumbs">${galleryImages.map((src,i)=>`<button type="button" data-detail-thumb="${i}" aria-label="Tampilkan foto ${i+1} dari ${count}" aria-pressed="${i===galleryIndex}"><img src="${escapeHtml(src)}" alt="" width="72" height="72" loading="lazy" decoding="async" referrerpolicy="no-referrer"></button>`).join("")}</div>
        <div class="detail-pager"><button type="button" data-detail-step="-1" aria-label="Foto sebelumnya">←</button>
          <output id="detailPhotoNumber" aria-live="polite">${galleryIndex+1} / ${count}</output>
          <button type="button" data-detail-step="1" aria-label="Foto berikutnya">→</button></div>
      </div>` : ""}
      ${window.aurenExplorer?.entry(p)||""}
      <button type="button" class="model30" data-desk30="${escapeHtml(p.id)}" aria-haspopup="dialog"><svg width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.6l9.3 5"/></svg>Lihat foto, model 3D & warna</button>
    </div>`;
  };
  function fadeDetailPhoto(img) {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && img.animate) {
      img.getAnimations().filter(a=>a.id==="detail-fade").forEach(a=>a.cancel());
      img.animate([{opacity:.16},{opacity:1}],{duration:160,easing:"ease-out",id:"detail-fade"});
    }
  }
  function syncGallery() {
    const tile = $("#productPage .bento-photo");
    const p = get(currentProductId);
    if (!tile || !p || !galleryImages.length || Number(tile.dataset.bentoIndex)===galleryIndex) return;
    const img = tile.querySelector("img");
    tile.dataset.bentoIndex = String(galleryIndex);
    tile.setAttribute("aria-label","Perbesar "+galleryTitle(p));
    img.alt = galleryTitle(p);
    img.dataset.imageStatus = "loading";
    loadProductPhoto(img,galleryImages[galleryIndex]);
    fadeDetailPhoto(img);
    const count = $("#detailPhotoNumber");
    if (count) count.textContent = (galleryIndex+1)+" / "+galleryImages.length;
    document.querySelectorAll("#productPage [data-detail-thumb]").forEach(button=>{
      const active = Number(button.dataset.detailThumb)===galleryIndex;
      button.setAttribute("aria-pressed",String(active));
      if (active) {
        const rail = button.parentElement;
        const delta = button.getBoundingClientRect().left - rail.getBoundingClientRect().left;
        if (delta<0 || delta+button.offsetWidth>rail.clientWidth)
          rail.scrollLeft += delta - (rail.clientWidth-button.offsetWidth)/2;
      }
    });
  }
  $("#productPageContent").addEventListener("click",event=>{
    const b = event.target.closest("[data-detail-thumb],[data-detail-step],[data-detail-jump],#detailMobileAdd,#detailEasySwitch");
    if (!b) return;
    if (b.id==="detailEasySwitch") { window.aurenEasySwitch?.(b); return; }
    if (b.id==="detailMobileAdd") { $("#productAdd")?.click(); return; }
    if (b.dataset.detailJump) {
      b.parentElement.querySelectorAll("[data-detail-jump]").forEach(button=>{
        if (button===b) button.setAttribute("aria-current","location");
        else button.removeAttribute("aria-current");
      });
      const target=document.getElementById(b.dataset.detailJump);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      return;
    }
    if (!galleryImages.length) return;
    galleryIndex = b.hasAttribute("data-detail-thumb") ? Number(b.dataset.detailThumb)
      : (galleryIndex+Number(b.dataset.detailStep)+galleryImages.length)%galleryImages.length;
    syncGallery();
  });

  const detailAvailable = p => {
    const promo = activePromotionFor(p.id);
    const limit = typeof aurenLimit==="function" ? aurenLimit(p) : Math.min(Number(p.stock)||0,Number(promo?.promoStock??Infinity));
    return Math.max(0,limit - Number(db.cart[p.id]||0));
  };
  const detailDate = time => new Date(time).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"medium",timeZone:"Asia/Jakarta"})+" WIB";
  let detailPriceTimer;
  let displayedQuote = "";
  // Use the same rounded unit amount and the same purchase limit as the cart.
  function updateDetailPrice(p) {
    const promo=activePromotionFor(p.id);
    const unit=Math.round(effectivePriceUSD(p)*RATE);
    const quote=JSON.stringify([p.id,unit,p.priceUSD,p.priceMaxUSD,promo?.discountPercent,promo?.endsAt]);
    const changed=displayedQuote!==quote;
    if(changed) {
      const badge=promo ? `<span class="detail-discount">−${Number(promo.discountPercent)}%</span>` : "";
      const suffix=!p.priceMaxUSD && !promo ? '<span class="detail-unit">per unit</span>' : "";
      const caption=promo ? "Promo hingga "+detailDate(promo.endsAt)
        : p.priceMaxUSD ? "Contoh harga per unit "+rp(unit) : "";
      $("#detailPrice").innerHTML=`<div class="product-price" aria-label="Harga per unit">${formatPrice(p)}${suffix}${badge}</div>`+
        (caption ? `<p class="detail-promo-time">${escapeHtml(caption)}</p>` : "");
      displayedQuote=quote;
    }
    return {unit,promo,changed};
  }
  function scheduleDetailPrice(p) {
    clearTimeout(detailPriceTimer);
    const now = Date.now();
    const next = Math.min(...(db.promotions||[]).filter(o=>o?.productId===p.id && o.enabled!==false)
      .flatMap(o=>[Date.parse(o.startsAt), Date.parse(o.endsAt)]).filter(n=>n>now));
    if (Number.isFinite(next)) detailPriceTimer=setTimeout(()=>{
      if (currentProductId===p.id && !$("#productPage").hidden) syncDetailStock();
    },Math.min(next-now+25,2147483647));
  }
  function highlightSubtotal() {
    for (const el of [$("#detailSubtotal"),$("#detailMobilePrice")]) {
      if (!el?.animate) continue;
      el.getAnimations().filter(a=>a.id==="auren-subtotal").forEach(a=>a.cancel());
      if (motionPref.matches) continue;
      el.animate([{backgroundColor:"#f5d8c8"},{backgroundColor:"transparent"}],
        {id:"auren-subtotal",duration:150,easing:"ease-in"});
    }
  }
  function syncDetailStock() {
    const p=get(currentProductId);
    if (!p || !$("#productAdd")) return;
    const {unit,promo,changed}=updateDetailPrice(p);
    const available=detailAvailable(p), cartQuantity=Number(db.cart[p.id]||0);
    const quota=promo?.promoStock;
    const stock=Number(p.stock)||0;
    const tooMany=selectedQuantity>available;
    const quantity=available ? selectedQuantity : 0;
    const blocked=!available || tooMany;
    const minus=$("#productQtyMinus"), plus=$("#productQtyPlus");
    minus.disabled=!available || selectedQuantity<=1;
    plus.disabled=selectedQuantity>=available;
    $("#productQtyOutput").value=quantity;
    $("#productAdd").disabled=$("#productBuy").disabled=blocked;
    const stockText=stock>0 ? `${stock} unit${quota!=null ? " · kuota promo "+Number(quota) : ""}${cartQuantity ? " · "+cartQuantity+" di keranjang" : ""}` : "Stok habis";
    $("#detailStockLabel").textContent=stockText;
    const reason=$("#detailLimit");
    reason.textContent=!stock ? "Stok habis. Produk belum dapat dipesan."
      : !available ? "Batas pembelian tercapai. Periksa jumlah di keranjang."
      : tooMany ? "Maksimal "+available+" unit lagi. Kurangi jumlah untuk melanjutkan." : "";
    reason.hidden=!reason.textContent;
    const amount=blocked ? "—" : rp(unit*quantity);
    $("#detailSubtotal").textContent=amount;
    $("#detailMobilePrice").textContent=amount;
    if($("#liftStoryBuy")) {
      $("#liftStoryPrice").innerHTML=formatPrice(p);
      $("#liftStoryQuantity").textContent=blocked?reason.textContent:selectedQuantity>1
        ? "Subtotal "+selectedQuantity+" unit · "+amount : "1 unit";
      $("#liftStoryBuy").disabled=blocked;
    }
    $("#detailMobileQty").textContent=!stock ? "Stok habis" : blocked ? "Batas pembelian" : "Subtotal · "+quantity+" unit";
    scheduleDetailPrice(p);
    return {changed,blocked};
  }
  document.addEventListener("auren-cart-updated",syncDetailStock);
  document.addEventListener("visibilitychange",()=>{
    if(!document.hidden && currentProductId && !$("#productPage").hidden) syncDetailStock();
  });

  let detailObserver, detailSize, detailLabels;
  function bindDetailBar() {
    detailObserver?.disconnect();
    detailSize?.disconnect();
    detailLabels?.disconnect();
    const page = $("#productPage"), bar = $("#detailMobileBar"), add=$("#productAdd"), button=$("#detailMobileAdd");
    const sync = () => {
      button.disabled = add.disabled;
      button.innerHTML = add.innerHTML;
      if (add.hasAttribute("aria-disabled")) button.setAttribute("aria-disabled",add.getAttribute("aria-disabled"));
      else button.removeAttribute("aria-disabled");
      button.setAttribute("aria-busy",add.getAttribute("aria-busy")||"false");
    };
    sync();
    detailLabels=new MutationObserver(sync);
    detailLabels.observe(add,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["disabled","aria-busy","aria-disabled"]});
    if ("IntersectionObserver" in window) {
      const mastHeight=$("#siteHeader")?.offsetHeight||0;
      detailObserver = new IntersectionObserver(([entry])=>{
        if (entry.target===add) bar.toggleAttribute("data-visible",!entry.isIntersecting);
      },{rootMargin:"-"+mastHeight+"px 0px 0px 0px"});
      detailObserver.observe(add);
    }
    if ("ResizeObserver" in window) {
      detailSize = new ResizeObserver(()=>{
        if (bar.offsetHeight) page.style.setProperty("--detail-buybar-height",bar.offsetHeight+"px");
      });
      detailSize.observe(bar);
    }
  }
  const detailKeyboard=()=>{
    const viewport=window.visualViewport;
    $("#productPage").toggleAttribute("data-keyboard",Boolean(viewport && viewport.scale===1 && innerHeight-viewport.height>120));
  };
  window.visualViewport?.addEventListener("resize",detailKeyboard);
  detailKeyboard();
  const renderProduct = p => {
    const previousFocus = document.activeElement?.id;
    displayedQuote = "";
    const favorite = (db.favorites||[]).includes(p.id);
    const highlights = (Array.isArray(p.highlights) && p.highlights.length ? p.highlights : [p.desc]).filter(Boolean);
    const related = relatedProducts(p);
    const specHtml = specGroups(p);
    const reviews = typeof reviewSection==="function" ? reviewSection(p) : "";
    $("#productBreadcrumb").innerHTML = `<button type="button" id="productCrumbHome">AUREN</button><span>/</span><button type="button" id="productCrumbCategory">${escapeHtml(p.cat)}</button><span>/</span><strong>${escapeHtml(p.name)}</strong>`;
    $("#productPageContent").innerHTML = `
      <div class="product-hero-grid">
        <div class="product-gallery" data-category="${escapeHtml(String(p.cat||"").toLowerCase().replace(/[^a-z0-9]+/g,"-"))}">${renderGallery(p)}</div>
        <div class="product-info">
          <div class="product-kicker">${escapeHtml(p.brand)} / ${escapeHtml(p.cat)}${categoryPosition(p)}</div>
          <h1 class="product-name">${escapeHtml(p.name)}</h1>
          ${p.variant?`<p class="detail-variant"><strong>Varian</strong> ${escapeHtml(p.variant)}</p>`:""}
          <div class="product-price-block" id="detailPrice" aria-live="polite" aria-atomic="true"></div>
          <div class="product-stock"><span>Stok contoh</span><strong id="detailStockLabel"></strong></div>
          ${productReadouts(p)}
          <div class="product-buybox">
            <div class="product-qty-row">
              <div class="detail-quantity-label">
                <label for="productQtyOutput">Jumlah</label>
                <span class="detail-subtotal" aria-live="polite" aria-atomic="true">Subtotal <strong id="detailSubtotal"></strong></span>
              </div>
              <div class="product-qty"><button type="button" id="productQtyMinus" aria-label="Kurangi jumlah">−</button><output id="productQtyOutput">${selectedQuantity}</output><button type="button" id="productQtyPlus" aria-label="Tambah jumlah">+</button></div>
            </div>
            <p id="detailLimit" role="status" hidden></p>
            <div class="product-buy-actions">
              <button type="button" class="product-add" id="productAdd">Tambah ke keranjang <span aria-hidden="true">+</span></button>
              <button type="button" class="product-buy" id="productBuy">Checkout <span aria-hidden="true">↗</span></button>
            </div>
            <div class="detail-actions">
              <button type="button" class="product-wish ${favorite?"active":""}" id="productWish" aria-pressed="${favorite}" data-fav="${escapeHtml(p.id)}"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M20.8 4.7a5.4 5.4 0 0 0-7.7 0L12 5.8l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.4 5.4 0 0 0 0-7.7Z"/></svg><span data-fav-label>${favorite?"Tersimpan":"Simpan favorit"}</span></button>
              <label><input type="checkbox" data-compare="${escapeHtml(p.id)}" ${db.compare.includes(p.id)?"checked":""}> Bandingkan</label>
              <button type="button" data-open-compare>Lihat perbandingan <span data-compare-count>${db.compare.length}</span> <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3 13 10-10m-9 0h9v9"/></svg></button>
            </div>
          </div>
          <div class="product-rating">${reviewJump(p)}</div>
          <section class="detail-summary" aria-labelledby="detailDescriptionTitle">
            <h2 id="detailDescriptionTitle">Deskripsi produk</h2>
            <p id="detailDescription">${escapeHtml(detailSummary(p))}</p>
          </section>
          <p class="product-source-note">Harga dan pembelian dicontohkan. Tidak ada pembayaran nyata.</p>
        </div>
      </div>
      <div id="detailMobileBar"><div><small id="detailMobileQty"></small><strong id="detailMobilePrice"></strong></div><button type="button" id="detailMobileAdd">Tambah ke keranjang</button></div>
      <nav class="detail-section-nav" aria-label="Bagian produk"><button type="button" data-detail-jump="productOverview" aria-current="location">Ringkasan</button><button type="button" data-detail-jump="productSpecSection">Spesifikasi</button>${reviews?'<button type="button" data-detail-jump="productReviews">Ulasan</button>':""}</nav>
      <section class="product-content-section" id="productOverview" tabindex="-1"><div class="product-section-head"><h2>Catatan produk<span>.</span></h2><span>01</span></div>${liftStory(p)}<div class="product-description-layout"><div class="product-highlights">${highlights.map((v,i)=>`<div class="product-highlight"><b>0${i+1}</b><span>${escapeHtml(v)}</span></div>`).join("")}</div><div class="product-description-copy"><p>${escapeHtml(p.fullDescription || p.desc || "Deskripsi belum tersedia dalam data katalog.")}</p>${p.model && p.model!==p.name ? `<p>Model <b>${escapeHtml(p.model)}</b></p>` : ""}<p class="detail-ref">ID produk ${escapeHtml(p.id)} · SKU produsen ${escapeHtml(p.manufacturerSku || "Belum tersedia")}</p><div class="product-data-note">
            <span class="product-data-mark">Sumber informasi</span>
            <strong>${p.research?.status==="verified_official_manufacturer" ? "Referensi produsen tercatat" : "Informasi produk dalam peninjauan"}</strong>
            <p>Harga katalog menggunakan kurs demo ${rp(RATE)} per dolar AS. Periksa spesifikasi dan harga terbaru di situs produsen.</p>
            ${sourceUrl(p.url) ? `<a href="${escapeHtml(sourceUrl(p.url))}" target="_blank" rel="noopener noreferrer">Periksa sumber produsen ↗</a>` : ""}
          </div></div></div></section>
      <section class="product-content-section" id="productSpecSection" tabindex="-1"><div class="product-section-head"><h2>Spesifikasi<span>.</span></h2><span>02</span></div><div class="product-spec-groups" id="productSpecs">${specHtml}</div></section>
      <div class="product-reviews-slot">${reviews}</div>
      <section class="product-content-section"><div class="product-section-head"><h2>Pilihan terkait<span>.</span></h2><span>04</span></div><div class="product-related-grid">${related.map(x=>`<button type="button" class="product-related-card" data-family="${escapeHtml(x.cat)}" data-related-detail="${escapeHtml(x.id)}"><div class="product-related-photo ac-picture">${imageTag(productImage(x),x.name)}</div><div class="product-related-body"><small>${escapeHtml(x.brand)} · ${escapeHtml(x.cat)}</small><strong>${escapeHtml(x.name)}</strong><b>${formatPrice(x)}</b></div></button>`).join("")}</div></section>
      `;
    window.aurenCatalogV5?.syncRelatedPhotos();
    syncDetailStock();
    bindDetailBar();
    bindLiftStory();
    window.aurenFlow?.mount(galleryImages);
    scheduleDetailPrice(p);
    const activeThumb = $('#productPage [data-detail-thumb][aria-pressed=true]');
    if (activeThumb) {
      const rail = activeThumb.parentElement;
      rail.scrollLeft = activeThumb.offsetLeft-rail.offsetLeft-(rail.clientWidth-activeThumb.offsetWidth)/2;
    }
    if (["productQtyPlus","productQtyMinus"].includes(previousFocus)) {
      const button = document.getElementById(previousFocus);
      const alt = $(previousFocus==="productQtyPlus" ? "#productQtyMinus" : "#productQtyPlus");
      (button.disabled ? alt : button).focus({preventScroll:true});
    }
  };

  let zoomTrigger = null, zoomUHD;
  // Isolate a failed external photo from product information, quantity, reviews and focus.
  function removeFailedPhoto(event) {
    const photo = event.target;
    if (!(photo instanceof HTMLImageElement)) return;
    if (photo.dataset.liftPhoto) {
      const fallback=photo.dataset.liftPhoto;
      photo.closest(".lift-visual")?.classList.add("lift-fallback");
      if (photo.getAttribute("src")!==fallback) photo.src=fallback;
      else photo.replaceWith(document.createTextNode("Foto belum tersedia"));
      return;
    }
    const gallery = $("#productPageContent .product-gallery");
    if (!gallery || (!gallery.contains(photo) && photo.id !== "zoomImage")) return;
    const failedIndex = galleryImages.indexOf(photo.getAttribute("src"));
    if (failedIndex < 0 || !currentProductId) return;
    const selected = galleryImages[galleryIndex];
    const focusedTile = document.activeElement?.closest("[data-bento-index]");
    galleryImages.splice(failedIndex,1);
    galleryIndex = selected === photo.getAttribute("src")
      ? Math.min(failedIndex,Math.max(0,galleryImages.length-1))
      : Math.max(0,galleryImages.indexOf(selected));
    gallery.innerHTML = renderGallery(get(currentProductId));
    if ($("#productZoom").open) {
      if (galleryImages.length) openZoom();
      else closeZoom();
    } else if (focusedTile) {
      gallery.querySelector("[data-bento-index]")?.focus({preventScroll:true});
    }
  }
  $("#productPageContent").addEventListener("error",removeFailedPhoto,true);
  $("#zoomImage").addEventListener("error",removeFailedPhoto);
  function openZoom() {
    const dialog = $("#productZoom");
    if (!galleryImages.length) return;
    const name = get(currentProductId)?.name || "Produk";
    const img = $("#zoomImage");
    const src = galleryImages[galleryIndex];
    zoomUHD ??= window.aurenUHD?.(dialog);
    zoomUHD?.select(img,src);
    if (img.getAttribute("src") !== src) { loadProductPhoto(img,src); if (dialog.open) fadeDetailPhoto(img); }
    img.alt = `${name}, foto ${galleryIndex+1}`;
    $("#zoomCaption").textContent = `${name} · ${galleryIndex+1} / ${galleryImages.length}`;
    $("#zoomPrev").hidden = $("#zoomNext").hidden = galleryImages.length < 2;
    if (!dialog.open) {
      dialog.hidden = false;
      dialog.showModal();
      $("#zoomClose").focus();
    }
  }
  function closeZoom(){
    const dialog = $("#productZoom");
    if (dialog.open) dialog.close();
  }
  $("#productZoom").addEventListener("close",()=>{
    const dialog = $("#productZoom");
    if (dialog.open) return;
    dialog.hidden = true;
    if (!$("#productPage").hidden && (document.activeElement === document.body || dialog.contains(document.activeElement))) {
      const fallback = $("#productPageContent [data-bento-index]") || $("#productBack");
      (zoomTrigger?.isConnected ? zoomTrigger : fallback)?.focus({preventScroll:true});
    }
    zoomUHD?.close();
    zoomUHD = null;
    zoomTrigger = null;
    syncGallery();
  });
  function moveGallery(delta) {
    if (galleryImages.length < 2) return;
    galleryIndex = (galleryIndex + delta + galleryImages.length) % galleryImages.length;
    openZoom();
  }

  // Route snapshots contain navigation state only. Product data stays in its existing store.
  const storePage = "storefront", detailPage = "productPage";
  const managed = [storePage,detailPage,"accountPage","flashSalePage"];
  const motionPref = matchMedia("(prefers-reduced-motion: reduce)");
  const memory = new Map();
  const photoName = "auren-product-photo";
  let active, lastAddress, animation, pendingBack = false;
  let openAccount, openFlash, checkoutOrigin;

  function finishAnimation() {
    if (!animation) return;
    const job = animation;
    animation = null;
    job.transition?.skipTransition();
    job.apply();
    job.cleanup();
  }
  function visiblePhoto(img) {
    if (!img?.isConnected || !(img instanceof HTMLImageElement) || !img.complete || !img.naturalWidth) return null;
    const box = img.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight &&
      box.right > 0 && box.left < innerWidth ? img : null;
  }
  const entrances=[
    [".product-name","auren-title"],
    ["#detailPrice","auren-quote"],
    [".product-spec-strip","auren-specs"]
  ];
  // Match the visible, contained bitmap, excluding the mat and any per-layout padding.
  function pictureBox(img,bitmap=img) {
    const rect=img.getBoundingClientRect(), css=getComputedStyle(img);
    const pad=side=>parseFloat(css["padding"+side])||0;
    const width=rect.width-pad("Left")-pad("Right"), height=rect.height-pad("Top")-pad("Bottom");
    const scale=Math.min(width/bitmap.naturalWidth,height/bitmap.naturalHeight);
    return {x:rect.left+rect.width/2,y:rect.top+rect.height/2,w:bitmap.naturalWidth*scale,h:bitmap.naturalHeight*scale};
  }
  function basicTransition(change,source,toPhoto,direction) {
    const first=source && pictureBox(source);
    change();
    if(!direction || !Element.prototype.animate || motionPref.matches)return;
    const moves=[];
    let flying;
    const job={apply(){},cleanup(){
      flying?.remove();
      for(const move of moves)move.cancel();
      window.removeEventListener("resize",stop);
      window.removeEventListener("scroll",watch);
    }};
    function stop(){if(animation===job)finishAnimation()}
    const ease="cubic-bezier(.23,.74,.22,1)";
    if(direction==="in")entrances.forEach(([selector],i)=>{
      const el=$(selector,$("#productPage"));
      if(el)moves.push(el.animate([{opacity:0,translate:"0 10px"},{opacity:1,translate:"0 0"}],
        {duration:285,delay:40*i,easing:ease,fill:"backwards"}));
    });
    const candidate=toPhoto?.();
    const ready=visiblePhoto(candidate);
    const target=ready || (candidate instanceof HTMLImageElement && !candidate.complete &&
      candidate.closest(".ac-photo,.bento-photo") && candidate.getBoundingClientRect().bottom>0 &&
      candidate.getBoundingClientRect().top<innerHeight ? candidate : null);
    if(target && first){
      const last=pictureBox(target,ready||source), ratio=Math.min(first.w/last.w,first.h/last.h);
      // A non-interactive duplicate can travel outside the clipped gallery and card.
      if(Number.isFinite(ratio) && ratio>0 && last.w>0 && last.h>0){
        flying=document.createElement("img");
        flying.className="product-flight";
        flying.alt="";
        flying.src=ready ? (target.currentSrc||target.src) : (source.currentSrc||source.src);
        Object.assign(flying.style,{
          left:last.x-last.w/2+"px",top:last.y-last.h/2+"px",
          width:last.w+"px",height:last.h+"px"
        });
        document.body.append(flying);
        const timing={duration:365,easing:ease};
        moves.push(flying.animate([
          {transform:"translate("+(first.x-last.x)+"px,"+(first.y-last.y)+"px) scale("+ratio+")",opacity:1},
          {offset:.78,opacity:1},
          {transform:"translate(0,0) scale(1)",opacity:0}
        ],timing));
        moves.push(target.animate([{opacity:0},{offset:.78,opacity:0},{opacity:1}],timing));
      }
    }
    if(!moves.length)return;
    animation=job;
    const y=window.scrollY;
    function watch(){if(Math.abs(window.scrollY-y)>2)stop()}
    window.addEventListener("resize",stop,{passive:true});
    window.addEventListener("scroll",watch,{passive:true});
    Promise.allSettled(moves.map(m=>m.finished)).then(stop);
  }
  function transitionPages(change, fromPhoto, toPhoto, instant=false, direction="") {
    finishAnimation();
    if (instant || motionPref.matches || document.hidden) {change();return}
    const source=visiblePhoto(fromPhoto);
    if(typeof document.startViewTransition!=="function"){
      basicTransition(change,source,toPhoto,direction);
      return;
    }
    let applied=false;
    const labels=new Map();
    function unmark() {
      for(const [el,previous] of labels)el.style.viewTransitionName=previous;
      labels.clear();
    }
    function mark(el,name) {
      if(!el)return;
      labels.set(el,el.style.viewTransitionName);
      el.style.viewTransitionName=name;
    }
    const job={
      cleanup(){
        unmark();
        for(const event of ["wheel","touchmove","resize"])window.removeEventListener(event,interrupt);
        if(direction)delete document.documentElement.dataset.productPass;
      },
      apply() {
        if(applied)return;
        applied=true;
        unmark();
        change();
        if(animation!==job)return;
        if(direction==="in"){
          for(const [selector,label] of entrances)mark($(selector,$("#productPage")),label);
        }
        const target=toPhoto?.();
        if(direction==="out")mark(target?.closest("#products .ac-item"),"auren-card");
        if(!source)return;
        if(direction) mark(target?.closest(".ac-photo,.bento-photo"),"auren-mat");
        if(visiblePhoto(target)){mark(target,photoName);return}
        // Bound local decode time. A missing or external image must not hold up the route.
        if(/^(media\/|assets\/|data:image\/)/.test(target?.getAttribute("src")) && typeof target.decode==="function"){
          return new Promise(resolve=>{
            const timer=setTimeout(resolve,85);
            target.decode().then(resolve,resolve).finally(()=>clearTimeout(timer));
          }).then(()=>{if(animation===job)mark(visiblePhoto(target),photoName)});
        }
      }
    };
    function interrupt(){if(animation===job)finishAnimation()}
    animation=job;
    if(direction){
      document.documentElement.dataset.productPass=direction;
      for(const event of ["wheel","touchmove","resize"])window.addEventListener(event,interrupt,{passive:true});
    }
    if(direction==="in")mark(source?.closest("#products .ac-item"),"auren-card");
    if(direction) mark(source?.closest(".ac-photo,.bento-photo"),"auren-mat");
    mark(source,photoName);
    try{
      job.transition=document.startViewTransition(job.apply);
      const guard=setTimeout(()=>{
        if(animation===job && !applied)finishAnimation();
      },220);
      job.transition.ready?.catch(()=>{});
      job.transition.updateCallbackDone?.catch(()=>{});
      job.transition.finished.then(complete,complete).finally(()=>clearTimeout(guard));
    }catch{complete()}
    function complete(){
      job.apply();
      if(animation===job){job.cleanup();animation=null}
    }
  }
  window.aurenCrossfade = change => transitionPages(change);
  motionPref.addEventListener("change",() => {
    if (motionPref.matches) {
      finishAnimation();
      highlightSubtotal();
    }
  });

  function makeRoute(page=storePage) {
    return { key:Math.random().toString(36).slice(2), page, scroll:0 };
  }
  function routeFromUrl() {
    const hash = location.hash;
    if (hash.startsWith("#product/")) {
      try {
        const id = decodeURIComponent(hash.slice(9));
        if (get(id)) return {...makeRoute(detailPage),id};
      } catch { /* A malformed bookmark can still open the catalog. */ }
      return {...makeRoute(),anchor:"catalog"};
    }
    if (hash === "#account") {
      const route=makeRoute("accountPage");
      if(["calendar","inventory","savings","history","upgrade"].includes(new URLSearchParams(location.search).get("akun")))route.tab="personal";
      return route;
    }
    if (hash === "#flash-sale") return makeRoute("flashSalePage");
    return {...makeRoute(),anchor:hash.slice(1)};
  }
  function readRoute() {
    const parsed = routeFromUrl(), saved = history.state?.aurenRoute;
    if (saved?.key && parsed.page === saved.page && (parsed.page !== detailPage || saved.id === parsed.id) &&
        (parsed.page !== storePage || (saved.anchor || "") === (parsed.anchor || ""))) {
      return memory.get(saved.key) || saved;
    }
    return parsed;
  }
  function urlFor(route) {
    const hashes = {accountPage:"#account", flashSalePage:"#flash-sale"};
    if (route.page === detailPage) return "#product/"+encodeURIComponent(route.id);
    return hashes[route.page] || (route.anchor ? "#"+route.anchor : location.href.split("#")[0]);
  }
  function marker(el, root) {
    if (!el) return null;
    if (!root?.contains(el)) return el.id && el.closest("#siteHeader,#mobileDock") ? {id:el.id, navigation:true} : null;
    for (const attr of ["data-account-detail","data-related-detail","data-detail","data-quick"]) {
      if (!el.hasAttribute(attr)) continue;
      const value = el.getAttribute(attr);
      const matches = [...root.querySelectorAll("["+attr+"]")].filter(b=>b.getAttribute(attr)===value);
      return {id:el.id || "",attr,value,index:matches.indexOf(el),catalogCard:!!el.closest("#products"),scope:el.closest("[role=tabpanel]")?.id || ""};
    }
    return el.id ? {id:el.id} : null;
  }
  function findMarker(route) {
    const root = document.getElementById(route.page), mark = route.focus;
    if (!root || !mark) return null;
    if (mark.id) {
      const target = document.getElementById(mark.id);
      if (root.contains(target) || (mark.navigation && target?.closest("#siteHeader,#mobileDock"))) return target;
    }
    if (!["data-account-detail","data-related-detail","data-detail","data-quick"].includes(mark.attr)) return null;
    const matches = [...root.querySelectorAll("["+mark.attr+"]")].filter(b=>b.getAttribute(mark.attr)===mark.value);
    if (mark.scope) {
      const panel = document.getElementById(mark.scope);
      const within = matches.find(button=>panel?.contains(button));
      if (within) return within;
    }
    return matches[mark.index] || matches[0] || null;
  }
  function cardPhoto(trigger) {
    if (!trigger) return null;
    const card=trigger.closest("#products .ac-item");
    if(card){
      // Desktop can be showing the secondary photograph; take the one the shopper actually sees.
      const shots=[...card.querySelectorAll(".ac-photo img")].filter(img=>visiblePhoto(img));
      return shots.sort((a,b)=>Number(getComputedStyle(b).opacity)-Number(getComputedStyle(a).opacity))[0] ||
        $(".ac-photo img",card);
    }
    if (trigger.matches("#featuredProduct,#coverPhotoOpen"))
      return Array.from(document.querySelectorAll("#featureSpread.is-desk [data-piece]")).find(el=>el.dataset.piece===trigger.dataset.detail)?.querySelector("img:not([hidden])") || $("#coverPhoto");
    return trigger.querySelector("img") ||
      trigger.closest(".card,.flash-card,.account-list-item,.product-related-card,.feature-side-item,.recommend-card,.catalog-feature,.feature-main")?.querySelector("img") ||
      (trigger.classList.contains("feature-open") ? $("#catalogFeature .feature-main-image img") : null);
  }
  function mainPhoto() {
    const first=$("#productPage .bento-photo img");
    if(visiblePhoto(first)) return first;
    return [...document.querySelectorAll("#liftStory .lift-frame.is-active img,#liftStory .lift-step.is-active img")].find(visiblePhoto) || first;
  }
  function capture(route,trigger) {
    const page = document.getElementById(route.page);
    if (page.hidden) return checkoutOrigin?.key === route.key ? checkoutOrigin : route;
    const saved = {...route,scroll:window.scrollY};
    if (trigger) {
      saved.focus = marker(trigger,page);
      saved.dialog = trigger.closest("dialog[open]")?.id || "";
    }
    if (route.page === storePage) {
      saved.catalog = {...readCatalogFields(), category, count:visibleCount, filterOpen:!$("#filterPanel").hidden, edition:currentEdition};
    }
    if (route.page === "accountPage") saved.tab = window.aurenAccountTab?.() || saved.tab;
    return saved;
  }
  function restoreCatalog(c) {
    if (!c) return;
    const savedFields={...catalogDefaults,...c};
    const count=Number.isSafeInteger(c.count) && c.count>0 ? c.count : CATALOG_PAGE_SIZE;
    const selectedCategory=c.category || "";
    const signature=catalogSignature(savedFields,selectedCategory);
    const filterChanged=catalogFieldNames.some(key=>$("#"+key).value!==savedFields[key]) ||
      category!==selectedCategory || visibleCount!==count || previousFilters!==signature;
    setCatalogFields(savedFields);
    category=selectedCategory;
    if (filterChanged) {
      visibleCount=count;
      previousFilters=signature;
      render();
    }
    if (currentEdition !== c.edition) { currentEdition = c.edition; hero({instant:true}); }
    if ((!$("#filterPanel").hidden) !== c.filterOpen) setFilterPanel(c.filterOpen);
  }
  function display(route,restoring) {
    document.querySelectorAll("dialog[open]").forEach(dialog=>dialog.close());
    for (const id of [...managed,"checkoutPage"]) document.getElementById(id).hidden = id !== route.page;
    document.body.classList.toggle("product-page-open",route.page===detailPage);
    document.body.classList.remove("checkout-open");
    window.aurenFlow?.enter(route.page===detailPage ? route : null);
    if (route.page === detailPage) {
      const product = get(route.id);
      if (db.recentlyViewed?.[0] !== product.id) {
        db.recentlyViewed = [product.id,...(db.recentlyViewed || []).filter(id=>id!==product.id)].slice(0,12);
        save();
      }
      currentProductId = product.id;
      galleryImages = availableImages(product);
      galleryIndex = 0;
      selectedQuantity = restoring && Number.isSafeInteger(route.liftQuantity)
        ? Math.max(1,Math.min(route.liftQuantity,detailAvailable(product))) : 1;
      renderProduct(product);
      $("#productBack").textContent = "← Kembali ke "+(route.backLabel || "katalog");
    } else {
      currentProductId = null;
      releaseLiftStory();
      clearTimeout(detailPriceTimer);
      if (route.page === "accountPage") openAccount({restore:true,tab:route.tab});
      else if (route.page === "flashSalePage") openFlash({restore:true});
      else restoreCatalog(route.catalog);
      const back = document.querySelector("#"+route.page+" [data-extra-back]");
      if (back && route.page !== storePage) back.textContent = "← Kembali ke "+(route.backLabel || "toko");
    }
    const dialog = restoring && route.dialog ? document.getElementById(route.dialog) : null;
    if (dialog && !dialog.open && document.getElementById(route.page).contains(dialog)) dialog.showModal();
    window.scrollTo({top:route.scroll || 0,behavior:"instant"});
    const returningFocus = restoring && findMarker(route);
    if (route.page === detailPage && route.reviews && !restoring) {
      const reviews = $("#productReviews");
      reviews?.focus({preventScroll:true});
      reviews?.scrollIntoView({block:"start",behavior:"instant"});
    } else if (returningFocus && returningFocus.getClientRects().length) returningFocus.focus({preventScroll:true});
    else if (route.page === detailPage) {
      const title = $("#productPage .product-name"); title.tabIndex=-1; title.focus({preventScroll:true});
    } else if (route.page !== storePage) document.querySelector("#"+route.page+" [data-extra-back]")?.focus({preventScroll:true});
    else if (route.anchor && !route.catalog) {
      document.getElementById(route.anchor)?.scrollIntoView({block:"start",behavior:"instant"});
    }
  }
  function present(to,from,restoring,instant=false) {
    const forward = to.page === detailPage && to.parent === from?.key && from?.focus?.value === to.id && !to.reviews;
    const wasFavoriteCard = (to.focus?.catalogCard && to.catalog?.view === "favorites") || to.focus?.scope === "account-panel-favorites";
    const fallbackFromFavorites = wasFavoriteCard && !db.favorites.includes(from?.id);
    const backward = from?.page === detailPage && from.parent === to.key && to.focus?.value === from.id &&
      !from.reviews && !fallbackFromFavorites;
    const source = forward ? cardPhoto(findMarker(from)) : backward ? mainPhoto() : null;
    active = to;
    transitionPages(()=>display(to,restoring), source,
      ()=>forward ? mainPhoto() : backward ? cardPhoto(findMarker(to)) : null, instant,
      forward ? "in" : backward ? "out" : "");
  }
  function navigate(to,trigger,instant=false,replace=false) {
    finishAnimation();
    const from = capture(active,trigger);
    memory.set(from.key,from);
    history.replaceState({...history.state,aurenRoute:from},"",location.href);
    if (!replace) {
      to.parent = from.key;
      to.backLabel = from.page === "flashSalePage" ? "promo" : from.page === "accountPage" ? "akun" :
        from.page === detailPage ? "produk sebelumnya" : trigger?.matches("#featuredProduct,#coverPhotoOpen") ? "sorotan" :
        from.catalog?.view === "favorites" ? "favorit" : "katalog";
    }
    history[replace || history.state?.aurenDrawer ? "replaceState" : "pushState"]({aurenRoute:to},"",urlFor(to));
    lastAddress = location.href;
    present(to,from,false,instant);
  }
  function goBack() {
    if (pendingBack) return;
    finishAnimation();
    if (active?.parent && history.length > 1) { pendingBack = true; history.back(); }
    else navigate({...makeRoute(),anchor:"catalog"},null,false,true);
  }
  function openDetailPage(id,options={}) {
    const product = get(id);
    if (!product) { notify("Produk tidak ditemukan dalam katalog."); return; }
    // The legacy boolean flag is used by old direct callers requesting an immediate refresh.
    if (options === true) {
      finishAnimation();
      const entry = {...(active?.page === detailPage ? active : makeRoute(detailPage)), page:detailPage, id,scroll:0};
      history.replaceState({aurenRoute:entry},"",urlFor(entry)); lastAddress=location.href;
      active=entry;display(entry,false);return;
    }
    if (active?.page === detailPage && active.id === id && !$("#productPage").hidden) return;
    navigate({...makeRoute(detailPage),id,reviews:!!options?.reviews},options?.trigger || document.activeElement);
  }
  function restoreHistory() {
    pendingBack = false;
    finishAnimation();
    const to = readRoute();
    if (active?.key === to.key) return;
    const from = capture(active);
    memory.set(from.key,from);
    history.replaceState({...history.state,aurenRoute:to},"",urlFor(to));
    lastAddress = location.href;
    present(to,from,true);
  }
  window.aurenCheckoutOrigin = (restore=false) => {
    if (!active) return;
    if (!restore) {
      checkoutOrigin = capture(active, document.activeElement?.closest("[data-quick],#liftStoryBuy"));
      if(checkoutOrigin.focus?.id==="liftStoryBuy") checkoutOrigin.liftQuantity=selectedQuantity;
      memory.set(active.key,checkoutOrigin);
      history.replaceState({...history.state,aurenRoute:checkoutOrigin},"",location.href);
      return;
    }
    const route = checkoutOrigin || active;
    checkoutOrigin = null;
    active = route;
    history.replaceState({...history.state,aurenRoute:route},"",urlFor(route));
    lastAddress = location.href;
    display(route,true);
  };
  window.aurenRouteBack = goBack;
  window.aurenShowStoreNow = hash => {
    if (active?.page !== storePage || $("#storefront").hidden) {
      navigate({...makeRoute(),anchor:typeof hash==="string" ? hash.replace(/^#/,"") : ""},null,true);
    } else finishAnimation();
  };
  window.aurenGoToStoreAnchor = (hash,trigger) => {
    const anchor = String(hash || "").replace(/^#/,"");
    if (active.page !== storePage || $("#storefront").hidden || active.anchor !== anchor) {
      // Save the outgoing scroll before the browser jumps to any fragment.
      navigate({...makeRoute(),anchor},trigger,active.page === storePage);
      return;
    }
    finishAnimation();
    const section = document.getElementById(anchor);
    if (section) section.scrollIntoView({block:"start",behavior:"instant"});
    else window.scrollTo({top:0,behavior:"instant"});
  };
  window.aurenInitRoutes = () => {
    openAccount = window.aurenOpenAccount; openFlash = window.aurenOpenFlashSale;
    window.aurenOpenAccount = options => {
      if (active?.page === "accountPage" && !$("#accountPage").hidden) {
        if (options?.tab) openAccount(options);
        return;
      }
      navigate({...makeRoute("accountPage"),tab:options?.tab},document.activeElement);
    };
    window.aurenOpenFlashSale = () => {
      if (active?.page !== "flashSalePage" || $("#flashSalePage").hidden) navigate(makeRoute("flashSalePage"),document.activeElement);
    };
    active = readRoute();
    if (active.page===detailPage && active.flowFocus==null && new URLSearchParams(location.search).get("fokus")==="1")
      active.flowFocus=true;
    lastAddress = location.href;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    history.replaceState({...history.state,aurenRoute:active},"",urlFor(active));
    if (active.page !== storePage || active.catalog) display(active,true);
    window.addEventListener("popstate",restoreHistory);
    window.addEventListener("hashchange",()=>{if(lastAddress!==location.href) restoreHistory();});
    window.addEventListener("pagehide",()=>{
      if (!active || document.getElementById(active.page).hidden) return;
      const state = capture(active);
      history.replaceState({...history.state,aurenRoute:state},"",location.href);
    });
  };

  window.aurenOpenQuickDetail=window.detail;
  window.detail = openDetailPage;
  window.aurenOpenProduct = openDetailPage;
  window.aurenCloseProduct = goBack;
  window.aurenRefreshProduct = () => { const current=get(currentProductId); if(current)renderProduct(current); };

  document.addEventListener("click",e=>{
    const b=e.target.closest("button,[data-related-detail]");
    if(!b)return;
    if(b.id==="productBack"){goBack();return;}
    if(b.id==="productCrumbHome"){window.aurenShowStoreNow();return;}
    if(b.id==="productCrumbCategory"){const selected=get(currentProductId);const targetCategory=selected?.cat||"";window.aurenShowStoreNow("catalog");category=targetCategory;render();$("#catalog").scrollIntoView();return;}
    if(b.dataset.relatedDetail){openDetailPage(b.dataset.relatedDetail,{trigger:b});return;}
    if (b.hasAttribute("data-bento-index") && b.closest(".product-gallery")) {
      galleryIndex = Number(b.dataset.bentoIndex);
      zoomTrigger = b;
      openZoom();
      return;
    }
    if(b.id==="productQtyMinus" || b.id==="productQtyPlus"){
      const p=get(currentProductId);
      if(!p || b.disabled)return;
      const plus=b.id==="productQtyPlus";
      const previousAmount=$("#detailSubtotal").textContent;
      selectedQuantity=plus ? Math.max(1,Math.min(detailAvailable(p),selectedQuantity+1)) : Math.max(1,selectedQuantity-1);
      syncDetailStock();
      if ($("#detailSubtotal").textContent!==previousAmount) highlightSubtotal();
      if(b.disabled) $(plus ? "#productQtyMinus" : "#productQtyPlus").focus({preventScroll:true});
      return;
    }
    if(b.id==="liftStoryBuy"){
      b.focus({preventScroll:true});
      $("#productBuy")?.click();
      return;
    }
    if(b.id==="productAdd"||b.id==="productBuy"){
      if(b.disabled || b.dataset.added || b.dataset.opening)return;
      const state=syncDetailStock();
      if(!state || state.blocked)return;
      // A sleeping tab can miss the promo timer. Show the new quote before accepting it.
      if(state.changed){
        aurenNotice("Harga berubah. Periksa subtotal sebelum melanjutkan.");
        return;
      }
      if(b.id==="productBuy")window.openCheckoutPage({id:currentProductId,qty:selectedQuantity});
      else add(currentProductId,b,selectedQuantity);
      return;
    }
    if(b.id==="productWish"&&!b.dataset.fav){aurenFavorite(currentProductId,b);return;}
    if(b.id==="zoomClose"){closeZoom();return;}
    if(b.id==="zoomPrev"){moveGallery(-1);return;}
    if(b.id==="zoomNext"){moveGallery(1);return;}
  });

  $("#productZoom")?.addEventListener("click",e=>{if(e.target.id==="productZoom")closeZoom();});
  document.addEventListener("click", event => {
    const jump = event.target.closest("[data-review-jump]");
    if (!jump) return;
    const section = document.getElementById(jump.getAttribute("aria-controls"));
    section?.focus({preventScroll:true});
    section?.scrollIntoView({block:"start"});
  });
  document.addEventListener("submit", event => {
    const form = event.target;
    if (!form.matches(".review-form[data-product]")) return;
    event.preventDefault();
    const p = get(form.dataset.product);
    const section = form.closest(".review-section");
    if (!p || !section) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const body = String(data.get("body") || "");
    const rating = Number(data.get("rating"));
    if (!name || !body.trim() || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      const field=!name?form.elements.name:!body.trim()?form.elements.body:form.elements.rating;
      field.focus();
      notify("Lengkapi nama, rating, dan isi ulasan.");
      return;
    }
    const orderId=String(data.get("orderId")||"");
    if(orderId && !aurenReviewOrders(p.id).some(o=>o.id===orderId)){
      notify("Penerimaan belum valid untuk profil ini. Periksa faktur atau tulis ulasan demo tanpa faktur.");
      form.elements.orderId?.focus();
      return;
    }
    const previousReviews=db.reviews[p.id];
    const entry = {buyerId:aurenProfileId(),...(orderId?{orderId}:{}),id:globalThis.crypto?.randomUUID?.() || "R-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2), name, rating, title:String(data.get("title") || "").trim(), body,
      date:new Date().toISOString(), source:"local_user_review", verifiedPurchase:false};
    db.reviews[p.id] = [entry, ...reviewList(p.id)];
    if(!axCommit()){
      if(previousReviews===undefined) delete db.reviews[p.id]; else db.reviews[p.id]=previousReviews;
      notify("Ulasan belum tersimpan. Periksa penyimpanan lokal.");
      return;
    }
    document.dispatchEvent(new CustomEvent("auren-review-added",{detail:p.id}));
    const inDialog = !!form.closest("#detailDialog");
    const sectionId = section.id;
    const settings=reviewView(p.id,inDialog?"dialog":"product");
    Object.assign(settings,{sort:"newest",stars:"all",draft:null,composing:false});
    section.outerHTML = reviewSection(p, inDialog ? "dialog" : "product");
    const ratingBlock = $(inDialog ? "#detailContent .product-rating" : "#productPageContent .product-rating");
    if (ratingBlock) ratingBlock.innerHTML = reviewJump(p, sectionId);
    render();
    const compareCell=Array.from(document.querySelectorAll("[data-compare-rating-for]")).find(cell=>cell.dataset.compareRatingFor===p.id);
    if(compareCell)compareCell.innerHTML=ratingLine(p.id,p);
    const refreshed=document.getElementById(sectionId);
    const target=Array.from(refreshed.querySelectorAll("[data-review-id]")).find(row=>row.dataset.reviewId===entry.id) || refreshed;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start",behavior:"instant"});
    if (!storageReadOnly && storageBaseline === JSON.stringify(db)) notify("Ulasan tersimpan di browser ini.");
  });

  document.addEventListener("keydown",e=>{
    if($("#productZoom").hidden)return;
    if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
      e.preventDefault();
      moveGallery(e.key==="ArrowLeft" ? -1 : 1);
    }
  });
})();
