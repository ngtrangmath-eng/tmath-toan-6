var Dt=Object.defineProperty;var Ht=(g,t,e)=>t in g?Dt(g,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):g[t]=e;var G=(g,t,e)=>Ht(g,typeof t!="symbol"?t+"":t,e);import{s as jt,n as y,f as _,G as at,q as st,a as ot,g as q,b as dt,c as S,d as St,e as lt,m as Lt,h as _t,i as Vt,v as Pt,j as Gt,k as qt,w as Et,l as Qt,o as Ot,p as Kt,r as Zt,t as Ut,u as D,x as Rt,y as Xt,z as Wt,A as U,B as R,C as rt,D as gt,E as ut,F as Yt,H as Jt,I as Ft,J as tn,K as nn,L as en,M as cn,N as hn,S as an,O as it}from"./index-CUdVEY79.js";class s extends Error{constructor(t,e="invalid"){super(t),this.code=e}}function sn(g,t){const e=g.lessons.map(i=>t[i.id]).filter(i=>!!i),n=new Set(e.map(i=>i.id));return{...g,chapters:g.chapters.map(i=>({...i,lessonIds:i.lessonIds.filter(h=>n.has(h))})),lessons:e}}function on(g,t){return t?g.map(e=>{const n=t[e.id];if(!n)return e;const i={...e,answer:n.answer,solution:n.solution};return n.rubric&&(i.rubric=n.rubric),n.finalAnswer&&(i.finalAnswer=n.finalAnswer),i}):g}function dn(g,t){return g.keywords.map(e=>{var h,c;const n=e.image,i=n!=null&&n.asset?t(n.asset):n==null?void 0:n.url;return{...e,image:n&&i?{url:i,alt:n.alt,credit:(h=n.credit)!=null?h:void 0,pageUrl:(c=n.pageUrl)!=null?c:void 0}:null}})}function ln(g,t){return t.driveId?g.assets.imageUrl.replace("{driveId}",t.driveId):null}const rn=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function $t(g){const t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),e=g.length,n=Math.ceil((e+9)/64)*64,i=new Uint8Array(n);i.set(g),i[e]=128;const h=new DataView(i.buffer);h.setUint32(n-4,e*8>>>0),h.setUint32(n-8,Math.floor(e*8/4294967296));const c=new Uint32Array(64);for(let l=0;l<n;l+=64){for(let k=0;k<16;k++)c[k]=h.getUint32(l+k*4);for(let k=16;k<64;k++){const I=c[k-15],m=c[k-2],T=(I>>>7|I<<25)^(I>>>18|I<<14)^I>>>3,v=(m>>>17|m<<15)^(m>>>19|m<<13)^m>>>10;c[k]=c[k-16]+T+c[k-7]+v>>>0}let[d,x,u,$,r,b,f,w]=t;for(let k=0;k<64;k++){const I=(r>>>6|r<<26)^(r>>>11|r<<21)^(r>>>25|r<<7),m=w+I+(r&b^~r&f)+rn[k]+c[k]>>>0,v=((d>>>2|d<<30)^(d>>>13|d<<19)^(d>>>22|d<<10))+(d&x^d&u^x&u)>>>0;w=f,f=b,b=r,r=$+m>>>0,$=u,u=x,x=d,d=m+v>>>0}t[0]+=d,t[1]+=x,t[2]+=u,t[3]+=$,t[4]+=r,t[5]+=b,t[6]+=f,t[7]+=w}const a=new Uint8Array(32),o=new DataView(a.buffer);for(let l=0;l<8;l++)o.setUint32(l*4,t[l]);return a}const xt=g=>Array.from(g,t=>t.toString(16).padStart(2,"0")).join(""),gn=3,un="assessments",$n="2026-12-02T08:42:36+00:00",xn="tmath-admin",mn=[{id:"kttx-1-a",type:"thuong-xuyen",title:"Luyện kiểm tra thường xuyên lần 1 – Đề A",variant:"A",source:"KTTX/KTTX TOÁN 6 LẦN 1.-Atex.tex",questionIds:["kttx-1-a-c1","kttx-1-a-c2","kttx-1-a-c3"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"kttx-1-b",type:"thuong-xuyen",title:"Luyện kiểm tra thường xuyên lần 1 – Đề B",variant:"B",source:"KTTX/KTTX-TOÁN 6 LẦN 1.B.tex",questionIds:["kttx-1-b-c1","kttx-1-b-c2","kttx-1-b-c3"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"kttx-2-a",type:"thuong-xuyen",title:"Luyện kiểm tra thường xuyên lần 2 – Đề A",variant:"A",source:"KTTX/T6-KTTX LẦN 2.A.tex",questionIds:["kttx-2-a-c1","kttx-2-a-c2"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"kttx-2-b",type:"thuong-xuyen",title:"Luyện kiểm tra thường xuyên lần 2 – Đề B",variant:"B",source:"KTTX/T6-KTTX LẦN 2.B.tex",questionIds:["kttx-2-b-c1","kttx-2-b-c2"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"gk1-a",type:"giua-ki",title:"Ôn kiểm tra giữa học kì I – Đề A",variant:"A",source:"KTĐK/T6-KTGK1- A.tex",questionIds:["gk1-a-c1","gk1-a-c2","gk1-a-c3","gk1-a-c4","gk1-a-c5","gk1-a-c6","gk1-a-c7","gk1-a-c8","gk1-a-c9","gk1-a-c10","gk1-a-c11","gk1-a-c12","gk1-a-c13"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"gk1-b",type:"giua-ki",title:"Ôn kiểm tra giữa học kì I – Đề B",variant:"B",source:"KTĐK/T6-KTGK1.B.tex",questionIds:["gk1-b-c1","gk1-b-c2","gk1-b-c3","gk1-b-c4","gk1-b-c5","gk1-b-c6","gk1-b-c7","gk1-b-c8","gk1-b-c9","gk1-b-c10","gk1-b-c11","gk1-b-c12","gk1-b-c13"],durationMinutes:null,mode:"tu-luyen",status:"published",shuffle:!1},{id:"thi-thu-hk1-2026-de-01",type:"cuoi-ki",title:"Thi thử cuối học kì I – Đề 01",variant:"thi-thu-hk1-2026",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",questionIds:["thi-thu-hk1-2026-de-01-c1","thi-thu-hk1-2026-de-01-c2","thi-thu-hk1-2026-de-01-c3","thi-thu-hk1-2026-de-01-c4","thi-thu-hk1-2026-de-01-c5","thi-thu-hk1-2026-de-01-c6","thi-thu-hk1-2026-de-01-c7","thi-thu-hk1-2026-de-01-c8","thi-thu-hk1-2026-de-01-c9","thi-thu-hk1-2026-de-01-c10","thi-thu-hk1-2026-de-01-c11","thi-thu-hk1-2026-de-01-c12","thi-thu-hk1-2026-de-01-c13"],durationMinutes:90,mode:"tu-luyen",status:"published",shuffle:!1,points:{"thi-thu-hk1-2026-de-01-c1":.25,"thi-thu-hk1-2026-de-01-c2":.25,"thi-thu-hk1-2026-de-01-c3":.25,"thi-thu-hk1-2026-de-01-c4":.25,"thi-thu-hk1-2026-de-01-c5":.25,"thi-thu-hk1-2026-de-01-c6":.25,"thi-thu-hk1-2026-de-01-c7":.25,"thi-thu-hk1-2026-de-01-c8":.25,"thi-thu-hk1-2026-de-01-c9":2.25,"thi-thu-hk1-2026-de-01-c10":1.25,"thi-thu-hk1-2026-de-01-c11":1,"thi-thu-hk1-2026-de-01-c12":1.5,"thi-thu-hk1-2026-de-01-c13":2}},{id:"thi-thu-hk1-2026-de-02",type:"cuoi-ki",title:"Thi thử cuối học kì I – Đề 02",variant:"thi-thu-hk1-2026",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",questionIds:["thi-thu-hk1-2026-de-02-c1","thi-thu-hk1-2026-de-02-c2","thi-thu-hk1-2026-de-02-c3","thi-thu-hk1-2026-de-02-c4","thi-thu-hk1-2026-de-02-c5","thi-thu-hk1-2026-de-02-c6","thi-thu-hk1-2026-de-02-c7","thi-thu-hk1-2026-de-02-c8","thi-thu-hk1-2026-de-02-c9","thi-thu-hk1-2026-de-02-c10","thi-thu-hk1-2026-de-02-c11","thi-thu-hk1-2026-de-02-c12","thi-thu-hk1-2026-de-02-c13"],durationMinutes:90,mode:"tu-luyen",status:"published",shuffle:!1,points:{"thi-thu-hk1-2026-de-02-c1":.25,"thi-thu-hk1-2026-de-02-c2":.25,"thi-thu-hk1-2026-de-02-c3":.25,"thi-thu-hk1-2026-de-02-c4":.25,"thi-thu-hk1-2026-de-02-c5":.25,"thi-thu-hk1-2026-de-02-c6":.25,"thi-thu-hk1-2026-de-02-c7":.25,"thi-thu-hk1-2026-de-02-c8":.25,"thi-thu-hk1-2026-de-02-c9":2.25,"thi-thu-hk1-2026-de-02-c10":1.25,"thi-thu-hk1-2026-de-02-c11":1,"thi-thu-hk1-2026-de-02-c12":1.5,"thi-thu-hk1-2026-de-02-c13":2}}],bn={schema:gn,kind:un,updatedAt:$n,updatedBy:xn,data:mn},pn=3,vn="assets",fn="2026-12-02T08:42:36+00:00",kn="tmath-admin",yn=[{id:"svg-gk1-a-h1",kind:"figure-svg",file:"svg-gk1-a-h1.svg",mime:"image/svg+xml",sha1:"dda7e3d97deecba5c07bb648d13e87fea7057740",size:9210,source:"KTĐK/T6-KTGK1- A.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-gk1-b-h1",kind:"figure-svg",file:"svg-gk1-b-h1.svg",mime:"image/svg+xml",sha1:"692c2730df6c81a33456461c722174ba3bf8479b",size:9245,source:"KTĐK/T6-KTGK1.B.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-gk1-b-h3",kind:"figure-svg",file:"svg-gk1-b-h3.svg",mime:"image/svg+xml",sha1:"a8c032014a4081298e373d310a7b3ac924ef445f",size:23226,source:"KTĐK/T6-KTGK1.B.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c1-b7-h1",kind:"figure-svg",file:"svg-t6-c1-b7-h1.svg",mime:"image/svg+xml",sha1:"ccb4fa22586f52686e46195f503c770c0a0fbbba",size:28708,source:"Chương 1/T6-C1-B7.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c4-b20-h6",kind:"figure-svg",file:"svg-t6-c4-b20-h6.svg",mime:"image/svg+xml",sha1:"514d23a89b864fa543685e68cf980f98ede7c810",size:22143,source:"Chương 4/T6-C4-B20.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c4-b20-h7",kind:"figure-svg",file:"svg-t6-c4-b20-h7.svg",mime:"image/svg+xml",sha1:"3fd62ad8cf5c3b56629d4abf9d9d1372a3c92eba",size:13507,source:"Chương 4/T6-C4-B20.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c5-b21-h1",kind:"figure-svg",file:"svg-t6-c5-b21-h1.svg",mime:"image/svg+xml",sha1:"028a0e3b7e92d99055125d0c197cf3a6ee8f02a9",size:8537,source:"Chương 5/T6-C5-B21.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c5-on-tap-h1",kind:"figure-svg",file:"svg-t6-c5-on-tap-h1.svg",mime:"image/svg+xml",sha1:"622ef811b055f5ca8a453d244df52137379771b9",size:11760,source:"Chương 5/T6-C5-ÔT.tex",driveId:null,uploadedAt:null,inUse:!0},{id:"svg-t6-c6-b23-h1",kind:"figure-svg",file:"svg-t6-c6-b23-h1.svg",mime:"image/svg+xml",sha1:"f028ea731a89393e47a0e6d704f8f285f43fb4fb",driveId:null},{id:"svg-t6-c6-b23-h2",kind:"figure-svg",file:"svg-t6-c6-b23-h2.svg",mime:"image/svg+xml",sha1:"3ff93ea8fffcababd5f797b768a7cb7323235e72",driveId:null},{id:"svg-t6-c6-b23-h3",kind:"figure-svg",file:"svg-t6-c6-b23-h3.svg",mime:"image/svg+xml",sha1:"5fb885f8e594fe29a247b8dd79797e9def5c7984",driveId:null},{id:"svg-t6-c6-b24-h1",kind:"figure-svg",file:"svg-t6-c6-b24-h1.svg",mime:"image/svg+xml",sha1:"fbd53cb3dd76156501a7f00f572e21a20b79e29a",driveId:null},{id:"svg-t6-c6-b24-h2",kind:"figure-svg",file:"svg-t6-c6-b24-h2.svg",mime:"image/svg+xml",sha1:"2fce8a8de4c17cc293f3a7fbfc4c49d4c7fbd44e",driveId:null},{id:"svg-t6-c6-b25-h1",kind:"figure-svg",file:"svg-t6-c6-b25-h1.svg",mime:"image/svg+xml",sha1:"d814111c8f2ff6a27a49b4b6b1c0b2e3c992e430",driveId:null},{id:"svg-t6-c6-b25-h2",kind:"figure-svg",file:"svg-t6-c6-b25-h2.svg",mime:"image/svg+xml",sha1:"6d76c8931065a5d03c76c159d9a5ac56213711ac",driveId:null},{id:"svg-t6-c6-b25-h3",kind:"figure-svg",file:"svg-t6-c6-b25-h3.svg",mime:"image/svg+xml",sha1:"c9b77516c740cc4acd25653cb05a64c2ec5313db",driveId:null},{id:"svg-t6-c6-b26-h1",kind:"figure-svg",file:"svg-t6-c6-b26-h1.svg",mime:"image/svg+xml",sha1:"f17030fe56cf638dece47989c208b56e35a58862",driveId:null},{id:"svg-t6-c6-b26-h2",kind:"figure-svg",file:"svg-t6-c6-b26-h2.svg",mime:"image/svg+xml",sha1:"54a396fe2fc2cd236e795e0640fd138901eb5f53",driveId:null},{id:"svg-t6-c6-b26-h3",kind:"figure-svg",file:"svg-t6-c6-b26-h3.svg",mime:"image/svg+xml",sha1:"c7d156964d3cfdf566086d16bd2c5a3d7916a102",driveId:null},{id:"svg-t6-c6-b26-h4",kind:"figure-svg",file:"svg-t6-c6-b26-h4.svg",mime:"image/svg+xml",sha1:"f627fd42a06bf96c1baec954b0cd49e02619a416",driveId:null},{id:"svg-t6-c6-b27-h1",kind:"figure-svg",file:"svg-t6-c6-b27-h1.svg",mime:"image/svg+xml",sha1:"2d634a0511886a976cef23f10ddcb380735eea60",driveId:null},{id:"svg-t6-c6-b27-h2",kind:"figure-svg",file:"svg-t6-c6-b27-h2.svg",mime:"image/svg+xml",sha1:"5a0f341c45c704988123fd8d1474bd0aca8eb4cf",driveId:null},{id:"svg-t6-c6-b27-h3",kind:"figure-svg",file:"svg-t6-c6-b27-h3.svg",mime:"image/svg+xml",sha1:"cacd29fb08ed2ee1548bb5b37cf200d8300ea018",driveId:null},{id:"svg-t6-c7-b28-h1",kind:"figure-svg",file:"svg-t6-c7-b28-h1.svg",mime:"image/svg+xml",sha1:"7ee86fdb4d731544a503e396343261a4dc8799aa",driveId:null},{id:"svg-t6-c7-b28-h2",kind:"figure-svg",file:"svg-t6-c7-b28-h2.svg",mime:"image/svg+xml",sha1:"498cecaf39b2b8c3583d93887c4391d966b1e42a",driveId:null},{id:"svg-t6-c7-b28-h3",kind:"figure-svg",file:"svg-t6-c7-b28-h3.svg",mime:"image/svg+xml",sha1:"c1f311241b224ca1d6d9576735356b290b304d57",driveId:null},{id:"svg-t6-c7-b29-h1",kind:"figure-svg",file:"svg-t6-c7-b29-h1.svg",mime:"image/svg+xml",sha1:"ec98e2610685c9f7efa906a4c1f9bc688fac20af",driveId:null},{id:"svg-t6-c7-b29-h2",kind:"figure-svg",file:"svg-t6-c7-b29-h2.svg",mime:"image/svg+xml",sha1:"1039d57275d12abe1ed3dc5e2472803de628acfd",driveId:null},{id:"svg-t6-c7-b29-h3",kind:"figure-svg",file:"svg-t6-c7-b29-h3.svg",mime:"image/svg+xml",sha1:"a06d32e3dd78a1eba9c359294ef6c3f7048b185c",driveId:null},{id:"svg-t6-c7-b29-h4",kind:"figure-svg",file:"svg-t6-c7-b29-h4.svg",mime:"image/svg+xml",sha1:"904a1ba42dfa88646616edba9e00841223efdf63",driveId:null},{id:"svg-t6-c7-b30-h1",kind:"figure-svg",file:"svg-t6-c7-b30-h1.svg",mime:"image/svg+xml",sha1:"29d13f52ed4062a52f52bf8d26df1bb7e286738f",driveId:null},{id:"svg-t6-c7-b30-h2",kind:"figure-svg",file:"svg-t6-c7-b30-h2.svg",mime:"image/svg+xml",sha1:"ef32e6eb4670a47542360a2b58f4aa34fcbeea7e",driveId:null},{id:"svg-t6-c7-b30-h3",kind:"figure-svg",file:"svg-t6-c7-b30-h3.svg",mime:"image/svg+xml",sha1:"b653552bc5f7590a5af91b52e78e057c4519abc7",driveId:null},{id:"svg-t6-c7-b31-h1",kind:"figure-svg",file:"svg-t6-c7-b31-h1.svg",mime:"image/svg+xml",sha1:"18e05cd95d462233fadb4591641567ad81ae7ac8",driveId:null},{id:"svg-t6-c7-b31-h2",kind:"figure-svg",file:"svg-t6-c7-b31-h2.svg",mime:"image/svg+xml",sha1:"b1838250a413e289d1a1a98794a65cd032487f88",driveId:null},{id:"svg-t6-c7-b31-h3",kind:"figure-svg",file:"svg-t6-c7-b31-h3.svg",mime:"image/svg+xml",sha1:"61eff98b5be48691b40d4868300d944017b7717e",driveId:null},{id:"svg-t6-c7-b31-h4",kind:"figure-svg",file:"svg-t6-c7-b31-h4.svg",mime:"image/svg+xml",sha1:"8c0a8c6b22e6bb3d434601b252d804cb8950b4f1",driveId:null},{id:"svg-t6-c7-b31-h5",kind:"figure-svg",file:"svg-t6-c7-b31-h5.svg",mime:"image/svg+xml",sha1:"db2e96a2966d5755188af989701261eacfb980f2",driveId:null},{id:"svg-t6-c7-b31-h6",kind:"figure-svg",file:"svg-t6-c7-b31-h6.svg",mime:"image/svg+xml",sha1:"fed2deff4e5559d052369bee4afb874a786bb6f0",driveId:null},{id:"svg-t6-c8-b32-h1",kind:"figure-svg",file:"svg-t6-c8-b32-h1.svg",mime:"image/svg+xml",sha1:"a03b38bbdd562be8d3339c11edb7b7d6e8492911",driveId:null},{id:"svg-t6-c8-b32-h2",kind:"figure-svg",file:"svg-t6-c8-b32-h2.svg",mime:"image/svg+xml",sha1:"3bc3f00115670d11937bad2c7087eaa3f299fce1",driveId:null},{id:"svg-t6-c8-b32-h3",kind:"figure-svg",file:"svg-t6-c8-b32-h3.svg",mime:"image/svg+xml",sha1:"fc4582bdb0429e1dc3164e3cf4c9e596d8fbb921",driveId:null},{id:"svg-t6-c8-b32-h4",kind:"figure-svg",file:"svg-t6-c8-b32-h4.svg",mime:"image/svg+xml",sha1:"2c80eec5673e18c13b52060218ba27e346a2f58f",driveId:null},{id:"svg-t6-c8-b32-h5",kind:"figure-svg",file:"svg-t6-c8-b32-h5.svg",mime:"image/svg+xml",sha1:"72c99e23c9ee7cae89429f639c787747bbdfb476",driveId:null},{id:"svg-t6-c8-b32-h6",kind:"figure-svg",file:"svg-t6-c8-b32-h6.svg",mime:"image/svg+xml",sha1:"0cc1e146d0d626ee5a12f0d6553b261c8d7ccf58",driveId:null},{id:"svg-t6-c8-b32-h7",kind:"figure-svg",file:"svg-t6-c8-b32-h7.svg",mime:"image/svg+xml",sha1:"549dc6717f612d085a4d24eac17281eb269fc796",driveId:null},{id:"svg-t6-c8-b32-h8",kind:"figure-svg",file:"svg-t6-c8-b32-h8.svg",mime:"image/svg+xml",sha1:"401a07d14f37e617c484628aad5b98a2777a1c73",driveId:null},{id:"svg-t6-c8-b32-h9",kind:"figure-svg",file:"svg-t6-c8-b32-h9.svg",mime:"image/svg+xml",sha1:"c701c02180d035b3ddf146079dc2cadb8ebb14a8",driveId:null},{id:"svg-t6-c8-b32-h10",kind:"figure-svg",file:"svg-t6-c8-b32-h10.svg",mime:"image/svg+xml",sha1:"5522f0ca29a8626a211517c18f652a516f901ec8",driveId:null},{id:"svg-t6-c8-b32-h11",kind:"figure-svg",file:"svg-t6-c8-b32-h11.svg",mime:"image/svg+xml",sha1:"0d377299d6091e104ae9179fe5697b5bc31bfa79",driveId:null},{id:"svg-t6-c8-b32-h12",kind:"figure-svg",file:"svg-t6-c8-b32-h12.svg",mime:"image/svg+xml",sha1:"5218df45c52c2fc7c5bedc77864eee7682b8bd36",driveId:null},{id:"svg-t6-c8-b33-h1",kind:"figure-svg",file:"svg-t6-c8-b33-h1.svg",mime:"image/svg+xml",sha1:"95e49902f7d9ead72deec9d167105476584cb522",driveId:null},{id:"svg-t6-c8-b33-h2",kind:"figure-svg",file:"svg-t6-c8-b33-h2.svg",mime:"image/svg+xml",sha1:"5966330516ea56c176fba8445f304b1b2ce9a105",driveId:null},{id:"svg-t6-c8-b33-h3",kind:"figure-svg",file:"svg-t6-c8-b33-h3.svg",mime:"image/svg+xml",sha1:"9cc26b311be3e16d8fdb95ec23d7989f4b3defac",driveId:null},{id:"svg-t6-c8-b33-h4",kind:"figure-svg",file:"svg-t6-c8-b33-h4.svg",mime:"image/svg+xml",sha1:"5db54a3c492c1b4f05113b2800d00dd2fbf071df",driveId:null},{id:"svg-t6-c8-b33-h5",kind:"figure-svg",file:"svg-t6-c8-b33-h5.svg",mime:"image/svg+xml",sha1:"6c8722e317dc2c8e95472c25e52b3cb7416c6f37",driveId:null},{id:"svg-t6-c8-b33-h6",kind:"figure-svg",file:"svg-t6-c8-b33-h6.svg",mime:"image/svg+xml",sha1:"7b10a9ae9ae9a169d02ee3def348ed84159f7d84",driveId:null},{id:"svg-t6-c8-b33-h7",kind:"figure-svg",file:"svg-t6-c8-b33-h7.svg",mime:"image/svg+xml",sha1:"767449213a4a8496c285afc34983e24cccf26750",driveId:null},{id:"svg-t6-c8-b33-h8",kind:"figure-svg",file:"svg-t6-c8-b33-h8.svg",mime:"image/svg+xml",sha1:"db7b306df7882b6c94f04ab072bbcf10e1bd793a",driveId:null},{id:"svg-t6-c8-b33-h9",kind:"figure-svg",file:"svg-t6-c8-b33-h9.svg",mime:"image/svg+xml",sha1:"8cf91508a7ab472b29b98530260fc29b2cd510ca",driveId:null},{id:"svg-t6-c8-b33-h10",kind:"figure-svg",file:"svg-t6-c8-b33-h10.svg",mime:"image/svg+xml",sha1:"313e30f7b39e12e087f68f6dd8b55ace0f15c1be",driveId:null},{id:"svg-t6-c8-b33-h11",kind:"figure-svg",file:"svg-t6-c8-b33-h11.svg",mime:"image/svg+xml",sha1:"9d34354ac1e4ccac56c1d6470219e4e90c3d114e",driveId:null},{id:"svg-t6-c8-b33-h12",kind:"figure-svg",file:"svg-t6-c8-b33-h12.svg",mime:"image/svg+xml",sha1:"97d9374f6cbe6777256aa79d248cfc5368da8994",driveId:null},{id:"svg-t6-c8-b34-h1",kind:"figure-svg",file:"svg-t6-c8-b34-h1.svg",mime:"image/svg+xml",sha1:"5117e13410fcd23b762531d1d7822fd6ada30f84",driveId:null},{id:"svg-t6-c8-b34-h2",kind:"figure-svg",file:"svg-t6-c8-b34-h2.svg",mime:"image/svg+xml",sha1:"53061e617002875e8900f35152fdbf4e31f3c484",driveId:null},{id:"svg-t6-c8-b34-h3",kind:"figure-svg",file:"svg-t6-c8-b34-h3.svg",mime:"image/svg+xml",sha1:"b4d77c850f96e211bf0eeaaf7f1559ae419cdf36",driveId:null},{id:"svg-t6-c8-b34-h4",kind:"figure-svg",file:"svg-t6-c8-b34-h4.svg",mime:"image/svg+xml",sha1:"1292515bc0dfde9f94ca2c9f2bee8ea1bde2d4e2",driveId:null},{id:"svg-t6-c8-b34-h5",kind:"figure-svg",file:"svg-t6-c8-b34-h5.svg",mime:"image/svg+xml",sha1:"5349cbd54542d98c8394546663ac6741bfd24aea",driveId:null},{id:"svg-t6-c8-b34-h6",kind:"figure-svg",file:"svg-t6-c8-b34-h6.svg",mime:"image/svg+xml",sha1:"3ccd57bd8c54cf9c008773a41cd5202d5a4015b2",driveId:null},{id:"svg-t6-c8-b34-h7",kind:"figure-svg",file:"svg-t6-c8-b34-h7.svg",mime:"image/svg+xml",sha1:"bb9cc95a42f48342b3e2a606d88176880698d94b",driveId:null},{id:"svg-t6-c8-b34-h8",kind:"figure-svg",file:"svg-t6-c8-b34-h8.svg",mime:"image/svg+xml",sha1:"e0bbe310e5a305ee085cd2352db77b4c16ed5f07",driveId:null},{id:"svg-t6-c8-b34-h9",kind:"figure-svg",file:"svg-t6-c8-b34-h9.svg",mime:"image/svg+xml",sha1:"028c43c79f4c9f7f19fa460168f9f17f8894565e",driveId:null},{id:"svg-t6-c8-b34-h10",kind:"figure-svg",file:"svg-t6-c8-b34-h10.svg",mime:"image/svg+xml",sha1:"92b4bcc8e81b4450fe1398df4663422d04ca7eaa",driveId:null},{id:"svg-t6-c8-b34-h11",kind:"figure-svg",file:"svg-t6-c8-b34-h11.svg",mime:"image/svg+xml",sha1:"dedd052053424a8c09fd498a57ebb9ead25454fa",driveId:null},{id:"svg-t6-c8-b34-h12",kind:"figure-svg",file:"svg-t6-c8-b34-h12.svg",mime:"image/svg+xml",sha1:"121d6ccf086b85edf52ceb733ec6d9db4d9c1fef",driveId:null},{id:"svg-t6-c8-b35-h1",kind:"figure-svg",file:"svg-t6-c8-b35-h1.svg",mime:"image/svg+xml",sha1:"6862f829f0686539e3610bd45b3c1b5104551282",driveId:null},{id:"svg-t6-c8-b35-h2",kind:"figure-svg",file:"svg-t6-c8-b35-h2.svg",mime:"image/svg+xml",sha1:"3e68f04d39d375ca5ecabb9827f6d678b229c7bc",driveId:null},{id:"svg-t6-c8-b35-h3",kind:"figure-svg",file:"svg-t6-c8-b35-h3.svg",mime:"image/svg+xml",sha1:"fe0136a8e26fbcceb8dd5fdfac7fccd2be98299a",driveId:null},{id:"svg-t6-c8-b35-h4",kind:"figure-svg",file:"svg-t6-c8-b35-h4.svg",mime:"image/svg+xml",sha1:"82bde72cd74467d0482042456c0c3acbf8abdc78",driveId:null},{id:"svg-t6-c8-b35-h5",kind:"figure-svg",file:"svg-t6-c8-b35-h5.svg",mime:"image/svg+xml",sha1:"221ebcc8e2eac6c38b11b235089b0dcdf89622aa",driveId:null},{id:"svg-t6-c8-b35-h6",kind:"figure-svg",file:"svg-t6-c8-b35-h6.svg",mime:"image/svg+xml",sha1:"fd5221a8af01ba16534b167a81a15fa482aa54f5",driveId:null},{id:"svg-t6-c8-b35-h7",kind:"figure-svg",file:"svg-t6-c8-b35-h7.svg",mime:"image/svg+xml",sha1:"ed4fdae7ad4c6222cdd2e59cae36167da628f232",driveId:null},{id:"svg-t6-c8-b35-h8",kind:"figure-svg",file:"svg-t6-c8-b35-h8.svg",mime:"image/svg+xml",sha1:"7b721ffb0f503a650f7d125ba63cacc81ce03366",driveId:null},{id:"svg-t6-c8-b35-h9",kind:"figure-svg",file:"svg-t6-c8-b35-h9.svg",mime:"image/svg+xml",sha1:"9e13e1a48777a528a2c1705f36d751dc6931b7df",driveId:null},{id:"svg-t6-c8-b35-h10",kind:"figure-svg",file:"svg-t6-c8-b35-h10.svg",mime:"image/svg+xml",sha1:"a4c9b96412f4de5eaa86ebf78e39a68198b49b32",driveId:null},{id:"svg-t6-c8-b35-h11",kind:"figure-svg",file:"svg-t6-c8-b35-h11.svg",mime:"image/svg+xml",sha1:"34f6ac423e162b525376a9cb41c820cd75fd4604",driveId:null},{id:"svg-t6-c8-b35-h12",kind:"figure-svg",file:"svg-t6-c8-b35-h12.svg",mime:"image/svg+xml",sha1:"90d786dcfe24b210d6c805bfb857edc09ff312f4",driveId:null},{id:"svg-t6-c8-b35-h13",kind:"figure-svg",file:"svg-t6-c8-b35-h13.svg",mime:"image/svg+xml",sha1:"98f1d1f72910a6ed59e6fb4d13a4576735e168c7",driveId:null},{id:"svg-t6-c8-b36-h1",kind:"figure-svg",file:"svg-t6-c8-b36-h1.svg",mime:"image/svg+xml",sha1:"f5767d046f0d166373b51128b95a7b8338374a1e",driveId:null},{id:"svg-t6-c8-b36-h2",kind:"figure-svg",file:"svg-t6-c8-b36-h2.svg",mime:"image/svg+xml",sha1:"5cc6eaa85461541fa4dabb9d6233f17cafdef58d",driveId:null},{id:"svg-t6-c8-b36-h3",kind:"figure-svg",file:"svg-t6-c8-b36-h3.svg",mime:"image/svg+xml",sha1:"b380a6a7f2f6f1e25f5307c3752dec4b71014810",driveId:null},{id:"svg-t6-c8-b36-h4",kind:"figure-svg",file:"svg-t6-c8-b36-h4.svg",mime:"image/svg+xml",sha1:"ca922080fc7c59df5de132cac7204ad39aacac8b",driveId:null},{id:"svg-t6-c8-b36-h5",kind:"figure-svg",file:"svg-t6-c8-b36-h5.svg",mime:"image/svg+xml",sha1:"aa29d4803dc7a3e285c88bb570be4348fa019f98",driveId:null},{id:"svg-t6-c8-b36-h6",kind:"figure-svg",file:"svg-t6-c8-b36-h6.svg",mime:"image/svg+xml",sha1:"1fee14c6b1676ad9cd641eced85b224d31a07303",driveId:null},{id:"svg-t6-c8-b36-h7",kind:"figure-svg",file:"svg-t6-c8-b36-h7.svg",mime:"image/svg+xml",sha1:"8c070274422b1d3afb142b9f47d76fe85fd65531",driveId:null},{id:"svg-t6-c8-b36-h8",kind:"figure-svg",file:"svg-t6-c8-b36-h8.svg",mime:"image/svg+xml",sha1:"09597b4cfe3ba9584228e5ac5f5bb9b8927f16df",driveId:null},{id:"svg-t6-c8-b36-h9",kind:"figure-svg",file:"svg-t6-c8-b36-h9.svg",mime:"image/svg+xml",sha1:"cfb9ad60dfb348a515763751454ff4ff10d8f31b",driveId:null},{id:"svg-t6-c8-b36-h10",kind:"figure-svg",file:"svg-t6-c8-b36-h10.svg",mime:"image/svg+xml",sha1:"940a736c773dac8909f852d8afd677debbeaced5",driveId:null},{id:"svg-t6-c8-b37-h1",kind:"figure-svg",file:"svg-t6-c8-b37-h1.svg",mime:"image/svg+xml",sha1:"1829f33dee33fb1e69c5b0d3abbaeabf85dcc9a7",driveId:null},{id:"svg-t6-c8-b37-h2",kind:"figure-svg",file:"svg-t6-c8-b37-h2.svg",mime:"image/svg+xml",sha1:"584e9336916fe1ab73f7e4455deeb50ad4ad18aa",driveId:null},{id:"svg-t6-c8-b37-h3",kind:"figure-svg",file:"svg-t6-c8-b37-h3.svg",mime:"image/svg+xml",sha1:"3743cb36635ceaade17b30051dd8bb245577c54e",driveId:null},{id:"svg-t6-c8-b37-h4",kind:"figure-svg",file:"svg-t6-c8-b37-h4.svg",mime:"image/svg+xml",sha1:"6a7e8b32e902791304bc9941ec53e7953428b432",driveId:null},{id:"svg-t6-c8-b37-h5",kind:"figure-svg",file:"svg-t6-c8-b37-h5.svg",mime:"image/svg+xml",sha1:"8953c93f94d04728523f5cf705304170d5c949b5",driveId:null},{id:"svg-t6-c8-b37-h6",kind:"figure-svg",file:"svg-t6-c8-b37-h6.svg",mime:"image/svg+xml",sha1:"322cf80416e3fcfd1b852e079973403bdfb60a11",driveId:null},{id:"svg-t6-c8-b37-h7",kind:"figure-svg",file:"svg-t6-c8-b37-h7.svg",mime:"image/svg+xml",sha1:"3d7d1a853db6ff044aac76e7bea8a1a5a41298bd",driveId:null},{id:"svg-t6-c8-b37-h8",kind:"figure-svg",file:"svg-t6-c8-b37-h8.svg",mime:"image/svg+xml",sha1:"48452050858b87b9784e3fc1b0acd835c779d1b1",driveId:null},{id:"svg-t6-c8-b37-h9",kind:"figure-svg",file:"svg-t6-c8-b37-h9.svg",mime:"image/svg+xml",sha1:"2929c7ad8a8d63511935b0b8cbf6a4c0f73a3b1e",driveId:null},{id:"svg-t6-c8-b37-h10",kind:"figure-svg",file:"svg-t6-c8-b37-h10.svg",mime:"image/svg+xml",sha1:"4b46b7869c8294ca2e9d6a0e98591d062eb393a0",driveId:null},{id:"thi-thu-hk1-2026-de-01-h1-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-01-h1-svg.svg",mime:"image/svg+xml",sha1:"daed38a8498a17d02131029b66d67625988c9f2b",driveId:null,source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-01-h2-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-01-h2-svg.svg",mime:"image/svg+xml",sha1:"2f718b9dfab31632ab7922885f9d51dea4ea343e",driveId:null,source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-01-h3-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-01-h3-svg.svg",mime:"image/svg+xml",sha1:"79b5ca9a4c07a6dc7ac0b0bd8c81bcb7e5916c07",driveId:null,source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-01-h4-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-01-h4-svg.svg",mime:"image/svg+xml",sha1:"53bc5e0a3b92800c01ca7c49805a1d59ceb4840d",driveId:null,source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-01-h5-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-01-h5-svg.svg",mime:"image/svg+xml",sha1:"f4016672071ac29f001b77b918cd0259ef026e62",driveId:null,source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-02-h1-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-02-h1-svg.svg",mime:"image/svg+xml",sha1:"4c754be6af9673de8ce4234df78b3cea6e23ae6d",driveId:null,source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-02-h2-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-02-h2-svg.svg",mime:"image/svg+xml",sha1:"4d41b320c6d52c55f8c2bd8adc0e439a89949a8d",driveId:null,source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-02-h3-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-02-h3-svg.svg",mime:"image/svg+xml",sha1:"8f9d8900e417397847f700569781666818bdc865",driveId:null,source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",inUse:!0},{id:"thi-thu-hk1-2026-de-02-h4-svg",kind:"figure-svg",file:"thi-thu-hk1-2026-de-02-h4-svg.svg",mime:"image/svg+xml",sha1:"457c0430e2f41dfa00eb83a00b1629de851ad6eb",driveId:null,source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",inUse:!0}],Cn={schema:pn,kind:vn,updatedAt:fn,updatedBy:kn,data:yn},wn=3,Tn="curriculum",In="2026-12-01T15:43:06+07:00",Mn="tmath-admin",Nn={subject:"toan",grade:6,book:"Kết nối tri thức với cuộc sống",semesters:[{id:"hk1",title:"Học kì I",chapterIds:["chuong-1","chuong-2","chuong-3","chuong-4","chuong-5"]},{id:"hk2",title:"Học kì II",chapterIds:["chuong-6","chuong-7","chuong-8","chuong-9"]}],chapters:[{id:"chuong-1",number:1,roman:"I",short:"Chương I",title:"Tập hợp các số tự nhiên",semesterId:"hk1",lessonIds:["t6-c1-b1","t6-c1-b2","t6-c1-b3","t6-c1-b4","t6-c1-b5","t6-c1-b6","t6-c1-b7","t6-c1-on-tap"]},{id:"chuong-2",number:2,roman:"II",short:"Chương II",title:"Tính chia hết trong tập hợp các số tự nhiên",semesterId:"hk1",lessonIds:["t6-c2-b8","t6-c2-b9","t6-c2-b10","t6-c2-b11","t6-c2-b12","t6-c2-on-tap"]},{id:"chuong-3",number:3,roman:"III",short:"Chương III",title:"Số nguyên",semesterId:"hk1",lessonIds:["t6-c3-b13","t6-c3-b14","t6-c3-b15","t6-c3-b16","t6-c3-b17","t6-c3-on-tap"]},{id:"chuong-4",number:4,roman:"IV",short:"Chương IV",title:"Một số hình phẳng trong thực tiễn",semesterId:"hk1",lessonIds:["t6-c4-b18","t6-c4-b19","t6-c4-b20"]},{id:"chuong-5",number:5,roman:"V",short:"Chương V",title:"Tính đối xứng của hình phẳng trong tự nhiên",semesterId:"hk1",lessonIds:["t6-c5-b21","t6-c5-b22","t6-c5-on-tap"]},{id:"chuong-6",number:6,roman:"VI",short:"Chương VI",title:"Phân số",semesterId:"hk2",lessonIds:["t6-c6-b23","t6-c6-b24","t6-c6-b25","t6-c6-b26","t6-c6-b27"]},{id:"chuong-7",number:7,roman:"VII",short:"Chương VII",title:"Số thập phân",semesterId:"hk2",lessonIds:["t6-c7-b28","t6-c7-b29","t6-c7-b30","t6-c7-b31"]},{id:"chuong-8",number:8,roman:"VIII",short:"Chương VIII",title:"Những hình hình học cơ bản",semesterId:"hk2",lessonIds:["t6-c8-b32","t6-c8-b33","t6-c8-b34","t6-c8-b35","t6-c8-b36","t6-c8-b37"]},{id:"chuong-9",number:9,roman:"IX",short:"Chương IX",title:"Dữ liệu và xác suất thực nghiệm",semesterId:"hk2",lessonIds:[]}],lessons:[{id:"t6-c1-b1",chapterId:"chuong-1",number:1,kind:"lesson",title:"Tập hợp",status:"published",version:1},{id:"t6-c1-b2",chapterId:"chuong-1",number:2,kind:"lesson",title:"Cách ghi số tự nhiên",status:"published",version:1},{id:"t6-c1-b3",chapterId:"chuong-1",number:3,kind:"lesson",title:"Thứ tự trong tập hợp các số tự nhiên",status:"published",version:1},{id:"t6-c1-b4",chapterId:"chuong-1",number:4,kind:"lesson",title:"Phép cộng và phép trừ số tự nhiên",status:"published",version:1},{id:"t6-c1-b5",chapterId:"chuong-1",number:5,kind:"lesson",title:"Phép nhân và phép chia số tự nhiên",status:"published",version:1},{id:"t6-c1-b6",chapterId:"chuong-1",number:6,kind:"lesson",title:"Lũy thừa với số mũ tự nhiên",status:"published",version:1},{id:"t6-c1-b7",chapterId:"chuong-1",number:7,kind:"lesson",title:"Thứ tự thực hiện các phép tính",status:"published",version:1},{id:"t6-c1-on-tap",chapterId:"chuong-1",number:7.5,kind:"review",title:"Ôn tập Chương I",status:"published",version:1},{id:"t6-c2-b8",chapterId:"chuong-2",number:8,kind:"lesson",title:"Quan hệ chia hết và tính chất",status:"published",version:1},{id:"t6-c2-b9",chapterId:"chuong-2",number:9,kind:"lesson",title:"Dấu hiệu chia hết cho 2, 5, 9 và 3",status:"published",version:1},{id:"t6-c2-b10",chapterId:"chuong-2",number:10,kind:"lesson",title:"Số nguyên tố và phân tích thừa số nguyên tố",status:"published",version:1},{id:"t6-c2-b11",chapterId:"chuong-2",number:11,kind:"lesson",title:"Ước chung. Ước chung lớn nhất",status:"published",version:1},{id:"t6-c2-b12",chapterId:"chuong-2",number:12,kind:"lesson",title:"Bội chung. Bội chung nhỏ nhất",status:"published",version:1},{id:"t6-c2-on-tap",chapterId:"chuong-2",number:12.5,kind:"review",title:"Ôn tập Chương II",status:"published",version:1},{id:"t6-c3-b13",chapterId:"chuong-3",number:13,kind:"lesson",title:"Tập hợp các số nguyên",status:"published",version:1},{id:"t6-c3-b14",chapterId:"chuong-3",number:14,kind:"lesson",title:"Phép cộng và phép trừ số nguyên",status:"published",version:1},{id:"t6-c3-b15",chapterId:"chuong-3",number:15,kind:"lesson",title:"Quy tắc dấu ngoặc",status:"published",version:1},{id:"t6-c3-b16",chapterId:"chuong-3",number:16,kind:"lesson",title:"Phép nhân số nguyên",status:"published",version:1},{id:"t6-c3-b17",chapterId:"chuong-3",number:17,kind:"lesson",title:"Phép chia hết. Ước và bội của một số nguyên",status:"published",version:1},{id:"t6-c3-on-tap",chapterId:"chuong-3",number:17.5,kind:"review",title:"Ôn tập Chương III",status:"published",version:1},{id:"t6-c4-b18",chapterId:"chuong-4",number:18,kind:"lesson",title:"Tam giác đều. Hình vuông. Hình lục giác đều",status:"published",version:1},{id:"t6-c4-b19",chapterId:"chuong-4",number:19,kind:"lesson",title:"Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân",status:"published",version:1},{id:"t6-c4-b20",chapterId:"chuong-4",number:20,kind:"lesson",title:"Chu vi và diện tích một số tứ giác đã học",status:"published",version:1},{id:"t6-c5-b21",chapterId:"chuong-5",number:21,kind:"lesson",title:"Hình có trục đối xứng",status:"published",version:1},{id:"t6-c5-b22",chapterId:"chuong-5",number:22,kind:"lesson",title:"Hình có tâm đối xứng",status:"published",version:1},{id:"t6-c5-on-tap",chapterId:"chuong-5",number:22.5,kind:"review",title:"Ôn tập Chương V",status:"published",version:1},{id:"t6-c6-b23",chapterId:"chuong-6",number:23,kind:"lesson",title:"Mở rộng phân số. Phân số bằng nhau",status:"published",version:1},{id:"t6-c6-b24",chapterId:"chuong-6",number:24,kind:"lesson",title:"So sánh phân số. Hỗn số dương",status:"published",version:1},{id:"t6-c6-b25",chapterId:"chuong-6",number:25,kind:"lesson",title:"Phép cộng và phép trừ phân số",status:"published",version:1},{id:"t6-c6-b26",chapterId:"chuong-6",number:26,kind:"lesson",title:"Phép nhân và phép chia phân số",status:"published",version:1},{id:"t6-c6-b27",chapterId:"chuong-6",number:27,kind:"lesson",title:"Hai bài toán về phân số",status:"published",version:1},{id:"t6-c7-b28",chapterId:"chuong-7",number:28,kind:"lesson",title:"Số thập phân",status:"published",version:1},{id:"t6-c7-b29",chapterId:"chuong-7",number:29,kind:"lesson",title:"Tính toán với số thập phân",status:"published",version:1},{id:"t6-c7-b30",chapterId:"chuong-7",number:30,kind:"lesson",title:"Làm tròn và ước lượng",status:"published",version:1},{id:"t6-c7-b31",chapterId:"chuong-7",number:31,kind:"lesson",title:"Một số bài toán về tỉ số và tỉ số phần trăm",status:"published",version:1},{id:"t6-c8-b32",chapterId:"chuong-8",number:32,kind:"lesson",title:"Điểm và đường thẳng",status:"published",version:1},{id:"t6-c8-b33",chapterId:"chuong-8",number:33,kind:"lesson",title:"Điểm nằm giữa hai điểm. Tia",status:"published",version:1},{id:"t6-c8-b34",chapterId:"chuong-8",number:34,kind:"lesson",title:"Đoạn thẳng. Độ dài đoạn thẳng",status:"published",version:1},{id:"t6-c8-b35",chapterId:"chuong-8",number:35,kind:"lesson",title:"Trung điểm của đoạn thẳng",status:"published",version:1},{id:"t6-c8-b36",chapterId:"chuong-8",number:36,kind:"lesson",title:"Góc",status:"published",version:1},{id:"t6-c8-b37",chapterId:"chuong-8",number:37,kind:"lesson",title:"Số đo góc",status:"published",version:1}]},zn={schema:wn,kind:Tn,updatedAt:In,updatedBy:Mn,data:Nn},Bn=3,An="figures",Dn="2026-12-02T08:42:36+00:00",Hn="tmath-admin",jn={tikzjax:{libraries:["arrows.meta","calc","angles","quotes","patterns","positioning"],preamble:`\\definecolor{mtxmau}{HTML}{2457D6}
\\definecolor{mtxmaunhat}{HTML}{EAF0FD}
\\definecolor{mtxaxis}{HTML}{2A3150}
\\definecolor{mtxmuted}{HTML}{586080}
\\definecolor{mtxcam}{HTML}{E8590C}
\\definecolor{mtxcamnhat}{HTML}{FFF0E6}
\\definecolor{mtxdo}{HTML}{D2382C}
\\definecolor{mtxdonhat}{HTML}{FDECEB}
\\definecolor{mtxluc}{HTML}{0B8A5F}
\\definecolor{mtxlucnhat}{HTML}{E3F4EC}
\\definecolor{mtxtim}{HTML}{7536D4}
\\definecolor{mtxtimnhat}{HTML}{F1EAFC}
\\tikzset{>={Stealth[length=2mm,width=1.5mm]}}`},items:[{id:"t6-c1-b1-h1",source:"Chương 1/T6-C1-B1.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\draw[mtxaxis, line width=0.8pt] (0,0) rectangle (7.2,4.4);
\\draw[mtxmau, line width=1.1pt] (3.7,2.2) circle (1.45);
\\node[font=\\footnotesize] at (3.7,3.85) {$C$};

\\fill[mtxmau] (3.1,2.75) circle (1.2pt);
\\node[font=\\footnotesize] at (3.1,2.45) {$2$};

\\fill[mtxmau] (4.25,2.55) circle (1.2pt);
\\node[font=\\footnotesize] at (4.25,2.25) {$4$};

\\fill[mtxmau] (3.7,1.55) circle (1.2pt);
\\node[font=\\footnotesize] at (3.7,1.25) {$6$};

\\fill[mtxmuted] (1.3,3.0) circle (1.2pt);
\\node[font=\\footnotesize] at (1.3,2.7) {$1$};

\\fill[mtxmuted] (5.95,1.1) circle (1.2pt);
\\node[font=\\footnotesize] at (5.95,0.8) {$3$};
\\end{tikzpicture}`,hash:"43c3069ff3",asset:null},{id:"t6-c1-b3-h1",source:"Chương 1/T6-C1-B3.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=1.1cm,y=1cm]
\\draw[mtxaxis,line width=1pt,-{Stealth[length=2.5mm]}]
(-0.3,0)--(9.1,0);

\\foreach \\x in {0,...,8}{
\\draw[mtxaxis,line width=0.8pt]
(\\x,0.1)--(\\x,-0.1);
\\node[below,font=\\footnotesize] at (\\x,-0.12) {$\\x$};
}

\\fill[mtxmau] (2,0) circle (2pt);
\\fill[mtxdo] (6,0) circle (2pt);

\\node[above,font=\\footnotesize,mtxmau]
at (2,0.16) {$A$};

\\node[above,font=\\footnotesize,mtxdo]
at (6,0.16) {$B$};

\\end{tikzpicture}`,hash:"30f6d0de84",asset:null},{id:"t6-c1-b3-h2",source:"Chương 1/T6-C1-B3.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=1.4cm,y=1cm]
\\draw[mtxaxis,-{Stealth[length=2mm]},line width=0.9pt]
(-0.4,0)--(4,0);

\\foreach \\x/\\n in {0/11,1/12,2/13,3/14}{
\\draw[mtxaxis] (\\x,0.1)--(\\x,-0.1);
\\node[below,font=\\footnotesize] at (\\x,-0.13) {$\\n$};
}

\\foreach \\x in {1,2,3}{
\\fill[mtxmau] (\\x,0) circle (1.7pt);
}
\\end{tikzpicture}`,hash:"bfbf2a961e",asset:null},{id:"t6-c1-b7-h1",source:"Chương 1/T6-C1-B7.tex",engine:"svg",tikz:`\\begin{tikzpicture}[
node distance=0.45cm,
every node/.style={font=\\footnotesize}
]

\\node[
draw=mtxmau,
fill=mtxmaunhat,
rounded corners=3pt,
minimum width=5.5cm,
minimum height=0.65cm,
align=center
] (A) {Lũy thừa};

\\node[
draw=mtxmau,
rounded corners=3pt,
minimum width=5.5cm,
minimum height=0.65cm,
align=center,
below=of A
] (B) {Nhân và chia (từ trái sang phải)};

\\node[
draw=mtxmau,
rounded corners=3pt,
minimum width=5.5cm,
minimum height=0.65cm,
align=center,
below=of B
] (C) {Cộng và trừ (từ trái sang phải)};

\\draw[mtxmau,-{Stealth[length=2mm]}]
(A.south)--(B.north);

\\draw[mtxmau,-{Stealth[length=2mm]}]
(B.south)--(C.north);

\\end{tikzpicture}`,hash:"8749421424",asset:"svg-t6-c1-b7-h1"},{id:"t6-c1-on-tap-h1",source:"Chương 1/T6-C1-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=1.15cm,y=1cm]
\\draw[mtxaxis,line width=1pt,-{Stealth[length=2.5mm]}]
(-0.3,0)--(8.2,0);
\\foreach \\x in {0,...,7}{
  \\draw[mtxaxis] (\\x,0.12)--(\\x,-0.12);
  \\node[below,font=\\footnotesize] at (\\x,-0.14) {$\\x$};
}
\\fill[mtxmau] (2,0) circle (1.8pt);
\\fill[mtxmau] (5,0) circle (1.8pt);
\\node[above,font=\\footnotesize] at (2,0.18) {$A$};
\\node[above,font=\\footnotesize] at (5,0.18) {$B$};
\\end{tikzpicture}`,hash:"05d97adcbc",asset:null},{id:"t6-c2-b10-h1",source:"Chương 2/T6-C2-B10.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[
level distance=0.95cm,
level 1/.style={sibling distance=3cm},
level 2/.style={sibling distance=1.45cm},
every node/.style={
  draw=mtxmau,
  rounded corners=2pt,
  inner sep=3pt,
  font=\\footnotesize
},
edge from parent/.style={
  draw=mtxmau,
  line width=0.8pt
}
]
\\node {$60$}
child {
  node {$6$}
  child {node[fill=mtxmaunhat] {$2$}}
  child {node[fill=mtxmaunhat] {$3$}}
}
child {
  node {$10$}
  child {node[fill=mtxmaunhat] {$2$}}
  child {node[fill=mtxmaunhat] {$5$}}
};
\\end{tikzpicture}`,hash:"e573b293ac",asset:null},{id:"t6-c2-b10-h2",source:"Chương 2/T6-C2-B10.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=1cm,y=0.58cm]
\\draw[mtxmau,line width=0.9pt]
(1.5,0.5)--(1.5,-4.5);

\\node[font=\\footnotesize] at (0.8,0) {$84$};
\\node[font=\\footnotesize] at (0.8,-1) {$42$};
\\node[font=\\footnotesize] at (0.8,-2) {$21$};
\\node[font=\\footnotesize] at (0.8,-3) {$7$};
\\node[font=\\footnotesize] at (0.8,-4) {$1$};

\\node[font=\\footnotesize] at (2.1,0) {$2$};
\\node[font=\\footnotesize] at (2.1,-1) {$2$};
\\node[font=\\footnotesize] at (2.1,-2) {$3$};
\\node[font=\\footnotesize] at (2.1,-3) {$7$};
\\end{tikzpicture}`,hash:"491508abde",asset:null},{id:"t6-c2-on-tap-h1",source:"Chương 2/T6-C2-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[
level distance=0.85cm,
level 1/.style={sibling distance=2.7cm},
level 2/.style={sibling distance=1.25cm},
every node/.style={font=\\footnotesize},
edge from parent/.style={draw=mtxmau,thick}
]
\\node[draw=mtxmau,rounded corners,inner sep=3pt] {$60$}
child {
node {$6$}
child {node[mtxmau] {$2$}}
child {node[mtxmau] {$3$}}
}
child {
node {$10$}
child {node[mtxmau] {$2$}}
child {node[mtxmau] {$5$}}
};
\\end{tikzpicture}`,hash:"dd2166ff7a",asset:null},{id:"t6-c3-b13-h1",source:"Chương 3/T6-C3-B13.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=1cm,y=1cm]
\\draw[mtxaxis,line width=0.9pt,<->,>=Stealth]
(-0.15,0)--(7.35,0);

\\foreach \\val [count=\\idx from 0] in {-4,-3,-2,-1,0,1,2,3,4}{
  \\pgfmathsetmacro{\\xx}{0.4+0.8*\\idx}
  \\draw[mtxaxis,line width=0.8pt]
  (\\xx,-0.09)--(\\xx,0.09);
  \\node[below,font=\\footnotesize] at (\\xx,-0.09) {$\\val$};
}

\\fill[mtxmau] (1.2,0) circle (1.7pt);
\\node[above,font=\\footnotesize] at (1.2,0.12) {$A$};

\\fill[mtxmau] (5.2,0) circle (1.7pt);
\\node[above,font=\\footnotesize] at (5.2,0.12) {$B$};
\\end{tikzpicture}`,hash:"40dfb110e5",asset:null},{id:"t6-c3-b14-h1",source:"Chương 3/T6-C3-B14.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=0.8cm,y=1cm]
\\draw[mtxaxis,line width=0.9pt,->,>=Stealth]
(-3.5,0)--(3.65,0);
\\foreach \\x in {-3,-2,-1,0,1,2,3}{
  \\draw[mtxaxis] (\\x,-0.09)--(\\x,0.09);
  \\node[below,font=\\footnotesize] at (\\x,-0.09) {$\\x$};
}
\\fill[mtxmau] (-3,0) circle (1.8pt);
\\fill[mtxmau] (3,0) circle (1.8pt);
\\draw[mtxmau,thick,<->,>=Stealth]
(-3,0.47) to[bend left=28] (3,0.47);
\\end{tikzpicture}`,hash:"c059eea67f",asset:null},{id:"t6-c3-on-tap-h1",source:"Chương 3/T6-C3-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[x=0.68cm,y=1cm]
\\draw[mtxaxis,line width=0.9pt,<->,>=Stealth]
(-4.7,0)--(4.7,0);
\\foreach \\x in {-4,-3,-2,-1,0,1,2,3,4}{
\\draw[mtxaxis] (\\x,-0.09)--(\\x,0.09);
\\node[below,font=\\footnotesize] at (\\x,-0.1) {$\\x$};
}
\\fill[mtxmau] (-3,0) circle (1.7pt);
\\fill[mtxmau] (2,0) circle (1.7pt);
\\node[above,font=\\footnotesize] at (-3,0.1) {$A$};
\\node[above,font=\\footnotesize] at (2,0.1) {$B$};
\\end{tikzpicture}`,hash:"644216df73",asset:null},{id:"t6-c4-b18-h1",source:"Chương 4/T6-C4-B18.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\coordinate (A) at (0,3.46);
\\coordinate (B) at (-2,0);
\\coordinate (C) at (2,0);

\\draw[mtxmau,line width=1.2pt] (A)--(B)--(C)--cycle;

\\foreach \\p/\\pos in {A/above,B/below left,C/below right}
{
\\fill[mtxmau] (\\p) circle (1.4pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\draw[mtxmau,line width=0.9pt]
($(A)!0.5!(B)+(-0.11,-0.06)$)--
($(A)!0.5!(B)+(0.11,0.06)$);

\\draw[mtxmau,line width=0.9pt]
($(A)!0.5!(C)+(-0.11,0.06)$)--
($(A)!0.5!(C)+(0.11,-0.06)$);

\\draw[mtxmau,line width=0.9pt]
(0,-0.12)--(0,0.12);

\\pic[draw=mtxcam,angle radius=5mm] {angle=B--A--C};
\\pic[draw=mtxcam,angle radius=5mm] {angle=C--B--A};
\\pic[draw=mtxcam,angle radius=5mm] {angle=A--C--B};

\\end{tikzpicture}`,hash:"da09082965",asset:null},{id:"t6-c4-b18-h2",source:"Chương 4/T6-C4-B18.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (0,3);
\\coordinate (B) at (3,3);
\\coordinate (C) at (3,0);
\\coordinate (D) at (0,0);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed] (A)--(C);
\\draw[mtxmuted,dashed] (B)--(D);

\\foreach \\p/\\pos in {A/above left,B/above right,C/below right,D/below left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\draw[mtxmau]
(0.25,3)--(0.25,2.75)--(0,2.75)
(2.75,3)--(2.75,2.75)--(3,2.75)
(3,0.25)--(2.75,0.25)--(2.75,0)
(0.25,0)--(0.25,0.25)--(0,0.25);

\\end{tikzpicture}`,hash:"ddcdbc91d0",asset:null},{id:"t6-c4-b18-h3",source:"Chương 4/T6-C4-B18.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]

\\foreach \\name/\\angle in
{A/90,B/30,C/-30,D/-90,E/-150,F/150}
{
\\coordinate (\\name) at (\\angle:2);
}

\\coordinate (O) at (0,0);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--(E)--(F)--cycle;

\\draw[mtxmuted,dashed]
(A)--(D)
(B)--(E)
(C)--(F);

\\foreach \\name in {A,B,C,D,E,F}
{
\\draw[mtxcam] (O)--(\\name);
\\fill[mtxmau] (\\name) circle (1.2pt);
}

\\fill[mtxmau] (O) circle (1.3pt);

\\node[above,font=\\footnotesize] at (A) {$A$};
\\node[right,font=\\footnotesize] at (B) {$B$};
\\node[right,font=\\footnotesize] at (C) {$C$};
\\node[below,font=\\footnotesize] at (D) {$D$};
\\node[left,font=\\footnotesize] at (E) {$E$};
\\node[left,font=\\footnotesize] at (F) {$F$};
\\node[below right,font=\\footnotesize] at (O) {$O$};

\\end{tikzpicture}`,hash:"e62092c813",asset:null},{id:"t6-c4-b19-h1",source:"Chương 4/T6-C4-B19.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\coordinate (A) at (0,2.6);
\\coordinate (B) at (4.6,2.6);
\\coordinate (C) at (4.6,0);
\\coordinate (D) at (0,0);
\\coordinate (O) at (2.3,1.3);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed]
(A)--(C) (B)--(D);

\\foreach \\p/\\pos in
{A/above left,B/above right,C/below right,D/below left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\fill[mtxmau] (O) circle (1.3pt);
\\node[above,font=\\footnotesize] at (O) {$O$};

\\draw[mtxmau]
(0.3,2.6)--(0.3,2.3)--(0,2.3)
(4.3,2.6)--(4.3,2.3)--(4.6,2.3)
(4.6,0.3)--(4.3,0.3)--(4.3,0)
(0.3,0)--(0.3,0.3)--(0,0.3);
\\end{tikzpicture}`,hash:"6e0a98ddc0",asset:null},{id:"t6-c4-b19-h2",source:"Chương 4/T6-C4-B19.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (0,2.2);
\\coordinate (B) at (2.6,0);
\\coordinate (C) at (0,-2.2);
\\coordinate (D) at (-2.6,0);
\\coordinate (O) at (0,0);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed]
(A)--(C) (B)--(D);

\\draw[mtxmau]
(0,0.25)--(0.25,0.25)--(0.25,0);

\\foreach \\p/\\pos in
{A/above,B/right,C/below,D/left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\fill[mtxmau] (O) circle (1.3pt);
\\node[below right,font=\\footnotesize] at (O) {$O$};
\\end{tikzpicture}`,hash:"c408a75b0d",asset:null},{id:"t6-c4-b19-h3",source:"Chương 4/T6-C4-B19.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (0,0);
\\coordinate (B) at (4.4,0);
\\coordinate (C) at (5.5,2.5);
\\coordinate (D) at (1.1,2.5);
\\coordinate (O) at (2.75,1.25);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed]
(A)--(C) (B)--(D);

\\foreach \\p/\\pos in
{A/below left,B/below right,C/above right,D/above left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\fill[mtxmau] (O) circle (1.3pt);
\\node[above,font=\\footnotesize] at (O) {$O$};
\\end{tikzpicture}`,hash:"b7247fcac7",asset:null},{id:"t6-c4-b19-h4",source:"Chương 4/T6-C4-B19.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (1.2,2.5);
\\coordinate (B) at (4.2,2.5);
\\coordinate (C) at (5.4,0);
\\coordinate (D) at (0,0);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed]
(A)--(C) (B)--(D);

\\foreach \\p/\\pos in
{A/above left,B/above right,C/below right,D/below left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\draw[mtxcam,line width=0.9pt]
(0.49,1.30)--(0.72,1.19)
(4.68,1.19)--(4.91,1.30);

\\end{tikzpicture}`,hash:"aca196a1a6",asset:null},{id:"t6-c4-b20-h1",source:"Chương 4/T6-C4-B20.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.72]
\\coordinate (A) at (0,0);
\\coordinate (B) at (3,0);
\\coordinate (C) at (3,3);
\\coordinate (D) at (0,3);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmau]
(0.28,0)--(0.28,0.28)--(0,0.28);

\\foreach \\p/\\pos in
{A/below left,B/below right,C/above right,D/above left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\node[below,font=\\footnotesize] at (1.5,0) {$a$};
\\node[right,font=\\footnotesize] at (3,1.5) {$a$};
\\end{tikzpicture}`,hash:"52c7a8686a",asset:null},{id:"t6-c4-b20-h2",source:"Chương 4/T6-C4-B20.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.72]
\\coordinate (A) at (0,0);
\\coordinate (B) at (4.5,0);
\\coordinate (C) at (4.5,2.5);
\\coordinate (D) at (0,2.5);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmau]
(0.28,0)--(0.28,0.28)--(0,0.28);

\\foreach \\p/\\pos in
{A/below left,B/below right,C/above right,D/above left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\node[below,font=\\footnotesize] at (2.25,0) {$a$};
\\node[right,font=\\footnotesize] at (4.5,1.25) {$b$};
\\end{tikzpicture}`,hash:"278932d3ed",asset:null},{id:"t6-c4-b20-h3",source:"Chương 4/T6-C4-B20.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.72]
\\coordinate (A) at (1,2.6);
\\coordinate (B) at (4,2.6);
\\coordinate (C) at (5,0);
\\coordinate (D) at (0,0);
\\coordinate (H) at (1,0);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed] (A)--(H);
\\draw[mtxaxis]
(1,0.27)--(1.27,0.27)--(1.27,0);

\\node[above,font=\\footnotesize] at (2.5,2.6) {$a$};
\\node[below,font=\\footnotesize] at (2.5,0) {$b$};
\\node[right,font=\\footnotesize] at (1,1.3) {$h$};

\\foreach \\p/\\pos in
{A/above left,B/above right,C/below right,D/below left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}
\\end{tikzpicture}`,hash:"ee06c7da51",asset:null},{id:"t6-c4-b20-h4",source:"Chương 4/T6-C4-B20.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.72]
\\coordinate (A) at (0,0);
\\coordinate (B) at (4.5,0);
\\coordinate (C) at (5.5,2.6);
\\coordinate (D) at (1,2.6);
\\coordinate (H) at (1,0);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed] (D)--(H);
\\draw[mtxaxis]
(1,0.27)--(1.27,0.27)--(1.27,0);

\\node[below,font=\\footnotesize] at (2.25,0) {$a$};
\\node[left,font=\\footnotesize] at (0.5,1.3) {$b$};
\\node[right,font=\\footnotesize] at (1,1.35) {$h$};

\\foreach \\p/\\pos in
{A/below left,B/below right,C/above right,D/above left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}
\\end{tikzpicture}`,hash:"ba294d3a45",asset:null},{id:"t6-c4-b20-h5",source:"Chương 4/T6-C4-B20.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.76]
\\coordinate (A) at (0,2.2);
\\coordinate (B) at (3,0);
\\coordinate (C) at (0,-2.2);
\\coordinate (D) at (-3,0);
\\coordinate (O) at (0,0);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\draw[mtxmuted,dashed] (A)--(C) (B)--(D);
\\draw[mtxaxis]
(0,0.28)--(0.28,0.28)--(0.28,0);

\\foreach \\p/\\pos in
{A/above,B/right,C/below,D/left}
{
\\fill[mtxmau] (\\p) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\p) {$\\p$};
}

\\node[above right,font=\\footnotesize] at (0.3,0.55) {$m$};
\\node[below,font=\\footnotesize] at (1.5,0) {$n$};
\\node[above right,font=\\footnotesize] at (1.55,1.25) {$a$};
\\end{tikzpicture}`,hash:"fd6e34a377",asset:null},{id:"t6-c4-b20-h6",source:"Chương 4/T6-C4-B20.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.65]
\\coordinate (A) at (0,0);
\\coordinate (B) at (10,0);
\\coordinate (C) at (10,6);
\\coordinate (D) at (0,6);

\\fill[mtxmaunhat] (A) rectangle (C);
\\draw[mtxmau,line width=1.3pt] (A) rectangle (C);

\\coordinate (E) at (5,4.5);
\\coordinate (F) at (7,3);
\\coordinate (G) at (5,1.5);
\\coordinate (H) at (3,3);

\\fill[mtxcamnhat] (E)--(F)--(G)--(H)--cycle;
\\draw[mtxcam,line width=1.2pt]
(E)--(F)--(G)--(H)--cycle;

\\draw[mtxmuted,dashed] (E)--(G) (H)--(F);

\\node[below,font=\\footnotesize] at (5,0) {$20$ m};
\\node[right,font=\\footnotesize] at (10,3) {$12$ m};
\\node[right,font=\\footnotesize] at (5,3.8) {$8$ m};
\\node[below,font=\\footnotesize] at (6,3) {$6$ m};
\\node[above,font=\\footnotesize] at (5,6) {Sân trường};
\\node[below,font=\\footnotesize] at (5,2.35) {Bồn hoa};
\\end{tikzpicture}`,hash:"2c327d2aba",asset:"svg-t6-c4-b20-h6"},{id:"t6-c4-b20-h7",source:"Chương 4/T6-C4-B20.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.64]
\\coordinate (A) at (0,0);
\\coordinate (B) at (7.5,0);
\\coordinate (C) at (7.5,3);
\\coordinate (D) at (0,3);

\\fill[mtxlucnhat] (A) rectangle (C);

\\draw[mtxmau,line width=1.3pt]
(0,0)--(3.15,0)
(3.65,0)--(7.5,0)--(7.5,3)--(0,3)--cycle;

\\draw[mtxcam,dashed,line width=1pt]
(3.15,0)--(3.65,0);

\\node[below,font=\\footnotesize] at (3.75,-0.55) {$30$ m};
\\node[right,font=\\footnotesize] at (7.5,1.5) {$12$ m};
\\node[below,font=\\footnotesize] at (3.4,0) {$2$ m};
\\node[above,font=\\footnotesize] at (3.75,3) {Khu vườn};
\\end{tikzpicture}`,hash:"346dfdb4f6",asset:"svg-t6-c4-b20-h7"},{id:"t6-c5-b21-h1",source:"Chương 5/T6-C5-B21.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.9]
\\fill[mtxmaunhat] (-1.55,-0.9) rectangle (0,0.9);
\\draw[mtxmau,line width=1.1pt]
(-1.55,-0.9) rectangle (1.55,0.9);
\\draw[mtxmau,dashed,line width=1.1pt]
(0,-1.3)--(0,1.3);
\\node[above,font=\\footnotesize,mtxmau] at (0,1.3) {$d$};
\\node[font=\\footnotesize] at (-0.8,0) {Phần 1};
\\node[font=\\footnotesize] at (0.8,0) {Phần 2};
\\end{tikzpicture}`,hash:"e62cabe564",asset:"svg-t6-c5-b21-h1"},{id:"t6-c5-b21-h2",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (-1.6,-0.85);
\\coordinate (B) at (1.6,-0.85);
\\coordinate (C) at (1.6,0.85);
\\coordinate (D) at (-1.6,0.85);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=1.1pt]
(A)--(C);
\\node[below left,font=\\footnotesize] at (A) {$A$};
\\node[below right,font=\\footnotesize] at (B) {$B$};
\\node[above right,font=\\footnotesize] at (C) {$C$};
\\node[above left,font=\\footnotesize] at (D) {$D$};
\\end{tikzpicture}`,hash:"acca507c03",asset:null},{id:"t6-c5-b21-h3",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\draw[mtxmau,line width=1.1pt]
(-1.8,-1)--(1.8,-1)--(1.8,1)--(-1.8,1)--cycle;
\\draw[mtxdo,dashed,line width=1pt]
(0,-1.3)--(0,1.3);
\\draw[mtxdo,dashed,line width=1pt]
(-2.1,0)--(2.1,0);
\\end{tikzpicture}`,hash:"a044ed0d76",asset:null},{id:"t6-c5-b21-h4",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\draw[mtxmau,line width=1.1pt]
(-1.2,-1.2) rectangle (1.2,1.2);
\\draw[mtxdo,dashed,line width=1pt]
(-1.45,0)--(1.45,0);
\\draw[mtxdo,dashed,line width=1pt]
(0,-1.45)--(0,1.45);
\\draw[mtxdo,dashed,line width=1pt]
(-1.2,-1.2)--(1.2,1.2);
\\draw[mtxdo,dashed,line width=1pt]
(-1.2,1.2)--(1.2,-1.2);
\\end{tikzpicture}`,hash:"5c3050cba0",asset:null},{id:"t6-c5-b21-h5",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (0,2.5);
\\coordinate (B) at (-1.45,0);
\\coordinate (C) at (1.45,0);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--cycle;
\\draw[mtxdo,dashed,line width=1pt]
(A)--($(B)!0.5!(C)$);
\\draw[mtxdo,dashed,line width=1pt]
(B)--($(A)!0.5!(C)$);
\\draw[mtxdo,dashed,line width=1pt]
(C)--($(A)!0.5!(B)$);
\\node[above,font=\\footnotesize] at (A) {$A$};
\\node[below left,font=\\footnotesize] at (B) {$B$};
\\node[below right,font=\\footnotesize] at (C) {$C$};
\\end{tikzpicture}`,hash:"631ac3a33f",asset:null},{id:"t6-c5-b21-h6",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\draw[mtxmau,line width=1.1pt]
(0:1.4)--(60:1.4)--(120:1.4)--
(180:1.4)--(240:1.4)--(300:1.4)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(0:1.4)--(180:1.4);
\\draw[mtxdo,dashed,line width=0.9pt]
(60:1.4)--(240:1.4);
\\draw[mtxdo,dashed,line width=0.9pt]
(120:1.4)--(300:1.4);
\\draw[mtxdo,dashed,line width=0.9pt]
(30:1.2124)--(210:1.2124);
\\draw[mtxdo,dashed,line width=0.9pt]
(90:1.2124)--(270:1.2124);
\\draw[mtxdo,dashed,line width=0.9pt]
(150:1.2124)--(330:1.2124);
\\end{tikzpicture}`,hash:"8ab02127f0",asset:null},{id:"t6-c5-b21-h7",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.88]
\\coordinate (A) at (0,1.35);
\\coordinate (B) at (1.75,0);
\\coordinate (C) at (0,-1.35);
\\coordinate (D) at (-1.75,0);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=1pt]
(A)--(C);
\\draw[mtxdo,dashed,line width=1pt]
(B)--(D);
\\end{tikzpicture}`,hash:"fb20037e90",asset:null},{id:"t6-c5-b21-h8",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\coordinate (A) at (-1.8,0);
\\coordinate (B) at (1.8,0);
\\coordinate (C) at (1.05,1.65);
\\coordinate (D) at (-1.05,1.65);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=1pt]
(0,-0.3)--(0,2);
\\end{tikzpicture}`,hash:"48e0589bd7",asset:null},{id:"t6-c5-b21-h9",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\coordinate (A) at (-1.65,-0.9);
\\coordinate (B) at (0.9,-0.9);
\\coordinate (C) at (1.65,0.9);
\\coordinate (D) at (-0.9,0.9);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\end{tikzpicture}`,hash:"5afc52fd51",asset:null},{id:"t6-c5-b21-h10",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\draw[mtxmau,line width=1.1pt]
(0,0) circle (1.35);
\\draw[mtxdo,dashed,line width=0.9pt]
(-1.35,0)--(1.35,0);
\\draw[mtxdo,dashed,line width=0.9pt]
(0,-1.35)--(0,1.35);
\\draw[mtxdo,dashed,line width=0.9pt]
(-0.955,-0.955)--(0.955,0.955);
\\draw[mtxdo,dashed,line width=0.9pt]
(-0.955,0.955)--(0.955,-0.955);
\\fill[mtxmau] (0,0) circle (1.5pt);
\\node[below right,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"518a5131ee",asset:null},{id:"t6-c5-b21-h11",source:"Chương 5/T6-C5-B21.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\coordinate (A) at (-2,0);
\\coordinate (B) at (2,0);
\\coordinate (M) at (0,0);
\\draw[mtxmau,line width=1.3pt] (A)--(B);
\\draw[mtxdo,dashed,line width=1pt]
(0,-0.85)--(0,1.05);
\\fill[mtxmau] (A) circle (1.5pt);
\\fill[mtxmau] (B) circle (1.5pt);
\\fill[mtxmau] (M) circle (1.5pt);
\\node[below,font=\\footnotesize] at (A) {$A$};
\\node[below,font=\\footnotesize] at (B) {$B$};
\\node[below right,font=\\footnotesize] at (M) {$M$};
\\node[above,font=\\footnotesize] at (0,1.05) {$d$};
\\draw[mtxaxis]
(0,0.16)--(0.16,0.16)--(0.16,0);
\\end{tikzpicture}`,hash:"0e3e425a40",asset:null},{id:"t6-c5-b22-h1",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\coordinate (A) at (-1.65,-0.8);
\\coordinate (B) at (0.8,-0.8);
\\coordinate (C) at (1.65,0.8);
\\coordinate (D) at (-0.8,0.8);
\\coordinate (O) at (0,0);
\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxmuted,dashed]
(A)--(C) (B)--(D);
\\fill[mtxmau] (O) circle (1.8pt);
\\node[below,font=\\footnotesize] at (O) {$O$};
\\node[below left,font=\\footnotesize] at (A) {$A$};
\\node[below right,font=\\footnotesize] at (B) {$B$};
\\node[above right,font=\\footnotesize] at (C) {$C$};
\\node[above left,font=\\footnotesize] at (D) {$D$};
\\end{tikzpicture}`,hash:"6fa1f85ea2",asset:null},{id:"t6-c5-b22-h2",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\coordinate (A) at (-2.1,0);
\\coordinate (B) at (2.1,0);
\\coordinate (O) at (0,0);
\\draw[mtxmau,line width=1.3pt] (A)--(B);
\\draw[mtxmuted,dashed]
(0,-0.75)--(0,0.9);
\\fill[mtxmau] (A) circle (1.8pt);
\\fill[mtxmau] (B) circle (1.8pt);
\\fill[mtxmau] (O) circle (1.8pt);
\\node[below,font=\\footnotesize] at (A) {$A$};
\\node[below,font=\\footnotesize] at (B) {$B$};
\\node[below right,font=\\footnotesize] at (O) {$O$};
\\draw[mtxmau,line width=0.8pt]
(-1.15,-0.12)--(-1.15,0.12);
\\draw[mtxmau,line width=0.8pt]
(1.15,-0.12)--(1.15,0.12);
\\end{tikzpicture}`,hash:"5780ad717d",asset:null},{id:"t6-c5-b22-h3",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.92]
\\fill[mtxmaunhat] (0,0) circle (1.45);
\\draw[mtxmau,line width=1.1pt]
(0,0) circle (1.45);
\\draw[mtxmuted,dashed]
(-1.45,0)--(1.45,0);
\\draw[mtxmuted,dashed]
(0,-1.45)--(0,1.45);
\\draw[mtxmuted,dashed]
(-1.025,-1.025)--(1.025,1.025);
\\fill[mtxmau] (0,0) circle (1.8pt);
\\node[below right,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"394b293d07",asset:null},{id:"t6-c5-b22-h4",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (-1.65,-0.85);
\\coordinate (B) at (0.85,-0.85);
\\coordinate (C) at (1.65,0.85);
\\coordinate (D) at (-0.85,0.85);
\\coordinate (O) at (0,0);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(A)--(C) (B)--(D);
\\fill[mtxmau] (O) circle (1.8pt);
\\node[below,font=\\footnotesize] at (O) {$O$};
\\end{tikzpicture}`,hash:"b2243ab1ed",asset:null},{id:"t6-c5-b22-h5",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (-1.65,-0.9);
\\coordinate (B) at (1.65,-0.9);
\\coordinate (C) at (1.65,0.9);
\\coordinate (D) at (-1.65,0.9);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(A)--(C) (B)--(D);
\\fill[mtxmau] (0,0) circle (1.8pt);
\\node[below,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"dcbfcd2021",asset:null},{id:"t6-c5-b22-h6",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\coordinate (A) at (0,1.35);
\\coordinate (B) at (1.8,0);
\\coordinate (C) at (0,-1.35);
\\coordinate (D) at (-1.8,0);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(A)--(C) (B)--(D);
\\fill[mtxmau] (0,0) circle (1.8pt);
\\node[below right,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"0329fa24ca",asset:null},{id:"t6-c5-b22-h7",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.88]
\\coordinate (A) at (-1.2,-1.2);
\\coordinate (B) at (1.2,-1.2);
\\coordinate (C) at (1.2,1.2);
\\coordinate (D) at (-1.2,1.2);
\\draw[mtxmau,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(A)--(C) (B)--(D);
\\fill[mtxmau] (0,0) circle (1.8pt);
\\node[below,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"2af21f7313",asset:null},{id:"t6-c5-b22-h8",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.9]
\\draw[mtxmau,line width=1.1pt]
(0:1.5)--(60:1.5)--(120:1.5)--
(180:1.5)--(240:1.5)--(300:1.5)--cycle;
\\draw[mtxdo,dashed,line width=0.9pt]
(0:1.5)--(180:1.5);
\\draw[mtxdo,dashed,line width=0.9pt]
(60:1.5)--(240:1.5);
\\draw[mtxdo,dashed,line width=0.9pt]
(120:1.5)--(300:1.5);
\\fill[mtxmau] (0,0) circle (1.8pt);
\\node[below right,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"f6b52d2df9",asset:null},{id:"t6-c5-b22-h9",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.73]
\\draw[mtxmau,line width=1.1pt]
(-1.4,0)--(1.4,0)--(0,2.425)--cycle;
\\end{tikzpicture}`,hash:"0d7c18d254",asset:null},{id:"t6-c5-b22-h10",source:"Chương 5/T6-C5-B22.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.73]
\\draw[mtxmau,line width=1.1pt]
(-1.8,0)--(1.8,0)--(1.05,1.55)--(-1.05,1.55)--cycle;
\\end{tikzpicture}`,hash:"5cd9e1ca6e",asset:null},{id:"t6-c5-on-tap-h1",source:"Chương 5/T6-C5-ÔT.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.85]
\\coordinate (A) at (-1.8,0);
\\coordinate (B) at (1.8,0);
\\coordinate (C) at (1,1.7);
\\coordinate (D) at (-1,1.7);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,thick] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxdo,dashed,thick] (0,-0.35)--(0,2.05);
\\node[mtxdo,right,font=\\footnotesize] at (0,1.95) {$d$};
\\node[font=\\footnotesize] at (0,-0.65) {Hình thang cân};
\\end{tikzpicture}`,hash:"13faee2911",asset:"svg-t6-c5-on-tap-h1"},{id:"t6-c5-on-tap-h2",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}
\\coordinate (A) at (-1.5,0);
\\coordinate (B) at (1.5,0);
\\coordinate (M) at (0,0);

\\draw[mtxmau,very thick] (A)--(B);
\\draw[mtxdo,dashed] (0,-0.65)--(0,0.85);
\\fill (A) circle (1.5pt);
\\fill (B) circle (1.5pt);
\\fill (M) circle (1.5pt);
\\node[below,font=\\footnotesize] at (A) {$A$};
\\node[below,font=\\footnotesize] at (B) {$B$};
\\node[below right,font=\\footnotesize] at (M) {$M$};
\\node[right,font=\\footnotesize] at (0,0.7) {$d$};
\\draw[mtxaxis] (0,0.2)--(0.2,0.2)--(0.2,0);
\\end{tikzpicture}`,hash:"01adb33681",asset:null},{id:"t6-c5-on-tap-h3",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\coordinate (A) at (-1.6,-0.7);
\\coordinate (B) at (1.2,-0.7);
\\coordinate (C) at (2,0.7);
\\coordinate (D) at (-0.8,0.7);
\\coordinate (O) at (0.2,0);

\\fill[mtxmaunhat] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmau,thick] (A)--(B)--(C)--(D)--cycle;
\\draw[mtxmuted,dashed] (A)--(C) (B)--(D);

\\foreach \\P/\\pos in {A/below left,B/below right,C/above right,D/above left}
{
\\fill (\\P) circle (1.3pt);
\\node[\\pos,font=\\footnotesize] at (\\P) {$\\P$};
}
\\fill[mtxdo] (O) circle (1.8pt);
\\node[above,font=\\footnotesize] at (O) {$O$};
\\end{tikzpicture}`,hash:"745c7bb029",asset:null},{id:"t6-c5-on-tap-h4",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.95]
\\foreach \\x/\\y in {0/1.05,1.05/0,0/-1.05,-1.05/0}
{
\\fill[mtxmaunhat] (\\x,\\y) circle (0.36);
\\draw[mtxmau,thick] (\\x,\\y) circle (0.36);
}
\\end{tikzpicture}`,hash:"021ad8f034",asset:null},{id:"t6-c5-on-tap-h5",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}
\\foreach \\x/\\y in {-1.25/0.7,1.25/0.7,-1.25/-0.7,1.25/-0.7}
{
\\fill[mtxmaunhat] (\\x,\\y) circle (0.3);
\\draw[mtxmau,thick] (\\x,\\y) circle (0.3);
}
\\fill[mtxdo] (0,0) circle (1.8pt);
\\node[below right,font=\\footnotesize] at (0,0) {$O$};
\\end{tikzpicture}`,hash:"fc8f9ad21f",asset:null},{id:"t6-c5-on-tap-h6",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\fill[mtxmaunhat]
(0,0)--(2,0)--(2,1)--(1,1)--(1,2)--(0,2)--cycle;

\\draw[mtxmau,thick]
(0,0)--(2,0)--(2,1)--(1,1)--(1,2)--(0,2)--cycle;

\\draw[mtxmuted] (1,0)--(1,1);
\\draw[mtxmuted] (0,1)--(1,1);
\\end{tikzpicture}`,hash:"e60990e633",asset:null},{id:"t6-c5-on-tap-h7",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\fill[mtxmaunhat]
(0,0)--(2,0)--(2,1)--(1,1)--(1,2)--(0,2)--cycle;
\\draw[mtxmau,thick]
(0,0)--(2,0)--(2,1)--(1,1)--(1,2)--(0,2)--cycle;
\\draw[mtxmuted] (1,0)--(1,1) (0,1)--(1,1);
\\draw[mtxdo,dashed,thick] (-0.3,-0.3)--(1.55,1.55);
\\node[above right,font=\\footnotesize] at (1.35,1.35) {$d$};
\\end{tikzpicture}`,hash:"d38e27db8f",asset:null},{id:"t6-c5-on-tap-h8",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.85]
\\fill[mtxmaunhat] (-1,-1) rectangle (1,1);
\\draw[mtxmau,thick] (-1,-1) rectangle (1,1);
\\draw[mtxdo,dashed] (-1.35,0)--(1.35,0);
\\draw[mtxdo,dashed] (0,-1.35)--(0,1.35);
\\draw[mtxdo,dashed] (-1.25,-1.25)--(1.25,1.25);
\\draw[mtxdo,dashed] (-1.25,1.25)--(1.25,-1.25);
\\end{tikzpicture}`,hash:"42578c2e6c",asset:null},{id:"t6-c5-on-tap-h9",source:"Chương 5/T6-C5-ÔT.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}
\\coordinate (A) at (-1.25,0);
\\coordinate (B) at (1.25,0);
\\coordinate (O) at (0,0);

\\fill[mtxmaunhat] (A) circle (0.52);
\\fill[mtxmaunhat] (B) circle (0.52);
\\draw[mtxmau,thick] (A) circle (0.52);
\\draw[mtxmau,thick] (B) circle (0.52);

\\draw[mtxmuted,dashed] (A)--(B);
\\fill (A) circle (1.5pt);
\\fill (B) circle (1.5pt);
\\fill[mtxdo] (O) circle (1.6pt);

\\node[below,font=\\footnotesize] at (A) {$A$};
\\node[below,font=\\footnotesize] at (B) {$B$};
\\node[below,font=\\footnotesize] at (O) {$O$};
\\end{tikzpicture}`,hash:"e16b04e5b3",asset:null},{id:"kttx-2-a-h1",source:"KTTX/T6-KTTX LẦN 2.A.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}
\\coordinate (A) at (0,0);
\\coordinate (B) at (6,0);
\\coordinate (C) at (6,3.5);
\\coordinate (D) at (0,3.5);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\node[below,font=\\footnotesize] at (3,0) {$9\\text{ cm}$};
\\node[right,font=\\footnotesize] at (6,1.75) {$5\\text{ cm}$};
\\end{tikzpicture}`,hash:"e6d2fe26b0",asset:null},{id:"kttx-2-b-h1",source:"KTTX/T6-KTTX LẦN 2.B.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}
\\coordinate (A) at (0,0);
\\coordinate (B) at (6,0);
\\coordinate (C) at (6,3.5);
\\coordinate (D) at (0,3.5);

\\draw[mtxmau,line width=1.2pt]
(A)--(B)--(C)--(D)--cycle;

\\node[below,font=\\footnotesize] at (3,0) {$9\\text{ cm}$};
\\node[right,font=\\footnotesize] at (6,1.75) {$5\\text{ cm}$};
\\end{tikzpicture}`,hash:"e6d2fe26b0",asset:null},{id:"gk1-a-h1",source:"KTĐK/T6-KTGK1- A.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.72]

\\draw[mtxaxis,line width=1pt]
(0,0)--(1.8,0)--(1.8,1.1)--(0,1.1)--cycle;
\\node[font=\\footnotesize] at (0.9,-0.45) {Hình A};


\\draw[mtxaxis,line width=1pt]
(3,0)--(5.4,0)--(5,1.1)--(3.4,1.1)--cycle;
\\node[font=\\footnotesize] at (4.2,-0.45) {Hình B};


\\draw[mtxaxis,line width=1pt]
(7,0.55)--(8,1.45)--(9,0.55)--(8,-0.35)--cycle;
\\node[font=\\footnotesize] at (8,-0.75) {Hình C};


\\draw[mtxaxis,line width=1pt]
(10.5,0)--(12.5,0)--(13.1,1.1)--(11.1,1.1)--cycle;
\\node[font=\\footnotesize] at (11.8,-0.45) {Hình D};
\\end{tikzpicture}`,hash:"7d22ca139b",asset:"svg-gk1-a-h1"},{id:"gk1-a-h2",source:"KTĐK/T6-KTGK1- A.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.8]
\\coordinate (A) at (0,2.5);
\\coordinate (B) at (4,2.5);
\\coordinate (C) at (4,0);
\\coordinate (D) at (0,0);

\\draw[mtxaxis,line width=1.1pt]
(A)--(B)--(C)--(D)--cycle;

\\node[above left,font=\\footnotesize] at (A) {$A$};
\\node[above right,font=\\footnotesize] at (B) {$B$};
\\node[below right,font=\\footnotesize] at (C) {$C$};
\\node[below left,font=\\footnotesize] at (D) {$D$};

\\node[above,font=\\footnotesize] at (2,2.5) {$8$ cm};
\\node[right,font=\\footnotesize] at (4,1.25) {$5$ cm};

\\draw[mtxaxis]
(0,2.2)--(0.3,2.2)--(0.3,2.5);
\\end{tikzpicture}`,hash:"4f95944701",asset:null},{id:"gk1-b-h1",source:"KTĐK/T6-KTGK1.B.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.7]

\\draw[mtxaxis,line width=1pt]
(1,1.7)--(0,0)--(2,0)--cycle;
\\node[font=\\footnotesize] at (1,-0.5) {Hình A};


\\draw[mtxaxis,line width=1pt]
(3.2,0)--(5.5,0)--(5.5,1.5)--(3.2,1.5)--cycle;
\\node[font=\\footnotesize] at (4.35,-0.5) {Hình B};


\\foreach \\i in {0,...,5}{
\\coordinate (P\\i) at ({8+1.15*cos(60*\\i+30)},{0.85+1.15*sin(60*\\i+30)});
}
\\draw[mtxaxis,line width=1pt]
(P0)--(P1)--(P2)--(P3)--(P4)--(P5)--cycle;
\\node[font=\\footnotesize] at (8,-0.7) {Hình C};


\\draw[mtxaxis,line width=1pt]
(11,0.85)--(12.1,1.7)--(13.2,0.85)--(12.1,0)--cycle;
\\node[font=\\footnotesize] at (12.1,-0.5) {Hình D};
\\end{tikzpicture}`,hash:"1178fcde1d",asset:"svg-gk1-b-h1"},{id:"gk1-b-h2",source:"KTĐK/T6-KTGK1.B.tex",engine:"tikzjax",tikz:`\\begin{tikzpicture}[scale=0.8]
\\coordinate (M) at (0,3);
\\coordinate (N) at (3,3);
\\coordinate (P) at (3,0);
\\coordinate (Q) at (0,0);

\\draw[mtxaxis,line width=1.1pt]
(M)--(N)--(P)--(Q)--cycle;

\\node[above left,font=\\footnotesize] at (M) {$M$};
\\node[above right,font=\\footnotesize] at (N) {$N$};
\\node[below right,font=\\footnotesize] at (P) {$P$};
\\node[below left,font=\\footnotesize] at (Q) {$Q$};

\\node[above,font=\\footnotesize] at (1.5,3) {$7$ cm};

\\draw[mtxaxis]
(0,2.7)--(0.3,2.7)--(0.3,3);
\\end{tikzpicture}`,hash:"345db4e57b",asset:null},{id:"gk1-b-h3",source:"KTĐK/T6-KTGK1.B.tex",engine:"svg",tikz:`\\begin{tikzpicture}[scale=0.16]
\\fill[mtxmaunhat] (0,0) rectangle (30,18);
\\draw[mtxaxis,line width=1.1pt]
(0,0) rectangle (30,18);

\\fill[mtxlucnhat] (2,2) rectangle (28,16);
\\draw[mtxmau,line width=1.1pt]
(2,2) rectangle (28,16);

\\node[font=\\footnotesize] at (15,9) {Đất trồng cây};
\\node[font=\\footnotesize] at (15,1) {Lối đi};

\\node[above,font=\\footnotesize] at (15,18) {$30$ m};
\\node[right,font=\\footnotesize] at (30,9) {$18$ m};

\\draw[mtxaxis,<->] (0,12)--(2,12);
\\node[above,font=\\footnotesize] at (1,12) {$2$ m};

\\draw[mtxaxis,<->] (22,16)--(22,18);
\\node[right,font=\\footnotesize] at (22,17) {$2$ m};
\\end{tikzpicture}`,hash:"a0e559929e",asset:"svg-gk1-b-h3"},{id:"t6-c6-b23-h1",source:"content-sources/chuong-6/T6-C6-B23.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[font=\\normalsize,mtxmau] (P) at (0,0)
      {$\\dfrac{-3}{5}$};
    \\node[mtxaxis,anchor=west] (A) at (1.3,0.45)
      {Tử số};
    \\node[mtxaxis,anchor=west] (B) at (1.3,-0.45)
      {Mẫu số};
    \\draw[-{Stealth},mtxmau,thick]
      (A.west)--(0.35,0.25);
    \\draw[-{Stealth},mtxmau,thick]
      (B.west)--(0.2,-0.25);
  \\end{tikzpicture}`,hash:"ba23d9b435",asset:"svg-t6-c6-b23-h1"},{id:"t6-c6-b23-h2",source:"content-sources/chuong-6/T6-C6-B23.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (1.8,1);
    \\draw[mtxaxis,thick] (0,0) rectangle (3,1);
    \\foreach \\x in {0.6,1.2,1.8,2.4}{
      \\draw[mtxaxis] (\\x,0)--(\\x,1);
    }
    \\node[mtxaxis] at (1.5,-0.35)
      {$\\dfrac{3}{5}$};
  \\end{tikzpicture}`,hash:"c74d934ddf",asset:"svg-t6-c6-b23-h2"},{id:"t6-c6-b23-h3",source:"content-sources/chuong-6/T6-C6-B23.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[mtxaxis] at (-0.25,0.8) {$a$};
    \\node[mtxaxis] at (-0.25,-0.8) {$b$};
    \\node[mtxaxis] at (1.75,0.8) {$c$};
    \\node[mtxaxis] at (1.75,-0.8) {$d$};
    \\draw[mtxaxis,thick] (-0.5,0)--(0,0);
    \\draw[mtxaxis,thick] (1.5,0)--(2,0);
    \\node[mtxaxis] at (0.75,0) {$=$};
    \\draw[-{Stealth},mtxmau,thick]
      (0,0.65)--(1.5,-0.65);
    \\draw[-{Stealth},mtxcam,thick]
      (0,-0.65)--(1.5,0.65);
    \\node[mtxmau] at (0.75,-1.35)
      {$a\\cdot d=b\\cdot c$};
  \\end{tikzpicture}`,hash:"c9cfbb1b78",asset:"svg-t6-c6-b23-h3"},{id:"t6-c6-b24-h1",source:"content-sources/chuong-6/T6-C6-B24.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,1.25) rectangle (1.2,1.9);
    \\fill[mtxmau] (0,0) rectangle (2.4,0.65);

    \\draw[mtxaxis,thick] (0,1.25) rectangle (3,1.9);
    \\draw[mtxaxis,thick] (0,0) rectangle (3,0.65);

    \\foreach \\x in {0.6,1.2,1.8,2.4}{
      \\draw[mtxaxis] (\\x,1.25)--(\\x,1.9);
      \\draw[mtxaxis] (\\x,0)--(\\x,0.65);
    }

    \\node[mtxaxis,anchor=west] at (3.15,1.575)
      {$\\dfrac{2}{5}$};
    \\node[mtxaxis,anchor=west] at (3.15,0.325)
      {$\\dfrac{4}{5}$};
  \\end{tikzpicture}`,hash:"fbac44bac6",asset:"svg-t6-c6-b24-h1"},{id:"t6-c6-b24-h2",source:"content-sources/chuong-6/T6-C6-B24.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\foreach \\x in {0,1.5}{
      \\fill[mtxmau] (\\x,0) rectangle ++(1.2,0.9);
      \\draw[mtxaxis,thick] (\\x,0) rectangle ++(1.2,0.9);
      \\foreach \\i in {0.3,0.6,0.9}{
        \\draw[mtxaxis] ({\\x+\\i},0)--({\\x+\\i},0.9);
      }
    }

    \\fill[mtxmau] (3,0) rectangle (3.9,0.9);
    \\draw[mtxaxis,thick] (3,0) rectangle (4.2,0.9);

    \\foreach \\x in {3.3,3.6,3.9}{
      \\draw[mtxaxis] (\\x,0)--(\\x,0.9);
    }

    \\node[mtxaxis] at (0.6,-0.3) {$1$};
    \\node[mtxaxis] at (2.1,-0.3) {$1$};
    \\node[mtxaxis] at (3.6,-0.3) {$\\dfrac{3}{4}$};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,1.05)--(2.7,1.05)
      node[midway,above=6pt] {Phần nguyên};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (3,1.05)--(4.2,1.05)
      node[midway,above=6pt] {Phần phân số};

    \\node[mtxmau] at (2.1,-1.05)
      {$2\\dfrac{3}{4}=\\dfrac{11}{4}$};
  \\end{tikzpicture}`,hash:"1670e45229",asset:"svg-t6-c6-b24-h2"},{id:"t6-c6-b25-h1",source:"content-sources/chuong-6/T6-C6-B25.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,1.8) rectangle (1.2,2.35);
    \\fill[mtxcam] (0,0.9) rectangle (1.8,1.45);

    \\fill[mtxmau] (0,0) rectangle (1.2,0.55);
    \\fill[mtxcam] (1.2,0) rectangle (3,0.55);

    \\foreach \\y in {0,0.9,1.8}{
      \\draw[mtxaxis,thick] (0,\\y)
        rectangle (3,{\\y+0.55});
      \\foreach \\x in {0.6,1.2,1.8,2.4}{
        \\draw[mtxaxis] (\\x,\\y)--(\\x,{\\y+0.55});
      }
    }

    \\node[mtxaxis,anchor=west] at (3.15,2.075)
      {$\\dfrac{2}{5}$};
    \\node[mtxaxis,anchor=west] at (3.15,1.175)
      {$\\dfrac{3}{5}$};
    \\node[mtxaxis,anchor=west] at (3.15,0.275)
      {$\\dfrac{5}{5}$};

    \\node[mtxaxis] at (-0.25,1.175) {$+$};
    \\node[mtxaxis] at (-0.25,0.275) {$=$};
  \\end{tikzpicture}`,hash:"15bb5ebbc3",asset:"svg-t6-c6-b25-h1"},{id:"t6-c6-b25-h2",source:"content-sources/chuong-6/T6-C6-B25.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[-{Stealth},mtxaxis,thick]
      (-2.3,0)--(2.5,0);

    \\foreach \\x in {-1.8,-1.2,-0.6,0,0.6,1.2,1.8}{
      \\draw[mtxaxis] (\\x,-0.09)--(\\x,0.09);
    }

    \\node[below] at (-1.8,-0.1) {$-1$};
    \\node[below] at (0,-0.1) {$0$};
    \\node[below] at (1.8,-0.1) {$1$};

    \\fill[mtxmau] (-1.2,0) circle (2pt);
    \\fill[mtxmau] (1.2,0) circle (2pt);

    \\node[mtxmau,below] at (-1.2,-0.1)
      {$-\\dfrac{2}{3}$};
    \\node[mtxmau,below] at (1.2,-0.1)
      {$\\dfrac{2}{3}$};

    \\draw[mtxmuted,dashed] (-1.2,0)--(-1.2,0.55);
    \\draw[mtxmuted,dashed] (1.2,0)--(1.2,0.55);

    \\draw[{Stealth}-{Stealth},mtxmau]
      (-1.2,0.55)--(0,0.55);
    \\draw[{Stealth}-{Stealth},mtxmau]
      (0,0.55)--(1.2,0.55);

    \\node[mtxaxis] at (0,0.95)
      {Cách đều điểm $0$};
  \\end{tikzpicture}`,hash:"a500d40b0a",asset:"svg-t6-c6-b25-h2"},{id:"t6-c6-b25-h3",source:"content-sources/chuong-6/T6-C6-B25.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (1.2,0.6);
    \\fill[mtxcam] (1.2,0) rectangle (2.8,0.6);
    \\fill[mtxmaunhat] (2.8,0) rectangle (4.8,0.6);

    \\draw[mtxaxis,thick] (0,0) rectangle (4.8,0.6);

    \\foreach \\i in {1,...,11}{
      \\draw[mtxaxis] ({0.4*\\i},0)--({0.4*\\i},0.6);
    }

    \\node[mtxaxis] at (0.6,0.95)
      {$\\dfrac{3}{12}$};
    \\node[mtxaxis] at (2,0.95)
      {$\\dfrac{4}{12}$};
    \\node[mtxaxis] at (3.8,0.95)
      {$\\dfrac{5}{12}$};

    \\node[mtxaxis] at (0.6,-0.3) {Ngày 1};
    \\node[mtxaxis] at (2,-0.3) {Ngày 2};
    \\node[mtxaxis] at (3.8,-0.3) {Còn lại};
  \\end{tikzpicture}`,hash:"7eee668d06",asset:"svg-t6-c6-b25-h3"},{id:"t6-c6-b26-h1",source:"content-sources/chuong-6/T6-C6-B26.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat] (0,0) rectangle (2,3);
    \\fill[mtxcamnhat] (0,1.5) rectangle (3,3);
    \\fill[mtxmau] (0,1.5) rectangle (2,3);

    \\draw[mtxaxis,thick] (0,0) rectangle (3,3);

    \\foreach \\x in {1,2}{
      \\draw[mtxaxis] (\\x,0)--(\\x,3);
    }

    \\draw[mtxaxis] (0,1.5)--(3,1.5);

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,3.15)--(2,3.15)
      node[midway,above=5pt] {$\\dfrac{2}{3}$};

    \\draw[mtxcam,decorate,
      decoration={brace,amplitude=4pt}]
      (3.15,3)--(3.15,1.5)
      node[midway,right=5pt] {$\\dfrac{1}{2}$};

    \\node[mtxaxis] at (1.5,-0.45)
      {$\\dfrac{2}{3}\\cdot\\dfrac{1}{2}
      =\\dfrac{2}{6}=\\dfrac{1}{3}$};
  \\end{tikzpicture}`,hash:"4d7543c5ab",asset:"svg-t6-c6-b26-h1"},{id:"t6-c6-b26-h2",source:"content-sources/chuong-6/T6-C6-B26.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[mtxmau] at (0,1.2) {$a$};
    \\node[mtxmau] at (0,0) {$b$};
    \\draw[mtxaxis,thick] (-0.3,0.6)--(0.3,0.6);

    \\node[mtxcam] at (3,1.2) {$b$};
    \\node[mtxcam] at (3,0) {$a$};
    \\draw[mtxaxis,thick] (2.7,0.6)--(3.3,0.6);

    \\draw[-{Stealth},mtxmau,thick]
      (0.3,1.2)--(2.65,0);

    \\draw[-{Stealth},mtxcam,thick]
      (0.3,0)--(2.65,1.2);

    \\node[mtxaxis] at (1.5,-0.6)
      {Đổi chỗ tử và mẫu};
  \\end{tikzpicture}`,hash:"8acd1ce33b",asset:"svg-t6-c6-b26-h2"},{id:"t6-c6-b26-h3",source:"content-sources/chuong-6/T6-C6-B26.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,scale=0.85]
    \\fill[mtxmaunhat] (0,0) rectangle (3.75,2);
    \\draw[mtxmau,thick] (0,0) rectangle (3.75,2);

    \\foreach \\x in {0.75,1.5,2.25,3}{
      \\draw[mtxmuted,dashed] (\\x,0)--(\\x,2);
    }

    \\draw[mtxmuted,dashed] (0,1)--(3.75,1);

    \\node[below,mtxaxis] at (1.875,0)
      {$\\dfrac{5}{4}$ m};

    \\node[right,mtxaxis] at (3.75,1)
      {$\\dfrac{2}{3}$ m};

    \\node[mtxmau] at (1.875,1) {$S=?$};
  \\end{tikzpicture}`,hash:"113ac22e3d",asset:"svg-t6-c6-b26-h3"},{id:"t6-c6-b26-h4",source:"content-sources/chuong-6/T6-C6-B26.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\foreach \\i in {0,...,5}{
      \\fill[mtxmaunhat]
        ({0.65*\\i},0)
        rectangle ({0.65*(\\i+1)},0.5);

      \\draw[mtxmau,thick]
        ({0.65*\\i},0)
        rectangle ({0.65*(\\i+1)},0.5);
    }

    \\draw[mtxaxis,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(3.9,0.65)
      node[midway,above=5pt] {$\\dfrac{3}{2}$ m};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=3pt}]
      (0, -0.12)--(0.65,-0.12)
      node[midway,below=4pt] {$\\dfrac{1}{4}$ m};
  \\end{tikzpicture}`,hash:"9bb71e9f9a",asset:"svg-t6-c6-b26-h4"},{id:"t6-c6-b27-h1",source:"content-sources/chuong-6/T6-C6-B27.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (3,0.75);
    \\fill[mtxmaunhat] (3,0) rectangle (5,0.75);

    \\draw[mtxaxis,thick] (0,0) rectangle (5,0.75);

    \\foreach \\x in {1,2,3,4}{
      \\draw[mtxaxis] (\\x,0)--(\\x,0.75);
    }

    \\foreach \\x in {0.5,1.5,2.5,3.5,4.5}{
      \\node[mtxaxis] at (\\x,0.375) {$8$};
    }

    \\draw[mtxaxis,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.95)--(5,0.95)
      node[midway,above=6pt] {$40$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.15)--(3,-0.15)
      node[midway,below=6pt] {$24$};

    \\draw[mtxmuted,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (3,-0.15)--(5,-0.15)
      node[midway,below=6pt] {$16$};

    \\node[mtxmau] at (1.5,-1.15)
      {$\\dfrac{3}{5}$ của $40$};

    \\node[mtxaxis] at (4,-1.15)
      {Còn lại};
  \\end{tikzpicture}`,hash:"e59e41f8af",asset:"svg-t6-c6-b27-h1"},{id:"t6-c6-b27-h2",source:"content-sources/chuong-6/T6-C6-B27.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (3.6,0.75);
    \\fill[mtxmaunhat] (3.6,0) rectangle (4.8,0.75);

    \\draw[mtxaxis,thick] (0,0) rectangle (4.8,0.75);

    \\foreach \\x in {1.2,2.4,3.6}{
      \\draw[mtxaxis] (\\x,0)--(\\x,0.75);
    }

    \\foreach \\x in {0.6,1.8,3,4.2}{
      \\node[mtxaxis] at (\\x,0.375) {$6$};
    }

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.95)--(3.6,0.95)
      node[midway,above=6pt] {$18$};

    \\draw[mtxaxis,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.15)--(4.8,-0.15)
      node[midway,below=6pt] {$?$};

    \\node[mtxaxis] at (2.4,-1)
      {Số ban đầu};
  \\end{tikzpicture}`,hash:"64b5f9cead",asset:"svg-t6-c6-b27-h2"},{id:"t6-c6-b27-h3",source:"content-sources/chuong-6/T6-C6-B27.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[draw=mtxmau,fill=mtxmaunhat,
      rounded corners=3pt,
      minimum width=2.5cm,
      minimum height=1.05cm,
      align=center] (A) at (0,0)
      {Số ban đầu\\\\$a$};

    \\node[draw=mtxcam,fill=mtxcamnhat,
      rounded corners=3pt,
      minimum width=2.5cm,
      minimum height=1.05cm,
      align=center] (B) at (7,0)
      {Giá trị phân số\\\\$b$};

    \\draw[-{Stealth},mtxmau,very thick]
      ($(A.east)+(0,0.2)$)
      -- ($(B.west)+(0,0.2)$)
      node[midway,above=3pt]
      {$\\times\\dfrac{m}{n}$};

    \\draw[-{Stealth},mtxcam,very thick]
      ($(B.west)+(0,-0.2)$)
      -- ($(A.east)+(0,-0.2)$)
      node[midway,below=3pt]
      {$:\\dfrac{m}{n}$};

    \\node[mtxaxis] at (3.5,1.15)
      {Tìm giá trị phân số};

    \\node[mtxaxis] at (3.5,-1.15)
      {Tìm số ban đầu};
  \\end{tikzpicture}`,hash:"b530aa41f1",asset:"svg-t6-c6-b27-h3"},{id:"t6-c7-b28-h1",source:"content-sources/chuong-7/T6-C7-B28.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[font=\\normalsize,mtxmau] at (0.65,0)
      {$24$};
    \\node[font=\\normalsize,mtxaxis] at (1.35,0)
      {$,$};
    \\node[font=\\normalsize,mtxcam] at (2.05,0)
      {$375$};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0.1,0.3)--(1.15,0.3)
      node[midway,above=6pt] {Phần nguyên};

    \\draw[mtxcam,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (1.5,-0.3)--(2.6,-0.3)
      node[midway,below=6pt] {Phần thập phân};

    \\draw[-{Stealth},mtxaxis]
      (1.35,-1.35)--(1.35,-0.2);

    \\node[mtxaxis] at (1.35,-1.55)
      {Dấu phẩy};
  \\end{tikzpicture}`,hash:"3ba3feca3a",asset:"svg-t6-c7-b28-h1"},{id:"t6-c7-b28-h2",source:"content-sources/chuong-7/T6-C7-B28.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.75cm]
    \\draw[-{Stealth},mtxaxis,thick]
      (-3.5,0)--(3.7,0);

    \\foreach \\x in {-3,-2,-1,0,1,2,3}{
      \\draw[mtxaxis] (\\x,-0.09)--(\\x,0.09);
      \\node[below,mtxaxis] at (\\x,-0.12) {$\\x$};
    }

    \\fill[mtxmau] (-2.5,0) circle (2pt);
    \\fill[mtxmau] (2.5,0) circle (2pt);

    \\node[above,mtxmau] at (-2.5,0.15) {$-2{,}5$};
    \\node[above,mtxmau] at (2.5,0.15) {$2{,}5$};

    \\draw[mtxmuted,dashed] (-2.5,0)--(-2.5,-0.9);
    \\draw[mtxmuted,dashed] (2.5,0)--(2.5,-0.9);

    \\draw[{Stealth}-{Stealth},mtxmau]
      (-2.5,-0.9)--(0,-0.9);
    \\draw[{Stealth}-{Stealth},mtxmau]
      (0,-0.9)--(2.5,-0.9);

    \\node[below,mtxaxis] at (0,-1.05)
      {Cách đều điểm $0$};
  \\end{tikzpicture}`,hash:"e61643bb38",asset:"svg-t6-c7-b28-h2"},{id:"t6-c7-b28-h3",source:"content-sources/chuong-7/T6-C7-B28.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.95cm]
    \\draw[-{Stealth},mtxaxis,thick]
      (-3,0)--(2.15,0);

    \\foreach \\x in {-2.5,-2,...,1.5}{
      \\draw[mtxaxis] (\\x,-0.07)--(\\x,0.07);
    }

    \\foreach \\x/\\lab in {
      -2.5/{-2{,}5},
      -1/{-1},
      0/{0},
      0.5/{0{,}5},
      1.5/{1{,}5}
    }{
      \\fill[mtxmau] (\\x,0) circle (1.8pt);
      \\node[below,mtxaxis] at (\\x,-0.13) {$\\lab$};
    }

    \\draw[-{Stealth},mtxmau,thick]
      (-2.5,0.65)--(1.5,0.65)
      node[midway,above] {Giá trị tăng dần};
  \\end{tikzpicture}`,hash:"4a0249b138",asset:"svg-t6-c7-b28-h3"},{id:"t6-c7-b29-h1",source:"content-sources/chuong-7/T6-C7-B29.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[mtxaxis,anchor=east] at (1.7,1.5)
      {$12{,}35$};
    \\node[mtxaxis,anchor=east] at (1.7,0.85)
      {$3{,}40$};
    \\node[mtxmau] at (-0.1,0.85) {$+$};
    \\draw[mtxmau,thick] (0,0.55)--(1.8,0.55);
    \\node[mtxmau,anchor=east] at (1.7,0.15)
      {$15{,}75$};
    \\node[mtxaxis,align=center] at (3.5,0.9)
      {Các dấu phẩy\\\\thẳng cột};
    \\draw[-{Stealth},mtxmuted]
      (2.5,0.9)--(1.3,0.9);
  \\end{tikzpicture}`,hash:"fe5b674f61",asset:"svg-t6-c7-b29-h1"},{id:"t6-c7-b29-h2",source:"content-sources/chuong-7/T6-C7-B29.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[mtxaxis,anchor=east] at (1.7,1.5)
      {$8{,}50$};
    \\node[mtxaxis,anchor=east] at (1.7,0.85)
      {$3{,}27$};
    \\node[mtxmau] at (-0.1,0.85) {$-$};
    \\draw[mtxmau,thick] (0,0.55)--(1.8,0.55);
    \\node[mtxmau,anchor=east] at (1.7,0.15)
      {$5{,}23$};
    \\node[mtxaxis,align=center] at (3.5,0.9)
      {Có thể thêm $0$\\\\ở cuối phần\\\\thập phân};
  \\end{tikzpicture}`,hash:"206acc04c8",asset:"svg-t6-c7-b29-h2"},{id:"t6-c7-b29-h3",source:"content-sources/chuong-7/T6-C7-B29.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[draw=mtxmau,fill=mtxmaunhat,
      rounded corners=3pt,minimum width=2.3cm,
      align=center] (A) at (0,1.7)
      {$2{,}4$\\\\Một chữ số};

    \\node[draw=mtxcam,fill=mtxcamnhat,
      rounded corners=3pt,minimum width=2.3cm,
      align=center] (B) at (2.8,1.7)
      {$1{,}25$\\\\Hai chữ số};

    \\node[draw=mtxmau,rounded corners=3pt,
      minimum width=3.7cm,align=center] (C)
      at (1.4,0.1)
      {$24\\cdot125=3000$\\\\Ba chữ số thập phân};

    \\draw[-{Stealth},mtxmau] (A.south)--(C.north);
    \\draw[-{Stealth},mtxcam] (B.south)--(C.north);

    \\node[mtxmau] at (1.4,-0.85)
      {$3{,}000=3$};
  \\end{tikzpicture}`,hash:"8e8b27cf54",asset:"svg-t6-c7-b29-h3"},{id:"t6-c7-b29-h4",source:"content-sources/chuong-7/T6-C7-B29.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\node[draw=mtxmau,fill=mtxmaunhat,
      rounded corners=3pt,
      minimum width=3.6cm] (A) at (0,1.5)
      {$7{,}56:1{,}2$};

    \\node[draw=mtxmau,rounded corners=3pt,
      minimum width=3.6cm] (B) at (0,0)
      {$75{,}6:12$};

    \\draw[-{Stealth},mtxmau,thick]
      (A.south)--(B.north)
      node[midway,right] {$\\times10$ cả hai số};

    \\node[mtxmau] at (0,-0.7)
      {$75{,}6:12=6{,}3$};
  \\end{tikzpicture}`,hash:"ddfa80b0a6",asset:"svg-t6-c7-b29-h4"},{id:"t6-c7-b30-h1",source:"content-sources/chuong-7/T6-C7-B30.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.49cm]
    \\draw[mtxaxis,-{Stealth},thick]
      (-0.5,0)--(10.7,0);

    \\foreach \\i in {0,...,10}{
      \\draw[mtxaxis] (\\i,-0.1)--(\\i,0.1);
    }

    \\node[below] at (0,-0.12) {$4$};
    \\node[below] at (5,-0.12) {$4{,}5$};
    \\node[below] at (10,-0.12) {$5$};

    \\fill[mtxmau] (2,0) circle (2pt);
    \\fill[mtxcam] (7,0) circle (2pt);

    \\node[above,mtxmau] at (2,0.1) {$4{,}2$};
    \\node[above,mtxcam] at (7,0.1) {$4{,}7$};

    \\draw[mtxmau,-{Stealth},thick]
      (2,0.8) to[bend right=25] (0,0.2);

    \\draw[mtxcam,-{Stealth},thick]
      (7,0.8) to[bend left=25] (10,0.2);

    \\draw[mtxmuted,dashed] (5,0.15)--(5,1.15);

    \\node[mtxmau] at (2,-1) {$4{,}2\\approx4$};
    \\node[mtxcam] at (8,-1) {$4{,}7\\approx5$};
  \\end{tikzpicture}`,hash:"fd9a45a895",asset:"svg-t6-c7-b30-h1"},{id:"t6-c7-b30-h2",source:"content-sources/chuong-7/T6-C7-B30.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=1.45cm]
    \\foreach \\x/\\digit/\\lab in {
      0/3/Trăm,
      1/7/Chục,
      2/6/Đơn vị,
      3/5/Phần mười,
      4/8/Phần trăm,
      5/4/Phần nghìn
    }{
      \\node[draw=mtxmau,fill=mtxmaunhat,
        rounded corners=2pt,
        minimum width=0.95cm,
        minimum height=0.85cm]
        at (\\x,0) {$\\digit$};

      \\node[mtxaxis] at (\\x,0.85) {\\lab};
    }

    \\node[mtxaxis] at (2.5,-0.1) {$,$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (-0.33,-0.55)--(2.33,-0.55)
      node[midway,below=6pt] {Phần nguyên};

    \\draw[mtxcam,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (2.67,-0.55)--(5.33,-0.55)
      node[midway,below=6pt] {Phần thập phân};
  \\end{tikzpicture}`,hash:"e94cd65fe1",asset:"svg-t6-c7-b30-h2"},{id:"t6-c7-b30-h3",source:"content-sources/chuong-7/T6-C7-B30.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat] (0,0) rectangle (3.6,2.161);
    \\draw[mtxmau,thick] (0,0) rectangle (3.6,2.161);

    \\foreach \\x in {0.6,1.2,1.8,2.4,3}{
      \\draw[mtxmuted,dashed]
        (\\x,0.25)--(\\x,1.911);
    }

    \\node[mtxaxis,below] at (1.8,0)
      {$12{,}36$ m};

    \\node[mtxaxis,right] at (3.6,1.08)
      {$7{,}42$ m};
  \\end{tikzpicture}`,hash:"fc17554a1e",asset:"svg-t6-c7-b30-h3"},{id:"t6-c7-b31-h1",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\foreach \\i in {0,1}{
      \\filldraw[fill=mtxmaunhat,draw=mtxmau]
        ({0.85*\\i},1) rectangle
        ({0.85*\\i+0.7},1.7);
    }

    \\foreach \\i in {0,1,2}{
      \\filldraw[fill=mtxcamnhat,draw=mtxcam]
        ({0.85*\\i},0) rectangle
        ({0.85*\\i+0.7},0.7);
    }

    \\node[anchor=west,mtxmau] at (2.7,1.35)
      {$a=12$};

    \\node[anchor=west,mtxcam] at (2.7,0.35)
      {$b=18$};

    \\node[mtxaxis] at (1.5,-0.55)
      {$a:b=2:3$};
  \\end{tikzpicture}`,hash:"727276e60e",asset:"svg-t6-c7-b31-h1"},{id:"t6-c7-b31-h2",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,1) rectangle (1.5,1.55);
    \\fill[mtxmaunhat] (0,0) rectangle (4,0.55);

    \\draw[mtxmau,thick] (0,1) rectangle (1.5,1.55);
    \\draw[mtxmau,thick] (0,0) rectangle (4,0.55);

    \\node[anchor=west,mtxaxis] at (1.6,1.275)
      {$75$ cm};

    \\node[anchor=west,mtxaxis] at (4.1,0.275)
      {$200$ cm};
  \\end{tikzpicture}`,hash:"dee373fb8a",asset:"svg-t6-c7-b31-h2"},{id:"t6-c7-b31-h3",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.29cm,y=0.29cm]
    \\fill[mtxmaunhat] (0,0) rectangle (10,10);

    \\fill[mtxmau] (0,0) rectangle (10,3);
    \\fill[mtxmau] (0,3) rectangle (5,4);

    \\draw[mtxaxis,step=1] (0,0) grid (10,10);
    \\draw[mtxaxis,thick] (0,0) rectangle (10,10);

    \\node[mtxmau,anchor=west] at (11,7)
      {$35\\%$};

    \\node[mtxaxis,anchor=west] at (11,5)
      {$\\dfrac{35}{100}$};

    \\node[mtxaxis,anchor=west] at (11,3)
      {$0{,}35$};

    \\node[mtxaxis] at (5,-1.3)
      {Toàn bộ: $100\\%$};
  \\end{tikzpicture}`,hash:"5776d137a5",asset:"svg-t6-c7-b31-h3"},{id:"t6-c7-b31-h4",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (1.5,0.6);
    \\fill[mtxmaunhat] (1.5,0) rectangle (5,0.6);

    \\draw[mtxaxis,thick] (0,0) rectangle (5,0.6);

    \\draw[mtxaxis] (1.5,0)--(1.5,0.6);

    \\node[above,mtxmau] at (0.75,0.65)
      {$30\\%$};

    \\node[above,mtxaxis] at (3.25,0.65)
      {$70\\%$};

    \\node[below,mtxmau] at (0.75,-0.05)
      {$75$};

    \\draw[mtxaxis,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.65)--(5,-0.65)
      node[midway,below=5pt] {$250$};
  \\end{tikzpicture}`,hash:"32b2737269",asset:"svg-t6-c7-b31-h4"},{id:"t6-c7-b31-h5",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) rectangle (1.25,0.6);
    \\fill[mtxmaunhat] (1.25,0) rectangle (5,0.6);

    \\draw[mtxaxis,thick] (0,0) rectangle (5,0.6);

    \\foreach \\x in {1.25,2.5,3.75}{
      \\draw[mtxaxis] (\\x,0)--(\\x,0.6);
    }

    \\node[above,mtxmau] at (0.625,0.65)
      {$25\\%$};

    \\node[below,mtxmau] at (0.625,-0.05)
      {$60$};

    \\draw[mtxaxis,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.65)--(5,-0.65)
      node[midway,below=5pt] {$?$};
  \\end{tikzpicture}`,hash:"337d7ab859",asset:"svg-t6-c7-b31-h5"},{id:"t6-c7-b31-h6",source:"content-sources/chuong-7/T6-C7-B31.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0)--(0:1.05)
      arc (0:216:1.05)--cycle;

    \\fill[mtxcamnhat] (0,0)--(216:1.05)
      arc (216:360:1.05)--cycle;

    \\draw[mtxaxis,thick] (0,0) circle (1.05);

    \\draw[mtxaxis] (0,0)--(0:1.05);
    \\draw[mtxaxis] (0,0)--(216:1.05);

    \\fill[mtxmau] (1.5,0.5) rectangle (1.8,0.8);
    \\node[anchor=west] at (1.9,0.65)
      {Nữ: $60\\%$};

    \\fill[mtxcamnhat] (1.5,-0.2) rectangle (1.8,0.1);
    \\node[anchor=west] at (1.9,-0.05)
      {Nam: $40\\%$};
  \\end{tikzpicture}`,hash:"09f8487616",asset:"svg-t6-c7-b31-h6"},{id:"t6-c8-b32-h1",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmau] (0,0) circle (2pt)
      node[above left] {$A$};

    \\fill[mtxmau] (2.7,0.8) circle (2pt)
      node[above right] {$B$};

    \\fill[mtxmau] (1.5,-1.1) circle (2pt)
      node[below] {$C$};
  \\end{tikzpicture}`,hash:"71b3aa53fd",asset:"svg-t6-c8-b32-h1"},{id:"t6-c8-b32-h2",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,1)--(4,1)
      node[above left] {$d$};

    \\draw[mtxcam,thick] (0,-0.7)--(4,0.2);

    \\fill[mtxcam] (0.8,-0.52) circle (1.8pt)
      node[below] {$M$};

    \\fill[mtxcam] (3.2,0.02) circle (1.8pt)
      node[above] {$N$};
  \\end{tikzpicture}`,hash:"c779d39411",asset:"svg-t6-c8-b32-h2"},{id:"t6-c8-b32-h3",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,0)--(4.5,0)
      node[above left] {$d$};

    \\fill[mtxmau] (1,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxmau] (3.2,0) circle (2pt)
      node[above] {$B$};
  \\end{tikzpicture}`,hash:"dfc9082714",asset:"svg-t6-c8-b32-h3"},{id:"t6-c8-b32-h4",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,0)--(4.5,0)
      node[above left] {$d$};

    \\fill[mtxcam] (1.5,0.95) circle (2pt)
      node[above] {$M$};

    \\fill[mtxcam] (3,-0.85) circle (2pt)
      node[below] {$N$};
  \\end{tikzpicture}`,hash:"a3f5fd00cc",asset:"svg-t6-c8-b32-h4"},{id:"t6-c8-b32-h5",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,0)--(6,0)
      node[above left] {$d$};

    \\fill[mtxmau] (1.5,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxmau] (4.5,0) circle (2pt)
      node[above] {$B$};

    \\node[mtxaxis] at (3,-0.55)
      {Đường thẳng $AB$};
  \\end{tikzpicture}`,hash:"62bedaa15b",asset:"svg-t6-c8-b32-h5"},{id:"t6-c8-b32-h6",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,0)--(4.8,0)
      node[above left] {$d$};

    \\foreach \\x/\\lab in {0.8/A,2.4/B,4/C}{
      \\fill[mtxmau] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[mtxaxis] at (2.4,-0.6)
      {$A,B,C$ thẳng hàng};
  \\end{tikzpicture}`,hash:"e80bde4c76",asset:"svg-t6-c8-b32-h6"},{id:"t6-c8-b32-h7",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (0,0)--(4.8,0)
      node[above left] {$d$};

    \\fill[mtxmau] (0.8,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxmau] (4,0) circle (2pt)
      node[above] {$B$};

    \\fill[mtxcam] (2.4,1.2) circle (2pt)
      node[above] {$C$};

    \\node[mtxaxis] at (2.4,-0.6)
      {$A,B,C$ không thẳng hàng};
  \\end{tikzpicture}`,hash:"fdcc414cdb",asset:"svg-t6-c8-b32-h7"},{id:"t6-c8-b32-h8",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick]
      (-1.5,-1)--(1.5,1)
      node[above] {$a$};

    \\draw[mtxcam,thick]
      (-1.5,1)--(1.5,-1)
      node[below] {$b$};

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[above=3pt] {$O$};
  \\end{tikzpicture}`,hash:"992b78fa1a",asset:"svg-t6-c8-b32-h8"},{id:"t6-c8-b32-h9",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick]
      (-1.5,0.65)--(1.5,0.65)
      node[above left] {$a$};

    \\draw[mtxcam,thick]
      (-1.5,-0.65)--(1.5,-0.65)
      node[below left] {$b$};
  \\end{tikzpicture}`,hash:"b60abf3e7c",asset:"svg-t6-c8-b32-h9"},{id:"t6-c8-b32-h10",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick]
      (-1.5,0)--(1.5,0);

    \\node[above] at (1.3,0) {$a,b$};

    \\fill[mtxmau] (-0.8,0) circle (1.8pt)
      node[below] {$A$};

    \\fill[mtxmau] (0.8,0) circle (1.8pt)
      node[below] {$B$};
  \\end{tikzpicture}`,hash:"43f6be1866",asset:"svg-t6-c8-b32-h10"},{id:"t6-c8-b32-h11",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick] (-0.4,1.2)--(4.5,1.2)
      node[above left] {$a$};

    \\draw[mtxmau,thick] (-0.4,-0.7)--(4.5,-0.7)
      node[below left] {$b$};

    \\draw[mtxcam,thick] (0.4,-1.3)--(3.8,2.1)
      node[above right] {$c$};

    \\fill[mtxaxis] (0.2,1.2) circle (1.8pt)
      node[above] {$A$};

    \\fill[mtxaxis] (1.6,1.2) circle (1.8pt)
      node[above] {$B$};

    \\fill[mtxaxis] (2.9,1.2) circle (1.8pt)
      node[below right] {$C$};

    \\fill[mtxaxis] (1,-0.7) circle (1.8pt)
      node[below right] {$D$};

    \\fill[mtxaxis] (3.5,-0.7) circle (1.8pt)
      node[above] {$E$};
  \\end{tikzpicture}`,hash:"e6a36fe491",asset:"svg-t6-c8-b32-h11"},{id:"t6-c8-b32-h12",source:"content-sources/chuong-8/T6-C8-B32.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\coordinate (A) at (1.6,2);
    \\coordinate (B) at (0,0);
    \\coordinate (C) at (3.2,0);

    \\draw[mtxmau,thick]
      ($(A)!-0.25!(B)$)--($(A)!1.2!(B)$);

    \\draw[mtxcam,thick]
      ($(A)!-0.25!(C)$)--($(A)!1.2!(C)$);

    \\draw[mtxluc,thick]
      ($(B)!-0.18!(C)$)--($(B)!1.18!(C)$);

    \\fill[mtxaxis] (A) circle (2pt)
      node[above] {$A$};

    \\fill[mtxaxis] (B) circle (2pt)
      node[below] {$B$};

    \\fill[mtxaxis] (C) circle (2pt)
      node[below] {$C$};
  \\end{tikzpicture}`,hash:"8ba59d40e0",asset:"svg-t6-c8-b32-h12"},{id:"t6-c8-b33-h1",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick] (-0.4,0)--(4.8,0);

    \\fill[mtxmaunhat] (2.1,0) circle (7pt);

    \\fill[mtxaxis] (0.5,0) circle (2pt)
      node[above=3pt] {$A$};

    \\fill[mtxmau] (2.1,0) circle (2pt)
      node[above=6pt] {$M$};

    \\fill[mtxaxis] (4,0) circle (2pt)
      node[above=3pt] {$B$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0.5,-0.3)--(4,-0.3)
      node[midway,below=6pt]
      {$M$ nằm giữa $A$ và $B$};
  \\end{tikzpicture}`,hash:"2c476a668e",asset:"svg-t6-c8-b33-h1"},{id:"t6-c8-b33-h2",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick] (0,0)--(4.5,0);

    \\fill[mtxmau] (0.5,0) circle (2pt)
      node[below] {$A$};

    \\fill[mtxmau] (4,0) circle (2pt)
      node[below] {$B$};

    \\fill[mtxcam] (2.25,1.25) circle (2pt)
      node[above] {$C$};

    \\draw[mtxmuted,dashed]
      (2.25,1.25)--(2.25,0);
  \\end{tikzpicture}`,hash:"6e1211bb67",asset:"svg-t6-c8-b33-h2"},{id:"t6-c8-b33-h3",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick] (-0.5,0)--(4.8,0);
    \\draw[mtxmau,line width=1.6pt]
      (0.8,0)--(4.8,0);

    \\fill[mtxaxis] (0.8,0) circle (2pt)
      node[above] {$O$};

    \\fill[mtxmau] (2.3,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxmau] (4,0) circle (2pt)
      node[above] {$B$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (2.3,-0.25)--(4,-0.25)
      node[midway,below=5pt] {Cùng phía};
  \\end{tikzpicture}`,hash:"001cdded16",asset:"svg-t6-c8-b33-h3"},{id:"t6-c8-b33-h4",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick] (-0.5,0)--(4.8,0);

    \\draw[mtxmau,line width=1.6pt]
      (-0.5,0)--(2.2,0);

    \\draw[mtxcam,line width=1.6pt]
      (2.2,0)--(4.8,0);

    \\fill[mtxmau] (0.5,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxaxis] (2.2,0) circle (2pt)
      node[above] {$O$};

    \\fill[mtxcam] (4,0) circle (2pt)
      node[above] {$B$};

    \\draw[-{Stealth},mtxmau,thick]
      (1.9,-0.5)--(0.5,-0.5);

    \\draw[-{Stealth},mtxcam,thick]
      (2.5,-0.5)--(4,-0.5);

    \\node[mtxaxis] at (2.2,-0.9)
      {Khác phía};
  \\end{tikzpicture}`,hash:"75e35b038c",asset:"svg-t6-c8-b33-h4"},{id:"t6-c8-b33-h5",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick] (-0.5,0)--(7.5,0)
      node[above left] {$d$};

    \\foreach \\x/\\lab in {0.5/A,2.5/B,4.5/C,6.5/D}{
      \\fill[mtxmau] (\\x,0) circle (2pt)
        node[above=3pt] {$\\lab$};
    }
  \\end{tikzpicture}`,hash:"f11ad61c03",asset:"svg-t6-c8-b33-h5"},{id:"t6-c8-b33-h6",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmuted,dashed,thick]
      (-1.2,0)--(0,0);

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(4,0)
      node[above] {$x$};

    \\fill[mtxmau] (0,0) circle (2.2pt)
      node[above left] {$O$};

    \\node[mtxaxis,below] at (0,-0.1)
      {Gốc};

    \\node[mtxmau,below] at (2.2,-0.1)
      {Tia $Ox$};
  \\end{tikzpicture}`,hash:"c9c2fb4c7b",asset:"svg-t6-c8-b33-h6"},{id:"t6-c8-b33-h7",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(4.5,0);

    \\fill[mtxmau] (0,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxaxis] (2.2,0) circle (2pt)
      node[above] {$B$};

    \\node[mtxaxis] at (2.25,-0.5)
      {Tia $AB$};

    \\draw[mtxcam,very thick,-{Stealth}]
      (4.5,-1.5)--(0,-1.5);

    \\fill[mtxcam] (4.5,-1.5) circle (2pt)
      node[above] {$B$};

    \\fill[mtxaxis] (2.3,-1.5) circle (2pt)
      node[above] {$A$};

    \\node[mtxaxis] at (2.25,-2)
      {Tia $BA$};
  \\end{tikzpicture}`,hash:"c2d628c77d",asset:"svg-t6-c8-b33-h7"},{id:"t6-c8-b33-h8",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(-2.3,0)
      node[above] {$x$};

    \\draw[mtxcam,very thick,-{Stealth}]
      (0,0)--(2.3,0)
      node[above] {$y$};

    \\fill[mtxaxis] (0,0) circle (2.2pt)
      node[above=3pt] {$O$};

    \\node[mtxmau] at (-1.15,-0.45)
      {$Ox$};

    \\node[mtxcam] at (1.15,-0.45)
      {$Oy$};
  \\end{tikzpicture}`,hash:"91ed7cb958",asset:"svg-t6-c8-b33-h8"},{id:"t6-c8-b33-h9",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(4.5,0);

    \\foreach \\x/\\lab in {0/O,1.5/A,3.2/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\draw[mtxmau,-{Stealth},thick]
      (0,-0.5)--(4.5,-0.5);

    \\node[mtxmau] at (2.25,-0.8)
      {Tia $OA$};

    \\draw[mtxcam,-{Stealth},thick]
      (0,-1.25)--(4.5,-1.25);

    \\node[mtxcam] at (2.25,-1.55)
      {Tia $OB$};
  \\end{tikzpicture}`,hash:"3ef294fe69",asset:"svg-t6-c8-b33-h9"},{id:"t6-c8-b33-h10",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    
    \\draw[mtxmau,thick]
      (-0.5,2)--(4,2);

    \\fill[mtxaxis] (0.5,2) circle (1.7pt)
      node[above] {$A$};

    \\fill[mtxaxis] (3,2) circle (1.7pt)
      node[above] {$B$};

    \\node[anchor=west,mtxaxis] at (4.4,2)
      {Đường thẳng $AB$};

    
    \\draw[mtxmau,thick,-{Stealth}]
      (0.5,1)--(4,1);

    \\fill[mtxaxis] (0.5,1) circle (1.7pt)
      node[above] {$A$};

    \\fill[mtxaxis] (3,1) circle (1.7pt)
      node[above] {$B$};

    \\node[anchor=west,mtxaxis] at (4.4,1)
      {Tia $AB$};

    
    \\draw[mtxmau,thick]
      (0.5,0)--(3,0);

    \\fill[mtxaxis] (0.5,0) circle (1.7pt)
      node[above] {$A$};

    \\fill[mtxaxis] (3,0) circle (1.7pt)
      node[above] {$B$};

    \\node[anchor=west,mtxaxis] at (4.4,0)
      {Đoạn thẳng $AB$};
  \\end{tikzpicture}`,hash:"6ff90d1b32",asset:"svg-t6-c8-b33-h10"},{id:"t6-c8-b33-h11",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick]
      (-0.5,0)--(4.5,0)
      node[above] {$y$};

    \\node[above] at (-0.5,0) {$x$};

    \\foreach \\x/\\lab in {0.3/A,1.7/O,2.9/B,4/C}{
      \\fill[mtxmau] (\\x,0) circle (1.8pt)
        node[below] {$\\lab$};
    }
  \\end{tikzpicture}`,hash:"ca4b85049a",asset:"svg-t6-c8-b33-h11"},{id:"t6-c8-b33-h12",source:"content-sources/chuong-8/T6-C8-B33.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxaxis,thick]
      (-0.5,0)--(4.8,0);

    \\node[above] at (-0.5,0) {$x$};
    \\node[above] at (4.8,0) {$y$};

    \\foreach \\x/\\lab in {0.5/A,2.15/B,3.8/C}{
      \\fill[mtxmau] (\\x,0) circle (2pt)
        node[below] {$\\lab$};
    }
  \\end{tikzpicture}`,hash:"337c44a7b9",asset:"svg-t6-c8-b33-h12"},{id:"t6-c8-b34-h1",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmuted,dashed] (-0.5,0)--(4.8,0);
    \\draw[mtxmau,line width=2pt] (0,0)--(4.3,0);

    \\fill[mtxmau] (0,0) circle (2.2pt)
      node[above] {$A$};

    \\fill[mtxmau] (4.3,0) circle (2.2pt)
      node[above] {$B$};

    \\fill[mtxaxis] (1.8,0) circle (1.8pt)
      node[above] {$M$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.3)--(4.3,-0.3)
      node[midway,below=6pt] {Đoạn thẳng $AB$};
  \\end{tikzpicture}`,hash:"c684fe202c",asset:"svg-t6-c8-b34-h1"},{id:"t6-c8-b34-h2",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    
    \\draw[mtxmau,thick] (-0.5,2)--(4.3,2);
    \\fill[mtxaxis] (0.5,2) circle (1.7pt)
      node[above] {$A$};
    \\fill[mtxaxis] (3.3,2) circle (1.7pt)
      node[above] {$B$};
    \\node[below,mtxaxis] at (1.9,1.9)
      {Đường thẳng $AB$};

    
    \\draw[mtxcam,thick,-{Stealth}]
      (0.5,0.8)--(4.3,0.8);
    \\fill[mtxaxis] (0.5,0.8) circle (1.7pt)
      node[above] {$A$};
    \\fill[mtxaxis] (3.3,0.8) circle (1.7pt)
      node[above] {$B$};
    \\node[below,mtxaxis] at (1.9,0.7)
      {Tia $AB$};

    
    \\draw[mtxluc,line width=1.5pt]
      (0.5,-0.4)--(3.3,-0.4);
    \\fill[mtxaxis] (0.5,-0.4) circle (1.7pt)
      node[above] {$A$};
    \\fill[mtxaxis] (3.3,-0.4) circle (1.7pt)
      node[above] {$B$};
    \\node[below,mtxaxis] at (1.9,-0.5)
      {Đoạn thẳng $AB$};
  \\end{tikzpicture}`,hash:"2f742b055c",asset:"svg-t6-c8-b34-h2"},{id:"t6-c8-b34-h3",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (-1.3,0)--(1.3,0);
    \\draw[mtxcam,very thick] (-0.9,-1.1)--(0.9,1.1);

    \\fill[mtxaxis] (-1.3,0) circle (1.6pt)
      node[left] {$A$};
    \\fill[mtxaxis] (1.3,0) circle (1.6pt)
      node[right] {$B$};
    \\fill[mtxaxis] (-0.9,-1.1) circle (1.6pt)
      node[below] {$C$};
    \\fill[mtxaxis] (0.9,1.1) circle (1.6pt)
      node[above] {$D$};
    \\fill[mtxaxis] (0,0) circle (2pt)
      node[above left] {$I$};
  \\end{tikzpicture}`,hash:"9c0bba5798",asset:"svg-t6-c8-b34-h3"},{id:"t6-c8-b34-h4",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (-1.3,0)--(1.3,0);
    \\draw[mtxcam,very thick,-{Stealth}]
      (-0.9,-1.1)--(0.9,1.1)
      node[above] {$x$};

    \\fill[mtxaxis] (-1.3,0) circle (1.6pt)
      node[left] {$A$};
    \\fill[mtxaxis] (1.3,0) circle (1.6pt)
      node[right] {$B$};
    \\fill[mtxaxis] (-0.9,-1.1) circle (1.6pt)
      node[below] {$O$};
    \\fill[mtxaxis] (0,0) circle (2pt)
      node[above left] {$M$};
  \\end{tikzpicture}`,hash:"1fa605df91",asset:"svg-t6-c8-b34-h4"},{id:"t6-c8-b34-h5",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (-1.3,0)--(1.3,0);
    \\draw[mtxcam,thick] (-0.9,-1.1)--(0.9,1.1)
      node[above] {$d$};

    \\fill[mtxaxis] (-1.3,0) circle (1.6pt)
      node[left] {$A$};
    \\fill[mtxaxis] (1.3,0) circle (1.6pt)
      node[right] {$B$};
    \\fill[mtxaxis] (0,0) circle (2pt)
      node[above left] {$N$};
  \\end{tikzpicture}`,hash:"3a3da6ebf8",asset:"svg-t6-c8-b34-h5"},{id:"t6-c8-b34-h6",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=1.15cm]
    \\draw[mtxaxis,thick] (-0.3,0)--(6.3,0);

    \\foreach \\x/\\lab in {0/A,2/B,4/C,6/D}{
      \\fill[mtxmau] (\\x,0) circle (2pt)
        node[below] {$\\lab$};
    }

    \\draw[mtxmau,thick] (0,0) to[bend left=25] (2,0);
    \\draw[mtxmau,thick] (2,0) to[bend left=25] (4,0);
    \\draw[mtxmau,thick] (4,0) to[bend left=25] (6,0);

    \\draw[mtxcam,thick] (0,0) to[bend left=35] (4,0);
    \\draw[mtxcam,thick] (2,0) to[bend left=35] (6,0);

    \\draw[mtxluc,thick] (0,0) to[bend left=40] (6,0);
  \\end{tikzpicture}`,hash:"1877b0e867",asset:"svg-t6-c8-b34-h6"},{id:"t6-c8-b34-h7",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (0,0)--(4,0);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[above] {$A$};

    \\fill[mtxaxis] (4,0) circle (2pt)
      node[above] {$B$};

    \\draw[mtxmuted] (0,-0.15)--(0,-0.75);
    \\draw[mtxmuted] (4,-0.15)--(4,-0.75);

    \\draw[mtxmau,{Stealth}-{Stealth}]
      (0,-0.55)--(4,-0.55)
      node[midway,below] {$4$ cm};
  \\end{tikzpicture}`,hash:"c88289becb",asset:"svg-t6-c8-b34-h7"},{id:"t6-c8-b34-h8",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.9cm]
    
    \\filldraw[fill=mtxmaunhat,draw=mtxaxis,
      rounded corners=2pt]
      (-0.25,0) rectangle (5.25,1);

    
    \\foreach \\i in {0,...,50}{
      \\draw[mtxaxis] ({\\i/10},1)--
        ({\\i/10},0.83);
    }

    
    \\foreach \\i in {0.5,1.5,2.5,3.5,4.5}{
      \\draw[mtxaxis] (\\i,1)--(\\i,0.7);
    }

    
    \\foreach \\i in {0,...,5}{
      \\draw[mtxaxis,thick] (\\i,1)--(\\i,0.5);
      \\node[mtxaxis] at (\\i,0.25) {$\\i$};
    }

    \\node[mtxaxis] at (4.75,-0.3) {cm};

    
    \\draw[mtxmau,line width=1.7pt]
      (0,1.55)--(3.6,1.55);

    \\fill[mtxmau] (0,1.55) circle (2pt)
      node[above] {$A$};

    \\fill[mtxmau] (3.6,1.55) circle (2pt)
      node[above] {$B$};

    \\draw[mtxmuted,dashed] (0,1.55)--(0,1);
    \\draw[mtxmuted,dashed] (3.6,1.55)--(3.6,1);
  \\end{tikzpicture}`,hash:"e7fb32b328",asset:"svg-t6-c8-b34-h8"},{id:"t6-c8-b34-h9",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.85cm]
    \\foreach \\y/\\len/\\a/\\b/\\lab in {
      1.8/3/A/B/{3\\text{ cm}},
      0.6/3/C/D/{3\\text{ cm}},
      -0.6/5/M/N/{5\\text{ cm}}
    }{
      \\draw[mtxmau,very thick] (0,\\y)--(\\len,\\y);
      \\fill[mtxaxis] (0,\\y) circle (1.8pt)
        node[above] {$\\a$};
      \\fill[mtxaxis] (\\len,\\y) circle (1.8pt)
        node[above] {$\\b$};
      \\node[below,mtxaxis] at ({\\len/2},\\y)
        {$\\lab$};
    }
  \\end{tikzpicture}`,hash:"6698cad554",asset:"svg-t6-c8-b34-h9"},{id:"t6-c8-b34-h10",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=1cm]
    \\draw[mtxmau,line width=1.7pt] (0,0)--(3,0);
    \\draw[mtxcam,line width=1.7pt] (3,0)--(7,0);

    \\foreach \\x/\\lab in {0/A,3/M,7/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.2)--(3,-0.2)
      node[midway,below=5pt] {$AM=3$ cm};

    \\draw[mtxcam,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (3,-0.2)--(7,-0.2)
      node[midway,below=5pt] {$MB=4$ cm};

    \\draw[mtxaxis,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(7,0.65)
      node[midway,above=5pt] {$AB=7$ cm};
  \\end{tikzpicture}`,hash:"bbb4ec4b5a",asset:"svg-t6-c8-b34-h10"},{id:"t6-c8-b34-h11",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.5cm]
    \\draw[mtxmau,very thick] (0,0)--(3.5,0);
    \\draw[mtxcam,very thick] (3.5,0)--(9,0);

    \\foreach \\x/\\lab in {0/A,3.5/M,9/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[below] at (1.75,0) {$3{,}5$ cm};
    \\node[below,mtxcam] at (6.25,0) {$?$};

    \\draw[mtxaxis,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.6)--(9,0.6)
      node[midway,above=5pt] {$9$ cm};
  \\end{tikzpicture}`,hash:"ed86bb089c",asset:"svg-t6-c8-b34-h11"},{id:"t6-c8-b34-h12",source:"content-sources/chuong-8/T6-C8-B34.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.8cm]
    \\draw[mtxaxis,thick] (0,0)--(5.5,0);

    \\foreach \\x/\\lab in {0/A,2.5/B,5.5/C}{
      \\filldraw[fill=mtxcamnhat,draw=mtxaxis]
        ({\\x-0.1},0) rectangle ({\\x+0.1},0.55);

      \\filldraw[fill=mtxlucnhat,draw=mtxluc]
        (\\x,0.9) circle (0.4cm);

      \\fill[mtxaxis] (\\x,0) circle (1.8pt)
        node[below] {$\\lab$};
    }

    \\node[mtxaxis] at (1.25,-0.65) {$2{,}5$ m};
    \\node[mtxaxis] at (4,-0.65) {$3$ m};
  \\end{tikzpicture}`,hash:"91321f4a6c",asset:"svg-t6-c8-b34-h12"},{id:"t6-c8-b35-h1",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\coordinate (A) at (0,0);
    \\coordinate (M) at (2.2,0);
    \\coordinate (B) at (4.4,0);

    \\draw[mtxmau,line width=1.5pt] (A)--(B);

    \\fill[mtxmaunhat] (M) circle (7pt);

    \\fill[mtxaxis] (A) circle (2pt)
      node[above] {$A$};
    \\fill[mtxmau] (M) circle (2.2pt)
      node[above=6pt] {$M$};
    \\fill[mtxaxis] (B) circle (2pt)
      node[above] {$B$};

    \\draw[mtxmau,thick] (1.05,-0.12)--(1.15,0.12);
    \\draw[mtxmau,thick] (3.25,-0.12)--(3.35,0.12);

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (0,-0.3)--(2.2,-0.3)
      node[midway,below=5pt] {$MA$};

    \\draw[mtxmau,decorate,
      decoration={brace,mirror,amplitude=4pt}]
      (2.2,-0.3)--(4.4,-0.3)
      node[midway,below=5pt] {$MB$};
  \\end{tikzpicture}`,hash:"ca8b811ad8",asset:"svg-t6-c8-b35-h1"},{id:"t6-c8-b35-h2",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,line width=1.6pt] (0,0)--(2.2,0);
    \\draw[mtxcam,line width=1.6pt] (2.2,0)--(4.4,0);

    \\foreach \\x/\\lab in {0/A,2.2/M,4.4/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[below,mtxmau] at (1.1,0) {$4$ cm};
    \\node[below,mtxcam] at (3.3,0) {$4$ cm};

    \\draw[mtxaxis,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(4.4,0.65)
      node[midway,above=5pt] {$8$ cm};
  \\end{tikzpicture}`,hash:"9d78fded15",asset:"svg-t6-c8-b35-h2"},{id:"t6-c8-b35-h3",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
      \\draw[mtxluc,thick] (0,0)--(2.6,0);

      \\foreach \\x/\\lab in {0/A,1.3/M,2.6/B}{
        \\fill[mtxaxis] (\\x,0) circle (1.7pt)
          node[above] {$\\lab$};
      }

      \\draw[mtxluc,thick] (0.6,-0.1)--(0.7,0.1);
      \\draw[mtxluc,thick] (1.9,-0.1)--(2,0.1);
    \\end{tikzpicture}`,hash:"b4e566c1ce",asset:"svg-t6-c8-b35-h3"},{id:"t6-c8-b35-h4",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
      \\draw[mtxmau,thick] (0,0)--(2.6,0);

      \\foreach \\x/\\lab in {0/A,0.8/M,2.6/B}{
        \\fill[mtxaxis] (\\x,0) circle (1.7pt)
          node[above] {$\\lab$};
      }

      \\node[below] at (0.4,0) {$2$};
      \\node[below] at (1.7,0) {$4{,}5$};
    \\end{tikzpicture}`,hash:"506b04fadd",asset:"svg-t6-c8-b35-h4"},{id:"t6-c8-b35-h5",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
      \\coordinate (A) at (0,0);
      \\coordinate (B) at (2.6,0);
      \\coordinate (M) at (1.3,0.9);

      \\draw[mtxmau,thick] (A)--(B);
      \\draw[mtxmuted,dashed] (A)--(M)--(B);

      \\draw[mtxaxis] (0.59,0.54)--(0.71,0.36);
      \\draw[mtxaxis] (1.89,0.36)--(2.01,0.54);

      \\fill[mtxaxis] (A) circle (1.7pt)
        node[below] {$A$};
      \\fill[mtxaxis] (B) circle (1.7pt)
        node[below] {$B$};
      \\fill[mtxcam] (M) circle (1.7pt)
        node[above] {$M$};
    \\end{tikzpicture}`,hash:"347f22e988",asset:"svg-t6-c8-b35-h5"},{id:"t6-c8-b35-h6",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.65cm]
    \\filldraw[fill=mtxmaunhat,draw=mtxaxis,
      rounded corners=2pt]
      (-0.25,0) rectangle (6.25,0.9);

    \\foreach \\i in {0,...,60}{
      \\draw[mtxaxis] ({\\i/10},0.9)--
        ({\\i/10},0.76);
    }

    \\foreach \\i in {0,...,6}{
      \\draw[mtxaxis,thick] (\\i,0.9)--(\\i,0.45);
      \\node[mtxaxis] at (\\i,0.2) {$\\i$};
    }

    \\draw[mtxmau,very thick] (0,1.4)--(6,1.4);

    \\foreach \\x/\\lab in {0/A,3/M,6/B}{
      \\fill[mtxmau] (\\x,1.4) circle (2pt)
        node[above] {$\\lab$};

      \\draw[mtxmuted,dashed]
        (\\x,1.35)--(\\x,0.9);
    }

    \\node[mtxaxis] at (5.6,-0.3) {cm};
  \\end{tikzpicture}`,hash:"922c870923",asset:"svg-t6-c8-b35-h6"},{id:"t6-c8-b35-h7",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\filldraw[fill=mtxmaunhat,draw=mtxmuted]
      (0,0) rectangle (4.4,1.6);

    \\draw[mtxmau,very thick] (0.4,0.8)--(4,0.8);

    \\draw[mtxcam,dashed,thick]
      (2.2,0)--(2.2,1.6);

    \\foreach \\x/\\lab in {0.4/A,2.2/M,4/B}{
      \\fill[mtxaxis] (\\x,0.8) circle (1.8pt)
        node[below=3pt] {$\\lab$};
    }

    \\draw[mtxcam,thick,-{Stealth}]
      (0.4,1.05) to[bend left=35] (4,1.05);

    \\node[mtxcam,above] at (2.2,1.65)
      {Nếp gấp};
  \\end{tikzpicture}`,hash:"bb18d59c20",asset:"svg-t6-c8-b35-h7"},{id:"t6-c8-b35-h8",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (0,0)--(4.4,0);

    \\foreach \\x/\\lab in {0/A,2.2/M,4.4/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[below] at (1.1,0) {$?$};
    \\node[below] at (3.3,0) {$?$};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(4.4,0.65)
      node[midway,above=5pt] {$10$ cm};
  \\end{tikzpicture}`,hash:"abc13e1c01",asset:"svg-t6-c8-b35-h8"},{id:"t6-c8-b35-h9",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (0,0)--(4.4,0);

    \\foreach \\x/\\lab in {0/A,2.2/M,4.4/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[below] at (1.1,0) {$3{,}5$ cm};
    \\node[below] at (3.3,0) {$3{,}5$ cm};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(4.4,0.65)
      node[midway,above=5pt] {$?$};
  \\end{tikzpicture}`,hash:"dd78ccdbc6",asset:"svg-t6-c8-b35-h9"},{id:"t6-c8-b35-h10",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,very thick] (0,0)--(4.4,0);

    \\foreach \\x/\\lab in {0/A,2.2/M,4.4/B}{
      \\fill[mtxaxis] (\\x,0) circle (2pt)
        node[above] {$\\lab$};
    }

    \\node[below] at (1.1,0) {$4$ cm};
    \\node[below] at (3.3,0) {$?$};
  \\end{tikzpicture}`,hash:"6887e8b1a6",asset:"svg-t6-c8-b35-h10"},{id:"t6-c8-b35-h11",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,x=0.36cm]
    \\draw[mtxmau,very thick] (0,0)--(12,0);

    \\foreach \\x/\\lab in {0/A,3/N,6/M,12/B}{
      \\fill[mtxaxis] (\\x,0) circle (1.9pt)
        node[above] {$\\lab$};
    }

    \\node[below] at (1.5,0) {$3$};
    \\node[below] at (4.5,0) {$3$};
    \\node[below] at (9,0) {$6$};

    \\draw[mtxmau,decorate,
      decoration={brace,amplitude=4pt}]
      (0,0.65)--(12,0.65)
      node[midway,above=5pt] {$12$ cm};
  \\end{tikzpicture}`,hash:"995a5847a6",asset:"svg-t6-c8-b35-h11"},{id:"t6-c8-b35-h12",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\filldraw[fill=mtxcamnhat,draw=mtxcam,thick]
      (0,0) rectangle (4.4,0.5);

    \\draw[mtxmau,dashed,thick]
      (2.2,-0.15)--(2.2,0.65);

    \\node[above] at (2.2,0.65) {$M$};

    \\draw[mtxaxis,decorate,
      decoration={brace,mirror,amplitude=3pt}]
      (0,-0.2)--(2.2,-0.2)
      node[midway,below=5pt] {$60$ cm};

    \\draw[mtxaxis,decorate,
      decoration={brace,mirror,amplitude=3pt}]
      (2.2,-0.2)--(4.4,-0.2)
      node[midway,below=5pt] {$60$ cm};
  \\end{tikzpicture}`,hash:"abc23ac813",asset:"svg-t6-c8-b35-h12"},{id:"t6-c8-b35-h13",source:"content-sources/chuong-8/T6-C8-B35.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,line width=2pt] (0,0)--(2.2,0);
    \\draw[mtxcam,line width=2pt] (2.2,0)--(4.4,0);

    \\draw[mtxaxis,dashed,thick]
      (2.2,-0.3)--(2.2,0.6);

    \\node[above] at (2.2,0.6) {Vị trí cắt};

    \\node[below] at (1.1,0) {$4{,}2$ m};
    \\node[below] at (3.3,0) {$4{,}2$ m};
  \\end{tikzpicture}`,hash:"8745a9ee5c",asset:"svg-t6-c8-b35-h13"},{id:"t6-c8-b36-h1",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:1.2)
      arc (0:55:1.2)--cycle;

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(3.7,0)
      node[right] {$x$};

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(55:3.4)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.65) arc (0:55:0.65);

    \\fill[mtxaxis] (0,0) circle (2.2pt)
      node[below left] {$O$};

    \\node[mtxmau] at (27.5:1.45)
      {$\\widehat{xOy}$};

    \\node[mtxaxis,below] at (2.1,-0.15)
      {Cạnh $Ox$};

    \\node[mtxaxis,rotate=55,above]
      at (55:2.1) {Cạnh $Oy$};

    \\node[mtxaxis] at (0.35,-0.65)
      {Đỉnh};
  \\end{tikzpicture}`,hash:"be079cd9e9",asset:"svg-t6-c8-b36-h1"},{id:"t6-c8-b36-h2",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\coordinate (O) at (0,0);
    \\coordinate (A) at (0:2.4);
    \\coordinate (B) at (60:2.4);

    \\fill[mtxmaunhat]
      (O)--(0:0.9)
      arc (0:60:0.9)--cycle;

    \\draw[mtxmau,very thick,-{Stealth}]
      (O)--(0:3.6)
      node[right] {$x$};

    \\draw[mtxmau,very thick,-{Stealth}]
      (O)--(60:3.3)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.65) arc (0:60:0.65);

    \\fill[mtxaxis] (O) circle (2pt)
      node[below left] {$O$};

    \\fill[mtxaxis] (A) circle (2pt)
      node[below] {$A$};

    \\fill[mtxaxis] (B) circle (2pt)
      node[above left] {$B$};
  \\end{tikzpicture}`,hash:"46d8e79e14",asset:"svg-t6-c8-b36-h2"},{id:"t6-c8-b36-h3",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:0.8)
      arc (0:180:0.8)--cycle;

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(-2.1,0)
      node[left] {$x$};

    \\draw[mtxcam,very thick,-{Stealth}]
      (0,0)--(2.1,0)
      node[right] {$y$};

    \\draw[mtxmau,thick]
      (0:0.8) arc (0:180:0.8);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below] {$O$};

    \\node[mtxmau] at (0,1.2)
      {Góc bẹt $xOy$};
  \\end{tikzpicture}`,hash:"4eb216b6f4",asset:"svg-t6-c8-b36-h3"},{id:"t6-c8-b36-h4",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    
    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below] {$O$};

    \\node[mtxaxis] at (0,-0.85) {Bước 1};

    
    \\draw[mtxmuted,-{Stealth}]
      (0.35,0.15)--(0.85,0.15);

    
    \\begin{scope}[shift={(1.15,0)}]
      \\draw[mtxmau,thick,-{Stealth}]
        (0,0)--(1.3,0)
        node[above] {$x$};

      \\fill[mtxaxis] (0,0) circle (1.8pt)
        node[below] {$O$};

      \\node[mtxaxis] at (0.65,-0.85)
        {Bước 2};
    \\end{scope}

    \\draw[mtxmuted,-{Stealth}]
      (2.65,0.15)--(3.15,0.15);

    
    \\begin{scope}[shift={(3.4,0)}]
      \\draw[mtxmau,thick,-{Stealth}]
        (0,0)--(1.3,0)
        node[above] {$x$};

      \\draw[mtxmau,thick,-{Stealth}]
        (0,0)--(60:1.5)
        node[above] {$y$};

      \\draw[mtxmau]
        (0:0.35) arc (0:60:0.35);

      \\fill[mtxaxis] (0,0) circle (1.8pt)
        node[below] {$O$};

      \\node[mtxaxis] at (0.65,-0.85)
        {Bước 3};
    \\end{scope}
  \\end{tikzpicture}`,hash:"09fbbccb3b",asset:"svg-t6-c8-b36-h4"},{id:"t6-c8-b36-h5",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    
    \\fill[mtxmaunhat]
      (0,0)--(0:3.3)
      arc (0:65:3.3)--cycle;

    
    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(0:3.8)
      node[right] {$x$};

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(65:3.8)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.55) arc (0:65:0.55);

    
    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below left] {$O$};

    
    \\fill[mtxluc] (25:1.8) circle (2pt)
      node[above left] {$M$};

    \\fill[mtxluc] (45:2.7) circle (2pt)
      node[above right] {$N$};

    \\node[mtxmau] at (18:2.7)
      {Miền trong};
  \\end{tikzpicture}`,hash:"da096f3694",asset:"svg-t6-c8-b36-h5"},{id:"t6-c8-b36-h6",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:3.3)
      arc (0:65:3.3)--cycle;

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(0:3.8)
      node[right] {$x$};

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(65:3.8)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.55) arc (0:65:0.55);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below left] {$O$};

    \\fill[mtxcam] (2.4,0) circle (2pt)
      node[below] {$A$};

    \\fill[mtxcam] (65:2.4) circle (2pt)
      node[above left] {$B$};

    \\fill[mtxdo] (2.9,-0.85) circle (2pt)
      node[below] {$C$};

    \\fill[mtxdo] (105:2.5) circle (2pt)
      node[left] {$D$};

    \\fill[mtxluc] (32:2.1) circle (2pt)
      node[above right] {$M$};
  \\end{tikzpicture}`,hash:"c62c122a88",asset:"svg-t6-c8-b36-h6"},{id:"t6-c8-b36-h7",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(0:3.2)
      node[right] {$x$};

    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(45:3.2)
      node[above right] {$y$};

    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(105:2.9)
      node[above] {$z$};

    \\draw[mtxcam,thick]
      (0:0.65) arc (0:45:0.65);

    \\draw[mtxluc,thick]
      (45:1) arc (45:105:1);

    \\draw[mtxtim,thick]
      (0:1.45) arc (0:105:1.45);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below] {$O$};
  \\end{tikzpicture}`,hash:"1c43317be9",asset:"svg-t6-c8-b36-h7"},{id:"t6-c8-b36-h8",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(2.2,0)
      node[right] {$x$};

    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(-2.2,0)
      node[left] {$t$};

    \\draw[mtxcam,thick,-{Stealth}]
      (0,0)--(45:2.5)
      node[above right] {$y$};

    \\draw[mtxluc,thick,-{Stealth}]
      (0,0)--(120:2.5)
      node[above] {$z$};

    \\draw[mtxmuted]
      (0:0.6) arc (0:180:0.6);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below] {$O$};
  \\end{tikzpicture}`,hash:"668c4a9f66",asset:"svg-t6-c8-b36-h8"},{id:"t6-c8-b36-h9",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\coordinate (A) at (0,0);
    \\coordinate (B) at (3.5,0);
    \\coordinate (C) at (1.6,2.2);

    \\fill[mtxmaunhat] (A)--(B)--(C)--cycle;
    \\draw[mtxmau,thick] (A)--(B)--(C)--cycle;

    \\foreach \\p/\\pos in {A/below left,B/below right,C/above}{
      \\fill[mtxaxis] (\\p) circle (2pt)
        node[\\pos] {$\\p$};
    }

    \\pic[draw=mtxmau,angle radius=4mm]
      {angle=B--A--C};

    \\pic[draw=mtxcam,angle radius=4mm]
      {angle=C--B--A};

    \\pic[draw=mtxluc,angle radius=4mm]
      {angle=A--C--B};
  \\end{tikzpicture}`,hash:"7531b42e7a",asset:"svg-t6-c8-b36-h9"},{id:"t6-c8-b36-h10",source:"content-sources/chuong-8/T6-C8-B36.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:3)
      arc (0:60:3)--cycle;

    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(0:3.6);

    \\draw[mtxmau,thick,-{Stealth}]
      (0,0)--(60:3.4);

    \\draw[mtxmau]
      (0:0.55) arc (0:60:0.55);

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below left] {$O$};

    \\fill[mtxaxis] (0:2.7) circle (2pt)
      node[below] {$A$};

    \\fill[mtxaxis] (60:2.7) circle (2pt)
      node[above left] {$B$};

    \\fill[mtxluc] (30:1.8) circle (2pt)
      node[above right] {$M$};

    \\fill[mtxdo] (2,-0.7) circle (2pt)
      node[below] {$N$};
  \\end{tikzpicture}`,hash:"4c4c9189ea",asset:"svg-t6-c8-b36-h10"},{id:"t6-c8-b37-h1",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:1.25)
      arc (0:60:1.25)--cycle;

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(0:3.5)
      node[right] {$x$};

    \\draw[mtxmau,very thick,-{Stealth}]
      (0,0)--(60:3.3)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.75) arc (0:60:0.75);

    \\node[mtxmau] at (30:1.35)
      {$60^\\circ$};

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below left] {$O$};
  \\end{tikzpicture}`,hash:"bba1df6d6c",asset:"svg-t6-c8-b37-h1"},{id:"t6-c8-b37-h2",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,scale=0.82]
    
    \\fill[mtxmaunhat]
      (-2.65,0) arc (180:0:2.65)--cycle;

    \\draw[mtxaxis,thick]
      (-2.65,0) arc (180:0:2.65)--cycle;

    \\draw[mtxmuted]
      (0:1.7) arc (0:180:1.7);

    
    \\foreach \\a in {0,5,...,180}{
      \\draw[mtxaxis]
        (\\a:2.65)--(\\a:2.53);
    }

    
    \\foreach \\a in {0,10,...,180}{
      \\draw[mtxaxis,thick]
        (\\a:2.65)--(\\a:2.42);
    }

    
    \\foreach \\a in {0,30,...,180}{
      \\pgfmathtruncatemacro{\\b}{180-\\a}
      \\node[mtxaxis] at (\\a:2.16) {\\a};
      \\node[mtxmuted] at (\\a:1.48) {\\b};
    }

    
    \\draw[mtxmau,line width=1.5pt,-{Stealth}]
      (0,0)--(3.05,0)
      node[right] {$x$};

    \\draw[mtxcam,line width=1.5pt,-{Stealth}]
      (0,0)--(60:3.2)
      node[above] {$y$};

    \\draw[mtxmau,thick]
      (0:0.6) arc (0:60:0.6);

    \\node[mtxmau] at (30:1)
      {$60^\\circ$};

    \\fill[mtxaxis] (0,0) circle (2pt)
      node[below=3pt] {$O$};
  \\end{tikzpicture}`,hash:"6e64972a86",asset:"svg-t6-c8-b37-h2"},{id:"t6-c8-b37-h3",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize,scale=0.85]
        \\fill[mtxmaunhat]
          (-2.5,0) arc (180:0:2.5)--cycle;

        \\draw[mtxaxis,thick]
          (-2.5,0) arc (180:0:2.5)--cycle;

        \\foreach \\a in {0,10,...,180}{
          \\draw[mtxaxis]
            (\\a:2.5)--(\\a:2.35);
        }

        \\foreach \\a in {0,30,...,180}{
          \\node[mtxaxis] at (\\a:2.02) {\\a};
        }

        \\draw[mtxmau,very thick,-{Stealth}]
          (0,0)--(3,0)
          node[right] {$x$};

        \\draw[mtxcam,very thick,-{Stealth}]
          (0,0)--(120:3)
          node[above] {$y$};

        \\draw[mtxmau,thick]
          (0:0.65) arc (0:120:0.65);

        \\node[mtxmau] at (60:1.05)
          {$120^\\circ$};

        \\fill[mtxaxis] (0,0) circle (2pt)
          node[below] {$O$};

        \\fill[mtxcam] (120:2.5) circle (2pt)
          node[left] {$M$};
      \\end{tikzpicture}`,hash:"a4866f9c6b",asset:"svg-t6-c8-b37-h3"},{id:"t6-c8-b37-h4",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\begin{scope}
      \\draw[mtxmau,thick]
        (0:2)--(0,0)--(40:2);

      \\draw[mtxmau]
        (0:0.55) arc (0:40:0.55);

      \\node at (20:1.05) {$40^\\circ$};
      \\node[below] at (0,0) {$A$};
    \\end{scope}

    \\begin{scope}[shift={(3,0)}]
      \\draw[mtxcam,thick]
        (0:1.8)--(0,0)--(70:2);

      \\draw[mtxcam]
        (0:0.55) arc (0:70:0.55);

      \\node at (35:1.05) {$70^\\circ$};
      \\node[below] at (0,0) {$B$};
    \\end{scope}
  \\end{tikzpicture}`,hash:"1801b7a150",asset:"svg-t6-c8-b37-h4"},{id:"t6-c8-b37-h5",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:1.3)
      arc (0:45:1.3)--cycle;

    \\draw[mtxmau,very thick]
      (0:2.7)--(0,0)--(45:2.7);

    \\draw[mtxmau,thick]
      (0:0.65) arc (0:45:0.65);

    \\node at (22.5:1.45) {$45^\\circ$};
    \\fill[mtxaxis] (0,0) circle (1.8pt)
      node[below left] {$O$};
  \\end{tikzpicture}`,hash:"d8a4e4b1ac",asset:"svg-t6-c8-b37-h5"},{id:"t6-c8-b37-h6",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\coordinate (O) at (0,0);
    \\coordinate (A) at (2.4,0);
    \\coordinate (B) at (0,2.4);

    \\fill[mtxmaunhat]
      (0,0) rectangle (0.65,0.65);

    \\draw[mtxmau,very thick] (A)--(O)--(B);

    \\pic[draw=mtxmau,thick,angle radius=6mm]
      {right angle=A--O--B};

    \\node at (1.1,1.1) {$90^\\circ$};

    \\fill[mtxaxis] (O) circle (1.8pt)
      node[below left] {$O$};
  \\end{tikzpicture}`,hash:"0f894ed7c3",asset:"svg-t6-c8-b37-h6"},{id:"t6-c8-b37-h7",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:1.1)
      arc (0:120:1.1)--cycle;

    \\draw[mtxmau,very thick]
      (0:2.4)--(0,0)--(120:2.4);

    \\draw[mtxmau,thick]
      (0:0.65) arc (0:120:0.65);

    \\node at (60:1.35) {$120^\\circ$};
    \\fill[mtxaxis] (0,0) circle (1.8pt)
      node[below] {$O$};
  \\end{tikzpicture}`,hash:"a54fb666d9",asset:"svg-t6-c8-b37-h7"},{id:"t6-c8-b37-h8",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\fill[mtxmaunhat]
      (0,0)--(0:1.1)
      arc (0:180:1.1)--cycle;

    \\draw[mtxmau,very thick]
      (-2,0)--(2,0);

    \\draw[mtxmau,thick]
      (0:0.7) arc (0:180:0.7);

    \\node at (0,1.4) {$180^\\circ$};
    \\fill[mtxaxis] (0,0) circle (1.8pt)
      node[below] {$O$};
  \\end{tikzpicture}`,hash:"de144b80e9",asset:"svg-t6-c8-b37-h8"},{id:"t6-c8-b37-h9",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    
    \\draw[mtxmau,very thick]
      (3.7,0)--(0,0)--(0,2.6);

    
    \\filldraw[fill=mtxcamnhat,draw=mtxcam,thick]
      (0,0)--(3,0)--(0,2.1)--cycle;

    \\draw[mtxcam,thick]
      (0.35,0.3)--(1.9,0.3)--(0.35,1.385)--cycle;

    \\draw[mtxmau,thick]
      (0,0.3)--(0.3,0.3)--(0.3,0);

    \\fill[mtxaxis] (0,0) circle (1.8pt)
      node[below left] {$O$};

    \\node[below] at (3.5,0) {$x$};
    \\node[left] at (0,2.5) {$y$};
    \\node[mtxaxis] at (1.8,1.5) {Êke};
  \\end{tikzpicture}`,hash:"424e028770",asset:"svg-t6-c8-b37-h9"},{id:"t6-c8-b37-h10",source:"content-sources/chuong-8/T6-C8-B37.tex",engine:"svg",tikz:`\\begin{tikzpicture}[font=\\footnotesize]
    \\foreach \\pos/\\gio in {0/3,2.8/6}{
      \\begin{scope}[shift={(\\pos,0)}]
        \\filldraw[fill=mtxmaunhat,draw=mtxaxis,thick]
          (0,0) circle (1.05);

        \\foreach \\n in {1,...,12}{
          \\draw[mtxaxis]
            ({90-30*\\n}:0.95)--
            ({90-30*\\n}:1.05);
        }

        \\node at (90:0.77) {$12$};
        \\node at (0:0.77) {$3$};
        \\node at (270:0.77) {$6$};
        \\node at (180:0.77) {$9$};

        
        \\draw[mtxmau,very thick,-{Stealth}]
          (0,0)--(90:0.62);

        
        \\draw[mtxcam,very thick,-{Stealth}]
          (0,0)--({90-30*\\gio}:0.43);

        \\fill[mtxaxis] (0,0) circle (1.7pt);

        \\node[below] at (0,-1.12)
          {\\gio\\ giờ};
      \\end{scope}
    }
  \\end{tikzpicture}`,hash:"29e421f0e0",asset:"svg-t6-c8-b37-h10"},{id:"thi-thu-hk1-2026-de-01-h1",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize}
]


\\begin{scope}[shift={(0,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.6,0) rectangle (0.6,1.2);
\\node at (0,-0.35) {Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.85,0.6)--(0,1.2)--(0.85,0.6)
--(0,0)--cycle;
\\node at (0,-0.35) {Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0.65)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(90:0.75)--(162:0.75)--(234:0.75)
--(306:0.75)--(18:0.75)--cycle;
\\node at (0,-1) {Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0.65)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(0:0.75)--(60:0.75)--(120:0.75)
--(180:0.75)--(240:0.75)--(300:0.75)--cycle;
\\node at (0,-1) {Hình 4};
\\end{scope}

\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-01-h1-svg"},{id:"thi-thu-hk1-2026-de-01-h2",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize}
]


\\begin{scope}[shift={(0,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.85,0)--(0.4,0)--(0.85,0.9)
--(-0.4,0.9)--cycle;
\\node at (0,-0.35) {Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.85,0)--(0.85,0)--(0.45,0.9)
--(-0.45,0.9)--cycle;
\\node at (0,-0.35) {Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0.6)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(0,0) circle (0.6);
\\node at (0,-0.95) {Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.7,0)--(0.7,0)--(0,1.2124)--cycle;
\\node at (0,-0.35) {Hình 4};
\\end{scope}

\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-01-h2-svg"},{id:"thi-thu-hk1-2026-de-01-h3",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize}
]


\\begin{scope}[shift={(0,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.8,0.25)--(0,0.25)--(0,0)
--(0.8,0.6)--(0,1.2)--(0,0.95)
--(-0.8,0.95)--cycle;
\\node at (0,-0.35) {Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.8,0)--(0.8,0)--(0.4,0.95)
--(-0.4,0.95)--cycle;
\\node at (0,-0.35) {Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0.6)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.25,0.75)--(0.25,0.75)
--(0.25,0.25)--(0.75,0.25)
--(0.75,-0.25)--(0.25,-0.25)
--(0.25,-0.75)--(-0.25,-0.75)
--(-0.25,-0.25)--(-0.75,-0.25)
--(-0.75,0.25)--(-0.25,0.25)--cycle;
\\node at (0,-1) {Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0)}]
\\draw[mtxaxis,fill=mtxmaunhat]
(-0.7,0)--(0.7,0)--(0.7,0.35)
--(-0.2,0.35)--(-0.2,1.15)
--(-0.7,1.15)--cycle;
\\node at (0,-0.35) {Hình 4};
\\end{scope}

\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-01-h3-svg"},{id:"thi-thu-hk1-2026-de-01-h4",engine:"svg",tikz:`\\begin{tikzpicture}[
x=0.46cm,y=0.46cm,
line width=0.8pt,
every node/.style={font=\\footnotesize}
]


\\fill[mtxcamnhat]
(0,0)--(12,0)--(12,4)--(6,4)
--(6,8)--(0,8)--cycle;


\\begin{scope}
\\clip
(0,0)--(12,0)--(12,4)--(6,4)
--(6,8)--(0,8)--cycle;

\\foreach \\x in {0,0.5,...,12}{
\\draw[mtxmuted,line width=0.25pt]
(\\x,0)--(\\x,8);
}

\\foreach \\y in {0,0.5,...,8}{
\\draw[mtxmuted,line width=0.25pt]
(0,\\y)--(12,\\y);
}
\\end{scope}


\\draw[mtxaxis,line width=1.2pt]
(0,0)--(12,0)--(12,4)--(6,4)
--(6,8)--(0,8)--cycle;


\\draw[mtxaxis] (0,-0.15)--(0,-0.8);
\\draw[mtxaxis] (12,-0.15)--(12,-0.8);

\\draw[mtxaxis,<->]
(0,-0.5)--(12,-0.5)
node[midway,below] {$12$ m};


\\draw[mtxaxis] (-0.15,0)--(-0.8,0);
\\draw[mtxaxis] (-0.15,8)--(-0.8,8);

\\draw[mtxaxis,<->]
(-0.5,0)--(-0.5,8)
node[midway,left] {$8$ m};


\\draw[mtxaxis] (0,8.15)--(0,8.8);
\\draw[mtxaxis] (6,8.15)--(6,8.8);

\\draw[mtxaxis,<->]
(0,8.5)--(6,8.5)
node[midway,above] {$6$ m};


\\draw[mtxaxis] (12.15,0)--(12.8,0);
\\draw[mtxaxis] (12.15,4)--(12.8,4);

\\draw[mtxaxis,<->]
(12.5,0)--(12.5,4)
node[midway,right] {$4$ m};


\\node[
fill=white,
draw=mtxaxis,
rounded corners=3pt,
inner sep=4pt
] at (3,5) {\\textbf{SÂN TRƯỜNG}};

\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-01-h4-svg"},{id:"thi-thu-hk1-2026-de-01-h5",engine:"svg",tikz:`\\begin{tikzpicture}[
x=0.48cm,y=0.48cm,
every node/.style={font=\\footnotesize}
]

\\fill[mtxmaunhat] (0,0) rectangle (6,8);
\\fill[mtxlucnhat] (6,0) rectangle (12,4);

\\draw[mtxaxis,line width=1pt]
(0,0)--(12,0)--(12,4)--(6,4)
--(6,8)--(0,8)--cycle;

\\draw[mtxaxis,dashed,line width=0.9pt]
(6,0)--(6,4);

\\node at (3,4) {Hình 1};
\\node at (9,2) {Hình 2};

\\node[above] at (3,8) {$6$ m};
\\node[left] at (0,4) {$8$ m};
\\node[above] at (9,4) {$6$ m};
\\node[right] at (12,2) {$4$ m};
\\node[below] at (6,0) {$12$ m};

\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-01-h5-svg"},{id:"thi-thu-hk1-2026-de-02-h1",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize},
hinh/.style={draw=mtxaxis,fill=mtxmaunhat}
]

\\begin{scope}[shift={(0,0)}]
\\draw[hinh]
(-0.65,0)--(0.65,0)--(0,1.05)--cycle;
\\node at (0,-0.35){Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[hinh] (-0.75,0) rectangle (0.75,0.95);
\\node at (0,-0.35){Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0)}]
\\draw[hinh]
(-0.8,0)--(0.55,0)--(0.9,0.95)
--(-0.45,0.95)--cycle;
\\node at (0,-0.35){Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0)}]
\\draw[hinh]
(-0.8,0.55)--(0,1.15)--(0.8,0.55)
--(0,-0.05)--cycle;
\\node at (0,-0.35){Hình 4};
\\end{scope}
\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-02-h1-svg"},{id:"thi-thu-hk1-2026-de-02-h2",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize},
hinh/.style={draw=mtxaxis,fill=mtxmaunhat}
]

\\begin{scope}[shift={(0,0)}]
\\draw[hinh]
(0,-0.05)
.. controls (-0.25,0.15) and (-0.78,0.48)
.. (-0.72,0.80)
.. controls (-0.68,1.20) and (-0.20,1.25)
.. (0,0.93)
.. controls (0.20,1.25) and (0.68,1.20)
.. (0.72,0.80)
.. controls (0.78,0.48) and (0.25,0.15)
.. (0,-0.05)--cycle;
\\node at (0,-0.35){Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[hinh]
(-0.8,0)--(0.5,0)--(0.9,0.95)
--(-0.4,0.95)--cycle;
\\node at (0,-0.35){Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0)}]
\\draw[hinh]
(-0.7,0)--(0.8,0)--(0.8,0.35)
--(-0.15,0.35)--(-0.15,1.05)
--(-0.7,1.05)--cycle;
\\node at (0,-0.35){Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0)}]
\\draw[hinh]
(-0.75,0)--(0.75,0)--(-0.75,1)--cycle;
\\node at (0,-0.35){Hình 4};
\\end{scope}
\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-02-h2-svg"},{id:"thi-thu-hk1-2026-de-02-h3",engine:"svg",tikz:`\\begin{tikzpicture}[
x=1cm,y=1cm,
line width=0.8pt,
every node/.style={font=\\footnotesize},
hinh/.style={draw=mtxaxis,fill=mtxmaunhat}
]

\\begin{scope}[shift={(0,0)}]
\\draw[hinh]
(-0.7,0)--(0.7,0)--(0,1.1)--cycle;
\\node at (0,-0.35){Hình 1};
\\end{scope}


\\begin{scope}[shift={(2,0)}]
\\draw[hinh]
(-0.8,0)--(0.8,0)--(0.45,0.95)
--(-0.45,0.95)--cycle;
\\node at (0,-0.35){Hình 2};
\\end{scope}


\\begin{scope}[shift={(4,0)}]
\\draw[hinh] (-0.8,0) rectangle (0.8,0.9);
\\node at (0,-0.35){Hình 3};
\\end{scope}


\\begin{scope}[shift={(6,0.5)}]
\\draw[hinh]
(90:0.75)--(126:0.32)--(162:0.75)
--(198:0.32)--(234:0.75)--(270:0.32)
--(306:0.75)--(342:0.32)--(18:0.75)
--(54:0.32)--cycle;
\\node at (0,-0.85){Hình 4};
\\end{scope}
\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-02-h3-svg"},{id:"thi-thu-hk1-2026-de-02-h4",engine:"svg",tikz:`\\begin{tikzpicture}[
x=0.42cm,y=0.42cm,
line width=0.8pt,
every node/.style={font=\\footnotesize}
]

\\fill[mtxcamnhat] (0,0) rectangle (14,9);
\\fill[pattern=north east lines,pattern color=mtxmuted]
(0,0) rectangle (14,9);
\\draw[mtxaxis,thick] (0,0) rectangle (14,9);


\\fill[mtxlucnhat] (1,1) rectangle (13,8);
\\draw[mtxaxis,thick] (1,1) rectangle (13,8);


\\foreach \\a in {2.3,4.2,6.1,8,9.9,11.8}{
\\foreach \\b in {2.2,6.8}{
\\draw[mtxluc,line width=0.7pt]
(\\a,\\b-0.42)--(\\a,\\b);
\\fill[mtxluc]
(\\a,\\b-0.25)
ellipse[x radius=0.24cm,y radius=0.08cm];
\\foreach \\g in {0,72,144,216,288}{
\\fill[mtxtimnhat,draw=mtxtim]
($(\\a,\\b)+(\\g:0.095cm)$)
circle[radius=0.075cm];
}
\\fill[mtxcam] (\\a,\\b)
circle[radius=0.05cm];
}
}

\\node[
draw=mtxaxis,
fill=white,
rounded corners=3pt,
inner sep=4pt,
font=\\footnotesize\\bfseries
] at (7,4.5){BỒN HOA};


\\draw[mtxmuted] (0,9.15)--(0,10.1);
\\draw[mtxmuted] (14,9.15)--(14,10.1);
\\draw[mtxaxis,<->]
(0,9.8)--(14,9.8)
node[midway,above]{$14$ m};


\\draw[mtxmuted] (-0.2,0)--(-1.2,0);
\\draw[mtxmuted] (-0.2,9)--(-1.2,9);
\\draw[mtxaxis,<->]
(-0.8,0)--(-0.8,9)
node[midway,left]{$9$ m};


\\draw[mtxaxis,<->]
(0,4.5)--(1,4.5)
node[midway,above,fill=white,inner sep=1pt]
{$1$ m};


\\fill[mtxcamnhat] (1,-1.3) rectangle (2,-0.6);
\\fill[pattern=north east lines,pattern color=mtxmuted]
(1,-1.3) rectangle (2,-0.6);
\\draw[mtxaxis] (1,-1.3) rectangle (2,-0.6);
\\node[anchor=west] at (2.3,-0.95){Lối đi};

\\fill[mtxlucnhat] (7,-1.3) rectangle (8,-0.6);
\\draw[mtxaxis] (7,-1.3) rectangle (8,-0.6);
\\node[anchor=west] at (8.3,-0.95){Bồn hoa};
\\end{tikzpicture}`,asset:"thi-thu-hk1-2026-de-02-h4-svg"}]},Sn={schema:Bn,kind:An,updatedAt:Dn,updatedBy:Hn,data:jn},Ln=3,_n="games",Vn="2026-11-02T21:46:09+07:00",Pn="tmath-admin",Gn={keywords:[{id:"bach-dang",keyword:"Bạch Đằng",category:"dia-danh",difficulty:"de",hint1:"Một dòng sông ở vùng Đông Bắc nước ta, đổ ra vịnh Bắc Bộ; nơi quân dân ta từng cắm cọc gỗ nhọn dưới lòng sông để đánh giặc.",hint2:"Ba lần đánh thắng quân xâm lược phương Bắc diễn ra tại đây: năm 938 (Ngô Quyền), năm 981 (Lê Hoàn) và năm 1288 (Trần Hưng Đạo).",explanation:"Sông Bạch Đằng chảy qua vùng giáp ranh giữa Quảng Ninh và Hải Phòng, đổ ra biển ở cửa Nam Triệu. Đây là nơi diễn ra ba trận thủy chiến lừng lẫy: Ngô Quyền đánh tan quân Nam Hán năm 938, Lê Hoàn phá quân Tống năm 981 và Trần Hưng Đạo đại phá quân Nguyên năm 1288. Cả ba trận đều dùng thế trận cọc gỗ nhọn cắm ngầm dưới lòng sông, kết hợp lợi dụng thủy triều lên xuống. Chiến thắng năm 938 đã giành lại nền độc lập hoàn toàn cho dân tộc.",keyFacts:["Ba trận thủy chiến lớn diễn ra vào các năm 938, 981 và 1288.","Quân ta cắm cọc gỗ nhọn dưới lòng sông và lợi dụng thủy triều.","Chiến thắng năm 938 của Ngô Quyền giành lại độc lập hoàn toàn cho dân tộc."],quiz:{question:"Chiến thắng Bạch Đằng năm 938 có ý nghĩa lịch sử nào?",options:["Chấm dứt thời kì Bắc thuộc, mở ra thời kì độc lập lâu dài cho dân tộc","Đánh tan cuộc xâm lược lần thứ ba của quân Nguyên","Buộc thực dân Pháp phải kí Hiệp định Giơ-ne-vơ","Đánh dấu việc dời đô từ Hoa Lư ra Thăng Long"],answer:0,explanation:"Năm 938, Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng, giành lại độc lập hoàn toàn, kết thúc thời kì Bắc thuộc."},image:null,sources:["https://baophapluat.vn/duong-bach-dang-ba-lan-mau-do-nhuom-dong-song-phan-1-post143759.html","https://en.wikipedia.org/wiki/Battle_of_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng"],status:"published"},{id:"dien-bien-phu",keyword:"Điện Biên Phủ",category:"dia-danh",difficulty:"de",hint1:"Một thung lũng lòng chảo rộng lớn ở vùng núi Tây Bắc, nơi thực dân Pháp từng xây dựng tập đoàn cứ điểm mạnh nhất ở Đông Dương.",hint2:"Chiến dịch tại đây mở màn bằng trận đánh cứ điểm Him Lam vào mùa xuân năm 1954 và kết thúc thắng lợi vào tháng 5 cùng năm.",explanation:"Điện Biên Phủ thuộc tỉnh Điện Biên, nơi thực dân Pháp xây dựng tập đoàn cứ điểm gồm 49 cứ điểm, chia thành ba phân khu. Chiến dịch Điện Biên Phủ diễn ra từ ngày 13/3 đến ngày 7/5/1954. Quân ta tiêu diệt và bắt sống hơn 16.000 quân địch, bắt sống tướng De Castries cùng toàn bộ Bộ chỉ huy tập đoàn cứ điểm. Chiến thắng này đập tan kế hoạch Nava, góp phần quyết định buộc Pháp phải kí Hiệp định Giơ-ne-vơ, lập lại hòa bình ở Đông Dương.",keyFacts:["Tập đoàn cứ điểm gồm 49 cứ điểm, chia thành ba phân khu.","Chiến dịch diễn ra từ ngày 13/3 đến ngày 7/5/1954.","Thắng lợi góp phần quyết định buộc Pháp kí Hiệp định Giơ-ne-vơ."],quiz:{question:"Ý nghĩa quan trọng nhất của chiến thắng Điện Biên Phủ năm 1954 là gì?",options:["Mở đầu cuộc kháng chiến chống Mĩ, cứu nước","Đập tan kế hoạch Nava, góp phần quyết định buộc Pháp kí Hiệp định Giơ-ne-vơ","Giải phóng hoàn toàn miền Nam, thống nhất đất nước","Khai sinh nước Việt Nam Dân chủ Cộng hòa"],answer:1,explanation:"Chiến thắng Điện Biên Phủ đập tan kế hoạch Nava và tạo cơ sở quyết định để Hiệp định Giơ-ne-vơ được kí kết, lập lại hòa bình ở Đông Dương."},image:null,sources:["https://chinhphu.vn/giai-doan-1945-1954-khang-chien-va-kien-quoc/vii-chien-dich-dien-bien-phu-toan-thang-hiep-dinh-gionevo-duoc-ky-ket-10001574","https://baolaocai.vn/70-nam-chien-thang-dien-bien-phu-56-ngay-dem-chan-dong-dia-cau-post381188.html"],status:"published"},{id:"pac-bo",keyword:"Pác Bó",category:"dia-danh",difficulty:"trung-binh",hint1:"Một vùng núi đá vôi sát biên giới Việt – Trung ở tỉnh Cao Bằng, có dòng suối mang tên Lê-nin và ngọn núi mang tên Các Mác.",hint2:"Đầu năm 1941, sau khoảng 30 năm hoạt động ở nước ngoài, Nguyễn Ái Quốc trở về nước và chọn nơi này để ở, làm việc và trực tiếp lãnh đạo cách mạng.",explanation:"Pác Bó thuộc tỉnh Cao Bằng, gần cột mốc 108 trên biên giới Việt – Trung. Ngày 28/1/1941, Nguyễn Ái Quốc về nước sau khoảng 30 năm bôn ba tìm đường cứu nước và chọn Pác Bó làm nơi ở, làm việc. Tháng 5/1941, tại lán Khuổi Nặm, Hội nghị Trung ương 8 của Đảng do Người chủ trì đã đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và quyết định thành lập Mặt trận Việt Minh. Ngày nay, Pác Bó là Khu di tích lịch sử quốc gia đặc biệt.",keyFacts:["Ngày 28/1/1941, Nguyễn Ái Quốc về nước, đến Pác Bó.","Tháng 5/1941, Hội nghị Trung ương 8 họp tại lán Khuổi Nặm.","Hội nghị đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, thành lập Mặt trận Việt Minh."],quiz:{question:"Vì sao Pác Bó là địa danh quan trọng trong lịch sử cách mạng Việt Nam?",options:["Nơi diễn ra trận đánh cuối cùng của cuộc kháng chiến chống Pháp","Nơi Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập","Nơi Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng và Hội nghị Trung ương 8 họp năm 1941","Nơi kí kết Hiệp định Pa-ri về Việt Nam"],answer:2,explanation:"Năm 1941, Nguyễn Ái Quốc về nước tại Pác Bó; Hội nghị Trung ương 8 họp tại đây đã đặt nhiệm vụ giải phóng dân tộc lên hàng đầu."},image:null,sources:["https://nhandan.vn/ocop/nam-1941-bac-ho-ve-nuoc-lanh-dao-cach-mang-post942158.html","https://baophapluat.vn/chu-tich-nuoc-phat-huy-gia-tri-cua-khu-di-tich-lich-su-quoc-gia-dac-biet-pac-bo-post515235.html"],status:"published"},{id:"tan-trao",keyword:"Tân Trào",category:"dia-danh",difficulty:"kho",hint1:"Một làng nhỏ ở vùng núi tỉnh Tuyên Quang, có ngôi đình và cây đa cổ thụ gắn với những ngày chuẩn bị Tổng khởi nghĩa; từng được chọn làm Thủ đô Khu giải phóng.",hint2:"Giữa tháng 8/1945, nơi đây diễn ra Hội nghị toàn quốc của Đảng và Quốc dân Đại hội; Giải phóng quân làm lễ xuất quân dưới gốc đa, tiến về Thái Nguyên.",explanation:"Tân Trào thuộc tỉnh Tuyên Quang, được chọn làm Thủ đô Khu giải phóng khi khu này được thành lập (tháng 6/1945). Từ ngày 13 đến 15/8/1945, Hội nghị toàn quốc của Đảng họp tại đây, quyết định phát động Tổng khởi nghĩa trong cả nước. Ngày 16/8/1945, Quốc dân Đại hội họp tại đình Tân Trào, tán thành chủ trương Tổng khởi nghĩa và bầu ra Ủy ban Dân tộc giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch. Chiều cùng ngày, Giải phóng quân làm lễ xuất quân dưới gốc đa Tân Trào.",keyFacts:["Được chọn làm Thủ đô Khu giải phóng (tháng 6/1945).","Ngày 16/8/1945, Quốc dân Đại hội họp tại đình Tân Trào.","Giải phóng quân làm lễ xuất quân dưới gốc đa Tân Trào."],quiz:{question:"Quốc dân Đại hội họp ở Tân Trào tháng 8/1945 đã có quyết định quan trọng nào?",options:["Tán thành chủ trương Tổng khởi nghĩa và bầu ra Ủy ban Dân tộc giải phóng Việt Nam","Kí Hiệp định Sơ bộ với thực dân Pháp","Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân","Thông qua bản Hiến pháp đầu tiên của nước ta"],answer:0,explanation:"Quốc dân Đại hội Tân Trào (16/8/1945) tán thành chủ trương Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh và bầu Ủy ban Dân tộc giải phóng Việt Nam."},image:null,sources:["https://nhandan.vn/tro-lai-tan-trao-post768717.html","https://danchuphapluat.vn/cach-mang-thang-81945-moc-son-choi-loi-trong-lich-su-dan-toc-5893.html","https://thuonghieucongluan.com.vn/ha-noi-da-hoi-sinh-manh-me-trong-cach-mang-thang-tam-a232163.html"],status:"published"},{id:"dinh-doc-lap",keyword:"Dinh Độc Lập",category:"dia-danh",difficulty:"de",hint1:"Một công trình kiến trúc lớn ở trung tâm TP Hồ Chí Minh, phía trước có bãi cỏ rộng; ngày nay còn được gọi là Hội trường Thống Nhất.",hint2:"Trưa 30/4/1975, xe tăng Quân giải phóng húc đổ cổng chính của nơi này và cờ cách mạng tung bay trên nóc lúc 11 giờ 30 phút.",explanation:"Dinh Độc Lập nằm ở trung tâm TP Hồ Chí Minh, được xây dựng từ năm 1962 đến năm 1966 theo thiết kế của kiến trúc sư Ngô Viết Thụ, thay cho Dinh Norodom cũ thời Pháp thuộc. Đây từng là nơi làm việc của Tổng thống chính quyền Sài Gòn. Trưa 30/4/1975, xe tăng Quân giải phóng tiến vào Dinh, lá cờ cách mạng tung bay trên nóc Dinh lúc 11 giờ 30 phút, đánh dấu Chiến dịch Hồ Chí Minh toàn thắng. Năm 2009, nơi đây được xếp hạng Di tích quốc gia đặc biệt.",keyFacts:["Xây dựng từ năm 1962 đến 1966, do kiến trúc sư Ngô Viết Thụ thiết kế.","11 giờ 30 phút ngày 30/4/1975, cờ cách mạng tung bay trên nóc Dinh.","Được xếp hạng Di tích quốc gia đặc biệt năm 2009."],quiz:{question:"Sự kiện xe tăng Quân giải phóng tiến vào Dinh Độc Lập trưa 30/4/1975 có ý nghĩa gì?",options:["Mở đầu cuộc Tổng tiến công và nổi dậy mùa Xuân 1975","Buộc Mĩ phải kí Hiệp định Pa-ri","Kết thúc cuộc kháng chiến chống thực dân Pháp","Đánh dấu Chiến dịch Hồ Chí Minh toàn thắng, Sài Gòn được giải phóng"],answer:3,explanation:"Việc quân giải phóng tiến vào Dinh Độc Lập và cắm cờ trên nóc Dinh là dấu mốc Chiến dịch Hồ Chí Minh toàn thắng."},image:null,sources:["https://baolaocai.vn/dinh-doc-lap-bieu-tuong-lich-su-vinh-cuu-cua-tphcm-va-cua-dan-toc-post383424.html","https://vi.wikipedia.org/wiki/Dinh_Norodom","https://www.sggp.org.vn/ngay-30-4-1975-giai-phong-sai-gon-chien-dich-ho-chi-minh-toan-thang-post283287.html"],accept:["Hội trường Thống Nhất","Dinh Thống Nhất"],status:"published"},{id:"dia-dao-cu-chi",keyword:"Địa đạo Củ Chi",category:"dia-danh",difficulty:"de",hint1:"Một hệ thống đường hầm dài khoảng 250 km nằm dưới lòng đất ở vùng ngoại thành phía tây bắc TP Hồ Chí Minh, có nơi ăn, ngủ, hội họp, trạm phẫu thuật và bếp Hoàng Cầm.",hint2:"Những đoạn đầu tiên được đào từ năm 1948, hệ thống được mở rộng mạnh trong kháng chiến chống Mĩ; năm 2015 được xếp hạng Di tích quốc gia đặc biệt.",explanation:"Địa đạo Củ Chi nằm cách trung tâm TP Hồ Chí Minh khoảng 70 km về phía tây bắc. Những đoạn địa đạo đầu tiên được đào từ năm 1948 để cất giấu tài liệu, vũ khí và cán bộ; trong kháng chiến chống Mĩ, hệ thống được mở rộng lên khoảng 250 km. Dưới lòng đất có nơi ăn, ngủ, hội họp, trạm phẫu thuật, giếng nước, bếp Hoàng Cầm và công sự chiến đấu. Địa đạo là biểu tượng cho ý chí kiên cường và sự sáng tạo của quân dân Củ Chi.",keyFacts:["Tổng chiều dài hệ thống khoảng 250 km.","Những đoạn địa đạo đầu tiên được đào từ năm 1948.","Được xếp hạng Di tích quốc gia đặc biệt năm 2015."],quiz:{question:"Địa đạo Củ Chi thể hiện điều gì trong cuộc kháng chiến của nhân dân ta?",options:["Sức mạnh vượt trội của lực lượng không quân","Ý chí kiên cường và sự sáng tạo của quân dân trong chiến tranh nhân dân","Sự tham chiến trực tiếp của quân đội nước ngoài","Việc xây dựng một kinh đô mới cho đất nước"],answer:1,explanation:"Quân dân Củ Chi tự đào hệ thống đường hầm dài khoảng 250 km để trú ẩn và chiến đấu, thể hiện ý chí bám đất, bám làng và sự sáng tạo."},image:null,sources:["https://baophapluat.vn/ky-tich-cu-chi-post329504.html","https://hoatieu.vn/phap-luat/quyet-dinh-2367-qd-ttg-ve-xep-hang-di-tich-quoc-gia-dac-biet-104041"],status:"published"},{id:"hoang-thanh-thang-long",keyword:"Hoàng thành Thăng Long",category:"dia-danh",difficulty:"trung-binh",hint1:"Khu di tích ở trung tâm Hà Nội, từng là nơi đặt cung điện và triều đình của nhiều vương triều; có Đoan Môn, Cửa Bắc, Kỳ đài (Cột cờ) và bậc rồng đá điện Kính Thiên.",hint2:"Năm 2010, khu trung tâm của di tích này được UNESCO ghi danh là Di sản văn hóa thế giới, đúng năm kỉ niệm 1000 năm Lý Thái Tổ dời đô từ Hoa Lư.",explanation:"Năm 1010, Lý Thái Tổ ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư ra Đại La và đổi tên là Thăng Long. Từ đó, Hoàng thành Thăng Long là trung tâm quyền lực của nhiều triều đại như Lý, Trần, Lê, Mạc, Nguyễn. Khu di tích có Đoan Môn, nền điện Kính Thiên, Kỳ đài và khu khảo cổ học 18 Hoàng Diệu với nhiều lớp dấu tích qua các thời kì. Năm 2010, Khu trung tâm Hoàng thành Thăng Long – Hà Nội được UNESCO ghi danh là Di sản văn hóa thế giới.",keyFacts:["Năm 1010, Lý Thái Tổ dời đô từ Hoa Lư ra Thăng Long.","Là trung tâm quyền lực của nhiều triều đại Việt Nam.","Được UNESCO ghi danh là Di sản văn hóa thế giới năm 2010."],quiz:{question:"Vì sao Hoàng thành Thăng Long được UNESCO ghi danh là Di sản văn hóa thế giới?",options:["Là nơi diễn ra chiến dịch Điện Biên Phủ","Là công trình kiến trúc hiện đại nhất châu Á","Là trung tâm quyền lực qua nhiều triều đại, lưu giữ nhiều tầng dấu tích lịch sử và văn hóa","Là nơi kí kết Hiệp định Pa-ri về Việt Nam"],answer:2,explanation:"Hoàng thành Thăng Long gắn với các sự kiện lịch sử trọng đại qua hơn 1000 năm và lưu giữ dấu tích của nhiều thời kì, nhiều nền văn hóa giao thoa."},image:null,sources:["https://special.nhandan.vn/hoang-thanh-Thang-Long/index.html","https://scov.gov.vn/ban-sac-van-hoa/khu-di-tich-hoang-thanh-thang-long-ha-noi.html"],accept:["Hoàng thành Thăng Long – Hà Nội"],status:"published"},{id:"ben-nha-rong",keyword:"Bến Nhà Rồng",category:"dia-danh",difficulty:"trung-binh",hint1:"Một công trình kiến trúc cổ bên bờ sông Sài Gòn, do người Pháp xây dựng khoảng năm 1863 làm trụ sở hãng vận tải biển; trên nóc có biểu tượng lưỡng long chầu nguyệt.",hint2:"Nơi người thanh niên Nguyễn Tất Thành rời Tổ quốc trên con tàu Amiral Latouche-Tréville để ra đi tìm đường cứu nước.",explanation:"Bến Nhà Rồng nằm bên sông Sài Gòn, do thực dân Pháp xây dựng khoảng năm 1862–1863 làm trụ sở của hãng vận tải Messageries Impériales. Tên gọi Nhà Rồng bắt nguồn từ hình trang trí lưỡng long chầu nguyệt trên nóc. Ngày 5/6/1911, từ bến cảng này, người thanh niên Nguyễn Tất Thành lên tàu Amiral Latouche-Tréville ra đi tìm đường cứu nước. Ngày nay, nơi đây là Bảo tàng Hồ Chí Minh – Chi nhánh TP Hồ Chí Minh, lưu giữ nhiều hiện vật về cuộc đời và sự nghiệp của Người.",keyFacts:["Do Pháp xây dựng khoảng năm 1862–1863, bên sông Sài Gòn.","Ngày 5/6/1911, Nguyễn Tất Thành ra đi tìm đường cứu nước từ đây.","Nay là Bảo tàng Hồ Chí Minh – Chi nhánh TP Hồ Chí Minh."],quiz:{question:"Vì sao Bến Nhà Rồng trở thành một địa chỉ đỏ trong lịch sử dân tộc?",options:["Là nơi Nguyễn Tất Thành ra đi tìm đường cứu nước năm 1911","Là nơi thành lập Đảng Cộng sản Việt Nam","Là nơi diễn ra trận thủy chiến năm 938","Là nơi đọc Tuyên ngôn Độc lập năm 1945"],answer:0,explanation:"Ngày 5/6/1911, Nguyễn Tất Thành lên tàu tại Bến Nhà Rồng, bắt đầu hành trình tìm đường cứu nước."},image:null,sources:["https://znews.vn/tu-noi-nay-bac-da-ra-di-post1647034.html","https://znews.vn/nguon-goc-ten-goi-ben-nha-rong-post1595414.html","https://en.wikipedia.org/wiki/Dragon_House_(Ho_Chi_Minh_City)"],status:"published"},{id:"quang-truong-ba-dinh",keyword:"Quảng trường Ba Đình",category:"dia-danh",difficulty:"de",hint1:"Một khoảng không gian rộng lớn ở trung tâm Hà Nội, nơi đặt Lăng Chủ tịch Hồ Chí Minh; xung quanh có Phủ Chủ tịch và Nhà Quốc hội.",hint2:"Tên gọi nơi này lấy theo một cuộc khởi nghĩa chống Pháp (1886–1887) ở Thanh Hóa; chiều mùng 2 tháng 9 năm 1945, Tuyên ngôn Độc lập được đọc tại đây.",explanation:"Quảng trường Ba Đình nằm ở trung tâm Thủ đô Hà Nội. Trước năm 1945, nơi đây được gọi là Quảng trường Tròn (Rond Point Puginier); sau Cách mạng tháng Tám, nơi này mang tên Ba Đình theo cuộc khởi nghĩa Ba Đình chống Pháp ở Thanh Hóa. Ngày 2/9/1945, tại đây, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Ngày nay, đây là nơi đặt Lăng Chủ tịch Hồ Chí Minh và diễn ra nhiều sự kiện trọng đại của đất nước.",keyFacts:["Tên gọi lấy theo khởi nghĩa Ba Đình (1886–1887) ở Thanh Hóa.","Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại đây.","Là nơi đặt Lăng Chủ tịch Hồ Chí Minh."],quiz:{question:"Quảng trường Ba Đình gắn với sự kiện trọng đại nào của dân tộc?",options:["Lễ xuất quân của Đội Việt Nam Tuyên truyền Giải phóng quân","Lễ kí Hiệp định Giơ-ne-vơ về Đông Dương","Hội nghị thành lập Đảng Cộng sản Việt Nam","Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa"],answer:3,explanation:"Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa."},image:null,sources:["https://baovanhoa.vn/van-hoa/quang-truong-ba-dinh-noi-ghi-dau-tich-lich-su-165482.html","https://baophapluat.vn/ngay-mung-2-thang-9-lich-su-tren-quang-truong-ba-dinh-post410615.html"],status:"published"},{id:"den-hung",keyword:"Đền Hùng",category:"dia-danh",difficulty:"de",hint1:"Quần thể di tích trên núi Nghĩa Lĩnh, tỉnh Phú Thọ, thờ các vị vua có công dựng nước Văn Lang.",hint2:"Hằng năm, lễ Giỗ Tổ được tổ chức tại đây vào ngày 10 tháng 3 âm lịch; năm 2012, tín ngưỡng thờ cúng gắn với nơi này được UNESCO ghi danh.",explanation:"Đền Hùng là quần thể di tích trên núi Nghĩa Lĩnh, tỉnh Phú Thọ, nơi thờ các vua Hùng có công dựng nước Văn Lang. Ngày 10 tháng 3 âm lịch hằng năm là Giỗ Tổ Hùng Vương. Năm 1954, tại Đền Giếng, Chủ tịch Hồ Chí Minh căn dặn: “Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước”. Năm 2012, Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.",keyFacts:["Nằm trên núi Nghĩa Lĩnh, tỉnh Phú Thọ.","Giỗ Tổ Hùng Vương vào ngày 10 tháng 3 âm lịch hằng năm.","Năm 2012, UNESCO ghi danh Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ."],quiz:{question:"Việc thờ cúng các vua Hùng tại Đền Hùng thể hiện truyền thống tốt đẹp nào của dân tộc?",options:["Uống nước nhớ nguồn, hướng về cội nguồn dân tộc","Tinh thần thượng võ trong thi đấu thể thao","Truyền thống buôn bán đường biển","Tập quán canh tác trên ruộng bậc thang"],answer:0,explanation:"Giỗ Tổ Hùng Vương thể hiện lòng biết ơn các vua Hùng có công dựng nước – đạo lí “uống nước nhớ nguồn”."},image:null,sources:["https://baohatinh.vn/gio-to-hung-vuong-di-san-cua-nhan-loai-post210401.html","https://www.sggp.org.vn/nho-mai-loi-nguoi-dan-post759802.html"],status:"published"},{id:"ngay-5-6-1911",keyword:"5/6/1911",category:"moc-thoi-gian",difficulty:"trung-binh",hint1:"Ngày người thanh niên yêu nước Nguyễn Tất Thành rời Tổ quốc, bắt đầu hành trình ra đi tìm đường cứu nước.",hint2:"Sự kiện diễn ra tại Bến Nhà Rồng bên sông Sài Gòn; Người lên con tàu Pháp mang tên Amiral Latouche-Tréville.",explanation:"Ngày 5/6/1911, từ Bến Nhà Rồng bên sông Sài Gòn, người thanh niên Nguyễn Tất Thành lên tàu Amiral Latouche-Tréville của Pháp, bắt đầu hành trình ra đi tìm đường cứu nước. Đây là bước khởi đầu cho quá trình Người đi qua nhiều nước, học hỏi và tìm hiểu để tìm ra con đường giải phóng dân tộc. Sau khoảng 30 năm hoạt động ở nước ngoài, đầu năm 1941 Người trở về Tổ quốc trực tiếp lãnh đạo cách mạng. Nơi Người ra đi nay là Bảo tàng Hồ Chí Minh – Chi nhánh TP Hồ Chí Minh.",keyFacts:["Nguyễn Tất Thành ra đi từ Bến Nhà Rồng, Sài Gòn.","Người lên tàu Amiral Latouche-Tréville của Pháp.","Khoảng 30 năm sau, đầu năm 1941, Người trở về nước lãnh đạo cách mạng."],quiz:{question:"Sự kiện ngày 5/6/1911 có ý nghĩa gì đối với lịch sử Việt Nam?",options:["Đánh dấu sự ra đời của Đảng Cộng sản Việt Nam","Mở đầu hành trình tìm đường cứu nước của Nguyễn Tất Thành","Kết thúc cuộc kháng chiến chống thực dân Pháp","Khai sinh nước Việt Nam Dân chủ Cộng hòa"],answer:1,explanation:"Ngày 5/6/1911, Nguyễn Tất Thành rời Bến Nhà Rồng, bắt đầu hành trình đi qua nhiều nước để tìm con đường cứu nước."},image:null,sources:["https://en.wikipedia.org/wiki/Dragon_House_(Ho_Chi_Minh_City)","https://znews.vn/nguon-goc-ten-goi-ben-nha-rong-post1595414.html","https://znews.vn/tu-noi-nay-bac-da-ra-di-post1647034.html"],status:"published"},{id:"ngay-3-2-1930",keyword:"3/2/1930",category:"moc-thoi-gian",difficulty:"trung-binh",hint1:"Ngày kỉ niệm sự ra đời của chính đảng lãnh đạo cách mạng Việt Nam, kết quả của hội nghị hợp nhất các tổ chức cộng sản.",hint2:"Hội nghị diễn ra trên bán đảo Cửu Long (Hương Cảng, Trung Quốc) do Nguyễn Ái Quốc chủ trì, thông qua Chính cương vắn tắt và Sách lược vắn tắt.",explanation:"Đầu năm 1930, Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất các tổ chức cộng sản tại bán đảo Cửu Long (Hương Cảng, Trung Quốc). Hội nghị hợp nhất Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng thành Đảng Cộng sản Việt Nam, thông qua Chính cương vắn tắt và Sách lược vắn tắt. Ngày 24/2/1930, Đông Dương Cộng sản Liên đoàn gia nhập Đảng. Đại hội III của Đảng (tháng 9/1960) quyết định lấy ngày 3/2 hằng năm làm ngày kỉ niệm thành lập Đảng.",keyFacts:["Hội nghị họp tại bán đảo Cửu Long (Hương Cảng, Trung Quốc).","Các tổ chức cộng sản hợp nhất thành Đảng Cộng sản Việt Nam.","Đại hội III (1960) chọn ngày 3/2 làm ngày kỉ niệm thành lập Đảng."],quiz:{question:"Ý nghĩa của sự kiện được kỉ niệm vào ngày 3/2/1930 là gì?",options:["Nước Việt Nam Dân chủ Cộng hòa ra đời","Mặt trận Việt Minh được thành lập","Quân đội nhân dân Việt Nam ra đời","Các tổ chức cộng sản được hợp nhất thành một đảng duy nhất là Đảng Cộng sản Việt Nam"],answer:3,explanation:"Hội nghị đầu năm 1930 do Nguyễn Ái Quốc chủ trì đã hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam."},image:null,sources:["https://baophapluat.vn/dang-ta-duoc-thanh-lap-nhu-the-nao-post465795.html","https://nhandan.vn/hanh-trinh-tim-ve-noi-khai-sinh-dang-cong-san-viet-nam-post857299.html"],status:"published"},{id:"ngay-22-12-1944",keyword:"22/12/1944",category:"moc-thoi-gian",difficulty:"trung-binh",hint1:"Ngày ra đời của đội quân chủ lực đầu tiên – tiền thân của Quân đội nhân dân Việt Nam.",hint2:"Đội gồm 34 chiến sĩ, thành lập tại một khu rừng thuộc châu Nguyên Bình, tỉnh Cao Bằng; ngay sau đó thắng hai trận Phai Khắt và Nà Ngần.",explanation:"Ngày 22/12/1944, theo chỉ thị của lãnh tụ Hồ Chí Minh, Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập tại một khu rừng thuộc châu Nguyên Bình, tỉnh Cao Bằng. Đội gồm 34 chiến sĩ, do đồng chí Võ Nguyên Giáp trực tiếp chỉ huy. Ngay sau khi ra đời, Đội đã giành thắng lợi ở hai trận Phai Khắt và Nà Ngần. Đây là tiền thân của Quân đội nhân dân Việt Nam. Từ năm 1989, ngày 22/12 hằng năm còn là Ngày hội Quốc phòng toàn dân.",keyFacts:["Thành lập tại châu Nguyên Bình, tỉnh Cao Bằng, gồm 34 chiến sĩ.","Hai trận thắng đầu tiên: Phai Khắt và Nà Ngần.","Từ năm 1989, ngày 22/12 còn là Ngày hội Quốc phòng toàn dân."],quiz:{question:"Ngày 22/12/1944 được kỉ niệm là ngày thành lập của lực lượng nào?",options:["Quân đội nhân dân Việt Nam","Công an nhân dân Việt Nam","Mặt trận Việt Minh","Đoàn Thanh niên Cộng sản Hồ Chí Minh"],answer:0,explanation:"Đội Việt Nam Tuyên truyền Giải phóng quân thành lập ngày 22/12/1944 là tiền thân của Quân đội nhân dân Việt Nam."},image:null,sources:["https://hatinh.gov.vn/vi/bai-viet/lich-su-va-y-nghia-ngay-thanh-lap-quan-doi-nhan-dan-viet-nam-2212","https://baodautu.vn/lich-su-y-nghia-cua-ngay-thanh-lap-quan-doi-nhan-dan-viet-nam-ngay-hoi-quoc-phong-toan-dan-2212-d92812.html"],status:"published"},{id:"ngay-19-8-1945",keyword:"19/8/1945",category:"moc-thoi-gian",difficulty:"trung-binh",hint1:"Ngày nhân dân Thủ đô Hà Nội khởi nghĩa giành chính quyền thắng lợi trong cuộc Tổng khởi nghĩa mùa thu năm ấy.",hint2:"Một cuộc mít tinh lớn do Mặt trận Việt Minh tổ chức tại quảng trường Nhà hát Lớn đã chuyển thành biểu tình vũ trang, chiếm Phủ Khâm sai và các công sở.",explanation:"Ngày 19/8/1945, dưới sự lãnh đạo của Xứ ủy Bắc Kỳ và Thành ủy Hà Nội, hàng vạn người dự cuộc mít tinh do Mặt trận Việt Minh tổ chức tại quảng trường Nhà hát Lớn. Cuộc mít tinh nhanh chóng chuyển thành biểu tình vũ trang, chiếm Phủ Khâm sai, Sở Cảnh sát, Sở Bưu điện và nhiều công sở khác. Khởi nghĩa ở Hà Nội thắng lợi đã cổ vũ mạnh mẽ các địa phương trong cả nước; tiếp đó, khởi nghĩa giành thắng lợi ở Huế (23/8) và Sài Gòn (25/8).",keyFacts:["Mít tinh tại quảng trường Nhà hát Lớn chuyển thành biểu tình vũ trang.","Quần chúng chiếm Phủ Khâm sai và nhiều công sở của chính quyền tay sai.","Thắng lợi ở Hà Nội cổ vũ khởi nghĩa ở Huế (23/8) và Sài Gòn (25/8)."],quiz:{question:"Thắng lợi của cuộc khởi nghĩa ở Hà Nội ngày 19/8/1945 có ý nghĩa gì?",options:["Kết thúc cuộc kháng chiến chống thực dân Pháp","Mở đầu cuộc kháng chiến chống Mĩ, cứu nước","Cổ vũ mạnh mẽ phong trào khởi nghĩa giành chính quyền trong cả nước","Buộc Mĩ phải rút quân khỏi Việt Nam"],answer:2,explanation:"Hà Nội là trung tâm đầu não của chính quyền thuộc địa; khởi nghĩa thắng lợi ở đây đã cổ vũ các địa phương khác nhanh chóng giành chính quyền."},image:null,sources:["https://nhandan.vn/ocop/ngay-1981945-cach-mang-thang-tam-thanh-cong-tai-thu-do-ha-noi-post900562.html","https://danchuphapluat.vn/cach-mang-thang-81945-moc-son-choi-loi-trong-lich-su-dan-toc-5893.html"],status:"published"},{id:"ngay-2-9-1945",keyword:"2/9/1945",category:"moc-thoi-gian",difficulty:"de",hint1:"Ngày Quốc khánh của nước Việt Nam, khi bản Tuyên ngôn Độc lập được công bố trước quốc dân đồng bào.",hint2:"Tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh thay mặt Chính phủ lâm thời đọc bản Tuyên ngôn, khai sinh một nhà nước mới.",explanation:"Chiều ngày 2/9/1945, tại Quảng trường Ba Đình (Hà Nội), trước đông đảo đồng bào, Chủ tịch Hồ Chí Minh thay mặt Chính phủ lâm thời đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Sự kiện này khẳng định trước thế giới quyền độc lập, tự do của dân tộc Việt Nam, đánh dấu thắng lợi của Cách mạng tháng Tám đã chấm dứt hơn 80 năm ách thống trị của thực dân và chế độ quân chủ. Từ đó, ngày 2/9 trở thành Ngày Quốc khánh của nước ta.",keyFacts:["Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.","Sự kiện khai sinh nước Việt Nam Dân chủ Cộng hòa.","Ngày 2/9 là Ngày Quốc khánh của Việt Nam."],quiz:{question:"Bản Tuyên ngôn Độc lập được đọc ngày 2/9/1945 có ý nghĩa gì?",options:["Mở đầu cuộc Tổng khởi nghĩa giành chính quyền","Khai sinh nước Việt Nam Dân chủ Cộng hòa, khẳng định quyền độc lập của dân tộc","Kết thúc cuộc kháng chiến chống Mĩ, cứu nước","Thành lập Mặt trận Việt Minh"],answer:1,explanation:"Tuyên ngôn Độc lập tuyên bố với thế giới sự ra đời của nước Việt Nam Dân chủ Cộng hòa và quyền độc lập, tự do của dân tộc Việt Nam."},image:null,sources:["https://baophapluat.vn/ngay-mung-2-thang-9-lich-su-tren-quang-truong-ba-dinh-post410615.html","https://baovanhoa.vn/van-hoa/quang-truong-ba-dinh-noi-ghi-dau-tich-lich-su-165482.html","https://danchuphapluat.vn/cach-mang-thang-81945-moc-son-choi-loi-trong-lich-su-dan-toc-5893.html"],status:"published"},{id:"ngay-7-5-1954",keyword:"7/5/1954",category:"moc-thoi-gian",difficulty:"trung-binh",hint1:"Ngày quân ta giành thắng lợi hoàn toàn trong trận quyết chiến chiến lược ở vùng lòng chảo Tây Bắc, kết thúc chiến dịch kéo dài gần hai tháng.",hint2:"Chiều hôm ấy, lá cờ “Quyết chiến Quyết thắng” tung bay trên nóc hầm chỉ huy của tướng De Castries; toàn bộ Bộ chỉ huy tập đoàn cứ điểm bị bắt sống.",explanation:"Ngày 7/5/1954, quân ta giành thắng lợi hoàn toàn trong chiến dịch Điện Biên Phủ, sau gần hai tháng chiến đấu kể từ ngày 13/3/1954. Lúc 17 giờ 30 phút, lá cờ “Quyết chiến Quyết thắng” tung bay trên nóc hầm chỉ huy của địch; tướng De Castries cùng toàn bộ Bộ chỉ huy tập đoàn cứ điểm bị bắt sống. Ta tiêu diệt và bắt sống hơn 16.000 quân địch. Chiến thắng này đập tan kế hoạch Nava, góp phần quyết định buộc Pháp kí Hiệp định Giơ-ne-vơ, lập lại hòa bình ở Đông Dương.",keyFacts:["17 giờ 30 phút, cờ ta tung bay trên nóc hầm chỉ huy của địch.","Tướng De Castries và toàn bộ Bộ chỉ huy tập đoàn cứ điểm bị bắt sống.","Chiến thắng góp phần quyết định buộc Pháp kí Hiệp định Giơ-ne-vơ."],quiz:{question:"Chiến thắng ngày 7/5/1954 có ý nghĩa gì đối với cuộc kháng chiến chống Pháp?",options:["Mở đầu cuộc kháng chiến toàn quốc chống Pháp","Buộc Mĩ phải kí Hiệp định Pa-ri","Giải phóng hoàn toàn miền Nam","Đập tan kế hoạch Nava, góp phần quyết định buộc Pháp kí Hiệp định Giơ-ne-vơ"],answer:3,explanation:"Thắng lợi Điện Biên Phủ ngày 7/5/1954 là đòn quyết định, tạo cơ sở để Hiệp định Giơ-ne-vơ được kí kết, lập lại hòa bình ở Đông Dương."},image:null,sources:["https://baolaocai.vn/70-nam-chien-thang-dien-bien-phu-56-ngay-dem-chan-dong-dia-cau-post381188.html","https://chinhphu.vn/giai-doan-1945-1954-khang-chien-va-kien-quoc/vii-chien-dich-dien-bien-phu-toan-thang-hiep-dinh-gionevo-duoc-ky-ket-10001574"],status:"published"},{id:"ngay-27-1-1973",keyword:"27/1/1973",category:"moc-thoi-gian",difficulty:"kho",hint1:"Ngày kí kết một văn kiện quốc tế quan trọng, buộc Mĩ phải cam kết chấm dứt chiến tranh và rút quân khỏi Việt Nam.",hint2:"Văn kiện được kí tại Trung tâm Hội nghị quốc tế Kléber ở thủ đô nước Pháp, sau cuộc đàm phán bắt đầu từ năm 1968.",explanation:"Ngày 27/1/1973, Hiệp định về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam (Hiệp định Pa-ri) được kí kết tại Pa-ri (Pháp), sau gần 5 năm đàm phán kể từ tháng 5/1968. Theo Hiệp định, các bên cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam; Mĩ phải rút hết quân trong vòng 60 ngày. Hiệp định là thắng lợi của sự kết hợp đấu tranh quân sự, chính trị và ngoại giao, tạo thời cơ để tiến tới giải phóng hoàn toàn miền Nam.",keyFacts:["Hiệp định được kí kết tại Pa-ri (Pháp).","Quân Mĩ và quân đồng minh phải rút hết trong vòng 60 ngày.","Các bên cam kết tôn trọng độc lập, chủ quyền, thống nhất, toàn vẹn lãnh thổ Việt Nam."],quiz:{question:"Hiệp định Pa-ri được kí ngày 27/1/1973 có ý nghĩa gì?",options:["Buộc Mĩ rút hết quân, tạo thời cơ để tiến tới giải phóng hoàn toàn miền Nam","Chính thức thống nhất hai miền Nam – Bắc","Chấm dứt cuộc kháng chiến chống thực dân Pháp","Khai sinh nước Việt Nam Dân chủ Cộng hòa"],answer:0,explanation:"Với Hiệp định Pa-ri, Mĩ phải rút quân và tôn trọng các quyền dân tộc cơ bản của Việt Nam, tạo điều kiện cho thắng lợi năm 1975."},image:null,sources:["https://baoquocte.vn/hiep-dinh-paris-ve-viet-nam-nhung-dieu-khoan-ky-ket-va-thuc-hien-212764.html","https://www.sggp.org.vn/ky-niem-50-nam-ky-hiep-dinh-paris-bai-1-cuc-dien-danh-dam-voi-nhung-diem-nhan-quan-trong-post676646.html","https://en.wikipedia.org/wiki/Paris_Peace_Accords"],status:"published"},{id:"ngay-30-4-1975",keyword:"30/4/1975",category:"moc-thoi-gian",difficulty:"de",hint1:"Ngày miền Nam được giải phóng, đất nước ta đi tới thống nhất sau nhiều năm kháng chiến.",hint2:"Trưa hôm ấy, xe tăng Quân giải phóng tiến vào Dinh Độc Lập; cờ cách mạng tung bay trên nóc Dinh lúc 11 giờ 30 phút.",explanation:"Ngày 30/4/1975, Chiến dịch Hồ Chí Minh toàn thắng. Lúc 10 giờ 45 phút, quân giải phóng tiến vào Dinh Độc Lập, buộc chính quyền Sài Gòn tuyên bố đầu hàng không điều kiện; đến 11 giờ 30 phút, cờ cách mạng tung bay trên nóc Dinh. Thắng lợi này kết thúc cuộc kháng chiến chống Mĩ, cứu nước, giải phóng hoàn toàn miền Nam, thống nhất đất nước. Hằng năm, ngày 30/4 được kỉ niệm là Ngày Giải phóng miền Nam, thống nhất đất nước.",keyFacts:["10 giờ 45 phút, quân giải phóng tiến vào Dinh Độc Lập.","11 giờ 30 phút, cờ cách mạng tung bay trên nóc Dinh Độc Lập.","Kết thúc kháng chiến chống Mĩ, giải phóng miền Nam, thống nhất đất nước."],quiz:{question:"Thắng lợi ngày 30/4/1975 có ý nghĩa lịch sử nào?",options:["Buộc thực dân Pháp kí Hiệp định Giơ-ne-vơ","Mở đầu cuộc Tổng khởi nghĩa giành chính quyền","Kết thúc cuộc kháng chiến chống Mĩ, giải phóng hoàn toàn miền Nam, thống nhất đất nước","Buộc Mĩ ngồi vào bàn đàm phán ở Pa-ri"],answer:2,explanation:"Với thắng lợi của Chiến dịch Hồ Chí Minh ngày 30/4/1975, cuộc kháng chiến chống Mĩ kết thúc và đất nước được thống nhất."},image:null,sources:["https://hatinh.gov.vn/vi/bai-viet/chien-dich-ho-chi-minh-dinh-cao-thang-loi-cua-cach-mang-viet-nam","https://www.sggp.org.vn/ngay-30-4-1975-giai-phong-sai-gon-chien-dich-ho-chi-minh-toan-thang-post283287.html"],status:"published"},{id:"cach-mang-thang-tam",keyword:"Cách mạng tháng Tám",category:"su-kien",difficulty:"trung-binh",hint1:"Cuộc Tổng khởi nghĩa giành chính quyền trong cả nước vào mùa thu năm 1945, thành công chỉ trong khoảng 15 ngày.",hint2:"Mở đầu bằng Quân lệnh số 1 của Ủy ban Khởi nghĩa toàn quốc; nhân dân giành chính quyền ở Hà Nội ngày 19/8, Huế ngày 23/8 và Sài Gòn ngày 25/8.",explanation:"Cách mạng tháng Tám năm 1945 là cuộc Tổng khởi nghĩa giành chính quyền trong cả nước. Hội nghị toàn quốc của Đảng (13–15/8/1945) và Quốc dân Đại hội ở Tân Trào (16/8/1945) quyết định phát động Tổng khởi nghĩa. Từ ngày 14 đến 28/8/1945, nhân dân cả nước nổi dậy giành chính quyền, tiêu biểu là Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8). Ngày 30/8, vua Bảo Đại thoái vị. Cách mạng thắng lợi đã chấm dứt ách thống trị của thực dân và chế độ quân chủ, lập nên nước Việt Nam Dân chủ Cộng hòa.",keyFacts:["Tổng khởi nghĩa giành thắng lợi trong cả nước từ ngày 14 đến 28/8/1945.","Ngày 30/8/1945, vua Bảo Đại thoái vị.","Cách mạng thắng lợi dẫn tới sự ra đời của nước Việt Nam Dân chủ Cộng hòa."],quiz:{question:"Ý nghĩa lịch sử của Cách mạng tháng Tám năm 1945 là gì?",options:["Kết thúc cuộc kháng chiến chống Mĩ, thống nhất đất nước","Chấm dứt ách thống trị của thực dân và chế độ quân chủ, lập nên nước Việt Nam Dân chủ Cộng hòa","Buộc Pháp kí Hiệp định Giơ-ne-vơ","Đánh đuổi quân Nguyên ra khỏi bờ cõi"],answer:1,explanation:"Cách mạng tháng Tám giành chính quyền về tay nhân dân, xóa bỏ ách thống trị thực dân và chế độ quân chủ, mở đường cho sự ra đời của nước Việt Nam Dân chủ Cộng hòa."},image:null,sources:["https://danchuphapluat.vn/cach-mang-thang-81945-moc-son-choi-loi-trong-lich-su-dan-toc-5893.html","https://nhandan.vn/ocop/ngay-1981945-cach-mang-thang-tam-thanh-cong-tai-thu-do-ha-noi-post900562.html","https://thuonghieucongluan.com.vn/ha-noi-da-hoi-sinh-manh-me-trong-cach-mang-thang-tam-a232163.html"],accept:["Cách mạng tháng 8","Cách mạng tháng Tám năm 1945"],status:"published"},{id:"chien-dich-ho-chi-minh",keyword:"Chiến dịch Hồ Chí Minh",category:"su-kien",difficulty:"trung-binh",hint1:"Cuộc tiến công cuối cùng trong cuộc Tổng tiến công và nổi dậy mùa Xuân 1975, nhằm giải phóng Sài Gòn – Gia Định.",hint2:"Bắt đầu lúc 17 giờ ngày 26/4/1975, quân ta tiến công vào Sài Gòn từ năm hướng; tên gọi được Bộ Chính trị phê chuẩn ngày 14/4/1975, mang tên vị lãnh tụ kính yêu.",explanation:"Chiến dịch Hồ Chí Minh là chiến dịch cuối cùng trong cuộc Tổng tiến công và nổi dậy mùa Xuân 1975, sau các chiến dịch Tây Nguyên và Huế – Đà Nẵng. Ngày 14/4/1975, Bộ Chính trị phê chuẩn đặt tên chiến dịch giải phóng Sài Gòn – Gia Định là Chiến dịch Hồ Chí Minh. Chiến dịch bắt đầu lúc 17 giờ ngày 26/4/1975, quân ta tiến công từ năm hướng. Trưa 30/4/1975, chiến dịch toàn thắng, kết thúc cuộc kháng chiến chống Mĩ, cứu nước, thống nhất đất nước.",keyFacts:["Diễn ra từ ngày 26/4 đến ngày 30/4/1975.","Là chiến dịch cuối cùng của cuộc Tổng tiến công và nổi dậy mùa Xuân 1975.","Toàn thắng trưa 30/4/1975, kết thúc cuộc kháng chiến chống Mĩ."],quiz:{question:"Chiến dịch Hồ Chí Minh có vị trí như thế nào trong cuộc kháng chiến chống Mĩ, cứu nước?",options:["Là chiến dịch mở màn cuộc Tổng tiến công và nổi dậy mùa Xuân 1975","Là chiến dịch buộc Mĩ phải kí Hiệp định Pa-ri","Là chiến dịch giải phóng Tây Nguyên","Là trận quyết chiến chiến lược cuối cùng, kết thúc chiến tranh và thống nhất đất nước"],answer:3,explanation:"Chiến dịch Hồ Chí Minh là trận quyết chiến chiến lược cuối cùng; thắng lợi ngày 30/4/1975 đã kết thúc kháng chiến chống Mĩ và thống nhất đất nước."},image:null,sources:["https://hatinh.gov.vn/vi/bai-viet/chien-dich-ho-chi-minh-dinh-cao-thang-loi-cua-cach-mang-viet-nam","https://www.sggp.org.vn/ngay-30-4-1975-giai-phong-sai-gon-chien-dich-ho-chi-minh-toan-thang-post283287.html"],status:"published"}],sets:[],pairs:[{id:"p-b1-nsao",lessonId:"t6-c1-b1",left:"$\\mathbb N^*$",right:"Tập hợp các số tự nhiên khác $0$",explanation:"$\\mathbb N^*=\\{1;2;3;\\dots\\}$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b1-n",lessonId:"t6-c1-b1",left:"$\\mathbb N$",right:"Tập hợp các số tự nhiên",explanation:"$\\mathbb N=\\{0;1;2;3;\\dots\\}$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b6-luythua",lessonId:"t6-c1-b6",left:"$a^n$ ($n\\in\\mathbb N^*$)",right:"Tích của $n$ thừa số bằng nhau, mỗi thừa số bằng $a$",explanation:"Đó là định nghĩa lũy thừa bậc $n$ của $a$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b6-nhan",lessonId:"t6-c1-b6",left:"$a^m\\cdot a^n$",right:"$a^{m+n}$",explanation:"Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.",level:"van-dung",status:"draft",origin:"tro-ly"},{id:"p-b6-chia",lessonId:"t6-c1-b6",left:"$a^m:a^n$ ($a\\ne0$, $m\\ge n$)",right:"$a^{m-n}$",explanation:"Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số, trừ các số mũ.",level:"van-dung",status:"draft",origin:"tro-ly"},{id:"p-b6-mu0",lessonId:"t6-c1-b6",left:"$a^0$ ($a\\ne0$)",right:"$1$",explanation:"Quy ước $a^0=1$ với $a\\ne0$.",level:"van-dung",status:"draft",origin:"tro-ly"},{id:"p-b10-nt",lessonId:"t6-c2-b10",left:"Số nguyên tố",right:"Số tự nhiên lớn hơn $1$, chỉ có hai ước là $1$ và chính nó",explanation:"Ví dụ: $2;3;5;7;11$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b10-hs",lessonId:"t6-c2-b10",left:"Hợp số",right:"Số tự nhiên lớn hơn $1$, có nhiều hơn hai ước",explanation:"Ví dụ: $4;6;8;9$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b9-2",lessonId:"t6-c2-b9",left:"Số chia hết cho $2$",right:"Có chữ số tận cùng là $0;2;4;6;8$",explanation:"Dấu hiệu chia hết cho $2$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b9-5",lessonId:"t6-c2-b9",left:"Số chia hết cho $5$",right:"Có chữ số tận cùng là $0$ hoặc $5$",explanation:"Dấu hiệu chia hết cho $5$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b9-9",lessonId:"t6-c2-b9",left:"Số chia hết cho $9$",right:"Có tổng các chữ số chia hết cho $9$",explanation:"Dấu hiệu chia hết cho $9$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b9-3",lessonId:"t6-c2-b9",left:"Số chia hết cho $3$",right:"Có tổng các chữ số chia hết cho $3$",explanation:"Dấu hiệu chia hết cho $3$.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b11-ucln",lessonId:"t6-c2-b11",left:"$\\text{ƯCLN}(a,b)$",right:"Số lớn nhất trong tập hợp các ước chung của $a$ và $b$",explanation:"Định nghĩa ước chung lớn nhất.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b11-ntcn",lessonId:"t6-c2-b11",left:"Hai số nguyên tố cùng nhau",right:"Hai số có $\\text{ƯCLN}$ bằng $1$",explanation:"Ví dụ: $8$ và $9$.",level:"van-dung",status:"draft",origin:"tro-ly"},{id:"p-b12-bcnn",lessonId:"t6-c2-b12",left:"$\\text{BCNN}(a,b)$",right:"Số nhỏ nhất khác $0$ trong tập hợp các bội chung của $a$ và $b$",explanation:"Định nghĩa bội chung nhỏ nhất.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b18-tgd",lessonId:"t6-c4-b18",left:"Tam giác đều",right:"Ba cạnh bằng nhau, ba góc bằng nhau",explanation:"Tính chất của tam giác đều.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b18-hv",lessonId:"t6-c4-b18",left:"Hình vuông",right:"Bốn cạnh bằng nhau, bốn góc vuông, hai đường chéo bằng nhau",explanation:"Tính chất của hình vuông.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b18-lgd",lessonId:"t6-c4-b18",left:"Lục giác đều",right:"Sáu cạnh bằng nhau, sáu góc bằng nhau, ba đường chéo chính bằng nhau",explanation:"Tính chất của lục giác đều.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b19-hcn",lessonId:"t6-c4-b19",left:"Hình chữ nhật",right:"Bốn góc vuông, hai đường chéo bằng nhau",explanation:"Tính chất của hình chữ nhật.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b19-ht",lessonId:"t6-c4-b19",left:"Hình thoi",right:"Bốn cạnh bằng nhau, hai đường chéo vuông góc",explanation:"Tính chất của hình thoi.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b19-hbh",lessonId:"t6-c4-b19",left:"Hình bình hành",right:"Các cạnh đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường",explanation:"Tính chất của hình bình hành.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b19-htc",lessonId:"t6-c4-b19",left:"Hình thang cân",right:"Hai đáy song song, hai cạnh bên bằng nhau, hai đường chéo bằng nhau",explanation:"Tính chất của hình thang cân.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b20-shbh",lessonId:"t6-c4-b20",left:"Diện tích hình bình hành",right:"$S=a\\cdot h$",explanation:"$a$ là cạnh đáy, $h$ là chiều cao tương ứng.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b20-sht",lessonId:"t6-c4-b20",left:"Diện tích hình thoi",right:"$S=\\dfrac{1}{2}\\cdot d_1\\cdot d_2$",explanation:"$d_1,d_2$ là độ dài hai đường chéo.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b20-shthang",lessonId:"t6-c4-b20",left:"Diện tích hình thang",right:"$S=\\dfrac{(a+b)\\cdot h}{2}$",explanation:"$a,b$ là hai đáy, $h$ là chiều cao.",level:"co-ban",status:"draft",origin:"tro-ly"},{id:"p-b20-cvhcn",lessonId:"t6-c4-b20",left:"Chu vi hình chữ nhật",right:"$C=2\\cdot(a+b)$",explanation:"$a,b$ là chiều dài, chiều rộng.",level:"co-ban",status:"draft",origin:"tro-ly"}],cipherWords:[{id:"w-b1",lessonId:"t6-c1-b1",word:"TẬP HỢP",meaning:"Bài 1 – Tập hợp.",status:"published",origin:"tro-ly"},{id:"w-b2",lessonId:"t6-c1-b2",word:"LA MÃ",meaning:"Bài 2 – Cách ghi số tự nhiên: số La Mã.",status:"published",origin:"tro-ly"},{id:"w-b3",lessonId:"t6-c1-b3",word:"THỨ TỰ",meaning:"Bài 3 – Thứ tự trong tập hợp các số tự nhiên.",status:"published",origin:"tro-ly"},{id:"w-b4",lessonId:"t6-c1-b4",word:"PHÉP CỘNG",meaning:"Bài 4 – Phép cộng và phép trừ số tự nhiên.",status:"published",origin:"tro-ly"},{id:"w-b5",lessonId:"t6-c1-b5",word:"PHÉP CHIA",meaning:"Bài 5 – Phép nhân và phép chia số tự nhiên.",status:"published",origin:"tro-ly"},{id:"w-b6",lessonId:"t6-c1-b6",word:"LŨY THỪA",meaning:"Bài 6 – Lũy thừa với số mũ tự nhiên.",status:"published",origin:"tro-ly"},{id:"w-b7",lessonId:"t6-c1-b7",word:"THỨ TỰ",meaning:"Bài 7 – Thứ tự thực hiện các phép tính.",status:"published",origin:"tro-ly"},{id:"w-b8",lessonId:"t6-c2-b8",word:"CHIA HẾT",meaning:"Bài 8 – Quan hệ chia hết và tính chất.",status:"published",origin:"tro-ly"},{id:"w-b9",lessonId:"t6-c2-b9",word:"DẤU HIỆU",meaning:"Bài 9 – Dấu hiệu chia hết cho 2, 5, 9, 3.",status:"published",origin:"tro-ly"},{id:"w-b10",lessonId:"t6-c2-b10",word:"NGUYÊN TỐ",meaning:"Bài 10 – Số nguyên tố.",status:"published",origin:"tro-ly"},{id:"w-b11",lessonId:"t6-c2-b11",word:"ƯỚC CHUNG",meaning:"Bài 11 – Ước chung. Ước chung lớn nhất.",status:"published",origin:"tro-ly"},{id:"w-b12",lessonId:"t6-c2-b12",word:"BỘI CHUNG",meaning:"Bài 12 – Bội chung. Bội chung nhỏ nhất.",status:"published",origin:"tro-ly"},{id:"w-b18",lessonId:"t6-c4-b18",word:"LỤC GIÁC",meaning:"Bài 18 – Hình lục giác đều.",status:"published",origin:"tro-ly"},{id:"w-b19",lessonId:"t6-c4-b19",word:"HÌNH THOI",meaning:"Bài 19 – Hình thoi.",status:"published",origin:"tro-ly"},{id:"w-b20",lessonId:"t6-c4-b20",word:"DIỆN TÍCH",meaning:"Bài 20 – Chu vi và diện tích.",status:"published",origin:"tro-ly"},{id:"w-b13",lessonId:"t6-c3-b13",word:"SỐ NGUYÊN",meaning:"Bài 13 – Tập hợp các số nguyên.",status:"published",origin:"tro-ly"},{id:"w-b14",lessonId:"t6-c3-b14",word:"PHÉP TRỪ",meaning:"Bài 14 – Phép cộng và phép trừ số nguyên.",status:"published",origin:"tro-ly"},{id:"w-b15",lessonId:"t6-c3-b15",word:"DẤU NGOẶC",meaning:"Bài 15 – Quy tắc dấu ngoặc.",status:"published",origin:"tro-ly"},{id:"w-b16",lessonId:"t6-c3-b16",word:"PHÉP NHÂN",meaning:"Bài 16 – Phép nhân số nguyên.",status:"published",origin:"tro-ly"},{id:"w-b17",lessonId:"t6-c3-b17",word:"ƯỚC VÀ BỘI",meaning:"Bài 17 – Phép chia hết. Ước và bội của một số nguyên.",status:"published",origin:"tro-ly"},{id:"w-b21",lessonId:"t6-c5-b21",word:"TRỤC ĐỐI XỨNG",meaning:"Bài 21 – Hình có trục đối xứng.",status:"published",origin:"tro-ly"},{id:"w-b22",lessonId:"t6-c5-b22",word:"TÂM ĐỐI XỨNG",meaning:"Bài 22 – Hình có tâm đối xứng.",status:"published",origin:"tro-ly"}],lessonGames:{},disabledGenerators:[]},qn={schema:Ln,kind:_n,updatedAt:Vn,updatedBy:Pn,data:Gn},En=3,Qn="lesson",On="2026-10-30T20:28:10+07:00",Kn="tmath-admin",Zn={id:"t6-c1-b1",kind:"lesson",chapterId:"chuong-1",number:1,title:"Tập hợp",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 1",chips:["Tập hợp và phần tử","Mô tả tập hợp","Biểu đồ Venn","Ghi nhớ"],source:"Chương 1/T6-C1-B1.tex",parts:[{title:"Tập hợp và phần tử của tập hợp",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Tập hợp và phần tử",children:[{t:"list",items:[[{t:"p",text:"Tập hợp gồm các đối tượng xác định."}],[{t:"p",text:"Mỗi đối tượng trong tập hợp được gọi là một \\textbf{phần tử} của tập hợp."}],[{t:"p",text:"Tên tập hợp thường được viết bằng chữ cái in hoa: $A$, $B$, $C$, …"}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tập hợp $A$ gồm các số tự nhiên nhỏ hơn $5$."},{t:"box",variant:"formula",children:[{t:"p",text:"$A=\\{0;1;2;3;4\\}$"}]},{t:"p",text:"Các số $0$, $1$, $2$, $3$, $4$ là những phần tử của tập hợp $A$."}]},{t:"card",kicker:"Kí hiệu",title:"Thuộc và không thuộc",children:[{t:"props",items:[{sym:"$\\in$",text:"Đọc là “thuộc”."},{sym:"$\\notin$",text:"Đọc là “không thuộc”."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Cho tập hợp $B=\\{2;4;6;8\\}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\in B \\qquad 5\\notin B$"}]},{t:"list",items:[[{t:"p",text:"$4\\in B$: Số $4$ thuộc tập hợp $B$."}],[{t:"p",text:"$5\\notin B$: Số $5$ không thuộc tập hợp $B$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Lưu ý:} Dùng đúng kí hiệu $\\in$ hoặc $\\notin$ khi xét một phần tử có thuộc tập hợp hay không."}]}]}]},{t:"card",kicker:"Minh hoạ",title:"Biểu đồ Venn",children:[{t:"p",text:"Cho tập hợp $C=\\{2;4;6\\}$."},{t:"figure",id:"t6-c1-b1-h1"},{t:"list",items:[[{t:"p",text:"Các số $2$, $4$, $6$ nằm \\textbf{bên trong} đường cong nên thuộc tập hợp $C$."}],[{t:"p",text:"Các số $1$, $3$ nằm \\textbf{bên ngoài} đường cong nên không thuộc tập hợp $C$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$2\\in C,\\quad 4\\in C,\\quad 6\\in C,\\quad 1\\notin C,\\quad 3\\notin C$"}]}]}]},{title:"Hai cách mô tả một tập hợp",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Cách 1",title:"Liệt kê các phần tử",children:[{t:"p",text:"Viết các phần tử của tập hợp trong dấu ngoặc nhọn $\\{\\ \\}$, cách nhau bởi dấu chấm phẩy."},{t:"box",variant:"formula",children:[{t:"p",text:"$A=\\{0;1;2;3;4\\}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tập hợp $B$ gồm các số tự nhiên lẻ lớn hơn $1$ và nhỏ hơn $10$."},{t:"box",variant:"formula",children:[{t:"p",text:"$B=\\{3;5;7;9\\}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Mỗi phần tử chỉ được liệt kê \\textbf{một lần}; thứ tự liệt kê không quan trọng."}]}]},{t:"card",kicker:"Cách 2",title:"Nêu tính chất đặc trưng",children:[{t:"p",text:"Chỉ ra tính chất chung của các phần tử trong tập hợp."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tập hợp $A$ gồm các số tự nhiên nhỏ hơn $5$."},{t:"box",variant:"formula",children:[{t:"p",text:"$A=\\{x\\in\\mathbb{N}\\mid x<5\\}$"}]},{t:"list",items:[[{t:"p",text:"$x\\in\\mathbb{N}$: $x$ là số tự nhiên."}],[{t:"p",text:"$x<5$: $x$ nhỏ hơn $5$."}],[{t:"p",text:"Dấu $\\mid$ đọc là “sao cho”."}]]},{t:"sep"},{t:"p",text:"Hai cách viết:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} A&=\\{0;1;2;3;4\\}\\\\ A&=\\{x\\in\\mathbb{N}\\mid x<5\\} \\end{aligned}$"}]},{t:"p",text:"đều mô tả cùng một tập hợp."}]}]}]},{title:"Tập hợp các số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kí hiệu",title:"Tập hợp số tự nhiên",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathbb{N}=\\{0;1;2;3;\\ldots\\}$"}]},{t:"list",items:[[{t:"p",text:"$\\mathbb{N}$ là tập hợp các số tự nhiên."}],[{t:"p",text:"Số $0$ thuộc tập hợp $\\mathbb{N}$."}]]}]},{t:"card",kicker:"Kí hiệu",title:"Số tự nhiên khác 0",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathbb{N}^*=\\{1;2;3;4;\\ldots\\}$"}]},{t:"list",items:[[{t:"p",text:"$\\mathbb{N}^*$ là tập hợp các số tự nhiên khác $0$."}],[{t:"p",text:"$0\\notin\\mathbb{N}^*$."}]]}]}]}]},{title:"Ví dụ vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Liệt kê các phần tử",children:[{t:"p",text:"Viết tập hợp $A$ gồm các số tự nhiên $x$ thỏa mãn $2<x\\le 7$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Các số tự nhiên lớn hơn $2$ và không vượt quá $7$ là $3$, $4$, $5$, $6$, $7$."},{t:"box",variant:"formula",children:[{t:"p",text:"$A=\\{3;4;5;6;7\\}$"}]},{t:"p",text:"Tập hợp $A$ có $5$ phần tử."}]},{t:"card",kicker:"Ví dụ 2",title:"Chữ cái trong một từ",children:[{t:"p",text:"Viết tập hợp $B$ gồm các chữ cái xuất hiện trong từ “TOÁN”."},{t:"subtitle",text:"Giải"},{t:"p",text:"Các chữ cái xuất hiện là T, O, Á, N."},{t:"box",variant:"formula",children:[{t:"p",text:"$B=\\{\\text{T};\\text{O};\\text{Á};\\text{N}\\}$"}]},{t:"p",text:"Tập hợp $B$ có $4$ phần tử."}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 3",title:"Xét đúng hoặc sai",children:[{t:"p",text:"Cho $C=\\{0;2;4;6;8\\}$."},{t:"p",text:"Xét các khẳng định:"},{t:"list",items:[[{t:"p",text:"$2\\in C$: \\textbf{Đúng}."}],[{t:"p",text:"$3\\in C$: \\textbf{Sai}."}],[{t:"p",text:"$5\\notin C$: \\textbf{Đúng}."}],[{t:"p",text:"$0\\notin C$: \\textbf{Sai}."}]]}]},{t:"card",kicker:"Ví dụ 4",title:"Chuyển đổi cách viết",children:[{t:"p",text:"Cho tập hợp"},{t:"box",variant:"formula",children:[{t:"p",text:"$D=\\{x\\in\\mathbb{N}^*\\mid x<6\\}$"}]},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $x$ là số tự nhiên khác $0$ và nhỏ hơn $6$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$D=\\{1;2;3;4;5\\}$"}]},{t:"p",text:"Tập hợp $D$ có $5$ phần tử."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Kí hiệu tập hợp",children:[{t:"p",text:"Tên tập hợp viết bằng chữ cái in hoa."},{t:"box",variant:"gray",children:[{t:"p",text:"$A=\\{1;2;3\\}$"}]},{t:"p",text:"Các phần tử được đặt trong dấu ngoặc nhọn."}],n:1},{t:"tip",title:"Quan hệ thuộc",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$2\\in A$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$5\\notin A$"}]},{t:"p",text:"Dùng kí hiệu đúng với từng phần tử."}],n:2},{t:"tip",title:"Hai cách mô tả",children:[{t:"list",items:[[{t:"p",text:"Liệt kê các phần tử."}],[{t:"p",text:"Chỉ ra tính chất đặc trưng."}]]},{t:"p",text:"Không viết lặp lại một phần tử."}],n:3}]},{t:"note",items:[{label:"Ghi nhớ",text:"Tập hợp được mô tả bằng cách liệt kê các phần tử hoặc chỉ ra tính chất đặc trưng của các phần tử."},{label:"Phân biệt",text:"$0\\in\\mathbb{N}$ nhưng $0\\notin\\mathbb{N}^*$."},{label:"Dễ nhầm",text:"Khi viết tập hợp bằng cách liệt kê, các phần tử được ngăn cách bởi dấu chấm phẩy và không viết lặp lại."}]}]}],texHash:"5bf24c9239303d8bb405a366abf14ab66b2e5222",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Un={schema:En,kind:Qn,updatedAt:On,updatedBy:Kn,data:Zn},Rn=3,Xn="lesson",Wn="2026-10-30T20:28:10+07:00",Yn="tmath-admin",Jn={id:"t6-c1-b2",kind:"lesson",chapterId:"chuong-1",number:2,title:"Cách ghi số tự nhiên",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 2",chips:["Hệ thập phân","Cấu tạo số","Số La Mã","Ghi nhớ"],source:"Chương 1/T6-C1-B2.tex",parts:[{title:"Hệ thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kiến thức",title:"Mười chữ số",children:[{t:"p",text:"Trong hệ thập phân, ta dùng \\textbf{mười chữ số} để ghi các số tự nhiên."},{t:"box",variant:"formula",children:[{t:"p",text:"$0;\\ 1;\\ 2;\\ 3;\\ 4;\\ 5;\\ 6;\\ 7;\\ 8;\\ 9$"}]},{t:"list",items:[[{t:"p",text:"Một số tự nhiên có thể gồm một hoặc nhiều chữ số."}],[{t:"p",text:"Chữ số đầu tiên của số tự nhiên có nhiều chữ số phải khác $0$."}],[{t:"p",text:"Mỗi chữ số có giá trị phụ thuộc vào vị trí của nó trong số."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Phân biệt:} Có $10$ chữ số nhưng có vô số số tự nhiên."}]}]},{t:"card",kicker:"Quy tắc",title:"Giá trị theo hàng",children:[{t:"p",text:"Trong hệ thập phân, cứ \\textbf{10 đơn vị} ở một hàng thì bằng $1$ đơn vị ở hàng liền trước."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 10\\text{ đơn vị}&=1\\text{ chục}\\\\ 10\\text{ chục}&=1\\text{ trăm}\\\\ 10\\text{ trăm}&=1\\text{ nghìn} \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Trong số $3\\,535$:"},{t:"list",items:[[{t:"p",text:"Chữ số $3$ bên trái có giá trị $3\\,000$."}],[{t:"p",text:"Chữ số $3$ ở hàng chục có giá trị $30$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Cùng một chữ số nhưng ở những hàng khác nhau có thể mang giá trị khác nhau."}]}]}]}]},{title:"Cách đọc và viết số tự nhiên",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Các hàng và các lớp",children:[{t:"p",text:"Khi đọc số tự nhiên có nhiều chữ số, ta chia số thành từng lớp, mỗi lớp gồm ba hàng, kể từ phải sang trái."},{t:"table",rows:[[{text:"Lớp triệu",span:3},{text:"Lớp nghìn",span:3},{text:"Lớp đơn vị"}],[{text:"Trăm triệu"},{text:"Chục triệu"},{text:"Triệu"},{text:"Trăm nghìn"},{text:"Chục nghìn"},{text:"Nghìn"},{text:"Trăm, chục, đơn vị"}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Cho số $235\\,418\\,607$."},{t:"box",variant:"formula",children:[{t:"p",text:"$235\\ \\mid\\ 418\\ \\mid\\ 607$"}]},{t:"list",items:[[{t:"p",text:"Lớp triệu: $235$."}],[{t:"p",text:"Lớp nghìn: $418$."}],[{t:"p",text:"Lớp đơn vị: $607$."}]]},{t:"p",text:"Đọc là: \\textbf{Hai trăm ba mươi lăm triệu bốn trăm mười tám nghìn sáu trăm linh bảy.}"},{t:"box",variant:"highlight",children:[{t:"p",text:"Đọc số từ trái sang phải, lần lượt theo từng lớp."}]}]}]},{title:"Viết số theo cấu tạo thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Công thức",title:"Số có hai chữ số",children:[{t:"p",text:"Với $a\\ne0$ và $a,b$ là các chữ số:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\overline{ab}=a\\cdot10+b$"}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$47=4\\cdot10+7$"}]},{t:"list",items:[[{t:"p",text:"Chữ số hàng chục là $4$."}],[{t:"p",text:"Chữ số hàng đơn vị là $7$."}]]}]},{t:"card",kicker:"Công thức",title:"Số có ba chữ số",children:[{t:"p",text:"Với $a\\ne0$ và $a,b,c$ là các chữ số:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\overline{abc}=a\\cdot100+b\\cdot10+c$"}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$325=3\\cdot100+2\\cdot10+5$"}]},{t:"list",items:[[{t:"p",text:"$3$ trăm."}],[{t:"p",text:"$2$ chục."}],[{t:"p",text:"$5$ đơn vị."}]]}]}]},{t:"card",kicker:"Mở rộng",title:"Cấu tạo số có nhiều chữ số",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\overline{abcd} =a\\cdot1000+b\\cdot100+c\\cdot10+d$"}]},{t:"p",text:"Với $a\\ne0$ và $a,b,c,d$ là các chữ số."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\,205=4\\cdot1000+2\\cdot100+0\\cdot10+5$"}]},{t:"p",text:"Ngược lại:"},{t:"box",variant:"formula",children:[{t:"p",text:"$6\\cdot1000+3\\cdot100+8=6\\,308$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi một hàng không có đơn vị nào, ta viết chữ số $0$ ở hàng đó."}]}]}]},{title:"Số La Mã",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kí hiệu",title:"Ba chữ số La Mã",children:[{t:"p",text:"Trong phạm vi từ $1$ đến $30$, ta sử dụng ba kí tự:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{I}=1\\qquad \\mathrm{V}=5\\qquad \\mathrm{X}=10$"}]},{t:"subtitle",text:"Một số cách viết"},{t:"table",rows:[[{text:"Số tự nhiên"},{text:"Chữ số La Mã"},{text:"Giá trị"}],[{text:"$2$"},{text:"$\\mathrm{II}$"},{text:"$1+1$"}],[{text:"$3$"},{text:"$\\mathrm{III}$"},{text:"$1+1+1$"}],[{text:"$6$"},{text:"$\\mathrm{VI}$"},{text:"$5+1$"}],[{text:"$11$"},{text:"$\\mathrm{XI}$"},{text:"$10+1$"}],[{text:"$15$"},{text:"$\\mathrm{XV}$"},{text:"$10+5$"}]]}]},{t:"card",kicker:"Quy tắc",title:"Cách đọc số La Mã",children:[{t:"list",items:[[{t:"p",text:"Chữ $\\mathrm{I}$ đứng sau $\\mathrm{V}$ hoặc $\\mathrm{X}$ thì cộng thêm $1$."}],[{t:"p",text:"Chữ $\\mathrm{I}$ đứng ngay trước $\\mathrm{V}$ hoặc $\\mathrm{X}$ thì trừ đi $1$."}],[{t:"p",text:"Trong phạm vi bài học, các chữ $\\mathrm{I}$, $\\mathrm{X}$ có thể được viết lặp lại theo cách ghi hợp lệ."}]]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\mathrm{IV}&=4\\\\ \\mathrm{IX}&=9\\\\ \\mathrm{XIV}&=14\\\\ \\mathrm{XIX}&=19\\\\ \\mathrm{XXIX}&=29 \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không phải cứ ghép các kí tự $\\mathrm{I}$, $\\mathrm{V}$, $\\mathrm{X}$ tùy ý là được một cách viết số La Mã hợp lệ."}]}]}]}]},{title:"Bảng số La Mã từ 1 đến 30",kind:"core",blocks:[{t:"card",kicker:"Bảng nhớ",title:"Đối chiếu hai cách ghi số",children:[{t:"table",rows:[[{text:"Số"},{text:"La Mã"},{text:"Số"},{text:"La Mã"},{text:"Số"},{text:"La Mã"}],[{text:"$1$"},{text:"$\\mathrm{I}$"},{text:"$11$"},{text:"$\\mathrm{XI}$"},{text:"$21$"},{text:"$\\mathrm{XXI}$"}],[{text:"$2$"},{text:"$\\mathrm{II}$"},{text:"$12$"},{text:"$\\mathrm{XII}$"},{text:"$22$"},{text:"$\\mathrm{XXII}$"}],[{text:"$3$"},{text:"$\\mathrm{III}$"},{text:"$13$"},{text:"$\\mathrm{XIII}$"},{text:"$23$"},{text:"$\\mathrm{XXIII}$"}],[{text:"$4$"},{text:"$\\mathrm{IV}$"},{text:"$14$"},{text:"$\\mathrm{XIV}$"},{text:"$24$"},{text:"$\\mathrm{XXIV}$"}],[{text:"$5$"},{text:"$\\mathrm{V}$"},{text:"$15$"},{text:"$\\mathrm{XV}$"},{text:"$25$"},{text:"$\\mathrm{XXV}$"}],[{text:"$6$"},{text:"$\\mathrm{VI}$"},{text:"$16$"},{text:"$\\mathrm{XVI}$"},{text:"$26$"},{text:"$\\mathrm{XXVI}$"}],[{text:"$7$"},{text:"$\\mathrm{VII}$"},{text:"$17$"},{text:"$\\mathrm{XVII}$"},{text:"$27$"},{text:"$\\mathrm{XXVII}$"}],[{text:"$8$"},{text:"$\\mathrm{VIII}$"},{text:"$18$"},{text:"$\\mathrm{XVIII}$"},{text:"$28$"},{text:"$\\mathrm{XXVIII}$"}],[{text:"$9$"},{text:"$\\mathrm{IX}$"},{text:"$19$"},{text:"$\\mathrm{XIX}$"},{text:"$29$"},{text:"$\\mathrm{XXIX}$"}],[{text:"$10$"},{text:"$\\mathrm{X}$"},{text:"$20$"},{text:"$\\mathrm{XX}$"},{text:"$30$"},{text:"$\\mathrm{XXX}$"}]]}]}]},{title:"Ví dụ vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Tìm số lớn nhất, nhỏ nhất",children:[{t:"p",text:"Tìm số lớn nhất và nhỏ nhất có $4$ chữ số."},{t:"subtitle",text:"Giải"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\text{Lớn nhất: }&9999\\\\ \\text{Nhỏ nhất: }&1000 \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số nhỏ nhất có nhiều chữ số bắt đầu bằng $1$, các chữ số còn lại bằng $0$."}]}]},{t:"card",kicker:"Ví dụ 2",title:"Đổi số La Mã",children:[{t:"p",text:"Đổi các số $\\mathrm{XVIII}$, $\\mathrm{XXIV}$ sang hệ thập phân."},{t:"subtitle",text:"Giải"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\mathrm{XVIII}&=10+5+3=18\\\\ \\mathrm{XXIV}&=20+4=24 \\end{aligned}$"}]},{t:"p",text:"Ngược lại:"},{t:"box",variant:"formula",children:[{t:"p",text:"$27=\\mathrm{XXVII}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Hệ thập phân",children:[{t:"p",text:"Có $10$ chữ số từ $0$ đến $9$."},{t:"box",variant:"gray",children:[{t:"p",text:"$10\\text{ đơn vị}=1\\text{ chục}$"}]},{t:"p",text:"Giá trị chữ số phụ thuộc vào hàng."}],n:10},{t:"tip",title:"Cấu tạo số",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\overline{ab}=10a+b$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$\\overline{abc}=100a+10b+c$"}]},{t:"p",text:"Chữ số đầu tiên phải khác $0$."}]},{t:"tip",title:"Số La Mã",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathrm{I}=1,\\ \\mathrm{V}=5,\\ \\mathrm{X}=10$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathrm{IV}=4,\\ \\mathrm{IX}=9$"}]},{t:"p",text:"Ghi nhớ các số từ $1$ đến $30$."}]}]},{t:"note",items:[{label:"Hệ thập phân",text:"Dùng mười chữ số để ghi số tự nhiên; giá trị mỗi chữ số phụ thuộc vào vị trí của nó."},{label:"Đọc số",text:"Tách số thành từng lớp ba chữ số, kể từ phải sang trái, rồi đọc lần lượt từ trái sang phải."},{label:"Số La Mã",text:"Trong phạm vi từ $1$ đến $30$, sử dụng các kí tự $\\mathrm{I}$, $\\mathrm{V}$, $\\mathrm{X}$ và ghi đúng quy tắc."}]}]}],texHash:"ce8049f1a2c9367bdefec48dc1fdc020da3f82d0",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Fn={schema:Rn,kind:Xn,updatedAt:Wn,updatedBy:Yn,data:Jn},te=3,ne="lesson",ee="2026-10-30T20:28:10+07:00",ie="tmath-admin",ce={id:"t6-c1-b3",kind:"lesson",chapterId:"chuong-1",number:3,title:"Thứ tự trong tập hợp các số tự nhiên",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 3",chips:["Tia số","So sánh","Số liên tiếp","Vận dụng"],source:"Chương 1/T6-C1-B3.tex",parts:[{title:"Thứ tự các số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kí hiệu",title:"So sánh hai số",children:[{t:"p",text:"Cho hai số tự nhiên $a$ và $b$."},{t:"props",items:[{sym:"$a<b$",text:"$a$ nhỏ hơn $b$."},{sym:"$a>b$",text:"$a$ lớn hơn $b$."},{sym:"$a\\le b$",text:"$a$ nhỏ hơn hoặc bằng $b$."},{sym:"$a\\ge b$",text:"$a$ lớn hơn hoặc bằng $b$."}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$3<7;\\quad 9>5;\\quad 4\\le4;\\quad 8\\ge6$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai số tự nhiên khác nhau luôn có một số nhỏ hơn số kia."}]}]},{t:"card",kicker:"Tính chất",title:"Thứ tự các số",children:[{t:"subtitle",text:"Tính chất bắc cầu"},{t:"p",text:"Nếu $a<b$ và $b<c$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a<c$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì $2<5$ và $5<8$ nên $2<8$."},{t:"sep"},{t:"subtitle",text:"Số nhỏ nhất, lớn nhất"},{t:"list",items:[[{t:"p",text:"Số $0$ là số tự nhiên nhỏ nhất."}],[{t:"p",text:"Không có số tự nhiên lớn nhất."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Với mỗi số tự nhiên $a$, số $a+1$ luôn lớn hơn $a$."}]}]}]}]},{title:"Biểu diễn số tự nhiên trên tia số",kind:"core",blocks:[{t:"card",kicker:"Minh họa",title:"Tia số tự nhiên",children:[{t:"p",text:"Mỗi số tự nhiên được biểu diễn bởi một điểm trên tia số. Các điểm cách đều nhau biểu diễn các số tự nhiên liên tiếp."},{t:"figure",id:"t6-c1-b3-h1"},{t:"list",items:[[{t:"p",text:"Điểm $A$ biểu diễn số $2$; điểm $B$ biểu diễn số $6$."}],[{t:"p",text:"Điểm biểu diễn số nhỏ hơn nằm \\textbf{bên trái} điểm biểu diễn số lớn hơn."}],[{t:"p",text:"Trên tia số, càng về bên phải thì số tự nhiên càng lớn."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$2<6$"}]}]}]},{title:"Cách so sánh hai số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc 1",title:"Khác số chữ số",children:[{t:"p",text:"Trong hai số tự nhiên có số chữ số khác nhau:"},{t:"box",variant:"formula",children:[{t:"p",text:"Số có nhiều chữ số hơn thì lớn hơn."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"So sánh $987$ và $1\\,025$."},{t:"list",items:[[{t:"p",text:"$987$ có $3$ chữ số."}],[{t:"p",text:"$1\\,025$ có $4$ chữ số."}]]},{t:"p",text:"Vậy:"},{t:"box",variant:"formula",children:[{t:"p",text:"$987<1\\,025$"}]}]},{t:"card",kicker:"Quy tắc 2",title:"Cùng số chữ số",children:[{t:"p",text:"So sánh từng cặp chữ số ở cùng một hàng, từ trái sang phải."},{t:"list",items:[[{t:"p",text:"Nếu các chữ số bằng nhau, tiếp tục so sánh ở hàng kế tiếp."}],[{t:"p",text:"Tại hàng đầu tiên có hai chữ số khác nhau, số nào có chữ số lớn hơn thì số đó lớn hơn."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"So sánh $4\\,582$ và $4\\,527$."},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\,582>4\\,527$"}]},{t:"p",text:"Vì cùng có $4$ nghìn, $5$ trăm nhưng $8$ chục lớn hơn $2$ chục."}]}]}]},{title:"Số liền trước, số liền sau",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Số liền sau",children:[{t:"p",text:"Số liền sau của số tự nhiên $a$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+1$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Số liền sau của $29$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$29+1=30$"}]},{t:"p",text:"Mỗi số tự nhiên đều có một số liền sau."}]},{t:"card",kicker:"Định nghĩa",title:"Số liền trước",children:[{t:"p",text:"Số liền trước của số tự nhiên $a$ khác $0$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a-1$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Số liền trước của $50$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$50-1=49$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ không có số tự nhiên liền trước."}]}],cond:"$a>0$"}]},{t:"card",kicker:"Tính chất",title:"Hai số tự nhiên liên tiếp",children:[{t:"p",text:"Hai số tự nhiên liên tiếp hơn kém nhau \\textbf{1 đơn vị}."},{t:"box",variant:"formula",children:[{t:"p",text:"$a;\\quad a+1$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Các số $12$, $13$, $14$ là ba số tự nhiên liên tiếp."},{t:"figure",id:"t6-c1-b3-h2"}]}]},{title:"Sắp xếp và tìm số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Sắp xếp các số",children:[{t:"p",text:"Cho các số:"},{t:"p",text:"$5\\,208;\\ 5\\,280;\\ 4\\,999;\\ 5\\,082$."},{t:"subtitle",text:"Theo thứ tự tăng dần"},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\,999<5\\,082<5\\,208<5\\,280$"}]},{t:"subtitle",text:"Theo thứ tự giảm dần"},{t:"box",variant:"formula",children:[{t:"p",text:"$5\\,280>5\\,208>5\\,082>4\\,999$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Tăng dần: từ bé đến lớn. Giảm dần: từ lớn đến bé."}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số thỏa điều kiện",children:[{t:"p",text:"Tìm các số tự nhiên $x$ thỏa mãn:"},{t:"box",variant:"formula",children:[{t:"p",text:"$3<x\\le8$"}]},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $x>3$ nên $x$ lớn hơn $3$."},{t:"p",text:"Vì $x\\le8$ nên $x$ không vượt quá $8$."},{t:"p",text:"Do đó:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{4;5;6;7;8\\}$"}]},{t:"p",text:"Có tất cả $5$ số tự nhiên thỏa mãn."}]}]}]},{title:"Ví dụ vận dụng thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"So sánh giá tiền",children:[{t:"p",text:"Một chiếc cặp có giá $185\\,000$ đồng và một chiếc ba lô có giá $208\\,000$ đồng."},{t:"p",text:"Hỏi sản phẩm nào có giá cao hơn?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$185\\,000<208\\,000$"}]},{t:"p",text:"Vậy chiếc ba lô có giá cao hơn chiếc cặp."}]},{t:"card",kicker:"Ví dụ 2",title:"Tìm số liền trước",children:[{t:"p",text:"Một thư viện đánh số các cuốn sách theo thứ tự liên tiếp. Cuốn sách đang xét mang số $1\\,000$."},{t:"p",text:"Hỏi số trên cuốn sách liền trước và liền sau là bao nhiêu?"},{t:"subtitle",text:"Giải"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 1\\,000-1&=999\\\\ 1\\,000+1&=1\\,001 \\end{aligned}$"}]},{t:"p",text:"Vậy hai số cần tìm là $999$ và $1\\,001$."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"So sánh",children:[{t:"list",items:[[{t:"p",text:"Khác số chữ số: số có nhiều chữ số hơn lớn hơn."}],[{t:"p",text:"Cùng số chữ số: so sánh từ trái sang phải."}]]}],n:1},{t:"tip",title:"Số liên tiếp",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a+1$"}]},{t:"p",text:"Số liền sau của $a$."},{t:"box",variant:"gray",children:[{t:"p",text:"$a-1\\quad(a>0)$"}]},{t:"p",text:"Số liền trước của $a$."}],n:2},{t:"tip",title:"Tia số",children:[{t:"list",items:[[{t:"p",text:"Bên trái: số nhỏ hơn."}],[{t:"p",text:"Bên phải: số lớn hơn."}],[{t:"p",text:"Số $0$ là số tự nhiên nhỏ nhất."}]]}],n:3}]},{t:"note",items:[{label:"Quy tắc",text:"Muốn so sánh hai số tự nhiên, trước hết so sánh số chữ số; nếu bằng nhau thì so sánh từng hàng từ trái sang phải."},{label:"Bắc cầu",text:"Nếu $a<b$ và $b<c$ thì $a<c$."},{label:"Lưu ý",text:"Số $0$ không có số tự nhiên liền trước; không có số tự nhiên lớn nhất."}]}]}],texHash:"5af5e1f9d6ffb467213986e4a17ceff2dde96c70",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},he={schema:te,kind:ne,updatedAt:ee,updatedBy:ie,data:ce},ae=3,se="lesson",oe="2026-10-30T20:28:10+07:00",de="tmath-admin",le={id:"t6-c1-b4",kind:"lesson",chapterId:"chuong-1",number:4,title:"Phép cộng và phép trừ số tự nhiên",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 4",chips:["Phép cộng","Phép trừ","Tính nhanh","Vận dụng"],source:"Chương 1/T6-C1-B4.tex",parts:[{title:"Phép cộng số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Các thành phần phép cộng",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a+b=c$"}]},{t:"props",items:[{sym:"$a$",text:"Số hạng thứ nhất."},{sym:"$b$",text:"Số hạng thứ hai."},{sym:"$c$",text:"Tổng của hai số hạng."}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$125+378=503$"}]},{t:"list",items:[[{t:"p",text:"$125$ và $378$ là các số hạng."}],[{t:"p",text:"$503$ là tổng."}]]}]},{t:"card",kicker:"Tính chất",title:"Các tính chất phép cộng",children:[{t:"subtitle",text:"Giao hoán"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+b=b+a$"}]},{t:"subtitle",text:"Kết hợp"},{t:"box",variant:"formula",children:[{t:"p",text:"$(a+b)+c=a+(b+c)$"}]},{t:"subtitle",text:"Cộng với số không"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+0=0+a=a$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể thay đổi thứ tự hoặc cách nhóm các số hạng để tính thuận tiện hơn."}]}]}]}]},{title:"Tính nhanh bằng tính chất phép cộng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Ghép số tròn chục, trăm",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính nhanh:"},{t:"box",variant:"formula",children:[{t:"p",text:"$37+125+63+75$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&37+125+63+75\\\\
&=(37+63)+(125+75)\\\\
&=100+200\\\\
&=300.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Ưu tiên ghép các số hạng có tổng tròn chục, tròn trăm hoặc tròn nghìn."}]}]},{t:"card",kicker:"Dạng 2",title:"Ghép cặp số hạng",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính tổng:"},{t:"box",variant:"formula",children:[{t:"p",text:"$1+2+3+4+5+6+7+8+9$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&1+2+3+4+5+6+7+8+9\\\\
&=(1+9)+(2+8)\\\\
&\\quad +(3+7)+(4+6)+5\\\\
&=10+10+10+10+5\\\\
&=45.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Ghép số đầu với số cuối để được các tổng bằng nhau."}]}]}]}]},{title:"Phép trừ số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Các thành phần phép trừ",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a-b=c$"}]},{t:"props",items:[{sym:"$a$",text:"Số bị trừ."},{sym:"$b$",text:"Số trừ."},{sym:"$c$",text:"Hiệu."}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$725-318=407$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Trong tập hợp số tự nhiên, phép trừ $a-b$ thực hiện được khi $a\\ge b$."}]}],cond:"$a\\ge b$"},{t:"card",kicker:"Tính chất",title:"Một số phép trừ đặc biệt",children:[{t:"subtitle",text:"Trừ đi số không"},{t:"box",variant:"formula",children:[{t:"p",text:"$a-0=a$"}]},{t:"subtitle",text:"Trừ hai số bằng nhau"},{t:"box",variant:"formula",children:[{t:"p",text:"$a-a=0$"}]},{t:"subtitle",text:"Quan hệ cộng và trừ"},{t:"p",text:"Nếu $a-b=c$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$b+c=a$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Phép cộng và phép trừ có mối quan hệ ngược nhau."}]}]}]}]},{title:"Tính nhanh với phép trừ",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Trừ liên tiếp",children:[{t:"p",text:"Nếu các phép trừ thực hiện được trong tập hợp số tự nhiên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a-b-c=a-(b+c)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
&850-175-125\\\\
&=850-(175+125)\\\\
&=850-300\\\\
&=550.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể nhóm các số trừ để tạo thành số tròn chục, tròn trăm."}]}]},{t:"card",kicker:"Phương pháp",title:"Tách số để tính nhẩm",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:`\\begin{aligned}
&563-198\\\\
&=563-200+2\\\\
&=363+2\\\\
&=365.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:`\\begin{aligned}
&728-304\\\\
&=728-300-4\\\\
&=428-4\\\\
&=424.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi bớt nhiều hơn số cần trừ, phải cộng bù phần đã bớt thêm."}]}]}]}]},{title:"Tìm thành phần chưa biết",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Quan hệ giữa các thành phần",children:[{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Tìm số hạng",children:[{t:"p",text:"Nếu $a+x=b$ thì:"},{t:"math",tex:"x=b-a"}]},{t:"box",variant:"labeled",title:"Tìm số bị trừ",children:[{t:"p",text:"Nếu $x-a=b$ thì:"},{t:"math",tex:"x=a+b"}]},{t:"box",variant:"labeled",title:"Tìm số trừ",children:[{t:"p",text:"Nếu $a-x=b$ thì:"},{t:"math",tex:"x=a-b"}]}]},{t:"list",items:[[{t:"p",text:"Lấy tổng trừ số hạng đã biết."}],[{t:"p",text:"Lấy hiệu cộng số trừ."}],[{t:"p",text:"Lấy số bị trừ trừ hiệu."}]]},{t:"subtitle",text:"Ví dụ minh họa"},{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Ví dụ 1",children:[{t:"math",tex:`\\begin{aligned}
x+125&=380\\\\
x&=380-125\\\\
x&=255
\\end{aligned}`}]},{t:"box",variant:"labeled",title:"Ví dụ 2",children:[{t:"math",tex:`\\begin{aligned}
x-235&=416\\\\
x&=416+235\\\\
x&=651
\\end{aligned}`}]},{t:"box",variant:"labeled",title:"Ví dụ 3",children:[{t:"math",tex:`\\begin{aligned}
700-x&=275\\\\
x&=700-275\\\\
x&=425
\\end{aligned}`}]}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Tính tiền mua sắm",children:[{t:"p",text:"Lan mua một quyển sách giá $45\\,000$ đồng và một hộp bút giá $28\\,000$ đồng."},{t:"p",text:"Hỏi Lan phải trả bao nhiêu tiền?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số tiền Lan phải trả là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$45\\,000+28\\,000=73\\,000$"}]},{t:"p",text:"Đáp số: $73\\,000$ đồng."}]},{t:"card",kicker:"Ví dụ 2",title:"Tính tiền thừa",children:[{t:"p",text:"Minh có $200\\,000$ đồng. Minh mua dụng cụ học tập hết $76\\,000$ đồng."},{t:"p",text:"Hỏi Minh còn lại bao nhiêu tiền?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số tiền Minh còn lại là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$200\\,000-76\\,000=124\\,000$"}]},{t:"p",text:"Đáp số: $124\\,000$ đồng."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Phép cộng",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a+b=b+a$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$(a+b)+c=a+(b+c)$"}]},{t:"p",text:"Ghép các số hạng để tính nhanh."}]},{t:"tip",title:"Phép trừ",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a-b-c=a-(b+c)$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$a-0=a$"}]},{t:"p",text:"Điều kiện: số bị trừ không nhỏ hơn số trừ."}]},{t:"tip",title:"Tìm số chưa biết",children:[{t:"list",items:[[{t:"p",text:"Số hạng = Tổng $-$ số hạng."}],[{t:"p",text:"Số bị trừ = Hiệu $+$ số trừ."}],[{t:"p",text:"Số trừ = Số bị trừ $-$ hiệu."}]]}]}]},{t:"note",items:[{label:"Phép cộng",text:"Có tính chất giao hoán, kết hợp và cộng với số $0$."},{label:"Phép trừ",text:"Trong tập hợp số tự nhiên, chỉ thực hiện phép trừ khi số bị trừ lớn hơn hoặc bằng số trừ."},{label:"Mẹo tính nhanh",text:"Ưu tiên ghép các số tròn chục, tròn trăm hoặc tách số để tính thuận tiện."}]}]}],texHash:"06ef147704d410e1f37edd27c14d96c836e4fb89",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},re={schema:ae,kind:se,updatedAt:oe,updatedBy:de,data:le},ge=3,ue="lesson",$e="2026-10-30T20:28:10+07:00",xe="tmath-admin",me={id:"t6-c1-b5",kind:"lesson",chapterId:"chuong-1",number:5,title:"Phép nhân và phép chia số tự nhiên",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 5",chips:["Phép nhân","Tính chất","Phép chia","Vận dụng"],source:"Chương 1/T6-C1-B5.tex",parts:[{title:"Phép nhân số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Các thành phần phép nhân",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot b=c$"}]},{t:"props",items:[{sym:"$a$",text:"Thừa số thứ nhất."},{sym:"$b$",text:"Thừa số thứ hai."},{sym:"$c$",text:"Tích của hai thừa số."}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$25\\cdot 12=300$"}]},{t:"list",items:[[{t:"p",text:"$25$ và $12$ là các thừa số."}],[{t:"p",text:"$300$ là tích."}]]}]},{t:"card",kicker:"Tính chất",title:"Giao hoán và kết hợp",children:[{t:"subtitle",text:"Tính chất giao hoán"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot b=b\\cdot a$"}]},{t:"subtitle",text:"Tính chất kết hợp"},{t:"box",variant:"formula",children:[{t:"p",text:"$(a\\cdot b)\\cdot c=a\\cdot(b\\cdot c)$"}]},{t:"subtitle",text:"Nhân với $1$ và $0$"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a\\cdot1&=1\\cdot a=a\\\\ a\\cdot0&=0\\cdot a=0 \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể đổi chỗ hoặc nhóm các thừa số để tính thuận tiện."}]}]}]}]},{title:"Tính chất phân phối của phép nhân",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Phân phối đối với phép cộng",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a(b+c)=ab+ac$"}]},{t:"p",text:"Ngược lại:"},{t:"box",variant:"formula",children:[{t:"p",text:"$ab+ac=a(b+c)$"}]},{t:"subtitle",text:"Ví dụ 1: Nhân một số với một tổng"},{t:"math",tex:`\\begin{aligned}
25\\cdot(40+4)
&=25\\cdot40+25\\cdot4\\\\
&=1000+100\\\\
&=1100.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2: Đặt thừa số chung"},{t:"math",tex:`\\begin{aligned}
37\\cdot15+37\\cdot85
&=37\\cdot(15+85)\\\\
&=37\\cdot100\\\\
&=3700.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi hai tích có thừa số chung, có thể đưa thừa số chung ra ngoài dấu ngoặc để tính nhanh."}]}]}]},{title:"Các phương pháp tính nhanh",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Nhóm các thừa số",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính nhanh:"},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\cdot25\\cdot7\\cdot10$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&4\\cdot25\\cdot7\\cdot10\\\\
&=(4\\cdot25)\\cdot(7\\cdot10)\\\\
&=100\\cdot70\\\\
&=7000.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Ưu tiên nhóm các thừa số để tạo tích tròn chục, tròn trăm."}]}]},{t:"card",kicker:"Dạng 2",title:"Đặt thừa số chung",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính nhanh:"},{t:"box",variant:"formula",children:[{t:"p",text:"$28\\cdot46+28\\cdot54$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&28\\cdot46+28\\cdot54\\\\
&=28\\cdot(46+54)\\\\
&=28\\cdot100\\\\
&=2800.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Quan sát thừa số chung trước khi thực hiện từng phép nhân."}]}]}]}]},{title:"Phép chia số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Phép chia hết",children:[{t:"p",text:"Nếu số tự nhiên $a$ chia hết cho số tự nhiên $b$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a:b=q$"}]},{t:"p",text:"Hay:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot q$"}]},{t:"props",items:[{sym:"$a$",text:"Số bị chia."},{sym:"$b$",text:"Số chia."},{sym:"$q$",text:"Thương."}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$48:6=8$"}]},{t:"p",text:"Vì $48=6\\cdot8$ nên phép chia này là phép chia hết."}],cond:"$b\\ne0$"},{t:"card",kicker:"Khái niệm",title:"Phép chia có dư",children:[{t:"p",text:"Cho hai số tự nhiên $a$, $b$ với $b\\ne0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot q+r$"}]},{t:"p",text:"Trong đó:"},{t:"list",items:[[{t:"p",text:"$a$: Số bị chia."}],[{t:"p",text:"$b$: Số chia."}],[{t:"p",text:"$q$: Thương."}],[{t:"p",text:"$r$: Số dư."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$0<r<b$"}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$29=5\\cdot5+4$"}]},{t:"p",text:"Vậy $29$ chia cho $5$ được thương $5$, dư $4$."}]}]}]},{title:"Phân biệt hai loại phép chia",kind:"core",blocks:[{t:"card",kicker:"So sánh",title:"Chia hết và chia có dư",children:[{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Phép chia hết",children:[{t:"math",tex:`\\begin{aligned}
36:6&=6\\\\
36&=6\\cdot6
\\end{aligned}`},{t:"p",text:"Số dư bằng $0$."}]},{t:"box",variant:"labeled",title:"Phép chia có dư",children:[{t:"math",tex:`\\begin{aligned}
38:6&=6\\text{ dư }2\\\\
38&=6\\cdot6+2
\\end{aligned}`},{t:"p",text:"Số dư bằng $2$."}]}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Trong mọi phép chia số tự nhiên có số chia khác $0$, số dư luôn nhỏ hơn số chia. Số dư bằng $0$ thì phép chia hết."}]}]}]},{title:"Tìm thành phần chưa biết",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Tìm thừa số",children:[{t:"p",text:"Nếu:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot x=b\\quad(a\\ne0)$"}]},{t:"p",text:"Thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x=b:a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
12\\cdot x&=144\\\\
x&=144:12\\\\
x&=12.
\\end{aligned}`}]},{t:"card",kicker:"Quy tắc",title:"Tìm số bị chia, số chia",children:[{t:"subtitle",text:"Tìm số bị chia"},{t:"box",variant:"formula",children:[{t:"p",text:"$x:b=q\\Rightarrow x=bq$"}]},{t:"subtitle",text:"Tìm số chia"},{t:"box",variant:"formula",children:[{t:"p",text:"$a:x=q\\Rightarrow x=a:q$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các phép chia trên là chia hết; số chia và thương khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
x:8&=15\\\\
x&=8\\cdot15=120.
\\end{aligned}`}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Tính tiền mua hàng",children:[{t:"p",text:"Một cửa hàng bán mỗi quyển vở với giá $8\\,000$ đồng. Lan mua $15$ quyển vở."},{t:"p",text:"Hỏi Lan phải trả bao nhiêu tiền?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số tiền Lan phải trả là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$8\\,000\\cdot15=120\\,000$"}]},{t:"p",text:"Đáp số: $120\\,000$ đồng."}]},{t:"card",kicker:"Ví dụ 2",title:"Số xe ít nhất cần dùng",children:[{t:"p",text:"Một đoàn có $125$ học sinh đi tham quan. Mỗi xe chở được tối đa $30$ học sinh."},{t:"p",text:"Hỏi cần ít nhất bao nhiêu xe?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$125=30\\cdot4+5$"}]},{t:"p",text:"Bốn xe chở được $120$ học sinh, còn $5$ học sinh cần thêm một xe."},{t:"p",text:"Số xe ít nhất là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$4+1=5\\text{ (xe)}$"}]},{t:"p",text:"Đáp số: $5$ xe."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tính chất phép nhân",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$ab=ba$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$a(b+c)=ab+ac$"}]},{t:"p",text:"Nhóm thừa số, đặt thừa số chung."}]},{t:"tip",title:"Phép chia",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a=bq+r$"}]},{t:"p",text:"Với $b\\ne0$ và:"},{t:"box",variant:"gray",children:[{t:"p",text:"$0\\le r<b$"}]},{t:"p",text:"$r=0$: chia hết."}]},{t:"tip",title:"Lưu ý quan trọng",children:[{t:"list",items:[[{t:"p",text:"Không chia cho $0$."}],[{t:"p",text:"Số dư nhỏ hơn số chia."}],[{t:"p",text:"Khi còn dư người hoặc đồ vật, có thể cần thêm xe, hộp, nhóm."}]]}]}]},{t:"note",items:[{label:"Phép nhân",text:"Có tính chất giao hoán, kết hợp và phân phối đối với phép cộng."},{label:"Phép chia hết",text:"Nếu $a=bq$ với $b\\ne0$ thì phép chia $a:b$ có thương $q$ và số dư $0$."},{label:"Phép chia có dư",text:"Luôn có $a=bq+r$, trong đó $b\\ne0$ và $0<r<b$."},{label:"Bài toán thực tế",text:"Xác định đúng số lượng, số dư và kiểm tra có cần thêm một đơn vị chứa hay phương tiện hay không."}]}]}],texHash:"5926cb0340db24d90bfb8a710e0ad82cc533dc55",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},be={schema:ge,kind:ue,updatedAt:$e,updatedBy:xe,data:me},pe=3,ve="lesson",fe="2026-10-30T20:28:10+07:00",ke="tmath-admin",ye={id:"t6-c1-b6",kind:"lesson",chapterId:"chuong-1",number:6,title:"Lũy thừa với số mũ tự nhiên",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 6",chips:["Lũy thừa","Nhân cùng cơ số","Chia cùng cơ số","Vận dụng"],source:"Chương 1/T6-C1-B6.tex",parts:[{title:"Khái niệm lũy thừa",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Lũy thừa bậc n",children:[{t:"p",text:"Lũy thừa bậc $n$ của số tự nhiên $a$ là tích của $n$ thừa số bằng nhau, mỗi thừa số bằng $a$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a^n=\\underbrace{a\\cdot a\\cdot\\ldots\\cdot a}_{n\\text{ thừa số}}$"}]},{t:"p",text:"Với $n$ là số tự nhiên khác $0$."},{t:"subtitle",text:"Các thành phần"},{t:"props",items:[{sym:"$a$",text:"Cơ số."},{sym:"$n$",text:"Số mũ."},{sym:"$a^n$",text:"Lũy thừa bậc $n$ của $a$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Cơ số cho biết số được nhân lặp lại; số mũ cho biết số lượng thừa số bằng nhau."}]}]},{t:"card",kicker:"Ví dụ",title:"Đọc và viết lũy thừa",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$2^4=2\\cdot2\\cdot2\\cdot2=16$"}]},{t:"subtitle",text:"Cách đọc"},{t:"list",items:[[{t:"p",text:"$2^4$: Hai lũy thừa bậc bốn."}],[{t:"p",text:"$5^2$: Năm bình phương."}],[{t:"p",text:"$3^3$: Ba lập phương."}]]},{t:"subtitle",text:"Các trường hợp đặc biệt"},{t:"box",variant:"formula",children:[{t:"p",text:"$a^2=a\\cdot a$"}]},{t:"box",variant:"formula",children:[{t:"p",text:"$a^3=a\\cdot a\\cdot a$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Quy ước: $a^1=a$ với mọi số tự nhiên $a$."}]}]}]}]},{title:"Cách viết và tính giá trị lũy thừa",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Từ tích sang lũy thừa",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Viết các tích sau dưới dạng lũy thừa."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 3\\cdot3\\cdot3\\cdot3&=3^4\\\\ 5\\cdot5\\cdot5&=5^3\\\\ 10\\cdot10\\cdot10&=10^3 \\end{aligned}$"}]},{t:"subtitle",text:"Ngược lại"},{t:"box",variant:"formula",children:[{t:"p",text:"$4^3=4\\cdot4\\cdot4$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Chỉ viết được tích dưới dạng một lũy thừa theo cách này khi các thừa số bằng nhau."}]}]},{t:"card",kicker:"Dạng 2",title:"Tính giá trị lũy thừa",children:[{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 2^5&=2\\cdot2\\cdot2\\cdot2\\cdot2=32\\\\ 3^3&=3\\cdot3\\cdot3=27\\\\ 5^3&=5\\cdot5\\cdot5=125\\\\ 10^4&=10\\,000 \\end{aligned}$"}]},{t:"subtitle",text:"Phân biệt"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^3=8\\qquad 2\\cdot3=6$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Lũy thừa không phải phép nhân cơ số với số mũ."}]}]}]}]},{title:"Lũy thừa của 10",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Viết số theo lũy thừa của 10",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 10^1&=10\\\\ 10^2&=100\\\\ 10^3&=1\\,000\\\\ 10^4&=10\\,000\\\\ 10^5&=100\\,000 \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ: Viết số theo cấu tạo thập phân"},{t:"box",variant:"formula",children:[{t:"p",text:"$3\\,425=3\\cdot10^3+4\\cdot10^2+2\\cdot10+5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Với số mũ tự nhiên dương $n$, lũy thừa $10^n$ được viết bằng chữ số $1$ theo sau là $n$ chữ số $0$."}]}]}]},{title:"Nhân hai lũy thừa cùng cơ số",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Giữ cơ số, cộng số mũ",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a^m\\cdot a^n=a^{m+n}$"}]},{t:"p",text:"Với $m,n$ là các số tự nhiên."},{t:"subtitle",text:"Ví dụ minh họa"},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Ví dụ 1",children:[{t:"p",text:"$\\begin{aligned} 2^3\\cdot2^4 &=2^{3+4}\\\\ &=2^7 \\end{aligned}$"}]},{t:"box",variant:"labeled",title:"Ví dụ 2",children:[{t:"p",text:"$\\begin{aligned} 5^2\\cdot5^3 &=5^{2+3}\\\\ &=5^5 \\end{aligned}$"}]}]},{t:"subtitle",text:"Giải thích quy tắc"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^2\\cdot2^3 =(2\\cdot2)(2\\cdot2\\cdot2)=2^5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi nhân các lũy thừa cùng cơ số, \\textbf{giữ nguyên cơ số và cộng các số mũ}."}]}]}]},{title:"Chia hai lũy thừa cùng cơ số",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Giữ cơ số, trừ số mũ",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a^m:a^n=a^{m-n}$"}]},{t:"subtitle",text:"Ví dụ minh họa"},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Ví dụ 1",children:[{t:"p",text:"$\\begin{aligned} 3^6:3^2 &=3^{6-2}\\\\ &=3^4 \\end{aligned}$"}]},{t:"box",variant:"labeled",title:"Ví dụ 2",children:[{t:"p",text:"$\\begin{aligned} 5^7:5^4 &=5^{7-4}\\\\ &=5^3 \\end{aligned}$"}]}]},{t:"subtitle",text:"Trường hợp số mũ bằng nhau"},{t:"p",text:"Với $a\\ne0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a^m:a^m=a^0=1$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi chia các lũy thừa cùng cơ số khác $0$, \\textbf{giữ nguyên cơ số và trừ các số mũ}."}]}],cond:"$a\\ne0,\\ m\\ge n$"}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Đưa về cùng cơ số",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Viết kết quả dưới dạng một lũy thừa:"},{t:"box",variant:"formula",children:[{t:"p",text:"$8\\cdot2^4$"}]},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $8=2^3$ nên:"},{t:"math",tex:`\\begin{aligned}
8\\cdot2^4
&=2^3\\cdot2^4\\\\
&=2^{3+4}\\\\
&=2^7.
\\end{aligned}`}]},{t:"card",kicker:"Dạng 2",title:"Nhân, chia liên tiếp",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Viết kết quả dưới dạng một lũy thừa:"},{t:"box",variant:"formula",children:[{t:"p",text:"$3^5\\cdot3^2:3^4$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
3^5\\cdot3^2:3^4
&=3^{5+2}:3^4\\\\
&=3^{7-4}\\\\
&=3^3.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Các phép nhân và chia cùng mức ưu tiên được thực hiện lần lượt từ trái sang phải."}]}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Tìm số mũ chưa biết",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm số tự nhiên $x$, biết:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^x=32$"}]},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $32=2^5$ nên:"},{t:"math",tex:"2^x=2^5."},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x=5$"}]}]},{t:"card",kicker:"Dạng 4",title:"So sánh hai lũy thừa",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"So sánh $2^5$ và $5^2$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^5=32\\qquad5^2=25$"}]},{t:"p",text:"Vì $32>25$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^5>5^2$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Với hai lũy thừa có cơ số và số mũ khác nhau, có thể tính giá trị rồi so sánh."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Định nghĩa",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a^n=\\underbrace{a\\cdots a}_{n\\text{ thừa số}}$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$a^1=a$"}]},{t:"p",text:"Cơ số $a$, số mũ $n$."}]},{t:"tip",title:"Nhân cùng cơ số",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a^m\\cdot a^n=a^{m+n}$"}]},{t:"p",text:"Giữ nguyên cơ số, cộng các số mũ."}]},{t:"tip",title:"Chia cùng cơ số",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a^m:a^n=a^{m-n}$"}]},{t:"p",text:"Điều kiện: $a\\ne0$, $m\\ge n$."}]}]},{t:"note",items:[{label:"Cơ số và số mũ",text:"Trong $a^n$, cơ số là $a$, số mũ là $n$; không nhầm $a^n$ với $a\\cdot n$."},{label:"Nhân lũy thừa",text:"Cùng cơ số thì cộng số mũ, không nhân các số mũ."},{label:"Chia lũy thừa",text:"Cùng cơ số khác $0$ thì trừ số mũ; số mũ của số bị chia không nhỏ hơn số mũ của số chia."},{label:"Quy ước",text:"Với mọi $a\\ne0$, ta có $a^0=1$."}]}]}],texHash:"8909808858e3692744ddc7732824d51f1389ce4a",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Ce={schema:pe,kind:ve,updatedAt:fe,updatedBy:ke,data:ye},we=3,Te="lesson",Ie="2026-10-30T20:28:10+07:00",Me="tmath-admin",Ne={id:"t6-c1-b7",kind:"lesson",chapterId:"chuong-1",number:7,title:"Thứ tự thực hiện các phép tính",kicker:"Chương I · Tập hợp các số tự nhiên · Bài 7",chips:["Không có ngoặc","Có dấu ngoặc","Biểu thức chứa chữ","Vận dụng"],source:"Chương 1/T6-C1-B7.tex",parts:[{title:"Biểu thức không có dấu ngoặc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Các phép tính cùng mức",children:[{t:"p",text:"Nếu biểu thức chỉ có phép cộng và phép trừ hoặc chỉ có phép nhân và phép chia, ta thực hiện từ \\textbf{trái sang phải}."},{t:"subtitle",text:"Ví dụ 1"},{t:"box",variant:"formula",children:[{t:"p",text:"$45-15+8=30+8=38$"}]},{t:"subtitle",text:"Ví dụ 2"},{t:"box",variant:"formula",children:[{t:"p",text:"$48:6\\cdot3=8\\cdot3=24$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Phép nhân và phép chia có cùng mức ưu tiên; phép cộng và phép trừ cũng có cùng mức ưu tiên."}]}]},{t:"card",kicker:"Quy tắc",title:"Nhiều phép tính khác mức",children:[{t:"p",text:"Khi có nhiều phép tính, thực hiện theo thứ tự:"},{t:"list",items:[[{t:"p",text:"\\textbf{Bước 1:} Lũy thừa."}],[{t:"p",text:"\\textbf{Bước 2:} Nhân và chia."}],[{t:"p",text:"\\textbf{Bước 3:} Cộng và trừ."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
&50+3^2\\cdot4-12\\\\
&=50+9\\cdot4-12\\\\
&=50+36-12\\\\
&=74.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Không thực hiện máy móc từ trái sang phải khi biểu thức có các phép tính khác mức ưu tiên."}]}]}]}]},{title:"Sơ đồ thứ tự thực hiện phép tính",kind:"core",blocks:[{t:"card",kicker:"Minh họa",title:"Quy trình thực hiện",children:[{t:"figure",id:"t6-c1-b7-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Sơ đồ áp dụng khi tính biểu thức không có dấu ngoặc. Nếu có dấu ngoặc, phải ưu tiên tính trong ngoặc trước."}]}]}]},{title:"Biểu thức có dấu ngoặc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Thứ tự các dấu ngoặc",children:[{t:"p",text:"Khi biểu thức có dấu ngoặc, thực hiện theo thứ tự:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(\\ )\\ \\longrightarrow\\ [\\ ]\\ \\longrightarrow\\ \\{\\ \\}$"}]},{t:"list",items:[[{t:"p",text:"Tính trong ngoặc tròn trước."}],[{t:"p",text:"Tiếp theo là ngoặc vuông."}],[{t:"p",text:"Cuối cùng là ngoặc nhọn."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Trong mỗi dấu ngoặc, vẫn phải tuân theo thứ tự lũy thừa, nhân chia, cộng trừ."}]}]},{t:"card",kicker:"Ví dụ",title:"Ba loại dấu ngoặc",children:[{t:"p",text:"Tính:"},{t:"box",variant:"formula",children:[{t:"p",text:"$200-\\{50+[36:(2+4)]\\}$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&200-\\{50+[36:(2+4)]\\}\\\\
&=200-\\{50+[36:6]\\}\\\\
&=200-\\{50+6\\}\\\\
&=200-56\\\\
&=144.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Tính từ dấu ngoặc trong cùng ra ngoài cùng."}]}]}]}]},{title:"Các dạng tính giá trị biểu thức",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Biểu thức có lũy thừa",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính:"},{t:"box",variant:"formula",children:[{t:"p",text:"$120-2^3\\cdot5+18:3$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&120-2^3\\cdot5+18:3\\\\
&=120-8\\cdot5+18:3\\\\
&=120-40+6\\\\
&=80+6\\\\
&=86.
\\end{aligned}`}]},{t:"card",kicker:"Dạng 2",title:"Biểu thức có dấu ngoặc",children:[{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính:"},{t:"box",variant:"formula",children:[{t:"p",text:"$180:[3\\cdot(12-7)]$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
&180:[3\\cdot(12-7)]\\\\
&=180:[3\\cdot5]\\\\
&=180:15\\\\
&=12.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Tính trong ngoặc tròn trước, sau đó mới tính trong ngoặc vuông."}]}]}]}]},{title:"Biểu thức có chứa chữ",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Thay chữ bằng số",children:[{t:"p",text:"Để tính giá trị biểu thức có chứa chữ:"},{t:"list",items:[[{t:"p",text:"Thay chữ bằng giá trị đã cho."}],[{t:"p",text:"Thực hiện phép tính đúng thứ tự."}],[{t:"p",text:"Kết luận giá trị của biểu thức."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính giá trị của $A=2x+5$ khi $x=7$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Thay $x=7$ vào biểu thức:"},{t:"math",tex:`\\begin{aligned}
A&=2\\cdot7+5\\\\
&=14+5\\\\
&=19.
\\end{aligned}`}]},{t:"card",kicker:"Ví dụ",title:"Biểu thức có nhiều chữ",children:[{t:"p",text:"Cho:"},{t:"box",variant:"formula",children:[{t:"p",text:"$B=a\\cdot b-c$"}]},{t:"p",text:"Tính $B$ khi $a=12$, $b=5$, $c=18$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Thay các giá trị đã cho:"},{t:"math",tex:`\\begin{aligned}
B&=12\\cdot5-18\\\\
&=60-18\\\\
&=42.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Phép nhân thực hiện trước phép trừ."}]}]}]}]},{title:"Tìm số tự nhiên chưa biết",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tìm số trong ngoặc",children:[{t:"p",text:"Tìm số tự nhiên $x$, biết:"},{t:"box",variant:"formula",children:[{t:"p",text:"$5\\cdot(x+3)=60$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x+3&=60:5\\\\
x+3&=12\\\\
x&=12-3\\\\
x&=9.
\\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Kiểm tra: $5\\cdot(9+3)=60$."}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số trong biểu thức",children:[{t:"p",text:"Tìm số tự nhiên $x$, biết:"},{t:"box",variant:"formula",children:[{t:"p",text:"$120-3\\cdot x=75$"}]},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
3\\cdot x&=120-75\\\\
3\\cdot x&=45\\\\
x&=45:3\\\\
x&=15.
\\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Kiểm tra: $120-3\\cdot15=75$."}]}]}]}]},{title:"Phát hiện và sửa lỗi thường gặp",kind:"summary",blocks:[{t:"card",kicker:"Ví dụ",title:"Nhận xét một lời giải",children:[{t:"p",text:"Một học sinh thực hiện:"},{t:"math",tex:`\\begin{aligned}
24+6\\cdot3&=30\\cdot3\\\\
&=90.
\\end{aligned}`},{t:"subtitle",text:"Nhận xét"},{t:"p",text:"Cách làm trên \\textbf{sai} vì đã thực hiện phép cộng trước phép nhân."},{t:"subtitle",text:"Cách giải đúng"},{t:"math",tex:`\\begin{aligned}
24+6\\cdot3&=24+18\\\\
&=42.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Phải nhân $6$ với $3$ trước, sau đó mới cộng với $24$."}]}]}]},{title:"Vận dụng thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Tính tiền mua hàng",children:[{t:"p",text:"Một cửa hàng bán vở giá $8\\,000$ đồng mỗi quyển và bút giá $5\\,000$ đồng mỗi chiếc."},{t:"p",text:"Bạn An mua $6$ quyển vở và $3$ chiếc bút."},{t:"subtitle",text:"Giải"},{t:"p",text:"Số tiền An phải trả là:"},{t:"math",tex:`\\begin{aligned}
&6\\cdot8\\,000+3\\cdot5\\,000\\\\
&=48\\,000+15\\,000\\\\
&=63\\,000\\text{ (đồng)}.
\\end{aligned}`}]},{t:"card",kicker:"Ví dụ 2",title:"Quãng đường chuyển động",children:[{t:"p",text:"Một xe đi với vận tốc $45$ km/h trong $3$ giờ, sau đó đi thêm $25$ km."},{t:"p",text:"Tính tổng quãng đường xe đã đi."},{t:"subtitle",text:"Giải"},{t:"p",text:"Tổng quãng đường là:"},{t:"math",tex:`\\begin{aligned}
&45\\cdot3+25\\\\
&=135+25\\\\
&=160\\text{ (km)}.
\\end{aligned}`},{t:"p",text:"Đáp số: $160$ km."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Không có ngoặc",children:[{t:"list",items:[[{t:"p",text:"Lũy thừa trước."}],[{t:"p",text:"Nhân, chia tiếp theo."}],[{t:"p",text:"Cộng, trừ sau cùng."}]]},{t:"p",text:"Cùng mức: từ trái sang phải."}],n:1},{t:"tip",title:"Có dấu ngoặc",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$(\\ )\\to[\\ ]\\to\\{\\ \\}$"}]},{t:"p",text:"Tính từ ngoặc trong cùng ra ngoài cùng."}],n:2},{t:"tip",title:"Biểu thức chứa chữ",children:[{t:"list",items:[[{t:"p",text:"Thay chữ bằng số."}],[{t:"p",text:"Tính theo đúng thứ tự."}],[{t:"p",text:"Kiểm tra kết quả."}]]}],n:3}]},{t:"note",items:[{label:"Không có ngoặc",text:"Thực hiện lũy thừa trước, rồi nhân chia, cuối cùng cộng trừ."},{label:"Có dấu ngoặc",text:"Thực hiện trong ngoặc tròn, ngoặc vuông rồi đến ngoặc nhọn, từ trong ra ngoài."},{label:"Lưu ý",text:"Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải."},{label:"Biểu thức chứa chữ",text:"Thay giá trị của chữ bằng số tự nhiên rồi tính đúng thứ tự."}]}]}],texHash:"7f6e9e9930c4a8616093361972bd3a5ff37e890b",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},ze={schema:we,kind:Te,updatedAt:Ie,updatedBy:Me,data:Ne},Be=3,Ae="lesson",De="2026-10-30T20:28:10+07:00",He="tmath-admin",je={id:"t6-c1-on-tap",kind:"review",chapterId:"chuong-1",number:7.5,title:"Ôn tập Chương I",kicker:"Toán 6 · Kết nối tri thức · Ôn tập Chương I",chips:["Tập hợp","Số tự nhiên","Phép tính","Lũy thừa","Bài tập luyện tập"],source:"Chương 1/T6-C1-ÔT.tex",parts:[{title:"Tập hợp và phần tử",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kiến thức",title:"Tập hợp và kí hiệu",children:[{t:"p",text:"Tập hợp gồm các đối tượng xác định, gọi là các \\textbf{phần tử}."},{t:"box",variant:"formula",children:[{t:"p",text:"$A=\\{1;2;3;4\\}$"}]},{t:"props",items:[{sym:"$2\\in A$",text:"$2$ thuộc tập hợp $A$."},{sym:"$5\\notin A$",text:"$5$ không thuộc tập hợp $A$."}]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\mathbb N&=\\{0;1;2;3;\\ldots\\}\\\\ \\mathbb N^*&=\\{1;2;3;4;\\ldots\\} \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Tên tập hợp viết bằng chữ cái in hoa; các phần tử liệt kê trong dấu ngoặc nhọn."}]}]},{t:"card",kicker:"Quy tắc",title:"Hai cách mô tả tập hợp",children:[{t:"subtitle",text:"Cách 1: Liệt kê phần tử"},{t:"box",variant:"formula",children:[{t:"p",text:"$B=\\{0;2;4;6\\}$"}]},{t:"subtitle",text:"Cách 2: Nêu tính chất đặc trưng"},{t:"box",variant:"formula",children:[{t:"p",text:"$B=\\{x\\in\\mathbb N\\mid x<7,\\ x\\text{ chẵn}\\}$"}]},{t:"list",items:[[{t:"p",text:"Mỗi phần tử chỉ liệt kê một lần."}],[{t:"p",text:"Thứ tự liệt kê không quan trọng."}],[{t:"p",text:"Các phần tử ngăn cách bằng dấu chấm phẩy."}]]}]}]}]},{title:"Cách ghi số và thứ tự số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kiến thức",title:"Hệ thập phân và La Mã",children:[{t:"p",text:"Hệ thập phân dùng mười chữ số từ $0$ đến $9$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\overline{abc}=100a+10b+c$"}]},{t:"p",text:"Với $a\\ne0$ và $a,b,c$ là các chữ số."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$405=4\\cdot100+0\\cdot10+5$"}]},{t:"subtitle",text:"Số La Mã từ 1 đến 30"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm I=1,\\quad\\mathrm V=5,\\quad\\mathrm X=10$"}]},{t:"p",text:"Ví dụ: $\\mathrm{IV}=4$, $\\mathrm{IX}=9$, $\\mathrm{XIV}=14$."}]},{t:"card",kicker:"Quy tắc",title:"Thứ tự các số tự nhiên",children:[{t:"list",items:[[{t:"p",text:"Số có nhiều chữ số hơn thì lớn hơn."}],[{t:"p",text:"Cùng số chữ số: so sánh từng hàng từ trái sang phải."}],[{t:"p",text:"Nếu $a<b$ và $b<c$ thì $a<c$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$a-1<a<a+1\\quad(a>0)$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ là số tự nhiên nhỏ nhất; không có số tự nhiên lớn nhất."}]}]}]},{t:"card",kicker:"Minh họa",title:"Các số tự nhiên trên tia số",children:[{t:"figure",id:"t6-c1-on-tap-h1"},{t:"p",text:"Điểm $A$ biểu diễn số $2$, điểm $B$ biểu diễn số $5$."},{t:"box",variant:"formula",children:[{t:"p",text:"$2<5$"}]},{t:"p",text:"Trên tia số, điểm biểu diễn số nhỏ hơn nằm bên trái điểm biểu diễn số lớn hơn."}]}]},{title:"Các phép tính trên tập hợp số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất",title:"Phép cộng và phép trừ",children:[{t:"subtitle",text:"Phép cộng"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a+b&=b+a\\\\ (a+b)+c&=a+(b+c)\\\\ a+0&=a \\end{aligned}$"}]},{t:"subtitle",text:"Phép trừ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a-0&=a\\\\ a-a&=0\\\\ a-b-c&=a-(b+c) \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Phép trừ $a-b$ trong $\\mathbb N$ thực hiện được khi $a\\ge b$."}]}]},{t:"card",kicker:"Tính chất",title:"Phép nhân và phép chia",children:[{t:"subtitle",text:"Phép nhân"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} ab&=ba\\\\ (ab)c&=a(bc)\\\\ a(b+c)&=ab+ac \\end{aligned}$"}]},{t:"subtitle",text:"Phép chia"},{t:"p",text:"Với $b\\ne0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=bq+r,\\quad0\\le r<b$"}]},{t:"list",items:[[{t:"p",text:"$r=0$: Phép chia hết."}],[{t:"p",text:"$0<r<b$: Phép chia có dư."}]]}]}]}]},{title:"Lũy thừa với số mũ tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Cơ số và số mũ",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a^n=\\underbrace{a\\cdot a\\cdots a}_{n\\text{ thừa số}}$"}]},{t:"p",text:"Với $n$ là số tự nhiên dương."},{t:"list",items:[[{t:"p",text:"$a$ là cơ số."}],[{t:"p",text:"$n$ là số mũ."}],[{t:"p",text:"$a^2$ đọc là $a$ bình phương."}],[{t:"p",text:"$a^3$ đọc là $a$ lập phương."}]]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$2^4=2\\cdot2\\cdot2\\cdot2=16$"}]}]},{t:"card",kicker:"Quy tắc",title:"Nhân và chia lũy thừa",children:[{t:"subtitle",text:"Nhân hai lũy thừa cùng cơ số"},{t:"box",variant:"formula",children:[{t:"p",text:"$a^m\\cdot a^n=a^{m+n}$"}]},{t:"subtitle",text:"Chia hai lũy thừa cùng cơ số"},{t:"box",variant:"formula",children:[{t:"p",text:"$a^m:a^n=a^{m-n}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện phép chia: $a\\ne0$, $m\\ge n$."}]},{t:"subtitle",text:"Quy ước"},{t:"box",variant:"formula",children:[{t:"p",text:"$a^1=a;\\quad a^0=1\\ (a\\ne0)$"}]}]}]}]},{title:"Thứ tự thực hiện các phép tính",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Biểu thức không có ngoặc",children:[{t:"p",text:"Thực hiện theo thứ tự:"},{t:"list",items:[[{t:"p",text:"Lũy thừa."}],[{t:"p",text:"Nhân và chia."}],[{t:"p",text:"Cộng và trừ."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
30+2^3\\cdot5
&=30+8\\cdot5\\\\
&=30+40\\\\
&=70.
\\end{aligned}`}]},{t:"card",kicker:"Quy tắc",title:"Biểu thức có dấu ngoặc",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$(\\ )\\ \\longrightarrow\\ [\\ ]\\ \\longrightarrow\\ \\{\\ \\}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
&100-[24:(2+4)+7]\\\\
&=100-[24:6+7]\\\\
&=100-[4+7]\\\\
&=100-11\\\\
&=89.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tập hợp số tự nhiên",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathbb N=\\{0;1;2;\\ldots\\}$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathbb N^*=\\{1;2;3;\\ldots\\}$"}]}]},{t:"tip",title:"Hai quy tắc lũy thừa",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a^m a^n=a^{m+n}$"}]},{t:"box",variant:"gray",children:[{t:"p",text:"$a^m:a^n=a^{m-n}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Khi chia: $a\\ne0$, $m\\ge n$."}]}]},{t:"tip",title:"Tránh nhầm lẫn",children:[{t:"list",items:[[{t:"p",text:"Không chia cho $0$."}],[{t:"p",text:"Số dư nhỏ hơn số chia."}],[{t:"p",text:"Lũy thừa tính trước nhân chia."}]]}]}]},{t:"note",items:[{label:"Tập hợp",text:"Viết đúng dấu ngoặc nhọn, dấu chấm phẩy, kí hiệu thuộc và không thuộc."},{label:"Tính nhanh",text:"Vận dụng tính chất giao hoán, kết hợp và phân phối để tính hợp lí."},{label:"Phép chia",text:"Số chia khác $0$, số dư nhỏ hơn số chia."},{label:"Thứ tự",text:"Ngoặc trước; sau đó lũy thừa, nhân chia, cộng trừ."}]}]}],texHash:"e2333a97b1babbc1a9ee9ad3859a501251b87ed6",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Se={schema:Be,kind:Ae,updatedAt:De,updatedBy:He,data:je},Le=3,_e="lesson",Ve="2026-10-30T20:28:10+07:00",Pe="tmath-admin",Ge={id:"t6-c2-b10",kind:"lesson",chapterId:"chuong-2",number:10,title:"Số nguyên tố và phân tích thừa số nguyên tố",kicker:"Chương II · Bài 10 · Kiến thức cần nhớ",chips:["Số nguyên tố","Hợp số","Phân tích thừa số","Vận dụng"],source:"Chương 2/T6-C2-B10.tex",parts:[{title:"Số nguyên tố và hợp số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Số nguyên tố",children:[{t:"p",text:"Số nguyên tố là số tự nhiên \\textbf{lớn hơn 1}, chỉ có đúng hai ước là $1$ và chính nó."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(7)=\\{1;7\\}$"}]},{t:"p",text:"Vì số $7$ có đúng hai ước là $1$ và $7$ nên $7$ là số nguyên tố."},{t:"subtitle",text:"Ví dụ khác"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(13)=\\{1;13\\}$"}]},{t:"p",text:"Vậy $13$ là số nguyên tố."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $2$ là số nguyên tố chẵn duy nhất."}]}]},{t:"card",kicker:"Định nghĩa",title:"Hợp số",children:[{t:"p",text:"Hợp số là số tự nhiên \\textbf{lớn hơn 1}, có nhiều hơn hai ước."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(12)=\\{1;2;3;4;6;12\\}$"}]},{t:"p",text:"Vì số $12$ có nhiều hơn hai ước nên $12$ là hợp số."},{t:"subtitle",text:"Ví dụ khác"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(9)=\\{1;3;9\\}$"}]},{t:"p",text:"Vậy $9$ là hợp số."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ và số $1$ không là số nguyên tố, cũng không là hợp số."}]}]}]}]},{title:"Các số nguyên tố nhỏ hơn 100",kind:"core",blocks:[{t:"card",kicker:"Ghi nhớ",title:"Bảng số nguyên tố thường gặp",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} &2;\\ 3;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19;\\\\ &23;\\ 29;\\ 31;\\ 37;\\ 41;\\ 43;\\ 47;\\\\ &53;\\ 59;\\ 61;\\ 67;\\ 71;\\ 73;\\ 79;\\\\ &83;\\ 89;\\ 97. \\end{aligned}$"}]},{t:"p",text:"Có tất cả $25$ số nguyên tố nhỏ hơn $100$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Mọi số nguyên tố lớn hơn $2$ đều là số lẻ. Tuy nhiên, không phải số lẻ nào cũng là số nguyên tố."}]}]}]},{title:"Nhận biết số nguyên tố và hợp số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Nhận biết số nguyên tố",children:[{t:"p",text:"Để kiểm tra số tự nhiên $a>1$ có là số nguyên tố không:"},{t:"list",items:[[{t:"p",text:"Tìm các ước của $a$."}],[{t:"p",text:"Nếu có đúng hai ước là $1$ và $a$ thì $a$ là số nguyên tố."}],[{t:"p",text:"Nếu có nhiều hơn hai ước thì $a$ là hợp số."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét số $17$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(17)=\\{1;17\\}$"}]},{t:"p",text:"Vì $17$ có đúng hai ước nên $17$ là số nguyên tố."}]},{t:"card",kicker:"Phương pháp",title:"Nhận biết hợp số",children:[{t:"p",text:"Muốn chứng tỏ số tự nhiên $a>1$ là hợp số, chỉ cần tìm được một ước khác $1$ và chính số đó."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$91=7\\cdot13$"}]},{t:"p",text:"Các ước của $91$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(91)=\\{1;7;13;91\\}$"}]},{t:"p",text:"Vì $91$ có nhiều hơn hai ước nên $91$ là hợp số."}]}]}]},{title:"Phân tích ra thừa số nguyên tố",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Phân tích thừa số nguyên tố",children:[{t:"p",text:"Phân tích một số tự nhiên lớn hơn $1$ ra thừa số nguyên tố là viết số đó thành tích các thừa số nguyên tố."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$60=2\\cdot2\\cdot3\\cdot5$"}]},{t:"p",text:"Viết gọn:"},{t:"box",variant:"formula",children:[{t:"p",text:"$60=2^2\\cdot3\\cdot5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Mỗi thừa số trong kết quả cuối cùng phải là một số nguyên tố."}]}]},{t:"card",kicker:"Quy tắc",title:"Các bước phân tích",children:[{t:"list",items:[[{t:"p",text:"Chia số đã cho cho số nguyên tố nhỏ nhất mà nó chia hết."}],[{t:"p",text:"Tiếp tục chia thương nhận được cho các số nguyên tố."}],[{t:"p",text:"Dừng khi thương bằng $1$."}],[{t:"p",text:"Viết kết quả thành tích các thừa số nguyên tố."}]]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$84=2\\cdot2\\cdot3\\cdot7$"}]},{t:"p",text:"Viết gọn:"},{t:"box",variant:"formula",children:[{t:"p",text:"$84=2^2\\cdot3\\cdot7$"}]}]}]}]},{title:"Hai cách phân tích thường dùng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Cách 1",title:"Sơ đồ cây",children:[{t:"p",text:"Phân tích số $60$."},{t:"figure",id:"t6-c2-b10-h1"},{t:"box",variant:"formula",children:[{t:"p",text:"$60=2^2\\cdot3\\cdot5$"}]}]},{t:"card",kicker:"Cách 2",title:"Sơ đồ cột",children:[{t:"p",text:"Phân tích số $84$."},{t:"figure",id:"t6-c2-b10-h2"},{t:"box",variant:"formula",children:[{t:"p",text:"$84=2^2\\cdot3\\cdot7$"}]}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Chọn số nguyên tố",children:[{t:"p",text:"Trong các số $11;\\ 15;\\ 17;\\ 21;\\ 29$, tìm các số nguyên tố."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
\\text{Ư}(11)&=\\{1;11\\},\\\\
\\text{Ư}(17)&=\\{1;17\\},\\\\
\\text{Ư}(29)&=\\{1;29\\}.
\\end{aligned}`},{t:"p",text:"Các số $15$ và $21$ là hợp số vì:"},{t:"math",tex:"15=3\\cdot5,\\quad21=3\\cdot7."},{t:"p",text:"Vậy các số nguyên tố là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$11;\\ 17;\\ 29$"}]}]},{t:"card",kicker:"Dạng 2",title:"Nhận biết hợp số",children:[{t:"p",text:"Xét số:"},{t:"box",variant:"formula",children:[{t:"p",text:"$3\\cdot5\\cdot7+11$"}]},{t:"p",text:"là số nguyên tố hay hợp số."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:"3\\cdot5\\cdot7+11=105+11=116."},{t:"p",text:"Vì:"},{t:"math",tex:"116=2\\cdot58"},{t:"p",text:"nên $116$ có ước là $2$, khác $1$ và $116$."},{t:"p",text:"Vậy $116$ là hợp số."}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Phân tích ra thừa số",children:[{t:"p",text:"Phân tích $1\\,800$ ra thừa số nguyên tố."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
1\\,800
&=18\\cdot100\\\\
&=(2\\cdot3^2)\\cdot(2^2\\cdot5^2)\\\\
&=2^3\\cdot3^2\\cdot5^2.
\\end{aligned}`},{t:"p",text:"Vậy:"},{t:"box",variant:"formula",children:[{t:"p",text:"$1\\,800=2^3\\cdot3^2\\cdot5^2$"}]}]},{t:"card",kicker:"Dạng 4",title:"Phát hiện và sửa sai",children:[{t:"p",text:"Một học sinh viết:"},{t:"box",variant:"formula",children:[{t:"p",text:"$72=2^2\\cdot3^2$"}]},{t:"p",text:"Hãy kiểm tra kết quả."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:"2^2\\cdot3^2=4\\cdot9=36."},{t:"p",text:"Do đó kết quả đã cho sai."},{t:"p",text:"Phân tích đúng:"},{t:"math",tex:"72=2\\cdot2\\cdot2\\cdot3\\cdot3."},{t:"box",variant:"formula",children:[{t:"p",text:"$72=2^3\\cdot3^2$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Số nguyên tố",children:[{t:"p",text:"Số tự nhiên lớn hơn $1$ có đúng hai ước:"},{t:"box",variant:"gray",children:[{t:"p",text:"$1\\text{ và chính nó}$"}]}]},{t:"tip",title:"Hợp số",children:[{t:"p",text:"Số tự nhiên lớn hơn $1$ có nhiều hơn hai ước."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ và $1$ không là số nguyên tố, cũng không là hợp số."}]}]},{t:"tip",title:"Phân tích thừa số",children:[{t:"p",text:"Viết dưới dạng tích các số nguyên tố:"},{t:"box",variant:"gray",children:[{t:"p",text:"$60=2^2\\cdot3\\cdot5$"}]}]}]},{t:"note",items:[{label:"Số nguyên tố",text:"Số nguyên tố có đúng hai ước là $1$ và chính nó; số $2$ là số nguyên tố chẵn duy nhất."},{label:"Hợp số",text:"Một số lớn hơn $1$ có ước khác $1$ và chính nó thì là hợp số."},{label:"Phân tích",text:"Có thể phân tích bằng sơ đồ cây hoặc sơ đồ cột; viết kết quả dưới dạng tích các lũy thừa của số nguyên tố."},{label:"Kiểm tra",text:"Nhân lại các thừa số nguyên tố để kiểm tra kết quả."}]}]}],texHash:"d8bc44b54865ee67de91352f4897da5de886d69e",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},qe={schema:Le,kind:_e,updatedAt:Ve,updatedBy:Pe,data:Ge},Ee=3,Qe="lesson",Oe="2026-10-30T20:28:10+07:00",Ke="tmath-admin",Ze={id:"t6-c2-b11",kind:"lesson",chapterId:"chuong-2",number:11,title:"Ước chung. Ước chung lớn nhất",kicker:"Chương II · Bài 11 · Kiến thức cần nhớ",chips:["Ước chung","Ước chung lớn nhất","Phân số tối giản","Toán thực tế"],source:"Chương 2/T6-C2-B11.tex",parts:[{title:"Ước chung của hai hay nhiều số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Ước chung",children:[{t:"p",text:"Một số tự nhiên là \\textbf{ước chung} của hai hay nhiều số nếu nó là ước của tất cả các số đó."},{t:"subtitle",text:"Kí hiệu"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯC}(a,b)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
\\text{Ư}(12)&=\\{1;2;3;4;6;12\\},\\\\
\\text{Ư}(18)&=\\{1;2;3;6;9;18\\}.
\\end{aligned}`},{t:"p",text:"Vậy:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯC}(12,18)=\\{1;2;3;6\\}$"}]}]},{t:"card",kicker:"Phương pháp",title:"Cách tìm ước chung",children:[{t:"p",text:"Muốn tìm các ước chung của hai số:"},{t:"list",items:[[{t:"p",text:"Tìm tập hợp các ước của từng số."}],[{t:"p",text:"Chọn các phần tử xuất hiện trong cả hai tập hợp."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm ước chung của $8$ và $20$."},{t:"math",tex:`\\begin{aligned}
\\text{Ư}(8)&=\\{1;2;4;8\\},\\\\
\\text{Ư}(20)&=\\{1;2;4;5;10;20\\}.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯC}(8,20)=\\{1;2;4\\}$"}]}]}]}]},{title:"Ước chung lớn nhất",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Ước chung lớn nhất",children:[{t:"p",text:"Ước chung lớn nhất của hai hay nhiều số là \\textbf{số lớn nhất} trong tập hợp các ước chung của chúng."},{t:"subtitle",text:"Kí hiệu"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(a,b)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì:"},{t:"math",tex:"\\text{ƯC}(12,18)=\\{1;2;3;6\\}"},{t:"p",text:"nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(12,18)=6$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"ƯCLN là một số tự nhiên, còn ƯC là một tập hợp."}]}]},{t:"card",kicker:"Tính chất",title:"Tìm ƯC qua ƯCLN",children:[{t:"p",text:"Các ước chung của hai số chính là các ước của ƯCLN của hai số đó."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(24,36)=12$"}]},{t:"p",text:"Mà:"},{t:"math",tex:"\\text{Ư}(12)=\\{1;2;3;4;6;12\\}."},{t:"p",text:"Do đó:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯC}(24,36)=\\{1;2;3;4;6;12\\}$"}]}]}]}]},{title:"Cách tìm ước chung lớn nhất",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Phân tích ra thừa số nguyên tố",children:[{t:"p",text:"Muốn tìm ƯCLN của hai hay nhiều số tự nhiên lớn hơn $1$:"},{t:"list",items:[[{t:"p",text:"Bước 1: Phân tích mỗi số ra thừa số nguyên tố."}],[{t:"p",text:"Bước 2: Chọn các thừa số nguyên tố chung."}],[{t:"p",text:"Bước 3: Lập tích các thừa số đã chọn, mỗi thừa số lấy với số mũ nhỏ nhất."}]]},{t:"subtitle",text:"Ví dụ: Tìm ƯCLN của 60 và 90"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
60&=2^2\\cdot3\\cdot5,\\\\
90&=2\\cdot3^2\\cdot5.
\\end{aligned}`},{t:"p",text:"Các thừa số nguyên tố chung là $2$, $3$, $5$."},{t:"p",text:"Lấy mỗi thừa số chung với số mũ nhỏ nhất:"},{t:"math",tex:"\\text{ƯCLN}(60,90)=2\\cdot3\\cdot5=30."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(60,90)=30$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu hai số không có thừa số nguyên tố chung thì ƯCLN của chúng bằng $1$."}]}]}]},{title:"Các trường hợp đặc biệt",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Hai số nguyên tố cùng nhau",children:[{t:"p",text:"Hai số có ƯCLN bằng $1$ được gọi là hai số nguyên tố cùng nhau."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(a,b)=1$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
8&=2^3,\\\\
15&=3\\cdot5.
\\end{aligned}`},{t:"p",text:"Hai số không có thừa số nguyên tố chung nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(8,15)=1$"}]},{t:"p",text:"Vậy $8$ và $15$ là hai số nguyên tố cùng nhau."},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai số nguyên tố cùng nhau không nhất thiết đều là số nguyên tố."}]}]},{t:"card",kicker:"Quy tắc",title:"Tìm ƯCLN nhanh",children:[{t:"subtitle",text:"Trường hợp có số 1"},{t:"p",text:"Với $a>0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(a,1)=1$"}]},{t:"subtitle",text:"Một số chia hết cho số kia"},{t:"p",text:"Nếu $a\\vdots b$, với $b>0$, thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(a,b)=b$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
\\text{ƯCLN}(25,1)&=1,\\\\
\\text{ƯCLN}(36,12)&=12.
\\end{aligned}`}]}]}]},{title:"Rút gọn phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Rút gọn phân số",children:[{t:"p",text:"Muốn rút gọn phân số về phân số tối giản:"},{t:"list",items:[[{t:"p",text:"Tìm ƯCLN của tử số và mẫu số."}],[{t:"p",text:"Chia cả tử số và mẫu số cho ƯCLN vừa tìm."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Rút gọn phân số $\\dfrac{36}{60}$."},{t:"p",text:"Ta có:"},{t:"math",tex:"\\text{ƯCLN}(36,60)=12."},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{36}{60} =\\dfrac{36:12}{60:12} =\\dfrac35$"}]}]},{t:"card",kicker:"Định nghĩa",title:"Phân số tối giản",children:[{t:"p",text:"Phân số tối giản là phân số có tử số và mẫu số không có ước chung nào khác $1$."},{t:"p",text:"Với $a,b\\in\\mathbb N$, $b>0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(a,b)=1$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì:"},{t:"math",tex:"\\text{ƯCLN}(3,5)=1"},{t:"p",text:"nên $\\dfrac35$ là phân số tối giản."},{t:"box",variant:"highlight",children:[{t:"p",text:"Một phân số đã tối giản khi tử và mẫu nguyên tố cùng nhau."}]}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tìm ƯCLN của ba số",children:[{t:"p",text:"Tìm ƯCLN của $48$, $72$ và $120$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
48&=2^4\\cdot3,\\\\
72&=2^3\\cdot3^2,\\\\
120&=2^3\\cdot3\\cdot5.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:`\\begin{aligned}
&\\text{ƯCLN}(48,72,120)\\\\
&\\quad=2^3\\cdot3=24.
\\end{aligned}`},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(48,72,120)=24$"}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số tự nhiên",children:[{t:"p",text:"Tìm $x\\in\\mathbb N$ biết:"},{t:"math",tex:"24\\vdots x,\\quad36\\vdots x,\\quad x>4."},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $x$ là ước chung của $24$ và $36$ nên:"},{t:"math",tex:"x\\in\\text{ƯC}(24,36)."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
24&=2^3\\cdot3,\\\\
36&=2^2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(24,36)=12."},{t:"p",text:"Do đó:"},{t:"math",tex:`\\begin{aligned}
\\text{ƯC}(24,36)
&=\\text{Ư}(12)\\\\
&=\\{1;2;3;4;6;12\\}.
\\end{aligned}`},{t:"p",text:"Vì $x>4$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{6;12\\}$"}]}]}]}]},{title:"Bài toán thực tế về ước chung lớn nhất",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Chia đều thành nhiều bó nhất",children:[{t:"p",text:"Để chuẩn bị hoa tặng thầy cô nhân ngày 20/11, học sinh có $84$ bông hoa hồng và $60$ bông hoa cẩm chướng."},{t:"p",text:"Các bông hoa được chia đều thành nhiều bó nhất sao cho mỗi bó có số hoa hồng như nhau và số hoa cẩm chướng như nhau, không thừa bông nào."},{t:"p",text:"Hỏi có thể chia được nhiều nhất bao nhiêu bó hoa? Khi đó, mỗi bó có bao nhiêu bông hoa mỗi loại?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số bó hoa nhiều nhất có thể chia được là $\\text{ƯCLN}(84,60)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
84&=2^2\\cdot3\\cdot7,\\\\
60&=2^2\\cdot3\\cdot5.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(84,60)=2^2\\cdot3=12."},{t:"p",text:"Vậy có thể chia được nhiều nhất $12$ bó hoa."},{t:"p",text:"Số bông hoa hồng trong mỗi bó là:"},{t:"math",tex:"84:12=7\\text{ (bông)}."},{t:"p",text:"Số bông hoa cẩm chướng trong mỗi bó là:"},{t:"math",tex:"60:12=5\\text{ (bông)}."},{t:"box",variant:"formula",children:[{t:"p",text:"$12\\text{ bó; mỗi bó }7\\text{ hồng, }5\\text{ cẩm chướng}$"}]}]},{t:"card",kicker:"Dạng 4",title:"Cắt hình vuông lớn nhất",children:[{t:"p",text:"Một tấm bìa hình chữ nhật có chiều dài $48$ cm, chiều rộng $36$ cm."},{t:"p",text:"Người ta muốn cắt tấm bìa thành các hình vuông bằng nhau, không thừa bìa và có độ dài cạnh lớn nhất."},{t:"p",text:"Tính độ dài cạnh hình vuông và số hình vuông cắt được."},{t:"subtitle",text:"Giải"},{t:"p",text:"Độ dài cạnh hình vuông lớn nhất có thể cắt được là $\\text{ƯCLN}(48,36)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
48&=2^4\\cdot3,\\\\
36&=2^2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(48,36)=2^2\\cdot3=12."},{t:"p",text:"Vậy độ dài cạnh hình vuông lớn nhất là $12$ cm."},{t:"p",text:"Số hình vuông cắt được theo chiều dài là:"},{t:"math",tex:"48:12=4\\text{ (hình)}."},{t:"p",text:"Số hình vuông cắt được theo chiều rộng là:"},{t:"math",tex:"36:12=3\\text{ (hình)}."},{t:"p",text:"Tổng số hình vuông cắt được là:"},{t:"math",tex:"4\\cdot3=12\\text{ (hình)}."},{t:"box",variant:"formula",children:[{t:"p",text:"$12\\text{ cm; }12\\text{ hình vuông}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Ước chung",children:[{t:"p",text:"Các ước chung là các ước của ƯCLN."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\text{ƯC}(12,18)=\\{1;2;3;6\\}$"}]}],n:1},{t:"tip",title:"Tìm ƯCLN",children:[{t:"p",text:"Phân tích ra thừa số nguyên tố, chọn thừa số chung với số mũ nhỏ nhất."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\text{ƯCLN}(12,18)=6$"}]}],n:2},{t:"tip",title:"Rút gọn phân số",children:[{t:"p",text:"Chia cả tử và mẫu cho ƯCLN."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\dfrac{18}{30}=\\dfrac35$"}]}],n:3}]},{t:"note",items:[{label:"Nhận dạng",text:"Bài toán chia đều nhiều phần nhất hoặc tìm kích thước lớn nhất thường vận dụng ƯCLN."},{label:"Trình bày lời giải",text:"Nêu rõ đại lượng cần tìm là ƯCLN của các số đã cho, sau đó phân tích thừa số nguyên tố và tính ƯCLN."},{label:"Kết luận",text:"Viết câu trả lời đầy đủ, đúng đại lượng, đúng đơn vị; tính thêm số lượng mỗi phần nếu đề yêu cầu."}]}]}],texHash:"d7b1461c1e91f74e1a868f3687900759b9eb19b8",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Ue={schema:Ee,kind:Qe,updatedAt:Oe,updatedBy:Ke,data:Ze},Re=3,Xe="lesson",We="2026-10-30T20:28:10+07:00",Ye="tmath-admin",Je={id:"t6-c2-b12",kind:"lesson",chapterId:"chuong-2",number:12,title:"Bội chung. Bội chung nhỏ nhất",kicker:"Chương II · Bài 12 · Kiến thức cần nhớ",chips:["Bội chung","BCNN","Quy đồng mẫu","Toán thực tế"],source:"Chương 2/T6-C2-B12.tex",parts:[{title:"Bội chung của hai hay nhiều số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Bội chung",children:[{t:"p",text:"Một số tự nhiên được gọi là \\textbf{bội chung} của hai hay nhiều số nếu nó là bội của tất cả các số đó."},{t:"subtitle",text:"Kí hiệu"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BC}(a,b)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
\\mathrm{B}(4)&=\\{0;4;8;12;16;20;24;\\ldots\\},\\\\
\\mathrm{B}(6)&=\\{0;6;12;18;24;30;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Vậy:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BC}(4,6)=\\{0;12;24;36;\\ldots\\}$"}]}]},{t:"card",kicker:"Phương pháp",title:"Cách tìm bội chung",children:[{t:"p",text:"Muốn tìm bội chung của hai số tự nhiên khác $0$:"},{t:"list",items:[[{t:"p",text:"Liệt kê một số bội của từng số."}],[{t:"p",text:"Chọn các số có mặt trong cả hai tập hợp."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm các bội chung của $3$ và $5$ nhỏ hơn $50$."},{t:"math",tex:`\\begin{aligned}
\\mathrm{B}(3)&=\\{0;3;6;9;12;15;\\ldots\\},\\\\
\\mathrm{B}(5)&=\\{0;5;10;15;20;25;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Các bội chung nhỏ hơn $50$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{0;15;30;45\\}$"}]}]}]}]},{title:"Bội chung nhỏ nhất",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Bội chung nhỏ nhất",children:[{t:"p",text:"Bội chung nhỏ nhất của hai hay nhiều số tự nhiên khác $0$ là \\textbf{số nhỏ nhất khác 0} trong tập hợp các bội chung của chúng."},{t:"subtitle",text:"Kí hiệu"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(a,b)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:"\\mathrm{BC}(4,6)=\\{0;12;24;36;\\ldots\\}."},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(4,6)=12$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ là bội chung nhưng không được chọn làm BCNN."}]}]},{t:"card",kicker:"Tính chất",title:"Tìm BC qua BCNN",children:[{t:"p",text:"Tất cả các bội chung của hai hay nhiều số tự nhiên khác $0$ đều là bội của BCNN của chúng."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"math",tex:"\\mathrm{BCNN}(6,8)=24."},{t:"p",text:"Vì:"},{t:"math",tex:"\\mathrm{B}(24)=\\{0;24;48;72;96;\\ldots\\}"},{t:"p",text:"nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BC}(6,8)=\\mathrm{B}(24)$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Muốn tìm bội chung, có thể tìm BCNN trước rồi tìm các bội của BCNN."}]}]}]}]},{title:"Cách tìm bội chung nhỏ nhất",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Phân tích ra thừa số nguyên tố",children:[{t:"p",text:"Muốn tìm BCNN của hai hay nhiều số tự nhiên lớn hơn $1$:"},{t:"list",items:[[{t:"p",text:"Bước 1: Phân tích mỗi số ra thừa số nguyên tố."}],[{t:"p",text:"Bước 2: Chọn các thừa số nguyên tố chung và riêng."}],[{t:"p",text:"Bước 3: Lập tích các thừa số đã chọn, mỗi thừa số lấy với số mũ lớn nhất."}]]},{t:"subtitle",text:"Ví dụ: Tìm BCNN của 24 và 36"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
24&=2^3\\cdot3,\\\\
36&=2^2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Chọn các thừa số $2$ và $3$ với số mũ lớn nhất."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(24,36)=2^3\\cdot3^2=72$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Phân biệt: Tìm ƯCLN chọn thừa số chung, số mũ nhỏ nhất; tìm BCNN chọn thừa số chung và riêng, số mũ lớn nhất."}]}]}]},{title:"Các trường hợp đặc biệt",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Trường hợp 1",title:"Có số 1 hoặc quan hệ chia hết",children:[{t:"subtitle",text:"Một số bằng 1"},{t:"p",text:"Với $a>0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(a,1)=a$"}]},{t:"subtitle",text:"Một số chia hết cho số kia"},{t:"p",text:"Nếu $a\\vdots b$, với $b>0$, thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(a,b)=a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
\\mathrm{BCNN}(18,1)&=18,\\\\
\\mathrm{BCNN}(36,12)&=36.
\\end{aligned}`}]},{t:"card",kicker:"Trường hợp 2",title:"Hai số nguyên tố cùng nhau",children:[{t:"p",text:"Nếu hai số tự nhiên dương nguyên tố cùng nhau thì BCNN bằng tích của chúng."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(a,b)=a\\cdot b$"}]},{t:"p",text:"Khi $\\text{ƯCLN}(a,b)=1$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì $8$ và $15$ nguyên tố cùng nhau nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(8,15)=8\\cdot15=120$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai số nguyên tố cùng nhau không nhất thiết đều là số nguyên tố."}]}]}]}]},{title:"Quy đồng mẫu các phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Quy đồng mẫu",children:[{t:"p",text:"Muốn quy đồng mẫu các phân số:"},{t:"list",items:[[{t:"p",text:"Tìm BCNN của các mẫu số để chọn mẫu chung."}],[{t:"p",text:"Tìm thừa số phụ bằng cách chia mẫu chung cho từng mẫu."}],[{t:"p",text:"Nhân cả tử và mẫu mỗi phân số với thừa số phụ tương ứng."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Quy đồng mẫu $\\dfrac{5}{12}$ và $\\dfrac{7}{18}$."},{t:"p",text:"Ta có:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=36."},{t:"p",text:"Thừa số phụ:"},{t:"math",tex:"36:12=3;\\qquad36:18=2."},{t:"p",text:"Suy ra:"},{t:"math",tex:`\\frac{5}{12}=\\frac{15}{36},\\qquad
\\frac{7}{18}=\\frac{14}{36}.`}]},{t:"card",kicker:"Vận dụng",title:"Cộng, trừ phân số khác mẫu",children:[{t:"p",text:"Sau khi quy đồng mẫu số, ta cộng hoặc trừ các tử số và giữ nguyên mẫu số."},{t:"subtitle",text:"Ví dụ 1: Phép cộng"},{t:"math",tex:`\\begin{aligned}
\\frac{5}{12}+\\frac{7}{18}
&=\\frac{15}{36}+\\frac{14}{36}\\\\
&=\\frac{29}{36}.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2: Phép trừ"},{t:"math",tex:`\\begin{aligned}
\\frac{5}{6}-\\frac{1}{4}
&=\\frac{10}{12}-\\frac{3}{12}\\\\
&=\\frac{7}{12}.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi cộng, trừ phân số, không cộng hoặc trừ trực tiếp hai mẫu số."}]}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tìm BCNN của ba số",children:[{t:"p",text:"Tìm BCNN của $12$, $18$, $30$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2,\\\\
30&=2\\cdot3\\cdot5.
\\end{aligned}`},{t:"p",text:"Chọn các thừa số chung và riêng với số mũ lớn nhất:"},{t:"math",tex:`\\begin{aligned}
&\\mathrm{BCNN}(12,18,30)\\\\
&\\quad=2^2\\cdot3^2\\cdot5=180.
\\end{aligned}`},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(12,18,30)=180$"}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số tự nhiên",children:[{t:"p",text:"Tìm các số tự nhiên $x$ biết:"},{t:"math",tex:"x\\vdots6,\\quad x\\vdots8,\\quad 20<x<100."},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $x$ là bội chung của $6$ và $8$ nên:"},{t:"math",tex:"x\\in\\mathrm{BC}(6,8)."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
6&=2\\cdot3,\\\\
8&=2^3.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(6,8)=2^3\\cdot3=24."},{t:"p",text:"Do đó:"},{t:"math",tex:`\\begin{aligned}
\\mathrm{BC}(6,8)
&=\\mathrm{B}(24)\\\\
&=\\{0;24;48;72;96;120;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Vì $20<x<100$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{24;48;72;96\\}$"}]}]}]}]},{title:"Bài toán thực tế về bội chung nhỏ nhất",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Xếp hàng vừa đủ",children:[{t:"p",text:"Một trường THCS tổ chức cho học sinh tham gia hoạt động ngoại khóa. Khi xếp học sinh thành các hàng $12$ người hoặc $18$ người thì đều vừa đủ, không thừa học sinh nào."},{t:"p",text:"Hỏi số học sinh ít nhất có thể tham gia hoạt động là bao nhiêu?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số học sinh ít nhất có thể tham gia hoạt động là $\\mathrm{BCNN}(12,18)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."},{t:"p",text:"Vậy số học sinh ít nhất có thể tham gia hoạt động là $36$ học sinh."},{t:"box",variant:"formula",children:[{t:"p",text:"$36\\text{ học sinh}$"}]}]},{t:"card",kicker:"Dạng 4",title:"Hai sự kiện lặp lại",children:[{t:"p",text:"Hai xe buýt cùng xuất phát từ một bến lúc $6$ giờ sáng. Xe thứ nhất cứ $12$ phút lại xuất phát một chuyến, xe thứ hai cứ $18$ phút lại xuất phát một chuyến."},{t:"p",text:"Hỏi sau ít nhất bao nhiêu phút thì hai xe lại cùng xuất phát? Khi đó là mấy giờ?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Số phút ít nhất để hai xe lại cùng xuất phát là $\\mathrm{BCNN}(12,18)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."},{t:"p",text:"Vậy sau ít nhất $36$ phút, hai xe lại cùng xuất phát."},{t:"p",text:"Thời điểm hai xe cùng xuất phát tiếp theo là $6$ giờ $36$ phút."},{t:"box",variant:"formula",children:[{t:"p",text:"$36\\text{ phút; }6\\text{ giờ }36\\text{ phút}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Bội chung",children:[{t:"p",text:"Bội chung của hai số là bội của cả hai số."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathrm{BC}(4,6)=\\{0;12;24;\\ldots\\}$"}]}],n:1},{t:"tip",title:"Tìm BCNN",children:[{t:"p",text:"Chọn thừa số nguyên tố chung và riêng với số mũ lớn nhất."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathrm{BCNN}(4,6)=12$"}]}],n:2},{t:"tip",title:"Quy đồng mẫu",children:[{t:"p",text:"Chọn mẫu chung là BCNN của các mẫu, rồi tìm thừa số phụ."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\dfrac{1}{4}=\\dfrac{3}{12}$"}]}],n:3}]},{t:"note",items:[{label:"Nhận dạng",text:"Bài toán tìm số lượng ít nhất chia hết cho nhiều số, xếp hàng vừa đủ hoặc sự kiện lặp lại thường dùng BCNN."},{label:"Lời giải thực tế",text:"Nêu rõ đại lượng cần tìm là BCNN của các số đã cho, phân tích thừa số nguyên tố, tính BCNN rồi kết luận."},{label:"Quy đồng mẫu",text:"Ưu tiên chọn mẫu chung là BCNN của các mẫu số để phép tính đơn giản hơn."},{label:"Phân biệt",text:"ƯCLN chọn thừa số chung với số mũ nhỏ nhất; BCNN chọn thừa số chung và riêng với số mũ lớn nhất."}]}]}],texHash:"cdde9ac3f8819141cdc695486ba64809995d4d05",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Fe={schema:Re,kind:Xe,updatedAt:We,updatedBy:Ye,data:Je},ti=3,ni="lesson",ei="2026-10-30T20:28:10+07:00",ii="tmath-admin",ci={id:"t6-c2-b8",kind:"lesson",chapterId:"chuong-2",number:8,title:"Quan hệ chia hết và tính chất",kicker:"Chương II · Bài 8 · Kiến thức cần nhớ",chips:["Quan hệ chia hết","Ước và bội","Tính chất","Vận dụng"],source:"Chương 2/T6-C2-B8.tex",parts:[{title:"Quan hệ chia hết",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Quan hệ chia hết",children:[{t:"p",text:"Cho $a,b\\in\\mathbb{N}$, với $b\\ne0$."},{t:"p",text:"Nếu tồn tại số tự nhiên $k$ sao cho:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot k$"}]},{t:"p",text:"thì $a$ chia hết cho $b$."},{t:"subtitle",text:"Kí hiệu"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\vdots b$"}]},{t:"p",text:"Đọc là: $a$ chia hết cho $b$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì $24=6\\cdot4$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$24\\vdots6$"}]}]},{t:"card",kicker:"Phân biệt",title:"Chia hết và chia có dư",children:[{t:"subtitle",text:"Phép chia hết"},{t:"box",variant:"formula",children:[{t:"p",text:"$35=5\\cdot7$"}]},{t:"p",text:"Suy ra $35\\vdots5$."},{t:"subtitle",text:"Phép chia có dư"},{t:"box",variant:"formula",children:[{t:"p",text:"$37=5\\cdot7+2$"}]},{t:"p",text:"Vì số dư bằng $2$ nên $37$ không chia hết cho $5$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Phép chia hết có số dư bằng $0$. Phép chia có dư có số dư khác $0$ và nhỏ hơn số chia."}]}]}]}]},{title:"Ước và bội của một số tự nhiên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Ước và bội",children:[{t:"p",text:"Nếu $a\\vdots b$, với $b\\ne0$, thì:"},{t:"list",items:[[{t:"p",text:"$a$ là \\textbf{bội} của $b$."}],[{t:"p",text:"$b$ là \\textbf{ước} của $a$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$30\\vdots5$"}]},{t:"p",text:"Do đó:"},{t:"list",items:[[{t:"p",text:"$30$ là bội của $5$."}],[{t:"p",text:"$5$ là ước của $30$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Muốn kiểm tra một số có là ước của số khác hay không, ta xét phép chia tương ứng."}]}]},{t:"card",kicker:"Kí hiệu",title:"Tập hợp các ước và bội",children:[{t:"subtitle",text:"Tập hợp các ước"},{t:"p",text:"Ư(12) là tập hợp các ước của $12$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{1;2;3;4;6;12\\}$"}]},{t:"subtitle",text:"Tập hợp các bội"},{t:"p",text:"B(5) là tập hợp các bội của $5$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{0;5;10;15;20;\\ldots\\}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ là bội của mọi số tự nhiên khác $0$. Số $0$ không là ước của số tự nhiên nào."}]}]}]}]},{title:"Cách tìm ước và bội",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Tìm các ước",children:[{t:"p",text:"Muốn tìm các ước của số tự nhiên $a>0$:"},{t:"list",items:[[{t:"p",text:"Chia $a$ lần lượt cho các số từ $1$ đến $a$."}],[{t:"p",text:"Những số mà $a$ chia hết là các ước của $a$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm các ước của $18$."},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{1;2;3;6;9;18\\}$"}]},{t:"p",text:"Vậy Ư(18)= $\\{1;2;3;6;9;18\\}$"},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $1$ và chính số $a$ luôn là ước của số tự nhiên $a>0$."}]}]},{t:"card",kicker:"Phương pháp",title:"Tìm các bội",children:[{t:"p",text:"Muốn tìm các bội của số tự nhiên $a>0$:"},{t:"list",items:[[{t:"p",text:"Nhân $a$ lần lượt với $0$, $1$, $2$, $3$, ..."}],[{t:"p",text:"Các tích nhận được là bội của $a$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm các bội của $6$ nhỏ hơn $40$."},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 6\\cdot0&=0\\\\ 6\\cdot1&=6\\\\ 6\\cdot2&=12\\\\ 6\\cdot3&=18 \\end{aligned}$"}]},{t:"p",text:"Vậy các bội của 6 nhỏ hơn 40 là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{0;6;12;18;24;30;36\\}$"}]}]}]}]},{title:"Tính chất chia hết của một tổng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất 1",title:"Các số hạng cùng chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ và $b\\vdots m$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(a+b)\\vdots m$"}]},{t:"p",text:"Với $m\\ne0$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét tổng $48+36$ có chia hết cho $6$ không."},{t:"p",text:"Ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$48\\vdots6;\\quad36\\vdots6$"}]},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(48+36)\\vdots6$"}]}]},{t:"card",kicker:"Tính chất 2",title:"Một số hạng không chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ nhưng $b$ không chia hết cho $m$ thì $a+b$ không chia hết cho $m$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét tổng $42+17$ có chia hết cho $7$ không."},{t:"p",text:"Ta có:"},{t:"list",items:[[{t:"p",text:"$42\\vdots7$."}],[{t:"p",text:"$17$ không chia hết cho $7$."}]]},{t:"p",text:"Vậy $42+17$ không chia hết cho $7$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi đúng một số hạng không chia hết cho $m$, còn các số hạng khác đều chia hết cho $m$, thì tổng không chia hết cho $m$."}]}]}]}]},{title:"Tính chất chia hết của một hiệu",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Xét hiệu hai số tự nhiên",children:[{t:"p",text:"Cho $a,b,m\\in\\mathbb N$, với $a\\ge b$, $m\\ne0$."},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Cùng chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ và $b\\vdots m$ thì:"},{t:"math",tex:"(a-b)\\vdots m."}]},{t:"box",variant:"labeled",title:"Đúng một số chia hết",children:[{t:"p",text:"Nếu đúng một trong hai số $a,b$ chia hết cho $m$ thì $a-b$ không chia hết cho $m$."}]}]},{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Vì $72\\vdots8$ và $24\\vdots8$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(72-24)\\vdots8$"}]},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Vì $60\\vdots5$ nhưng $17$ không chia hết cho $5$ nên $60-17$ không chia hết cho $5$."}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Không tính giá trị",children:[{t:"p",text:"Không thực hiện phép tính, xét biểu thức:"},{t:"box",variant:"formula",children:[{t:"p",text:"$48+36-12$"}]},{t:"p",text:"có chia hết cho $6$ không."},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $48$, $36$, $12$ đều chia hết cho $6$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(48+36-12)\\vdots6$"}]}]},{t:"card",kicker:"Dạng 2",title:"Tổng có chứa tích",children:[{t:"p",text:"Không tính giá trị, xét biểu thức:"},{t:"box",variant:"formula",children:[{t:"p",text:"$7\\cdot19+8$"}]},{t:"p",text:"có chia hết cho $7$ không."},{t:"subtitle",text:"Giải"},{t:"p",text:"Ta có $7\\cdot19$ chia hết cho $7$, nhưng $8$ không chia hết cho $7$."},{t:"p",text:"Vậy $7\\cdot19+8$ không chia hết cho $7$."}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Tìm ước có điều kiện",children:[{t:"p",text:"Tìm các số tự nhiên $x$ là ước của $24$ và $x>3$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Các ước của $24$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{1;2;3;4;6;8;12;24\\}$"}]},{t:"p",text:"Do $x>3$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{4;6;8;12;24\\}$"}]}]},{t:"card",kicker:"Dạng 4",title:"Tìm số chưa biết",children:[{t:"p",text:"Tìm $x\\in\\mathbb N$, $x<10$, sao cho:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(12+x)\\vdots3$"}]},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $12\\vdots3$ nên tổng $12+x$ chia hết cho $3$ khi và chỉ khi $x\\vdots3$."},{t:"p",text:"Do $x<10$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{0;3;6;9\\}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Quan hệ chia hết",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a=b\\cdot k$"}]},{t:"p",text:"Với $b\\ne0$."},{t:"p",text:"$a$ là bội của $b$; $b$ là ước của $a$."}]},{t:"tip",title:"Tổng chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ và $b\\vdots m$ thì:"},{t:"box",variant:"gray",children:[{t:"p",text:"$(a+b)\\vdots m$"}]},{t:"p",text:"Với $m\\ne0$."}]},{t:"tip",title:"Lưu ý quan trọng",children:[{t:"p",text:"Nếu đúng một số hạng không chia hết cho $m$ và các số hạng còn lại đều chia hết cho $m$ thì tổng không chia hết cho $m$."}]}]},{t:"note",items:[{label:"Ước",text:"Muốn tìm ước của $a>0$, xét các phép chia từ $a:1$ đến $a:a$."},{label:"Bội",text:"Muốn tìm bội của $a>0$, nhân $a$ lần lượt với $0$, $1$, $2$, $3$, ..."},{label:"Tính chất",text:"Có thể xét tính chia hết của từng số hạng mà không cần tính giá trị của tổng hoặc hiệu."}]}]}],texHash:"663c4fdfefa8a03480713a0c93806e9d0b646352",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},hi={schema:ti,kind:ni,updatedAt:ei,updatedBy:ii,data:ci},ai=3,si="lesson",oi="2026-10-30T20:28:10+07:00",di="tmath-admin",li={id:"t6-c2-b9",kind:"lesson",chapterId:"chuong-2",number:9,title:"Dấu hiệu chia hết cho 2, 5, 9 và 3",kicker:"Chương II · Bài 9 · Kiến thức cần nhớ",chips:["Chia hết cho 2 và 5","Chia hết cho 9 và 3","Kết hợp dấu hiệu","Vận dụng"],source:"Chương 2/T6-C2-B9.tex",parts:[{title:"Dấu hiệu chia hết cho 2 và cho 5",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Dấu hiệu chia hết cho 2",children:[{t:"p",text:"Các số có chữ số tận cùng là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$0;\\ 2;\\ 4;\\ 6;\\ 8$"}]},{t:"p",text:"thì chia hết cho $2$ và chỉ những số đó mới chia hết cho $2$."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$124\\vdots2;\\quad 370\\vdots2$"}]},{t:"p",text:"Vì chữ số tận cùng của $124$ là $4$, của $370$ là $0$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Các số có chữ số tận cùng là $1$, $3$, $5$, $7$, $9$ không chia hết cho $2$."}]}]},{t:"card",kicker:"Quy tắc",title:"Dấu hiệu chia hết cho 5",children:[{t:"p",text:"Các số có chữ số tận cùng là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$0\\text{ hoặc }5$"}]},{t:"p",text:"thì chia hết cho $5$ và chỉ những số đó mới chia hết cho $5$."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$235\\vdots5;\\quad 480\\vdots5$"}]},{t:"p",text:"Vì chữ số tận cùng của $235$ là $5$, của $480$ là $0$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Một số không có chữ số tận cùng là $0$ hoặc $5$ thì không chia hết cho $5$."}]}]}]}]},{title:"Kết hợp dấu hiệu chia hết cho 2 và 5",kind:"core",blocks:[{t:"card",kicker:"Nhận xét",title:"Chia hết đồng thời cho 2 và 5",children:[{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Chia hết cho cả 2 và 5",children:[{t:"p",text:"Chữ số tận cùng là:"},{t:"math",tex:"\\boxed{0}"},{t:"p",text:"Ví dụ: $120$, $350$, $480$."}]},{t:"box",variant:"labeled",title:"Chia hết cho 2, không chia hết cho 5",children:[{t:"p",text:"Chữ số tận cùng là:"},{t:"math",tex:"\\boxed{2;\\ 4;\\ 6;\\ 8}"},{t:"p",text:"Ví dụ: $142$, $236$, $418$."}]}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Trong các số $125;\\ 230;\\ 346;\\ 500;\\ 672$, các số chia hết cho cả $2$ và $5$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$230;\\quad500$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Một số chia hết cho cả $2$ và $5$ khi và chỉ khi chữ số tận cùng là $0$."}]}]}]},{title:"Dấu hiệu chia hết cho 9 và cho 3",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Dấu hiệu chia hết cho 9",children:[{t:"p",text:"Các số có tổng các chữ số chia hết cho $9$ thì chia hết cho $9$ và chỉ những số đó mới chia hết cho $9$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét số $4\\,536$."},{t:"p",text:"Tổng các chữ số là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$4+5+3+6=18$"}]},{t:"p",text:"Vì $18\\vdots9$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$4\\,536\\vdots9$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Để xét tính chia hết cho $9$, chỉ cần tính tổng các chữ số của số đã cho."}]}]},{t:"card",kicker:"Quy tắc",title:"Dấu hiệu chia hết cho 3",children:[{t:"p",text:"Các số có tổng các chữ số chia hết cho $3$ thì chia hết cho $3$ và chỉ những số đó mới chia hết cho $3$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét số $2\\,457$."},{t:"p",text:"Tổng các chữ số là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2+4+5+7=18$"}]},{t:"p",text:"Vì $18\\vdots3$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2\\,457\\vdots3$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Để xét tính chia hết cho $3$, chỉ cần kiểm tra tổng các chữ số có chia hết cho $3$ hay không."}]}]}]}]},{title:"Phân biệt dấu hiệu chia hết cho 9 và 3",kind:"core",blocks:[{t:"card",kicker:"Nhận xét",title:"Mối quan hệ giữa 9 và 3",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$a\\vdots9\\ \\Rightarrow\\ a\\vdots3$"}]},{t:"p",text:"Chiều ngược lại không phải lúc nào cũng đúng."},{t:"subtitle",text:"Ví dụ"},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Số 729",children:[{t:"p",text:"Tổng chữ số:"},{t:"math",tex:"7+2+9=18."},{t:"p",text:"Vì $18\\vdots9$ nên $729$ chia hết cho cả $9$ và $3$."}]},{t:"box",variant:"labeled",title:"Số 123",children:[{t:"p",text:"Tổng chữ số:"},{t:"math",tex:"1+2+3=6."},{t:"p",text:"Vì $6\\vdots3$ nhưng $6$ không chia hết cho $9$ nên $123$ chia hết cho $3$ nhưng không chia hết cho $9$."}]}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Mọi số chia hết cho $9$ đều chia hết cho $3$; một số chia hết cho $3$ có thể không chia hết cho $9$."}]}]}]},{title:"Bảng tổng hợp bốn dấu hiệu",kind:"core",blocks:[{t:"card",kicker:"Tổng hợp",title:"Nhận biết nhanh tính chia hết",children:[{t:"table",rows:[[{text:"Số chia"},{text:"Dấu hiệu nhận biết"},{text:"Ví dụ"}],[{text:"$2$"},{text:"Tận cùng $0;2;4;6;8$"},{text:"$146$"}],[{text:"$5$"},{text:"Tận cùng $0$ hoặc $5$"},{text:"$275$"}],[{text:"$9$"},{text:"Tổng chữ số chia hết cho $9$"},{text:"$729$"}],[{text:"$3$"},{text:"Tổng chữ số chia hết cho $3$"},{text:"$123$"}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Dấu hiệu chia hết cho $2$ và $5$ phụ thuộc vào chữ số tận cùng; dấu hiệu chia hết cho $9$ và $3$ phụ thuộc vào tổng các chữ số."}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Chọn số thỏa mãn",children:[{t:"p",text:"Cho các số:"},{t:"box",variant:"formula",children:[{t:"p",text:"$135;\\ 246;\\ 720;\\ 905;\\ 1\\,008$"}]},{t:"p",text:"Tìm các số chia hết cho cả $2$ và $5$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Số chia hết cho cả $2$ và $5$ phải có chữ số tận cùng là $0$."},{t:"p",text:"Vậy số cần tìm là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$720$"}]}]},{t:"card",kicker:"Dạng 2",title:"Điền chữ số thích hợp",children:[{t:"p",text:"Tìm chữ số $x$ để số $\\overline{45x}$ chia hết cho $9$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Tổng các chữ số là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$4+5+x=9+x$"}]},{t:"p",text:"Vì $x$ là chữ số nên $0\\le x\\le9$."},{t:"p",text:"Để $9+x$ chia hết cho $9$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x=0\\text{ hoặc }x=9$"}]}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Chia hết cho nhiều số",children:[{t:"p",text:"Tìm chữ số $x$ để số $\\overline{36x}$ chia hết cho cả $2$, $3$ và $5$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $\\overline{36x}$ chia hết cho cả $2$ và $5$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x=0$"}]},{t:"p",text:"Khi đó tổng các chữ số là:"},{t:"math",tex:"3+6+0=9."},{t:"p",text:"Vì $9\\vdots3$ nên $x=0$ thỏa mãn."}]},{t:"card",kicker:"Dạng 4",title:"Chia hết cho 3, không cho 9",children:[{t:"p",text:"Tìm các chữ số $x$ để số $\\overline{24x}$ chia hết cho $3$ nhưng không chia hết cho $9$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Tổng các chữ số là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2+4+x=6+x$"}]},{t:"p",text:"Để $6+x$ chia hết cho $3$ thì:"},{t:"math",tex:"x\\in\\{0;3;6;9\\}."},{t:"p",text:"Loại $x=3$ vì $6+3=9$ chia hết cho $9$."},{t:"p",text:"Vậy:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{0;6;9\\}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Chia hết cho 2",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$0;\\ 2;\\ 4;\\ 6;\\ 8$"}]},{t:"p",text:"Xét chữ số tận cùng."}],n:2},{t:"tip",title:"Chia hết cho 5",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$0\\text{ hoặc }5$"}]},{t:"p",text:"Xét chữ số tận cùng."}],n:5},{t:"tip",title:"Chia hết cho 9 và 3",children:[{t:"p",text:"Xét tổng các chữ số."},{t:"list",items:[[{t:"p",text:"Tổng chia hết cho $9$: số chia hết cho $9$."}],[{t:"p",text:"Tổng chia hết cho $3$: số chia hết cho $3$."}]]}],n:9}]},{t:"note",items:[{label:"Chia hết cho 2 và 5",text:"Số có chữ số tận cùng là $0$ chia hết cho cả $2$ và $5$."},{label:"Chia hết cho 9 và 3",text:"Số chia hết cho $9$ luôn chia hết cho $3$, nhưng chiều ngược lại không luôn đúng."},{label:"Điền chữ số",text:"Khi tìm chữ số chưa biết, luôn kiểm tra điều kiện chữ số thuộc từ $0$ đến $9$."},{label:"Kết hợp dấu hiệu",text:"Một số chia hết cho nhiều số khi thỏa mãn đồng thời từng dấu hiệu tương ứng."}]}]}],texHash:"1d438e81acb3f4e0a9bd375900f51efbc5dc80cf",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},ri={schema:ai,kind:si,updatedAt:oi,updatedBy:di,data:li},gi=3,ui="lesson",$i="2026-10-30T20:28:10+07:00",xi="tmath-admin",mi={id:"t6-c2-on-tap",kind:"review",chapterId:"chuong-2",number:12.5,title:"Ôn tập Chương II",kicker:"Toán 6 · Kết nối tri thức · Ôn tập Chương II",chips:["Chia hết","Số nguyên tố","ƯCLN","BCNN","Bài tập luyện tập"],source:"Chương 2/T6-C2-ÔT.tex",parts:[{title:"Quan hệ chia hết, ước và bội",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Quan hệ chia hết",children:[{t:"p",text:"Với $a,b\\in\\mathbb N$, $b\\ne0$, nếu tồn tại $k\\in\\mathbb N$ sao cho:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot k$"}]},{t:"p",text:"thì $a$ chia hết cho $b$, kí hiệu:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\vdots b$"}]},{t:"p",text:"Khi đó:"},{t:"list",items:[[{t:"p",text:"$a$ là bội của $b$."}],[{t:"p",text:"$b$ là ước của $a$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì $24=6\\cdot4$ nên $24\\vdots6$."}]},{t:"card",kicker:"Phương pháp",title:"Tìm ước và bội",children:[{t:"subtitle",text:"Tìm ước"},{t:"p",text:"Chia $a>0$ lần lượt cho các số từ $1$ đến $a$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(12)=\\{1;2;3;4;6;12\\}$"}]},{t:"subtitle",text:"Tìm bội"},{t:"p",text:"Nhân $a>0$ lần lượt với $0$, $1$, $2$, ..."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{B}(5)=\\{0;5;10;15;\\ldots\\}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ là bội của mọi số tự nhiên khác $0$, nhưng không là ước của số nào."}]}]}]}]},{title:"Tính chất chia hết của tổng và hiệu",kind:"core",blocks:[{t:"card",kicker:"Tính chất",title:"Xét tính chia hết",children:[{t:"p",text:"Cho $a,b,m\\in\\mathbb N$, $m\\ne0$."},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Cùng chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ và $b\\vdots m$ thì:"},{t:"math",tex:"(a+b)\\vdots m."},{t:"p",text:"Nếu $a\\ge b$ thì:"},{t:"math",tex:"(a-b)\\vdots m."}]},{t:"box",variant:"labeled",title:"Đúng một số không chia hết",children:[{t:"p",text:"Nếu $a\\vdots m$ nhưng $b$ không chia hết cho $m$ thì tổng $a+b$ không chia hết cho $m$."},{t:"p",text:"Tương tự với hiệu $a-b$ khi $a\\ge b$."}]}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì $48\\vdots6$, $36\\vdots6$ và $12\\vdots6$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(48+36-12)\\vdots6$"}]}]}]},{title:"Các dấu hiệu chia hết",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dấu hiệu",title:"Chia hết cho 2 và 5",children:[{t:"subtitle",text:"Chia hết cho 2"},{t:"p",text:"Chữ số tận cùng là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$0;\\ 2;\\ 4;\\ 6;\\ 8$"}]},{t:"subtitle",text:"Chia hết cho 5"},{t:"p",text:"Chữ số tận cùng là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$0\\text{ hoặc }5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$."}]}]},{t:"card",kicker:"Dấu hiệu",title:"Chia hết cho 9 và 3",children:[{t:"list",items:[[{t:"p",text:"Chia hết cho $9$ khi tổng các chữ số chia hết cho $9$."}],[{t:"p",text:"Chia hết cho $3$ khi tổng các chữ số chia hết cho $3$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Xét số $234$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$2+3+4=9$"}]},{t:"p",text:"Vì $9\\vdots9$ và $9\\vdots3$ nên $234$ chia hết cho cả $9$ và $3$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số chia hết cho $9$ luôn chia hết cho $3$, nhưng chiều ngược lại không luôn đúng."}]}]}]}]},{title:"Số nguyên tố và phân tích thừa số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Số nguyên tố, hợp số",children:[{t:"list",items:[[{t:"p",text:"Số nguyên tố: số tự nhiên lớn hơn $1$ có đúng hai ước."}],[{t:"p",text:"Hợp số: số tự nhiên lớn hơn $1$ có nhiều hơn hai ước."}]]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(7)=\\{1;7\\}$"}]},{t:"p",text:"Suy ra $7$ là số nguyên tố."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Ư}(9)=\\{1;3;9\\}$"}]},{t:"p",text:"Suy ra $9$ là hợp số."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ và $1$ không thuộc hai loại trên. Số $2$ là số nguyên tố chẵn duy nhất."}]}]},{t:"card",kicker:"Phương pháp",title:"Phân tích thừa số nguyên tố",children:[{t:"p",text:"Viết số tự nhiên lớn hơn $1$ dưới dạng tích các thừa số nguyên tố."},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$60=2^2\\cdot3\\cdot5$"}]},{t:"p",text:"Có thể dùng sơ đồ cây:"},{t:"figure",id:"t6-c2-on-tap-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Kết quả cuối cùng chỉ gồm các thừa số nguyên tố."}]}]}]}]},{title:"Ước chung và ước chung lớn nhất",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Ước chung và ƯCLN",children:[{t:"p",text:"Ước chung là ước của tất cả các số đã cho."},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
\\text{Ư}(12)&=\\{1;2;3;4;6;12\\},\\\\
\\text{Ư}(18)&=\\{1;2;3;6;9;18\\}.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯC}(12,18)=\\{1;2;3;6\\}$"}]},{t:"p",text:"Ước chung lớn nhất là số lớn nhất trong tập hợp ước chung."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(12,18)=6$"}]}]},{t:"card",kicker:"Quy tắc",title:"Cách tìm ƯCLN",children:[{t:"list",items:[[{t:"p",text:"Phân tích các số ra thừa số nguyên tố."}],[{t:"p",text:"Chọn các thừa số nguyên tố chung."}],[{t:"p",text:"Lấy số mũ nhỏ nhất rồi lập tích."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
36&=2^2\\cdot3^2,\\\\
60&=2^2\\cdot3\\cdot5.
\\end{aligned}`},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(36,60)=2^2\\cdot3=12$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Các ước chung của hai số chính là các ước của ƯCLN của chúng."}]}]}]}]},{title:"Bội chung và bội chung nhỏ nhất",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Bội chung và BCNN",children:[{t:"p",text:"Bội chung là bội của tất cả các số đã cho."},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
\\mathrm{B}(4)&=\\{0;4;8;12;16;24;\\ldots\\},\\\\
\\mathrm{B}(6)&=\\{0;6;12;18;24;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Do đó:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BC}(4,6)=\\{0;12;24;36;\\ldots\\}$"}]},{t:"p",text:"BCNN là bội chung nhỏ nhất khác $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(4,6)=12$"}]}]},{t:"card",kicker:"Quy tắc",title:"Cách tìm BCNN",children:[{t:"list",items:[[{t:"p",text:"Phân tích các số ra thừa số nguyên tố."}],[{t:"p",text:"Chọn thừa số nguyên tố chung và riêng."}],[{t:"p",text:"Lấy số mũ lớn nhất rồi lập tích."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Các bội chung của hai số tự nhiên dương chính là các bội của BCNN của chúng."}]}]}]}]},{title:"Ứng dụng ƯCLN và BCNN",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ứng dụng",title:"Rút gọn phân số",children:[{t:"p",text:"Tìm ƯCLN của tử và mẫu, sau đó chia cả tử và mẫu cho ƯCLN."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Rút gọn $\\dfrac{36}{60}$."},{t:"p",text:"Ta có:"},{t:"math",tex:"\\text{ƯCLN}(36,60)=12."},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{36}{60}=\\dfrac{36:12}{60:12}=\\dfrac35$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Phân số tối giản có tử và mẫu nguyên tố cùng nhau."}]}]},{t:"card",kicker:"Ứng dụng",title:"Quy đồng mẫu phân số",children:[{t:"p",text:"Chọn mẫu chung là BCNN của các mẫu, tìm thừa số phụ rồi nhân cả tử và mẫu."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Quy đồng $\\dfrac{5}{12}$ và $\\dfrac{7}{18}$."},{t:"p",text:"Ta có:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=36."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{5}{12}=\\dfrac{15}{36}; \\quad\\dfrac{7}{18}=\\dfrac{14}{36}$"}]},{t:"p",text:"Khi đó:"},{t:"math",tex:"\\dfrac{5}{12}+\\dfrac{7}{18}=\\dfrac{29}{36}."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tìm ƯCLN",children:[{t:"p",text:"Chọn thừa số nguyên tố chung, lấy số mũ nhỏ nhất."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\text{ƯCLN}(12,18)=6$"}]}],n:1},{t:"tip",title:"Tìm BCNN",children:[{t:"p",text:"Chọn thừa số nguyên tố chung và riêng, lấy số mũ lớn nhất."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathrm{BCNN}(12,18)=36$"}]}],n:2},{t:"tip",title:"Nhận dạng bài toán",children:[{t:"list",items:[[{t:"p",text:"Chia đều nhiều phần nhất: ƯCLN."}],[{t:"p",text:"Tìm số lượng ít nhất cùng chia hết: BCNN."}]]}]}]},{t:"note",items:[{label:"ƯCLN đặc biệt",text:"Nếu $a\\vdots b$, $b>0$ thì $\\text{ƯCLN}(a,b)=b$; nếu $a>0$ thì $\\text{ƯCLN}(a,1)=1$."},{label:"BCNN đặc biệt",text:"Nếu $a\\vdots b$, $b>0$ thì $\\mathrm{BCNN}(a,b)=a$; nếu $a>0$ thì $\\mathrm{BCNN}(a,1)=a$."},{label:"Nguyên tố cùng nhau",text:"Nếu ƯCLN của hai số bằng $1$ thì BCNN của chúng bằng tích hai số đó."}]}]}],texHash:"66881396171b3d2d2d4cacc72c623162852cc51c",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},bi={schema:gi,kind:ui,updatedAt:$i,updatedBy:xi,data:mi},pi=3,vi="lesson",fi="2026-10-30T20:28:10+07:00",ki="tmath-admin",yi={id:"t6-c3-b13",kind:"lesson",chapterId:"chuong-3",number:13,title:"Tập hợp các số nguyên",kicker:"Toán 6 · Chương III · Bài 13",chips:["Số nguyên âm","Tập hợp số nguyên","Trục số","So sánh số nguyên"],source:"Chương 3/T6-C3-B13.tex",parts:[{title:"Làm quen với số nguyên âm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Số nguyên âm và số nguyên dương",children:[{t:"list",items:[[{t:"p",text:"Các số $-1;-2;-3;-4;\\ldots$ là các \\textbf{số nguyên âm}."}],[{t:"p",text:"Các số $1;2;3;4;\\ldots$ là các \\textbf{số nguyên dương}."}],[{t:"p",text:"Số $0$ không phải là số nguyên âm, cũng không phải là số nguyên dương."}]]},{t:"subtitle",text:"Cách đọc số nguyên âm"},{t:"props",items:[{sym:"$-5$",text:"Âm năm"},{sym:"$-12$",text:"Âm mười hai"},{sym:"$-100$",text:"Âm một trăm"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số nguyên âm được viết với dấu trừ $(-)$ ở phía trước số tự nhiên khác $0$."}]}]},{t:"card",kicker:"Ứng dụng",title:"Số nguyên âm trong thực tế",children:[{t:"list",items:[[{t:"p",text:"\\textbf{Nhiệt độ:} Nhiệt độ thấp hơn $0^\\circ C$ là $5^\\circ C$ được ghi là $-5^\\circ C$."}],[{t:"p",text:"\\textbf{Độ cao:} Một địa điểm nằm dưới mực nước biển $30$ m được biểu diễn bằng $-30$ m."}],[{t:"p",text:"\\textbf{Tiền nợ:} Khoản nợ $200\\,000$ đồng có thể biểu diễn bằng số $-200\\,000$."}],[{t:"p",text:"\\textbf{Thời gian:} Năm $100$ trước Công nguyên có thể biểu diễn bằng số $-100$ theo quy ước trong bài học."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số nguyên âm thường được dùng để biểu diễn những đại lượng thấp hơn một mốc quy ước hoặc những khoản còn thiếu, còn nợ."}]}]}]}]},{title:"Tập hợp các số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Tập hợp số nguyên",children:[{t:"p",text:"Tập hợp các số nguyên được kí hiệu là $\\mathbb{Z}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathbb{Z}=\\{\\ldots;-3;-2;-1;0;1;2;3;\\ldots\\}$"}]},{t:"subtitle",text:"Tập hợp số nguyên gồm"},{t:"list",items:[[{t:"p",text:"Các số nguyên âm."}],[{t:"p",text:"Số $0$."}],[{t:"p",text:"Các số nguyên dương."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Các số tự nhiên đều là số nguyên. Ta có:"},{t:"math",tex:"\\mathbb{N}\\subset\\mathbb{Z}."}]}]},{t:"card",kicker:"Kí hiệu",title:"Thuộc và không thuộc",children:[{t:"props",items:[{sym:"$\\in$",text:"Thuộc một tập hợp"},{sym:"$\\notin$",text:"Không thuộc một tập hợp"}]},{t:"subtitle",text:"Ví dụ"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} -5&\\in\\mathbb{Z}\\\\ 0&\\in\\mathbb{Z}\\\\ 7&\\in\\mathbb{N}\\\\ -3&\\notin\\mathbb{N} \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Mọi số tự nhiên đều thuộc $\\mathbb{Z}$, nhưng số nguyên âm không thuộc $\\mathbb{N}$."}]}]}]}]},{title:"Biểu diễn số nguyên trên trục số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Trục số",title:"Vị trí các số nguyên",children:[{t:"figure",id:"t6-c3-b13-h1"},{t:"list",items:[[{t:"p",text:"Điểm $0$ là gốc của trục số."}],[{t:"p",text:"Chiều từ trái sang phải là chiều dương."}],[{t:"p",text:"Chiều từ phải sang trái là chiều âm."}],[{t:"p",text:"Các điểm biểu diễn số nguyên cách đều nhau khi các số nguyên liên tiếp."}]]},{t:"subtitle",text:"Đọc trục số"},{t:"p",text:"Điểm $A$ biểu diễn số $-3$."},{t:"p",text:"Điểm $B$ biểu diễn số $2$."}]},{t:"card",kicker:"Quy tắc",title:"Vị trí trên trục số",children:[{t:"p",text:"Trên trục số nằm ngang:"},{t:"list",items:[[{t:"p",text:"Các số nguyên âm nằm bên trái điểm $0$."}],[{t:"p",text:"Các số nguyên dương nằm bên phải điểm $0$."}],[{t:"p",text:"Số nguyên càng lớn được biểu diễn bởi điểm càng nằm về bên phải."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$-4<-3<-2<-1<0<1<2<3<4$"}]},{t:"subtitle",text:"Ví dụ"},{t:"list",items:[[{t:"p",text:"Điểm biểu diễn số $-4$ nằm bên trái điểm biểu diễn số $-2$."}],[{t:"p",text:"Điểm biểu diễn số $3$ nằm bên phải điểm biểu diễn số $0$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Trên trục số, điểm nằm bên trái biểu diễn số \\textbf{nhỏ hơn} điểm nằm bên phải."}]}]}]}]},{title:"Thứ tự trong tập hợp các số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"So sánh",title:"Quy tắc so sánh số nguyên",children:[{t:"subtitle",text:"Trường hợp 1"},{t:"p",text:"Mọi số nguyên âm đều nhỏ hơn $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$-8<0;\\qquad -2<0$"}]},{t:"subtitle",text:"Trường hợp 2"},{t:"p",text:"Mọi số nguyên dương đều lớn hơn $0$ và lớn hơn mọi số nguyên âm."},{t:"box",variant:"formula",children:[{t:"p",text:"$5>0;\\qquad 3>-7$"}]},{t:"subtitle",text:"Trường hợp 3"},{t:"p",text:"Trong hai số nguyên âm, số được biểu diễn bởi điểm nằm bên trái là số nhỏ hơn."},{t:"box",variant:"formula",children:[{t:"p",text:"$-9<-4;\\qquad -6<-2$"}]}]},{t:"card",kicker:"Sắp xếp",title:"Thứ tự tăng dần và giảm dần",children:[{t:"subtitle",text:"Thứ tự tăng dần"},{t:"p",text:"Sắp xếp từ số nhỏ nhất đến số lớn nhất."},{t:"p",text:"Ví dụ: Sắp xếp các số"},{t:"math",tex:"3;\\ -5;\\ 0;\\ -2;\\ 7."},{t:"box",variant:"formula",children:[{t:"p",text:"$-5;\\ -2;\\ 0;\\ 3;\\ 7$"}]},{t:"subtitle",text:"Thứ tự giảm dần"},{t:"p",text:"Sắp xếp từ số lớn nhất đến số nhỏ nhất."},{t:"box",variant:"formula",children:[{t:"p",text:"$7;\\ 3;\\ 0;\\ -2;\\ -5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Mẹo nhớ:} Trên trục số, đi sang phải thì số tăng dần; đi sang trái thì số giảm dần."}]}]}]}]},{title:"Tìm số nguyên thỏa mãn điều kiện",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ 1",title:"Liệt kê số nguyên",children:[{t:"p",text:"Tìm các số nguyên $x$ thỏa mãn:"},{t:"math",tex:"-3<x\\le 2."},{t:"subtitle",text:"Cách thực hiện"},{t:"list",items:[[{t:"p",text:"$x$ lớn hơn $-3$ nên không lấy $-3$."}],[{t:"p",text:"$x$ nhỏ hơn hoặc bằng $2$ nên có lấy $2$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{-2;-1;0;1;2\\}$"}]}]},{t:"card",kicker:"Ví dụ 2",title:"Tìm số nguyên theo khoảng",children:[{t:"p",text:"Tìm các số nguyên $x$ thỏa mãn:"},{t:"math",tex:"-5\\le x<1."},{t:"subtitle",text:"Cách thực hiện"},{t:"list",items:[[{t:"p",text:"$x$ lớn hơn hoặc bằng $-5$ nên có lấy $-5$."}],[{t:"p",text:"$x$ nhỏ hơn $1$ nên không lấy $1$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{-5;-4;-3;-2;-1;0\\}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tập hợp số nguyên",children:[{t:"p",text:"Gồm các số nguyên âm, số $0$ và các số nguyên dương."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\mathbb{N}\\subset\\mathbb{Z}$"}]}]},{t:"tip",title:"Vai trò của số 0",children:[{t:"p",text:"Số $0$ không phải số nguyên âm, cũng không phải số nguyên dương."},{t:"box",variant:"gray",children:[{t:"p",text:"$-3<0<3$"}]}],n:0},{t:"tip",title:"Lỗi thường gặp",children:[{t:"p",text:"Không kết luận $-8>-3$ vì $8>3$."},{t:"box",variant:"gray",children:[{t:"p",text:"$-8<-3$"}]},{t:"p",text:"Số nằm bên trái trên trục số là số nhỏ hơn."}]}]}]}],texHash:"a2907db3f16d94496d6a748c2ca3a6d68941aa57",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Ci={schema:pi,kind:vi,updatedAt:fi,updatedBy:ki,data:yi},wi=3,Ti="lesson",Ii="2026-10-30T20:28:10+07:00",Mi="tmath-admin",Ni={id:"t6-c3-b14",kind:"lesson",chapterId:"chuong-3",number:14,title:"Phép cộng và phép trừ số nguyên",kicker:"Toán 6 · Chương III · Bài 14",chips:["Phép cộng số nguyên","Số đối","Tính chất phép cộng","Phép trừ số nguyên"],source:"Chương 3/T6-C3-B14.tex",parts:[{title:"Phép cộng hai số nguyên cùng dấu",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Cộng hai số nguyên dương",children:[{t:"p",text:"Muốn cộng hai số nguyên dương, ta cộng chúng như cộng hai số tự nhiên."},{t:"box",variant:"formula",children:[{t:"p",text:"$(+a)+(+b)=a+b$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(+12)+(+8)&=20\\\\
25+17&=42
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Tổng của hai số nguyên dương là một \\textbf{số nguyên dương}."}]}]},{t:"card",kicker:"Quy tắc",title:"Cộng hai số nguyên âm",children:[{t:"p",text:"Muốn cộng hai số nguyên âm, ta cộng hai phần số tự nhiên của chúng rồi đặt dấu trừ trước kết quả."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-a)+(-b)=-(a+b)$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-8)+(-5)&=-(8+5)\\\\
&=-13
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Cộng hai số nguyên âm: \\textbf{cộng phần số tự nhiên, giữ dấu âm}."}]}]}]}]},{title:"Số đối và phép cộng hai số nguyên khác dấu",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hai số đối nhau",children:[{t:"p",text:"Hai số nguyên được gọi là đối nhau nếu tổng của chúng bằng $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a+(-a)=0$"}]},{t:"list",items:[[{t:"p",text:"Số đối của $5$ là $-5$."}],[{t:"p",text:"Số đối của $-9$ là $9$."}],[{t:"p",text:"Số đối của $0$ là $0$."}]]},{t:"figure",id:"t6-c3-b14-h1"},{t:"box",variant:"hint",children:[{t:"p",text:"$-3$ và $3$ nằm hai phía của điểm $0$ và cách đều điểm $0$."}]}]},{t:"card",kicker:"Quy tắc",title:"Cộng hai số nguyên khác dấu",children:[{t:"p",text:"Muốn cộng hai số nguyên khác dấu, ta thực hiện:"},{t:"list",items:[[{t:"p",text:"Bước 1: Lấy phần số tự nhiên lớn trừ phần số tự nhiên nhỏ."}],[{t:"p",text:"Bước 2: Đặt dấu của số có phần số tự nhiên lớn hơn trước kết quả."}]]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:`\\begin{aligned}
(-12)+7&=-(12-7)\\\\
&=-5
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:`\\begin{aligned}
18+(-6)&=18-6\\\\
&=12
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai số nguyên đối nhau có tổng bằng $0$."},{t:"p",text:"Ví dụ: $(-15)+15=0$."}]}]}]}]},{title:"Tính chất của phép cộng số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất",title:"Các tính chất cơ bản",children:[{t:"subtitle",text:"Tính chất giao hoán"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+b=b+a$"}]},{t:"subtitle",text:"Tính chất kết hợp"},{t:"box",variant:"formula",children:[{t:"p",text:"$(a+b)+c=a+(b+c)$"}]},{t:"subtitle",text:"Cộng với số 0"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+0=0+a=a$"}]},{t:"subtitle",text:"Cộng với số đối"},{t:"box",variant:"formula",children:[{t:"p",text:"$a+(-a)=0$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các tính chất đúng với mọi số nguyên $a,b,c$."}]}]},{t:"card",kicker:"Vận dụng",title:"Tính nhanh và hợp lí",children:[{t:"subtitle",text:"Ví dụ 1: Ghép hai số đối"},{t:"math",tex:`\\begin{aligned}
A&=(-25)+17+25\\\\
&=(-25)+25+17\\\\
&=0+17=17
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2: Nhóm các số cùng dấu"},{t:"math",tex:`\\begin{aligned}
B&=(-18)+8+(-2)+12\\\\
&=[(-18)+(-2)]+(8+12)\\\\
&=(-20)+20\\\\
&=0
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi tính tổng nhiều số nguyên, nên \\textbf{ghép các số đối nhau} hoặc \\textbf{nhóm các số cùng dấu} để tính thuận tiện."}]}]}]}]},{title:"Phép trừ hai số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Trừ hai số nguyên",children:[{t:"p",text:"Muốn trừ số nguyên $a$ cho số nguyên $b$, ta cộng $a$ với số đối của $b$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-b=a+(-b)$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:`\\begin{aligned}
9-(-4)&=9+4\\\\
&=13
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:`\\begin{aligned}
(-5)-8&=(-5)+(-8)\\\\
&=-13
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Trừ một số nguyên} chính là cộng với số đối của số nguyên đó."}]}]},{t:"card",kicker:"Ví dụ",title:"Các trường hợp thường gặp",children:[{t:"subtitle",text:"Trừ số nguyên dương"},{t:"math",tex:`\\begin{aligned}
7-12&=7+(-12)\\\\
&=-5
\\end{aligned}`},{t:"subtitle",text:"Trừ số nguyên âm"},{t:"math",tex:`\\begin{aligned}
(-6)-(-10)&=(-6)+10\\\\
&=4
\\end{aligned}`},{t:"subtitle",text:"Trừ hai số nguyên âm"},{t:"math",tex:`\\begin{aligned}
(-15)-(-7)&=(-15)+7\\\\
&=-8
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Phép trừ trong tập hợp số nguyên luôn thực hiện được."},{t:"p",text:"Kết quả của phép trừ hai số nguyên vẫn là một số nguyên."}]}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính giá trị biểu thức",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tính:"},{t:"math",tex:"A=15-(-8)+(-12)."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
A&=15+8+(-12)\\\\
&=23+(-12)\\\\
&=11.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tính:"},{t:"math",tex:"B=(-20)+35-(-5)."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
B&=(-20)+35+5\\\\
&=15+5\\\\
&=20.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Thực hiện phép trừ bằng cách cộng với số đối, sau đó tính từ trái sang phải."}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số nguyên chưa biết",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"x+(-8)=5."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x&=5-(-8)\\\\
x&=5+8\\\\
x&=13.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"x-(-3)=-4."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x&=(-4)+(-3)\\\\
x&=-7.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Muốn tìm số hạng chưa biết, lấy tổng trừ số hạng đã biết."},{t:"p",text:"Muốn tìm số bị trừ, lấy hiệu cộng số trừ."}]}]}]}]},{title:"Bài toán thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Vận dụng",title:"Bài toán nhiệt độ",children:[{t:"p",text:"Buổi sáng, nhiệt độ ở một địa phương là $-3^\\circ C$. Đến trưa, nhiệt độ tăng thêm $8^\\circ C$. Hỏi nhiệt độ lúc trưa là bao nhiêu?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Nhiệt độ lúc trưa là:"},{t:"math",tex:"(-3)+8=5\\ (^\\circ C)."},{t:"p",text:"Vậy nhiệt độ lúc trưa là $5^\\circ C$."},{t:"sep"},{t:"subtitle",text:"Mở rộng tình huống"},{t:"p",text:"Nếu từ trưa đến tối, nhiệt độ giảm $9^\\circ C$ thì nhiệt độ lúc tối là:"},{t:"math",tex:"5-9=-4\\ (^\\circ C)."}]},{t:"card",kicker:"Vận dụng",title:"Bài toán thu chi",children:[{t:"p",text:"Bạn An đang có khoản nợ $120\\,000$ đồng. Sau đó, An trả được $75\\,000$ đồng. Hỏi An còn nợ bao nhiêu tiền?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Biểu diễn khoản nợ ban đầu bằng số nguyên $-120\\,000$."},{t:"p",text:"Số tiền còn thiếu được biểu diễn bởi:"},{t:"math",tex:`\\begin{aligned}
&(-120\\,000)+75\\,000\\\\
&=-45\\,000\\ (\\text{đồng}).
\\end{aligned}`},{t:"p",text:"Vậy An còn nợ $45\\,000$ đồng."},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể quy ước:"},{t:"list",items:[[{t:"p",text:"Tiền thu, tiền nhận: số dương."}],[{t:"p",text:"Tiền chi, khoản nợ: số âm."}]]}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Phép cộng cùng dấu",children:[{t:"p",text:"Cộng các phần số tự nhiên và giữ dấu chung."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-7)+(-4)=-11$"}]}]},{t:"tip",title:"Phép cộng khác dấu",children:[{t:"p",text:"Lấy phần số tự nhiên lớn trừ phần nhỏ, đặt dấu của số có phần lớn hơn."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-9)+5=-4$"}]}]},{t:"tip",title:"Phép trừ số nguyên",children:[{t:"p",text:"Đổi phép trừ thành phép cộng với số đối."},{t:"box",variant:"gray",children:[{t:"p",text:"$a-b=a+(-b)$"}]}]}]},{t:"note",items:[{label:"Mẹo nhớ",text:"Cộng cùng dấu: cộng phần số tự nhiên, giữ dấu chung. Cộng khác dấu: lấy phần lớn trừ phần nhỏ, giữ dấu của số có phần lớn hơn."},{label:"Lưu ý",text:"Hai số đối nhau có tổng bằng $0$; khi trừ số nguyên âm, ta cộng với số đối dương của nó."},{label:"Tránh nhầm",text:"Không được kết luận $(-6)+(-4)=10$ hoặc $5-(-3)=2$. Kết quả đúng lần lượt là $-10$ và $8$."}]}]}],texHash:"00bbd4aa7ea7a7422d71fe7fcf0a90b668daed32",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},zi={schema:wi,kind:Ti,updatedAt:Ii,updatedBy:Mi,data:Ni},Bi=3,Ai="lesson",Di="2026-10-30T20:28:10+07:00",Hi="tmath-admin",ji={id:"t6-c3-b15",kind:"lesson",chapterId:"chuong-3",number:15,title:"Quy tắc dấu ngoặc",kicker:"Toán 6 · Chương III · Bài 15",chips:["Bỏ dấu ngoặc","Đặt dấu ngoặc","Tính hợp lí","Tìm số chưa biết"],source:"Chương 3/T6-C3-B15.tex",parts:[{title:"Quy tắc bỏ dấu ngoặc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc 1",title:"Trước ngoặc có dấu cộng",children:[{t:"p",text:"Khi bỏ dấu ngoặc có dấu cộng đứng trước, ta \\textbf{giữ nguyên dấu} của tất cả các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a+(b-c)=a+b-c$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:`\\begin{aligned}
12+(8-5)&=12+8-5\\\\
&=15.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:`\\begin{aligned}
(-15)+(-7+12)
&=-15-7+12\\\\
&=-10.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Dấu cộng trước ngoặc:} Bỏ ngoặc, giữ nguyên dấu các số hạng."}]}]},{t:"card",kicker:"Quy tắc 2",title:"Trước ngoặc có dấu trừ",children:[{t:"p",text:"Khi bỏ dấu ngoặc có dấu trừ đứng trước, ta phải \\textbf{đổi dấu tất cả} các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-(b-c)=a-b+c$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:`\\begin{aligned}
18-(7-12)&=18-7+12\\\\
&=23.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:`\\begin{aligned}
25-(-8+13)&=25+8-13\\\\
&=20.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Dấu trừ trước ngoặc:} Bỏ ngoặc, đổi dấu tất cả các số hạng trong ngoặc."}]}]}]},{t:"note",items:[{label:"Ghi nhớ",text:"Trước ngoặc là dấu cộng thì giữ nguyên dấu; trước ngoặc là dấu trừ thì đổi dấu tất cả các số hạng bên trong."},{label:"Chú ý",text:"Nếu trước ngoặc không ghi dấu phép tính thì trong biểu thức chỉ có cộng, trừ, ta hiểu đó là dấu cộng khi dấu ngoặc đứng đầu biểu thức."}]}]},{title:"Quy tắc đặt dấu ngoặc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc 1",title:"Đặt ngoặc sau dấu cộng",children:[{t:"p",text:"Khi đặt dấu ngoặc có dấu cộng đứng trước, ta \\textbf{giữ nguyên dấu} các số hạng đưa vào ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a+b-c=a+(b-c)$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:"15+8-3=15+(8-3)."},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:"(-12)+7-5=(-12)+(7-5)."},{t:"box",variant:"highlight",children:[{t:"p",text:"Đặt dấu cộng trước ngoặc thì các số hạng bên trong \\textbf{không đổi dấu}."}]}]},{t:"card",kicker:"Quy tắc 2",title:"Đặt ngoặc sau dấu trừ",children:[{t:"p",text:"Khi đặt dấu ngoặc có dấu trừ đứng trước, ta phải \\textbf{đổi dấu tất cả} các số hạng đưa vào ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-b+c=a-(b-c)$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:"20-8+5=20-(8-5)."},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:"35-12-8=35-(12+8)."},{t:"box",variant:"highlight",children:[{t:"p",text:"Đặt dấu trừ trước ngoặc thì tất cả các số hạng đưa vào ngoặc đều phải \\textbf{đổi dấu}."}]}]}]}]},{title:"Các công thức cần nhớ",kind:"core",blocks:[{t:"card",kicker:"Tổng hợp",title:"Bỏ ngoặc và đặt ngoặc",children:[{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Dấu cộng trước ngoặc",children:[{t:"p",text:"$\\begin{aligned} a+(b+c)&=a+b+c\\\\ a+(b-c)&=a+b-c \\end{aligned}$"}]},{t:"box",variant:"labeled",title:"Dấu trừ trước ngoặc",children:[{t:"p",text:"$\\begin{aligned} a-(b+c)&=a-b-c\\\\ a-(b-c)&=a-b+c \\end{aligned}$"}]}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Các công thức trên đúng với mọi số nguyên $a,b,c$. Có thể sử dụng theo cả hai chiều để bỏ ngoặc hoặc đặt ngoặc."}]}]}]},{title:"Bỏ dấu ngoặc và tính hợp lí",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Ghép các số đối nhau",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tính:"},{t:"math",tex:"A=45-(17+45)+17."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
A&=45-17-45+17\\\\
&=(45-45)+(17-17)\\\\
&=0+0\\\\
&=0.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tính:"},{t:"math",tex:"B=(-28)+(15-12)+28."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
B&=-28+15-12+28\\\\
&=(-28+28)+(15-12)\\\\
&=0+3\\\\
&=3.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Sau khi bỏ ngoặc, ưu tiên nhóm các số đối nhau để tạo thành tổng bằng $0$."}]}]},{t:"card",kicker:"Dạng 2",title:"Nhóm các số để tính nhanh",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tính:"},{t:"math",tex:"C=64-(19-36)-81."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
C&=64-19+36-81\\\\
&=(64+36)-(19+81)\\\\
&=100-100\\\\
&=0.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tính:"},{t:"math",tex:"D=-37-(13-8)+(37+13)."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
D&=-37-13+8+37+13\\\\
&=(-37+37)+(-13+13)+8\\\\
&=0+0+8\\\\
&=8.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Sử dụng tính chất giao hoán, kết hợp của phép cộng để nhóm các số có tổng tròn chục, tròn trăm."}]}]}]}]},{title:"Vận dụng quy tắc dấu ngoặc",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 3",title:"Tính giá trị biểu thức",children:[{t:"p",text:"Cho biểu thức:"},{t:"math",tex:"P=a-(b-c)."},{t:"p",text:"Tính giá trị của $P$ khi:"},{t:"math",tex:"a=18,\\quad b=-7,\\quad c=5."},{t:"subtitle",text:"Giải"},{t:"p",text:"Thay các giá trị đã cho vào biểu thức, ta được:"},{t:"math",tex:`\\begin{aligned}
P&=18-[(-7)-5]\\\\
&=18-(-7)+5\\\\
&=18+7+5\\\\
&=30.
\\end{aligned}`},{t:"p",text:"Vậy $P=30$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi thay số nguyên âm vào biểu thức, nên đặt số đó trong dấu ngoặc để tránh nhầm dấu."}]}]},{t:"card",kicker:"Dạng 4",title:"Tìm số nguyên chưa biết",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"x-(16-9)=-4."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x-16+9&=-4\\\\
x-7&=-4\\\\
x&=-4+7\\\\
x&=3.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"x+(-12+5)=-10."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x-12+5&=-10\\\\
x-7&=-10\\\\
x&=-10+7\\\\
x&=-3.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Bỏ dấu ngoặc, thu gọn các số đã biết rồi tìm số nguyên chưa biết."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Trước ngoặc có dấu cộng",children:[{t:"p",text:"Bỏ ngoặc hoặc đặt ngoặc đều giữ nguyên dấu các số hạng."},{t:"box",variant:"gray",children:[{t:"p",text:"$a+(b-c)=a+b-c$"}]}]},{t:"tip",title:"Trước ngoặc có dấu trừ",children:[{t:"p",text:"Bỏ ngoặc hoặc đặt ngoặc đều đổi dấu tất cả các số hạng."},{t:"box",variant:"gray",children:[{t:"p",text:"$a-(b-c)=a-b+c$"}]}]},{t:"tip",title:"Lỗi thường gặp",children:[{t:"p",text:"Không được chỉ đổi dấu số hạng đầu tiên khi bỏ dấu ngoặc có dấu trừ."},{t:"box",variant:"gray",children:[{t:"p",text:"$14-(6-9)=17$"}]}]}]},{t:"note",items:[{label:"Bước 1",text:"Quan sát dấu đứng trước ngoặc để xác định giữ nguyên dấu hay đổi dấu các số hạng."},{label:"Bước 2",text:"Bỏ dấu ngoặc cẩn thận, đặc biệt khi trong ngoặc có nhiều số hạng."},{label:"Bước 3",text:"Nhóm các số đối nhau hoặc các số có tổng tròn chục, tròn trăm để tính hợp lí."}]}]}],texHash:"f8483bce76eca15a56e52e6146a50cb703c8139b",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Si={schema:Bi,kind:Ai,updatedAt:Di,updatedBy:Hi,data:ji},Li=3,_i="lesson",Vi="2026-10-30T20:28:10+07:00",Pi="tmath-admin",Gi={id:"t6-c3-b16",kind:"lesson",chapterId:"chuong-3",number:16,title:"Phép nhân số nguyên",kicker:"Toán 6 · Chương III · Bài 16",chips:["Quy tắc nhân","Dấu của tích","Tính chất","Tính hợp lí"],source:"Chương 3/T6-C3-B16.tex",parts:[{title:"Phép nhân hai số nguyên khác dấu",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Nhân hai số khác dấu",children:[{t:"p",text:"Muốn nhân hai số nguyên khác dấu, ta nhân hai phần số tự nhiên của chúng rồi đặt dấu trừ trước kết quả."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} (+a)\\cdot(-b)&=-(a\\cdot b)\\\\ (-a)\\cdot(+b)&=-(a\\cdot b) \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-7)\\cdot 6&=-(7\\cdot 6)=-42\\\\
8\\cdot(-5)&=-(8\\cdot 5)=-40
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Hai số nguyên khác dấu, khác $0$} có tích là một số nguyên âm."}]}]},{t:"card",kicker:"Ví dụ",title:"Vận dụng quy tắc nhân",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tính:"},{t:"math",tex:"A=(-12)\\cdot 8."},{t:"p",text:"Ta có:"},{t:"math",tex:"A=-(12\\cdot 8)=-96."},{t:"subtitle",text:"Ví dụ 2: Bài toán thực tế"},{t:"p",text:"Một cửa hàng bị lỗ $35\\,000$ đồng mỗi ngày. Hỏi sau $6$ ngày, số tiền lỗ được biểu diễn bằng số nguyên nào?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Quy ước số tiền lỗ mang dấu âm."},{t:"p",text:"Số tiền lỗ sau $6$ ngày được biểu diễn bởi:"},{t:"math",tex:`\\begin{aligned}
6\\cdot(-35\\,000)
&=-210\\,000\\\\
&\\quad(\\text{đồng}).
\\end{aligned}`},{t:"p",text:"Vậy cửa hàng bị lỗ $210\\,000$ đồng."}]}]}]},{title:"Phép nhân hai số nguyên cùng dấu",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Nhân hai số cùng dấu",children:[{t:"p",text:"Muốn nhân hai số nguyên cùng dấu, khác $0$, ta nhân hai phần số tự nhiên của chúng."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} (+a)\\cdot(+b)&=a\\cdot b\\\\ (-a)\\cdot(-b)&=a\\cdot b \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-9)\\cdot(-4)&=9\\cdot4=36\\\\
(-15)\\cdot(-3)&=15\\cdot3=45\\\\
7\\cdot12&=84
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Hai số nguyên cùng dấu, khác $0$} có tích là một số nguyên dương."}]}]},{t:"card",kicker:"Tổng hợp",title:"Quy tắc dấu của tích",children:[{t:"table",rows:[[{text:"Thừa số 1"},{text:"Thừa số 2"},{text:"Tích"}],[{text:"$+$"},{text:"$+$"},{text:"$+$"}],[{text:"$-$"},{text:"$-$"},{text:"$+$"}],[{text:"$+$"},{text:"$-$"},{text:"$-$"}],[{text:"$-$"},{text:"$+$"},{text:"$-$"}]]},{t:"subtitle",text:"Nhân với số 0"},{t:"p",text:"Với mọi số nguyên $a$, ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot0=0\\cdot a=0$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-125)\\cdot0&=0\\\\
0\\cdot58&=0
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Cùng dấu: tích dương.}"},{t:"p",text:"\\textbf{Khác dấu: tích âm.}"},{t:"p",text:"Có một thừa số bằng $0$ thì tích bằng $0$."}]}]}]},{t:"note",items:[{label:"Mẹo nhớ",text:"“Cùng dấu được dương, khác dấu được âm”. Trước khi nhân, cần xác định dấu của tích."},{label:"Lưu ý",text:"Quy tắc cùng dấu và khác dấu áp dụng cho hai thừa số khác $0$; nếu có thừa số bằng $0$ thì tích bằng $0$."}]}]},{title:"Dấu của tích nhiều số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Xác định dấu của tích",children:[{t:"p",text:"Xét một tích gồm nhiều thừa số nguyên khác $0$."},{t:"list",items:[[{t:"p",text:"Có \\textbf{số chẵn thừa số âm}: tích mang dấu dương."}],[{t:"p",text:"Có \\textbf{số lẻ thừa số âm}: tích mang dấu âm."}]]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:"(-2)\\cdot(-3)\\cdot5=30."},{t:"p",text:"Có $2$ thừa số âm nên tích dương."},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:"(-2)\\cdot(-3)\\cdot(-4)=-24."},{t:"p",text:"Có $3$ thừa số âm nên tích âm."},{t:"box",variant:"highlight",children:[{t:"p",text:"Đếm số thừa số âm để xác định dấu của tích trước khi tính."}]}]},{t:"card",kicker:"Nhận xét",title:"So sánh tích với số 0",children:[{t:"subtitle",text:"Trường hợp 1"},{t:"p",text:"Tích chứa ít nhất một thừa số bằng $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-8)\\cdot0\\cdot15=0$"}]},{t:"subtitle",text:"Trường hợp 2"},{t:"p",text:"Tích có số chẵn thừa số âm và không có thừa số bằng $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-3)\\cdot7\\cdot(-5)>0$"}]},{t:"subtitle",text:"Trường hợp 3"},{t:"p",text:"Tích có số lẻ thừa số âm và không có thừa số bằng $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-2)\\cdot(-4)\\cdot(-6)<0$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể xác định dấu của tích mà không cần tính giá trị cụ thể."}]}]}]}]},{title:"Tính chất của phép nhân số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất",title:"Các tính chất cơ bản",children:[{t:"p",text:"Với mọi số nguyên $a,b,c$, ta có:"},{t:"subtitle",text:"Tính chất giao hoán"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot b=b\\cdot a$"}]},{t:"subtitle",text:"Tính chất kết hợp"},{t:"box",variant:"formula",children:[{t:"p",text:"$(a\\cdot b)\\cdot c=a\\cdot(b\\cdot c)$"}]},{t:"subtitle",text:"Nhân với số 1"},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot1=1\\cdot a=a$"}]},{t:"subtitle",text:"Tính chất phân phối"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a(b+c)&=ab+ac\\\\ a(b-c)&=ab-ac \\end{aligned}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Tính nhanh, tính hợp lí",children:[{t:"subtitle",text:"Ví dụ 1: Giao hoán, kết hợp"},{t:"math",tex:`\\begin{aligned}
A&=(-25)\\cdot4\\cdot(-2)\\\\
&=[(-25)\\cdot4]\\cdot(-2)\\\\
&=(-100)\\cdot(-2)\\\\
&=200.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2: Phân phối"},{t:"math",tex:`\\begin{aligned}
B&=(-12)\\cdot17+(-12)\\cdot(-7)\\\\
&=(-12)\\cdot[17+(-7)]\\\\
&=(-12)\\cdot10\\\\
&=-120.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 3: Phân phối đối với phép trừ"},{t:"math",tex:`\\begin{aligned}
C&=36\\cdot(-13)-26\\cdot(-13)\\\\
&=(36-26)\\cdot(-13)\\\\
&=10\\cdot(-13)\\\\
&=-130.
\\end{aligned}`}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính giá trị biểu thức",children:[{t:"p",text:"Cho biểu thức:"},{t:"math",tex:"P=a(b+c)."},{t:"p",text:"Tính $P$ khi:"},{t:"math",tex:"a=-3,\\quad b=8,\\quad c=-5."},{t:"subtitle",text:"Giải"},{t:"p",text:"Thay các giá trị đã cho vào biểu thức:"},{t:"math",tex:`\\begin{aligned}
P&=(-3)[8+(-5)]\\\\
&=(-3)\\cdot3\\\\
&=-9.
\\end{aligned}`},{t:"p",text:"Vậy $P=-9$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi thay số nguyên âm vào biểu thức, cần đặt số đó trong dấu ngoặc để tránh nhầm dấu."}]}]},{t:"card",kicker:"Dạng 2",title:"Bài toán thực tế",children:[{t:"p",text:"Nhiệt độ tại một địa phương giảm đều $2^\\circ C$ mỗi giờ trong $5$ giờ liên tiếp. Hỏi sau $5$ giờ, nhiệt độ đã thay đổi bao nhiêu độ C?"},{t:"subtitle",text:"Giải"},{t:"p",text:"Mỗi giờ nhiệt độ giảm $2^\\circ C$, nên độ thay đổi được biểu diễn bằng số $-2$."},{t:"p",text:"Sau $5$ giờ, độ thay đổi nhiệt độ là:"},{t:"math",tex:"5\\cdot(-2)=-10\\ (^\\circ C)."},{t:"p",text:"Vậy nhiệt độ đã giảm $10^\\circ C$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Trong thực tế, số nguyên âm có thể biểu diễn mức giảm, khoản lỗ hoặc sự thay đổi theo chiều âm."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tích mang dấu dương",children:[{t:"p",text:"Hai thừa số cùng dấu, khác $0$, có tích dương."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-a)(-b)=ab$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b>0$."}]}]},{t:"tip",title:"Tích mang dấu âm",children:[{t:"p",text:"Hai thừa số khác dấu có tích âm."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-a)b=-(ab)$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b>0$."}]}]},{t:"tip",title:"Lỗi thường gặp",children:[{t:"p",text:"Không được kết luận tích hai số nguyên âm là số nguyên âm."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-6)\\cdot(-4)=24$"}]}]}]},{t:"note",items:[{label:"Bước 1",text:"Xác định dấu của tích dựa vào dấu các thừa số; kiểm tra có thừa số bằng $0$ hay không."},{label:"Bước 2",text:"Thực hiện phép nhân các phần số tự nhiên để tìm giá trị của tích."},{label:"Bước 3",text:"Vận dụng tính chất giao hoán, kết hợp, phân phối để tính nhanh và hợp lí khi có thể."}]}]}],texHash:"0f2da95b15995cbfe8f14a9e8147b49896f1edc9",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},qi={schema:Li,kind:_i,updatedAt:Vi,updatedBy:Pi,data:Gi},Ei=3,Qi="lesson",Oi="2026-10-30T20:28:10+07:00",Ki="tmath-admin",Zi={id:"t6-c3-b17",kind:"lesson",chapterId:"chuong-3",number:17,title:"Phép chia hết. Ước và bội của một số nguyên",kicker:"Toán 6 · Chương III · Bài 17",chips:["Phép chia hết","Quy tắc dấu","Ước và bội","Vận dụng"],source:"Chương 3/T6-C3-B17.tex",parts:[{title:"Phép chia hết trong tập hợp số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Phép chia hết",children:[{t:"p",text:"Cho hai số nguyên $a,b$ với $b\\ne0$."},{t:"p",text:"Nếu có số nguyên $q$ sao cho $a=b\\cdot q$ thì ta nói \\textbf{$a$ chia hết cho $b$}."},{t:"p",text:"Khi đó:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a:b=q\\ \\Longleftrightarrow\\ a=b\\cdot q$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Ta có:"},{t:"math",tex:"(-24)=6\\cdot(-4)."},{t:"p",text:"Suy ra:"},{t:"math",tex:"(-24):6=-4."},{t:"p",text:"Vậy $-24$ chia hết cho $6$."},{t:"sep"},{t:"subtitle",text:"Trường hợp đặc biệt"},{t:"p",text:"Với mọi số nguyên $b\\ne0$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$0:b=0$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Không được chia cho số $0$.}"},{t:"p",text:"Phép chia $a:b$ chỉ được thực hiện khi $b\\ne0$."}]}]},{t:"card",kicker:"Quy tắc",title:"Chia hai số nguyên cùng dấu",children:[{t:"p",text:"Muốn chia hai số nguyên cùng dấu, ta chia hai phần số tự nhiên của chúng."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} (+a):(+b)&=a:b\\\\ (-a):(-b)&=a:b \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$ và $a$ chia hết cho $b$."}]},{t:"subtitle",text:"Ví dụ 1"},{t:"math",tex:"(-36):(-6)=36:6=6."},{t:"subtitle",text:"Ví dụ 2"},{t:"math",tex:"84:7=12."},{t:"box",variant:"highlight",children:[{t:"p",text:"Thương của hai số nguyên \\textbf{cùng dấu} trong phép chia hết là một số nguyên dương."}]}]}]}]},{title:"Quy tắc chia hai số nguyên khác dấu",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Chia hai số khác dấu",children:[{t:"p",text:"Muốn chia hai số nguyên khác dấu, ta chia hai phần số tự nhiên của chúng rồi đặt dấu trừ trước kết quả."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} (-a):(+b)&=-(a:b)\\\\ (+a):(-b)&=-(a:b) \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$ và $a$ chia hết cho $b$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-48):8&=-6\\\\
72:(-9)&=-8
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Thương của hai số nguyên \\textbf{khác dấu} trong phép chia hết là một số nguyên âm."}]}]},{t:"card",kicker:"Tổng hợp",title:"Dấu của thương",children:[{t:"table",rows:[[{text:"Số bị chia"},{text:"Số chia"},{text:"Thương"}],[{text:"$+$"},{text:"$+$"},{text:"$+$"}],[{text:"$-$"},{text:"$-$"},{text:"$+$"}],[{text:"$+$"},{text:"$-$"},{text:"$-$"}],[{text:"$-$"},{text:"$+$"},{text:"$-$"}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
56:7&=8\\\\
(-56):(-7)&=8\\\\
(-56):7&=-8\\\\
56:(-7)&=-8
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Cùng dấu: thương dương.}"},{t:"p",text:"\\textbf{Khác dấu: thương âm.}"},{t:"p",text:"Các quy tắc trên áp dụng cho phép chia hết với số chia khác $0$."}]}]}]},{t:"note",items:[{label:"Bước 1",text:"Xác định phép chia có thực hiện được và có chia hết hay không; số chia phải khác $0$."},{label:"Bước 2",text:"Xác định dấu của thương theo quy tắc cùng dấu hoặc khác dấu."},{label:"Bước 3",text:"Chia các phần số tự nhiên rồi ghi dấu thích hợp trước kết quả."}]}]},{title:"Các dạng toán về phép chia hết",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính giá trị biểu thức",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tính:"},{t:"math",tex:"A=60:(-5)+(-4)."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
A&=(-12)+(-4)\\\\
&=-16.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tính:"},{t:"math",tex:"B=(-36):(-9)-7."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
B&=4-7\\\\
&=-3.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Thực hiện phép chia trước, sau đó thực hiện phép cộng hoặc phép trừ."}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số nguyên chưa biết",children:[{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"x:(-8)=6."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x&=6\\cdot(-8)\\\\
x&=-48.
\\end{aligned}`},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tìm $x$, biết:"},{t:"math",tex:"(-56):x=7."},{t:"subtitle",text:"Giải"},{t:"math",tex:`\\begin{aligned}
x&=(-56):7\\\\
x&=-8.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Muốn tìm số bị chia, lấy thương nhân với số chia."},{t:"p",text:"Muốn tìm số chia, lấy số bị chia chia cho thương khác $0$."}]}]}]}]},{title:"Ước và bội của một số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Ước của một số nguyên",children:[{t:"p",text:"Cho $a,b\\in\\mathbb{Z}$, $b\\ne0$."},{t:"p",text:"Nếu $a$ chia hết cho $b$ thì $b$ được gọi là \\textbf{ước của $a$}."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot q,\\quad q\\in\\mathbb{Z}$"}]},{t:"p",text:"Khi đó $b$ là ước của $a$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì:"},{t:"math",tex:"(-18):3=-6"},{t:"p",text:"nên $3$ là ước của $-18$."},{t:"p",text:"Tương tự, $-3$ cũng là ước của $-18$ vì:"},{t:"math",tex:"(-18):(-3)=6."},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu $b$ là ước của $a$ thì $-b$ cũng là ước của $a$."},{t:"p",text:"Các ước của một số nguyên khác $0$ xuất hiện theo từng cặp số đối nhau."}]}]},{t:"card",kicker:"Định nghĩa",title:"Bội của một số nguyên",children:[{t:"p",text:"Cho $a,b\\in\\mathbb{Z}$, $b\\ne0$."},{t:"p",text:"Nếu $a$ chia hết cho $b$ thì $a$ được gọi là \\textbf{bội của $b$}."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot q,\\quad q\\in\\mathbb{Z}$"}]},{t:"p",text:"Khi đó $a$ là bội của $b$."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Vì:"},{t:"math",tex:"(-24)=6\\cdot(-4)"},{t:"p",text:"nên $-24$ là bội của $6$."},{t:"p",text:"Đồng thời, $-24$ cũng là bội của $-4$."},{t:"sep"},{t:"subtitle",text:"Nhận xét"},{t:"list",items:[[{t:"p",text:"Mỗi số nguyên khác $0$ đều có vô số bội."}],[{t:"p",text:"Số $0$ là bội của mọi số nguyên khác $0$."}],[{t:"p",text:"Các bội của $a$ và $-a$ là như nhau khi $a\\ne0$."}]]}]}]}]},{title:"Cách tìm ước và bội của một số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Phương pháp",title:"Tìm tất cả các ước",children:[{t:"p",text:"Muốn tìm tất cả các ước của số nguyên khác $0$, ta:"},{t:"list",items:[[{t:"p",text:"Bước 1: Tìm các ước dương của phần số tự nhiên tương ứng."}],[{t:"p",text:"Bước 2: Lấy thêm các số đối của các ước dương đó."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm tất cả các ước của $-18$."},{t:"p",text:"Các ước dương là:"},{t:"math",tex:"1;\\ 2;\\ 3;\\ 6;\\ 9;\\ 18."},{t:"p",text:"Các ước âm tương ứng là:"},{t:"math",tex:"-1;\\ -2;\\ -3;\\ -6;\\ -9;\\ -18."},{t:"p",text:"Vậy các ước của $-18$ là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\pm1;\\ \\pm2;\\ \\pm3;\\ \\pm6;\\ \\pm9;\\ \\pm18$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không quên các ước âm khi tìm ước trong tập hợp số nguyên."}]}]},{t:"card",kicker:"Phương pháp",title:"Tìm các bội",children:[{t:"p",text:"Muốn tìm các bội của số nguyên $a$, ta nhân $a$ lần lượt với các số nguyên."},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\cdot q,\\quad q\\in\\mathbb{Z}$"}]},{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Liệt kê một số bội của $-4$."},{t:"math",tex:`\\begin{aligned}
(-4)\\cdot(-3)&=12\\\\
(-4)\\cdot(-2)&=8\\\\
(-4)\\cdot(-1)&=4\\\\
(-4)\\cdot0&=0\\\\
(-4)\\cdot1&=-4\\\\
(-4)\\cdot2&=-8
\\end{aligned}`},{t:"p",text:"Một số bội của $-4$ là:"},{t:"math",tex:"\\ldots;-12;-8;-4;0;4;8;12;\\ldots"},{t:"subtitle",text:"Ví dụ 2"},{t:"p",text:"Tìm các bội của $-4$ lớn hơn $-10$ và nhỏ hơn $10$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\{-8;-4;0;4;8\\}$"}]}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tìm số nguyên thỏa điều kiện",children:[{t:"p",text:"Tìm tất cả số nguyên $x$ biết $12$ chia hết cho $x$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Vì $12$ chia hết cho $x$ nên $x$ là ước của $12$ và $x\\ne0$."},{t:"p",text:"Các ước dương của $12$ là:"},{t:"math",tex:"1;\\ 2;\\ 3;\\ 4;\\ 6;\\ 12."},{t:"p",text:"Suy ra:"},{t:"box",variant:"formula",children:[{t:"p",text:"$x\\in\\{\\pm1;\\pm2;\\pm3;\\pm4;\\pm6;\\pm12\\}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi tìm số chia của một số nguyên, phải loại $0$ vì không thực hiện được phép chia cho $0$."}]}]},{t:"card",kicker:"Dạng 2",title:"Tìm số nguyên có điều kiện",children:[{t:"p",text:"Tìm số nguyên $x$ biết $x+1$ là ước của $4$."},{t:"subtitle",text:"Giải"},{t:"p",text:"Các ước của $4$ là:"},{t:"math",tex:"-4;-2;-1;1;2;4."},{t:"p",text:"Vì $x+1$ là ước của $4$ nên:"},{t:"math",tex:"x+1\\in\\{-4;-2;-1;1;2;4\\}."},{t:"p",text:"Suy ra:"},{t:"math",tex:"x\\in\\{-5;-3;-2;0;1;3\\}."},{t:"box",variant:"highlight",children:[{t:"p",text:"Bước 1: Liệt kê các ước của số đã cho."},{t:"p",text:"Bước 2: Từ từng giá trị của $x+1$, tìm giá trị tương ứng của $x$."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Phép chia hết",children:[{t:"p",text:"Cùng dấu cho thương dương, khác dấu cho thương âm."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-36):(-9)=4$"}]}]},{t:"tip",title:"Ước của số nguyên",children:[{t:"p",text:"Các ước của số nguyên khác $0$ gồm các ước dương và các số đối tương ứng."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\pm1;\\ \\pm2;\\ \\pm4$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các ước của số $4$."}]}]},{t:"tip",title:"Chú ý quan trọng",children:[{t:"p",text:"Không được chia cho $0$; không bỏ sót ước âm."},{t:"box",variant:"gray",children:[{t:"p",text:"$0:a=0\\quad(a\\ne0)$"}]}]}]},{t:"note",items:[{label:"Phép chia hết",text:"Với $b\\ne0$, nếu $a=b\\cdot q$ và $q\\in\\mathbb{Z}$ thì $a:b=q$."},{label:"Ước và bội",text:"Nếu $a$ chia hết cho $b$ thì $a$ là bội của $b$, còn $b$ là ước của $a$."},{label:"Tránh nhầm",text:"Ước của số nguyên khác $0$ gồm cả số dương và số âm; số $0$ không là ước của bất kì số nguyên nào."}]}]}],texHash:"6c6a01d9b57a160a943e183252bb2c6bf9a21c7b",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Ui={schema:Ei,kind:Qi,updatedAt:Oi,updatedBy:Ki,data:Zi},Ri=3,Xi="lesson",Wi="2026-10-30T20:28:10+07:00",Yi="tmath-admin",Ji={id:"t6-c3-on-tap",kind:"review",chapterId:"chuong-3",number:17.5,title:"Ôn tập Chương III",kicker:"Toán 6 · Chương III · Kiến thức cần nhớ",chips:["Tập hợp số nguyên","Cộng và trừ","Quy tắc dấu ngoặc","Nhân và chia","Bài tập luyện tập"],source:"Chương 3/T6-C3-ÔT.tex",parts:[{title:"Tập hợp các số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Tập hợp số nguyên",children:[{t:"p",text:"Tập hợp các số nguyên được kí hiệu là $\\mathbb{Z}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathbb{Z}=\\{\\ldots;-2;-1;0;1;2;\\ldots\\}$"}]},{t:"list",items:[[{t:"p",text:"Số nguyên âm: $-1;-2;-3;\\ldots$"}],[{t:"p",text:"Số nguyên dương: $1;2;3;\\ldots$"}],[{t:"p",text:"Số $0$ không âm, không dương."}],[{t:"p",text:"Mọi số tự nhiên đều là số nguyên."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\mathbb{N}\\subset\\mathbb{Z}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`-8\\in\\mathbb{Z};\\quad
-8\\notin\\mathbb{N};\\quad
0\\in\\mathbb{Z}.`}]},{t:"card",kicker:"Quy tắc",title:"Trục số và so sánh",children:[{t:"p",text:"Trên trục số nằm ngang, số ở bên trái nhỏ hơn số ở bên phải."},{t:"figure",id:"t6-c3-on-tap-h1"},{t:"list",items:[[{t:"p",text:"Mọi số nguyên âm nhỏ hơn $0$."}],[{t:"p",text:"Mọi số nguyên dương lớn hơn $0$."}],[{t:"p",text:"Mọi số nguyên âm nhỏ hơn mọi số nguyên dương."}],[{t:"p",text:"Trong hai số nguyên âm, số nằm bên trái trên trục số là số nhỏ hơn."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: $-7<-3<0<2<5$."},{t:"p",text:"Điểm $A$ biểu diễn $-3$; điểm $B$ biểu diễn $2$."}]}]}]}]},{title:"Phép cộng và phép trừ số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Phép cộng số nguyên",children:[{t:"subtitle",text:"Cộng hai số cùng dấu"},{t:"p",text:"Cộng hai phần số tự nhiên rồi giữ dấu chung."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-a)+(-b)=-(a+b)$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Với $a,b$ là các số tự nhiên khác $0$."}]},{t:"p",text:"Ví dụ:"},{t:"math",tex:"(-12)+(-7)=-19."},{t:"subtitle",text:"Cộng hai số khác dấu"},{t:"p",text:"Lấy phần số tự nhiên lớn trừ phần nhỏ, đặt dấu của số có phần số tự nhiên lớn hơn."},{t:"p",text:"Ví dụ:"},{t:"math",tex:"(-15)+9=-6."},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai số đối nhau có tổng bằng $0$."},{t:"p",text:"$a+(-a)=0$."}]}]},{t:"card",kicker:"Quy tắc",title:"Phép trừ và tính chất",children:[{t:"subtitle",text:"Phép trừ số nguyên"},{t:"p",text:"Muốn trừ số nguyên $b$ cho số nguyên $a$, ta cộng $a$ với số đối của $b$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-b=a+(-b)$"}]},{t:"p",text:"Ví dụ:"},{t:"math",tex:"8-(-5)=8+5=13."},{t:"subtitle",text:"Tính chất phép cộng"},{t:"props",items:[{sym:"Giao hoán",text:"$a+b=b+a$"},{sym:"Kết hợp",text:"$(a+b)+c=a+(b+c)$"},{sym:"Cộng với 0",text:"$a+0=a$"},{sym:"Số đối",text:"$a+(-a)=0$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi tính tổng nhiều số, nên ghép các số đối nhau hoặc các số có tổng tròn chục, tròn trăm."}]}]}]}]},{title:"Quy tắc dấu ngoặc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Dấu cộng trước ngoặc",children:[{t:"p",text:"Khi bỏ dấu ngoặc có dấu cộng đứng trước, ta \\textbf{giữ nguyên dấu} tất cả các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a+(b-c)=a+b-c$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
15+(8-3)&=15+8-3\\\\
&=20.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Đặt dấu ngoặc có dấu cộng đứng trước cũng giữ nguyên dấu các số hạng được nhóm."}]}]},{t:"card",kicker:"Quy tắc",title:"Dấu trừ trước ngoặc",children:[{t:"p",text:"Khi bỏ dấu ngoặc có dấu trừ đứng trước, ta \\textbf{đổi dấu tất cả} các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-(b-c)=a-b+c$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
20-(8-5)&=20-8+5\\\\
&=17.
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Đặt dấu ngoặc có dấu trừ đứng trước cũng phải đổi dấu tất cả các số hạng được nhóm."}]}]}]}]},{title:"Phép nhân số nguyên",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Dấu của tích",children:[{t:"p",text:"Với hai thừa số khác $0$:"},{t:"table",rows:[[{text:"Thừa số 1"},{text:"Thừa số 2"},{text:"Tích"}],[{text:"$+$"},{text:"$+$"},{text:"$+$"}],[{text:"$-$"},{text:"$-$"},{text:"$+$"}],[{text:"$+$"},{text:"$-$"},{text:"$-$"}],[{text:"$-$"},{text:"$+$"},{text:"$-$"}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-6)\\cdot(-4)&=24\\\\
(-7)\\cdot5&=-35
\\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"Tích có số chẵn thừa số âm thì dương; số lẻ thừa số âm thì âm, nếu mọi thừa số khác $0$."}]}]},{t:"card",kicker:"Tính chất",title:"Phép nhân số nguyên",children:[{t:"props",items:[{sym:"Giao hoán",text:"$ab=ba$"},{sym:"Kết hợp",text:"$(ab)c=a(bc)$"},{sym:"Nhân với 1",text:"$a\\cdot1=a$"},{sym:"Nhân với 0",text:"$a\\cdot0=0$"}]},{t:"subtitle",text:"Tính chất phân phối"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a(b+c)&=ab+ac\\\\ a(b-c)&=ab-ac \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
&(-8)\\cdot17+(-8)\\cdot3\\\\
&=(-8)(17+3)\\\\
&=(-8)\\cdot20=-160.
\\end{aligned}`}]}]}]},{title:"Phép chia hết, ước và bội",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Phép chia hết",children:[{t:"p",text:"Nếu $a=bq$ với $a,b,q\\in\\mathbb{Z}$ và $b\\ne0$ thì $a$ chia hết cho $b$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a:b=q\\Longleftrightarrow a=bq$"}]},{t:"subtitle",text:"Quy tắc dấu"},{t:"list",items:[[{t:"p",text:"Chia hai số cùng dấu: thương dương."}],[{t:"p",text:"Chia hai số khác dấu: thương âm."}],[{t:"p",text:"Không được chia cho $0$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
(-48):(-6)&=8\\\\
56:(-7)&=-8
\\end{aligned}`}]},{t:"card",kicker:"Định nghĩa",title:"Ước và bội số nguyên",children:[{t:"p",text:"Nếu $a$ chia hết cho $b$ ($b\\ne0$) thì:"},{t:"list",items:[[{t:"p",text:"$b$ là \\textbf{ước} của $a$."}],[{t:"p",text:"$a$ là \\textbf{bội} của $b$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Các ước của $6$ là:"},{t:"math",tex:"\\pm1;\\ \\pm2;\\ \\pm3;\\ \\pm6."},{t:"p",text:"Một số bội của $-3$ là:"},{t:"math",tex:"-9;-6;-3;0;3;6;9."},{t:"box",variant:"highlight",children:[{t:"p",text:"Ước của số nguyên khác $0$ gồm cả ước dương và ước âm."},{t:"p",text:"Số $0$ là bội của mọi số nguyên khác $0$."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Cộng và trừ",children:[{t:"p",text:"Cộng cùng dấu giữ dấu chung. Trừ một số là cộng với số đối."},{t:"box",variant:"gray",children:[{t:"p",text:"$a-b=a+(-b)$"}]}]},{t:"tip",title:"Nhân và chia",children:[{t:"p",text:"Cùng dấu cho kết quả dương, khác dấu cho kết quả âm khi các số khác $0$."},{t:"box",variant:"gray",children:[{t:"p",text:"$(-6)(-5)=30$"}]}]},{t:"tip",title:"Tránh nhầm",children:[{t:"p",text:"Trước ngoặc có dấu trừ phải đổi dấu mọi số hạng trong ngoặc."},{t:"box",variant:"gray",children:[{t:"p",text:"$8-(3-5)=10$"}]}]}]}]}],texHash:"abbcc0492408b7769ebbf7187dcb06b6134f0fc6",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Fi={schema:Ri,kind:Xi,updatedAt:Wi,updatedBy:Yi,data:Ji},tc=3,nc="lesson",ec="2026-10-30T20:28:10+07:00",ic="tmath-admin",cc={id:"t6-c4-b18",kind:"lesson",chapterId:"chuong-4",number:18,title:"Tam giác đều. Hình vuông. Hình lục giác đều",kicker:"Chương IV · Bài 18 · Kiến thức trọng tâm",chips:["Tam giác đều","Hình vuông","Lục giác đều","Nhận dạng","Ghi nhớ"],source:"Chương 4/T6-C4-B18.tex",parts:[{title:"Hình tam giác đều",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Hình tam giác đều",children:[{t:"p",text:"Tam giác đều là tam giác có \\textbf{ba cạnh bằng nhau} và \\textbf{ba góc bằng nhau}."},{t:"figure",id:"t6-c4-b18-h1"},{t:"subtitle",text:"Các yếu tố cơ bản"},{t:"list",items:[[{t:"p",text:"Ba cạnh: $AB=BC=CA$."}],[{t:"p",text:"Ba góc tại $A$, $B$, $C$ bằng nhau."}],[{t:"p",text:"Ba đỉnh: $A$, $B$, $C$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$AB=BC=CA=a$"}]}]},{t:"card",kicker:"Vận dụng",title:"Chu vi và cách vẽ",children:[{t:"subtitle",text:"Chu vi tam giác đều"},{t:"p",text:"Nếu mỗi cạnh dài $a$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$P=3a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tam giác đều có cạnh $5$ cm."},{t:"p",text:"Chu vi là:"},{t:"math",tex:"P=3\\cdot5=15\\text{ (cm)}."},{t:"subtitle",text:"Các bước vẽ bằng thước và compa"},{t:"list",items:[[{t:"p",text:"Vẽ đoạn thẳng $AB$ có độ dài cho trước."}],[{t:"p",text:"Vẽ cung tròn tâm $A$, bán kính $AB$."}],[{t:"p",text:"Vẽ cung tròn tâm $B$, bán kính $BA$, cắt cung trước tại $C$."}],[{t:"p",text:"Nối $CA$, $CB$ được tam giác đều $ABC$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu biết một cạnh thì biết độ dài cả ba cạnh của tam giác đều."}]}]}]}]},{title:"Hình vuông",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Các yếu tố của hình vuông",children:[{t:"p",text:"Hình vuông có \\textbf{bốn cạnh bằng nhau} và \\textbf{bốn góc vuông}."},{t:"figure",id:"t6-c4-b18-h2"},{t:"subtitle",text:"Tính chất"},{t:"list",items:[[{t:"p",text:"$AB=BC=CD=DA$."}],[{t:"p",text:"Bốn góc đều là góc vuông."}],[{t:"p",text:"Hai đường chéo $AC=BD$."}]]}]},{t:"card",kicker:"Công thức",title:"Chu vi và diện tích",children:[{t:"p",text:"Với hình vuông có cạnh $a$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$P=4a$"}]},{t:"box",variant:"formula",children:[{t:"p",text:"$S=a\\cdot a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Một hình vuông có cạnh $6$ cm."},{t:"p",text:"Chu vi:"},{t:"math",tex:"P=4\\cdot6=24\\text{ (cm)}."},{t:"p",text:"Diện tích:"},{t:"math",tex:"S=6\\cdot6=36\\text{ (cm}^2\\text{)}."},{t:"subtitle",text:"Cách vẽ bằng ê ke"},{t:"list",items:[[{t:"p",text:"Vẽ cạnh $AB$."}],[{t:"p",text:"Dựng hai cạnh vuông góc tại $A$, $B$."}],[{t:"p",text:"Lấy $AD=BC=AB$."}],[{t:"p",text:"Nối $C$ với $D$."}]]}]}]}]},{title:"Hình lục giác đều",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Hình lục giác đều",children:[{t:"p",text:"Lục giác đều có \\textbf{sáu cạnh bằng nhau} và \\textbf{sáu góc bằng nhau}."},{t:"figure",id:"t6-c4-b18-h3"},{t:"subtitle",text:"Các yếu tố"},{t:"list",items:[[{t:"p",text:"Sáu đỉnh: $A$, $B$, $C$, $D$, $E$, $F$."}],[{t:"p",text:"Sáu cạnh bằng nhau."}],[{t:"p",text:"Sáu góc bằng nhau."}],[{t:"p",text:"Ba đường chéo chính: $AD$, $BE$, $CF$."}]]}]},{t:"card",kicker:"Tính chất",title:"Đường chéo và chu vi",children:[{t:"p",text:"Ba đường chéo chính bằng nhau và cùng đi qua điểm $O$."},{t:"box",variant:"formula",children:[{t:"p",text:"$AD=BE=CF=2a$"}]},{t:"p",text:"Trong đó $a$ là độ dài một cạnh."},{t:"subtitle",text:"Chu vi"},{t:"box",variant:"formula",children:[{t:"p",text:"$P=6a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Một lục giác đều có cạnh $4$ cm."},{t:"p",text:"Chu vi là:"},{t:"math",tex:"P=6\\cdot4=24\\text{ (cm)}."},{t:"p",text:"Độ dài mỗi đường chéo chính:"},{t:"math",tex:"2\\cdot4=8\\text{ (cm)}."},{t:"box",variant:"highlight",children:[{t:"p",text:"Lục giác đều ghép được từ sáu tam giác đều bằng nhau."}]}]}]}]},{title:"So sánh ba hình",kind:"core",blocks:[{t:"card",kicker:"Tổng hợp",title:"Bảng ghi nhớ đặc điểm",children:[{t:"table",rows:[[{text:"Đặc điểm"},{text:"Tam giác đều"},{text:"Hình vuông"},{text:"Lục giác đều"}],[{text:"Số cạnh"},{text:"$3$"},{text:"$4$"},{text:"$6$"}],[{text:"Số đỉnh"},{text:"$3$"},{text:"$4$"},{text:"$6$"}],[{text:"Các cạnh"},{text:"Bằng nhau"},{text:"Bằng nhau"},{text:"Bằng nhau"}],[{text:"Các góc"},{text:"Bằng nhau"},{text:"Vuông"},{text:"Bằng nhau"}],[{text:"Chu vi"},{text:"$3a$"},{text:"$4a$"},{text:"$6a$"}]]},{t:"subtitle",text:"Nhận dạng nhanh"},{t:"list",items:[[{t:"p",text:"Tam giác đều: ba cạnh bằng nhau."}],[{t:"p",text:"Hình vuông: bốn cạnh bằng nhau và bốn góc vuông."}],[{t:"p",text:"Lục giác đều: sáu cạnh bằng nhau và sáu góc bằng nhau."}]]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tam giác đều",children:[{t:"p",text:"Ba cạnh và ba góc bằng nhau."},{t:"box",variant:"gray",children:[{t:"p",text:"$P=3a$"}]}],n:3},{t:"tip",title:"Hình vuông",children:[{t:"p",text:"Bốn cạnh bằng nhau, bốn góc vuông."},{t:"box",variant:"gray",children:[{t:"p",text:"$P=4a,\\quad S=a^2$"}]}],n:4},{t:"tip",title:"Lục giác đều",children:[{t:"p",text:"Sáu cạnh và sáu góc bằng nhau."},{t:"box",variant:"gray",children:[{t:"p",text:"$P=6a$"}]}],n:6}]},{t:"note",items:[{label:"Tam giác đều",text:"Ba cạnh bằng nhau; có thể dựng bằng thước và compa."},{label:"Hình vuông",text:"Hai đường chéo bằng nhau; tính diện tích bằng cạnh nhân cạnh."},{label:"Lục giác đều",text:"Ba đường chéo chính bằng nhau, mỗi đường chéo dài gấp đôi cạnh."},{label:"Lưu ý",text:"Nhận biết các hình qua quan sát, vẽ và đo đạc; không cần chứng minh tính chất hình học."}]}]}],texHash:"3695021aa09bc83e7668e4a0d840340a88931c07",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},hc={schema:tc,kind:nc,updatedAt:ec,updatedBy:ic,data:cc},ac=3,sc="lesson",oc="2026-10-30T20:28:10+07:00",dc="tmath-admin",lc={id:"t6-c4-b19",kind:"lesson",chapterId:"chuong-4",number:19,title:"Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân",kicker:"Chương IV · Bài 19 · Kiến thức trọng tâm",chips:["Hình chữ nhật","Hình thoi","Hình bình hành","Hình thang cân"],source:"Chương 4/T6-C4-B19.tex",parts:[{title:"Hình chữ nhật",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Đặc điểm hình chữ nhật",children:[{t:"figure",id:"t6-c4-b19-h1"},{t:"subtitle",text:"Các yếu tố cơ bản"},{t:"list",items:[[{t:"p",text:"Hai cặp cạnh đối bằng nhau và song song."}],[{t:"p",text:"Bốn góc đều là góc vuông."}],[{t:"p",text:"Hai đường chéo bằng nhau, cắt nhau tại trung điểm mỗi đường."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{gathered} AB=CD,\\quad AD=BC\\\\ AC=BD \\end{gathered}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Tính chất và cách vẽ",children:[{t:"subtitle",text:"Tính chất đường chéo"},{t:"p",text:"Nếu hai đường chéo cắt nhau tại $O$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$OA=OB=OC=OD$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hình chữ nhật $ABCD$ có $AC=10$ cm, hai đường chéo cắt nhau tại $O$."},{t:"p",text:"Ta có:"},{t:"math",tex:"BD=AC=10\\text{ (cm)}."},{t:"p",text:"Suy ra:"},{t:"math",tex:"OA=OC=10:2=5\\text{ (cm)}."},{t:"subtitle",text:"Cách vẽ bằng thước và ê ke"},{t:"list",items:[[{t:"p",text:"Vẽ đoạn thẳng $AB$."}],[{t:"p",text:"Dựng các đoạn $AD$, $BC$ vuông góc với $AB$, cùng phía và bằng nhau."}],[{t:"p",text:"Nối $C$ với $D$."}]]}]}]}]},{title:"Hình thoi",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Đặc điểm hình thoi",children:[{t:"figure",id:"t6-c4-b19-h2"},{t:"subtitle",text:"Các yếu tố cơ bản"},{t:"list",items:[[{t:"p",text:"Bốn cạnh bằng nhau."}],[{t:"p",text:"Các cạnh đối song song."}],[{t:"p",text:"Các góc đối bằng nhau."}],[{t:"p",text:"Hai đường chéo vuông góc và cắt nhau tại trung điểm mỗi đường."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$AB=BC=CD=DA$"}]}]},{t:"card",kicker:"Vận dụng",title:"Đường chéo và cách vẽ",children:[{t:"subtitle",text:"Tính chất đường chéo"},{t:"p",text:"Với hình thoi $ABCD$, hai đường chéo cắt nhau tại $O$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{gathered} AC\\perp BD\\\\ OA=OC,\\quad OB=OD \\end{gathered}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Cho hình thoi có $AC=12$ cm và $BD=16$ cm."},{t:"p",text:"Ta có:"},{t:"math",tex:"OA=OC=12:2=6\\text{ (cm)}."},{t:"math",tex:"OB=OD=16:2=8\\text{ (cm)}."},{t:"subtitle",text:"Cách vẽ bằng thước và compa"},{t:"list",items:[[{t:"p",text:"Vẽ đoạn thẳng $AC$."}],[{t:"p",text:"Xác định trung điểm $O$ của $AC$."}],[{t:"p",text:"Dựng đường thẳng vuông góc với $AC$ tại $O$."}],[{t:"p",text:"Lấy $B,D$ trên đường thẳng đó sao cho $OB=OD$; nối các đỉnh."}]]}]}]}]},{title:"Hình bình hành",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Đặc điểm hình bình hành",children:[{t:"figure",id:"t6-c4-b19-h3"},{t:"subtitle",text:"Các yếu tố cơ bản"},{t:"list",items:[[{t:"p",text:"Các cạnh đối song song và bằng nhau."}],[{t:"p",text:"Các góc đối bằng nhau."}],[{t:"p",text:"Hai đường chéo cắt nhau tại trung điểm mỗi đường."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{gathered} AB\\parallel CD,\\quad AD\\parallel BC\\\\ AB=CD,\\quad AD=BC \\end{gathered}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Tính chất và cách vẽ",children:[{t:"subtitle",text:"Đường chéo"},{t:"p",text:"Nếu hai đường chéo cắt nhau tại $O$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$OA=OC,\\quad OB=OD$"}]},{t:"subtitle",text:"Chu vi"},{t:"p",text:"Với hai cạnh kề có độ dài $a,b$:"},{t:"box",variant:"formula",children:[{t:"p",text:"$P=2(a+b)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hình bình hành có hai cạnh kề dài $8$ cm và $5$ cm."},{t:"p",text:"Chu vi:"},{t:"math",tex:"P=2(8+5)=26\\text{ (cm)}."},{t:"subtitle",text:"Cách vẽ"},{t:"list",items:[[{t:"p",text:"Vẽ hai cạnh kề $AB$, $AD$."}],[{t:"p",text:"Qua $B$ vẽ đường thẳng song song $AD$."}],[{t:"p",text:"Qua $D$ vẽ đường thẳng song song $AB$; giao điểm là $C$."}]]}]}]}]},{title:"Hình thang cân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Đặc điểm hình thang cân",children:[{t:"figure",id:"t6-c4-b19-h4"},{t:"subtitle",text:"Các yếu tố cơ bản"},{t:"list",items:[[{t:"p",text:"Hai đáy $AB$ và $CD$ song song."}],[{t:"p",text:"Hai cạnh bên $AD$ và $BC$ bằng nhau."}],[{t:"p",text:"Hai góc kề mỗi đáy bằng nhau."}],[{t:"p",text:"Hai đường chéo bằng nhau."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{gathered} AB\\parallel CD,\\quad AD=BC\\\\ AC=BD \\end{gathered}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Cạnh bên và chu vi",children:[{t:"subtitle",text:"Tính chất cạnh bên"},{t:"p",text:"Hai cạnh bên của hình thang cân có độ dài bằng nhau."},{t:"box",variant:"formula",children:[{t:"p",text:"$AD=BC$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hình thang cân $ABCD$ có hai đáy dài $6$ cm và $12$ cm, một cạnh bên dài $5$ cm."},{t:"p",text:"Cạnh bên còn lại dài $5$ cm."},{t:"p",text:"Chu vi là:"},{t:"math",tex:"P=6+12+5+5=28\\text{ (cm)}."},{t:"subtitle",text:"Gấp giấy tạo hình"},{t:"list",items:[[{t:"p",text:"Gấp đôi tờ giấy theo một đường thẳng."}],[{t:"p",text:"Vẽ một nửa hình thang cân ở một bên nếp gấp."}],[{t:"p",text:"Cắt theo nét vẽ rồi mở giấy."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai đáy song song; hai cạnh bên bằng nhau."}]}]}]}]},{title:"So sánh bốn hình",kind:"core",blocks:[{t:"card",kicker:"Tổng hợp",title:"Bảng tính chất cơ bản",children:[{t:"table",rows:[[{text:"Tính chất"},{text:"Chữ nhật"},{text:"Thoi"},{text:"Bình hành"},{text:"Thang cân"}],[{text:"Cạnh đối song song"},{text:"Hai cặp"},{text:"Hai cặp"},{text:"Hai cặp"},{text:"Một cặp đáy"}],[{text:"Cạnh bằng nhau"},{text:"Đối"},{text:"Cả bốn"},{text:"Đối"},{text:"Hai cạnh bên"}],[{text:"Góc"},{text:"Bốn góc vuông"},{text:"Góc đối bằng"},{text:"Góc đối bằng"},{text:"Kề đáy bằng"}],[{text:"Đường chéo bằng"},{text:"Có"},{text:"Không luôn"},{text:"Không luôn"},{text:"Có"}],[{text:"Đường chéo vuông góc"},{text:"Không luôn"},{text:"Có"},{text:"Không luôn"},{text:"Không luôn"}],[{text:"Đường chéo cắt tại trung điểm"},{text:"Có"},{text:"Có"},{text:"Có"},{text:"Không luôn"}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không được kết luận hai đường chéo của hình thoi hoặc hình bình hành luôn bằng nhau."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Hình chữ nhật",children:[{t:"p",text:"Bốn góc vuông; hai đường chéo bằng nhau và cắt nhau tại trung điểm."},{t:"box",variant:"gray",children:[{t:"p",text:"$AC=BD$"}]}],n:1},{t:"tip",title:"Hình thoi",children:[{t:"p",text:"Bốn cạnh bằng nhau; hai đường chéo vuông góc và cắt nhau tại trung điểm."},{t:"box",variant:"gray",children:[{t:"p",text:"$AC\\perp BD$"}]}],n:2},{t:"tip",title:"Hình bình hành, thang cân",children:[{t:"p",text:"Bình hành: hai cặp cạnh đối song song."},{t:"p",text:"Thang cân: hai đáy song song, hai cạnh bên bằng nhau."}],n:3}]},{t:"note",items:[{label:"Hình chữ nhật",text:"Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường."},{label:"Hình thoi",text:"Hai đường chéo vuông góc và cắt nhau tại trung điểm mỗi đường."},{label:"Hình bình hành",text:"Hai cặp cạnh đối song song, bằng nhau; đường chéo cắt nhau tại trung điểm."},{label:"Hình thang cân",text:"Hai đáy song song, hai cạnh bên và hai đường chéo tương ứng bằng nhau."},{label:"Lưu ý",text:"Chỉ nhận biết tính chất qua quan sát, đo đạc và hình vẽ; không yêu cầu chứng minh."}]}]}],texHash:"f8db02891adb56007a511f5739c0fdaf9b41cb19",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},rc={schema:ac,kind:sc,updatedAt:oc,updatedBy:dc,data:lc},gc=3,uc="lesson",$c="2026-10-30T20:28:10+07:00",xc="tmath-admin",mc={id:"t6-c4-b20",kind:"lesson",chapterId:"chuong-4",number:20,title:"Chu vi và diện tích một số tứ giác đã học",kicker:"Chương IV · Bài 20 · Toán 6",chips:["Công thức","Hình minh họa","Hình ghép","Toán thực tế"],source:"Chương 4/T6-C4-B20.tex",parts:[{title:"Hình vuông và hình chữ nhật",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Công thức",title:"Hình vuông",children:[{t:"figure",id:"t6-c4-b20-h1"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} P&=4a\\\\ S&=a\\cdot a \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hình vuông có cạnh $6$ m."},{t:"math",tex:"P=4\\cdot6=24\\text{ (m)}."},{t:"math",tex:"S=6\\cdot6=36\\text{ (m}^2\\text{)}."}]},{t:"card",kicker:"Công thức",title:"Hình chữ nhật",children:[{t:"figure",id:"t6-c4-b20-h2"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} P&=2(a+b)\\\\ S&=a\\cdot b \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hình chữ nhật dài $12$ m, rộng $5$ m."},{t:"math",tex:"P=2(12+5)=34\\text{ (m)}."},{t:"math",tex:"S=12\\cdot5=60\\text{ (m}^2\\text{)}."}]}]}]},{title:"Hình thang và hình bình hành",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Công thức",title:"Hình thang",children:[{t:"figure",id:"t6-c4-b20-h3"},{t:"box",variant:"formula",children:[{t:"p",text:"$S=\\dfrac{(a+b)\\cdot h}{2}$"}]},{t:"list",items:[[{t:"p",text:"$a,b$: độ dài hai đáy."}],[{t:"p",text:"$h$: chiều cao vuông góc với hai đáy."}],[{t:"p",text:"Chu vi bằng tổng bốn cạnh."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hai đáy dài $8$ m, $14$ m; chiều cao $5$ m."},{t:"math",tex:`S=(8+14)\\cdot5:2
=55\\text{ (m}^2\\text{)}.`}]},{t:"card",kicker:"Công thức",title:"Hình bình hành",children:[{t:"figure",id:"t6-c4-b20-h4"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} P&=2(a+b)\\\\ S&=a\\cdot h \\end{aligned}$"}]},{t:"list",items:[[{t:"p",text:"$a,b$: hai cạnh kề."}],[{t:"p",text:"$h$: chiều cao ứng với đáy $a$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Đáy $10$ cm, chiều cao $6$ cm; cạnh bên $7$ cm."},{t:"math",tex:"P=2(10+7)=34\\text{ (cm)}."},{t:"math",tex:"S=10\\cdot6=60\\text{ (cm}^2\\text{)}."}]}]}]},{title:"Hình thoi",kind:"core",blocks:[{t:"card",kicker:"Công thức",title:"Chu vi và diện tích hình thoi",children:[{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Hình minh họa",children:[{t:"figure",id:"t6-c4-b20-h5"}]},{t:"box",variant:"labeled",title:"Công thức",children:[{t:"math",tex:`\\begin{aligned}
P&=4a\\\\[2pt]
S&=\\dfrac{m\\cdot n}{2}
\\end{aligned}`},{t:"p",text:"$a$: độ dài cạnh."},{t:"p",text:"$m,n$: độ dài hai đường chéo."}]}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Một hình thoi có cạnh $5$ cm, hai đường chéo dài $6$ cm và $8$ cm."},{t:"p",text:"Chu vi:"},{t:"math",tex:"P=4\\cdot5=20\\text{ (cm)}."},{t:"p",text:"Diện tích:"},{t:"math",tex:"S=6\\cdot8:2=24\\text{ (cm}^2\\text{)}."},{t:"box",variant:"highlight",children:[{t:"p",text:"Chiều cao của hình bình hành không phải là cạnh bên. Diện tích hình thoi dùng độ dài của \\textbf{cả hai đường chéo}."}]}]}]},{title:"Ví dụ thực tế: Tính diện tích hình ghép",kind:"example",blocks:[{t:"card",kicker:"Ví dụ",title:"Sân trường và bồn hoa",children:[{t:"p",text:"Một sân trường hình chữ nhật dài $20$ m, rộng $12$ m. Ở giữa sân có một bồn hoa hình thoi với hai đường chéo dài $8$ m và $6$ m."},{t:"figure",id:"t6-c4-b20-h6"},{t:"subtitle",text:"Yêu cầu"},{t:"list",items:[[{t:"p",text:"Tính diện tích sân trường."}],[{t:"p",text:"Tính diện tích bồn hoa."}],[{t:"p",text:"Tính diện tích phần sân còn lại."}]]},{t:"subtitle",text:"Lời giải"},{t:"p",text:"Diện tích sân trường là:"},{t:"math",tex:"20\\cdot12=240\\text{ (m}^2\\text{)}."},{t:"p",text:"Diện tích bồn hoa là:"},{t:"math",tex:"8\\cdot6:2=24\\text{ (m}^2\\text{)}."},{t:"p",text:"Diện tích phần sân còn lại là:"},{t:"math",tex:"240-24=216\\text{ (m}^2\\text{)}."},{t:"box",variant:"formula",children:[{t:"p",text:"$S_{\\text{còn lại}}=216\\text{ m}^2$"}]}]}]},{title:"Ví dụ thực tế: Rào vườn và tính tiền",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Bài toán",title:"Làm hàng rào",children:[{t:"p",text:"Một khu vườn hình chữ nhật có chiều dài $30$ m, chiều rộng $12$ m. Người ta làm hàng rào xung quanh khu vườn nhưng chừa một cổng rộng $2$ m. Giá làm hàng rào là $80\\,000$ đồng mỗi mét."},{t:"figure",id:"t6-c4-b20-h7"},{t:"subtitle",text:"Yêu cầu"},{t:"list",items:[[{t:"p",text:"Tính diện tích khu vườn."}],[{t:"p",text:"Tính chiều dài hàng rào cần làm."}],[{t:"p",text:"Tính số tiền làm hàng rào."}]]}]},{t:"card",kicker:"Lời giải",title:"Tính theo từng bước",children:[{t:"subtitle",text:"Bước 1: Diện tích"},{t:"p",text:"Diện tích khu vườn là:"},{t:"math",tex:"30\\cdot12=360\\text{ (m}^2\\text{)}."},{t:"subtitle",text:"Bước 2: Chu vi"},{t:"p",text:"Chu vi khu vườn là:"},{t:"math",tex:"2(30+12)=84\\text{ (m)}."},{t:"subtitle",text:"Bước 3: Chiều dài hàng rào"},{t:"p",text:"Do chừa cổng rộng $2$ m nên chiều dài hàng rào là:"},{t:"math",tex:"84-2=82\\text{ (m)}."},{t:"subtitle",text:"Bước 4: Số tiền"},{t:"p",text:"Số tiền làm hàng rào là:"},{t:"math",tex:`82\\cdot80\\,000
=6\\,560\\,000\\text{ (đồng)}.`},{t:"box",variant:"formula",children:[{t:"p",text:"$6\\,560\\,000\\text{ đồng}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Chừa cổng thì trừ độ rộng cổng khỏi \\textbf{chu vi}, không trừ khỏi diện tích khu vườn."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Chu vi",children:[{t:"p",text:"Chu vi là tổng độ dài các cạnh bao quanh hình."},{t:"box",variant:"gray",children:[{t:"p",text:"$P_{\\text{chữ nhật}}=2(a+b)$"}]}]},{t:"tip",title:"Diện tích",children:[{t:"p",text:"Chọn đúng công thức theo loại hình và dữ kiện đề bài."},{t:"box",variant:"gray",children:[{t:"p",text:"$S_{\\text{bình hành}}=a\\cdot h$"}]}]},{t:"tip",title:"Hình ghép",children:[{t:"p",text:"Chia hình thành các hình đơn giản, rồi cộng hoặc trừ diện tích."},{t:"box",variant:"gray",children:[{t:"p",text:"$S_{\\text{còn lại}}=S_{\\text{lớn}}-S_{\\text{bỏ}}$"}]}]}]},{t:"note",items:[{label:"Đơn vị",text:"Chu vi dùng đơn vị độ dài; diện tích dùng đơn vị vuông. Đổi về cùng đơn vị trước khi tính."},{label:"Hình ghép",text:"Xác định rõ phần cần tìm; cộng các phần không chồng nhau hoặc lấy diện tích hình lớn trừ phần bị bỏ."},{label:"Bài toán tiền",text:"Độ dài hoặc diện tích cần thi công nhân với đơn giá tương ứng."},{label:"Kiểm tra",text:"Chiều cao phải vuông góc với đáy; không nhầm chiều cao với cạnh bên."}]}]}],texHash:"308ecf8a0bb6b07ccdcb9dde8414b9e62275df59",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},bc={schema:gc,kind:uc,updatedAt:$c,updatedBy:xc,data:mc},pc=3,vc="lesson",fc="2026-10-30T20:28:10+07:00",kc="tmath-admin",yc={id:"t6-c5-b21",kind:"lesson",chapterId:"chuong-5",number:21,title:"Hình có trục đối xứng",kicker:"Toán 6 · Chương V · Bài 21",chips:["Khái niệm","Nhận biết trục đối xứng","Các hình phẳng","Ghi nhớ nhanh"],source:"Chương 5/T6-C5-B21.tex",parts:[{title:"Khái niệm trục đối xứng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hình có trục đối xứng",children:[{t:"p",text:"Một hình được gọi là \\textbf{hình có trục đối xứng} nếu có một đường thẳng chia hình thành hai phần mà khi gấp theo đường thẳng đó, hai phần chồng khít lên nhau."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Gấp theo trục}\\Rightarrow \\text{Hai phần chồng khít}$"}]},{t:"figure",id:"t6-c5-b21-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Đường thẳng $d$ được gọi là \\textbf{trục đối xứng} của hình."}]}]},{t:"card",kicker:"Nhận biết",title:"Cách xác định trục đối xứng",children:[{t:"list",items:[[{t:"p",text:"Quan sát hình và dự đoán vị trí trục đối xứng."}],[{t:"p",text:"Tưởng tượng gấp hình theo đường thẳng đã chọn."}],[{t:"p",text:"Nếu hai phần chồng khít thì đường thẳng đó là trục đối xứng."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Đường chéo của hình chữ nhật không phải là trục đối xứng nếu hình chữ nhật đó không phải hình vuông."},{t:"figure",id:"t6-c5-b21-h2"},{t:"box",variant:"highlight",children:[{t:"p",text:"Không phải đường thẳng nào chia hình thành hai phần cũng là trục đối xứng."}]}]}]}]},{title:"Trục đối xứng của các hình phẳng quen thuộc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Hình chữ nhật",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }2\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h3"},{t:"list",items:[[{t:"p",text:"Một trục đi qua trung điểm của hai cạnh dài đối diện."}],[{t:"p",text:"Một trục đi qua trung điểm của hai cạnh ngắn đối diện."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai trục đối xứng vuông góc với nhau và đi qua tâm hình chữ nhật."}]}]},{t:"card",kicker:"Hình học",title:"Hình vuông",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }4\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h4"},{t:"list",items:[[{t:"p",text:"Hai trục đi qua trung điểm của các cặp cạnh đối diện."}],[{t:"p",text:"Hai trục là các đường thẳng chứa hai đường chéo."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình vuông có nhiều hơn hình chữ nhật không phải hình vuông $2$ trục đối xứng."}]}]},{t:"card",kicker:"Hình học",title:"Tam giác đều",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }3\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h5"},{t:"box",variant:"highlight",children:[{t:"p",text:"Mỗi trục đi qua một đỉnh và trung điểm của cạnh đối diện."}]}]},{t:"card",kicker:"Hình học",title:"Lục giác đều",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }6\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h6"},{t:"list",items:[[{t:"p",text:"Ba trục đi qua các cặp đỉnh đối diện."}],[{t:"p",text:"Ba trục đi qua trung điểm các cặp cạnh đối diện."}]]}]}]}]},{title:"Trục đối xứng của một số hình khác",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Hình thoi",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }2\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h7"},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai trục đối xứng là các đường thẳng chứa hai đường chéo của hình thoi."}]}]},{t:"card",kicker:"Hình học",title:"Hình thang cân",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }1\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h8"},{t:"box",variant:"highlight",children:[{t:"p",text:"Trục đối xứng đi qua trung điểm của hai đáy và vuông góc với hai đáy."}]}]},{t:"card",kicker:"Hình học",title:"Hình bình hành",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }0\\text{ trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h9"},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình bình hành thông thường không có trục đối xứng."},{t:"p",text:"Hình chữ nhật, hình thoi và hình vuông là những trường hợp đặc biệt có trục đối xứng."}]}]},{t:"card",kicker:"Hình học",title:"Hình tròn",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có vô số trục đối xứng}$"}]},{t:"figure",id:"t6-c5-b21-h10"},{t:"box",variant:"highlight",children:[{t:"p",text:"Mọi đường thẳng đi qua tâm hình tròn đều là trục đối xứng."}]}]}]}]},{title:"Trục đối xứng của đoạn thẳng và hình trong thực tế",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Đoạn thẳng",children:[{t:"p",text:"Một trục đối xứng của đoạn thẳng là đường thẳng đi qua trung điểm và vuông góc với đoạn thẳng đó."},{t:"figure",id:"t6-c5-b21-h11"},{t:"box",variant:"highlight",children:[{t:"p",text:"Đường thẳng $d$ chia đoạn thẳng $AB$ thành hai phần bằng nhau tại trung điểm $M$."}]}]},{t:"card",kicker:"Thực tế",title:"Đối xứng quanh ta",children:[{t:"p",text:"Tính đối xứng có thể gặp trong tự nhiên, nghệ thuật và kiến trúc."},{t:"list",items:[[{t:"p",text:"Hình ảnh con bướm với hai cánh cân đối."}],[{t:"p",text:"Chiếc lá có hai nửa cân đối qua gân chính."}],[{t:"p",text:"Một số bông hoa có các cánh phân bố đều."}],[{t:"p",text:"Họa tiết trang trí, cửa sổ hoặc công trình kiến trúc có bố cục cân đối."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Cần quan sát hình cụ thể để xác định trục đối xứng; không phải mọi chiếc lá, bông hoa hay đồ vật đều đối xứng hoàn toàn."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Hai trục đối xứng",children:[{t:"p",text:"Hình chữ nhật và hình thoi không phải hình vuông đều có $2$ trục."},{t:"box",variant:"gray",children:[{t:"p",text:"$2\\text{ trục}$"}]}],n:2},{t:"tip",title:"Bốn trục đối xứng",children:[{t:"p",text:"Hình vuông có hai trục qua trung điểm các cạnh đối diện và hai trục qua các đỉnh đối diện."},{t:"box",variant:"gray",children:[{t:"p",text:"$4\\text{ trục}$"}]}],n:4},{t:"tip",title:"Cách kiểm tra",children:[{t:"p",text:"Tưởng tượng gấp hình theo đường thẳng đang xét."},{t:"p",text:"Hai phần chồng khít thì đó là trục đối xứng."}]}]},{t:"note",items:[{label:"Nhớ số trục",text:"Hình thang cân: $1$; hình chữ nhật: $2$; hình thoi: $2$; tam giác đều: $3$; hình vuông: $4$; lục giác đều: $6$; hình tròn: vô số."},{label:"Chú ý",text:"Hình bình hành thông thường không có trục đối xứng. Không nhầm tính đối xứng của hình bình hành với tính đối xứng của hình chữ nhật và hình thoi."},{label:"Phương pháp",text:"Quan sát, dự đoán trục, tưởng tượng gấp hình và kiểm tra hai phần có chồng khít hay không."}]}]}],texHash:"bc6ff362ef9ecbf7f369ad1e7f65b197f881845d",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},Cc={schema:pc,kind:vc,updatedAt:fc,updatedBy:kc,data:yc},wc=3,Tc="lesson",Ic="2026-10-30T20:28:10+07:00",Mc="tmath-admin",Nc={id:"t6-c5-b22",kind:"lesson",chapterId:"chuong-5",number:22,title:"Hình có tâm đối xứng",kicker:"Toán 6 · Chương V · Bài 22",chips:["Khái niệm","Nhận biết tâm đối xứng","Các hình phẳng","Ghi nhớ nhanh"],source:"Chương 5/T6-C5-B22.tex",parts:[{title:"Khái niệm tâm đối xứng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hình có tâm đối xứng",children:[{t:"p",text:"Một hình được gọi là \\textbf{hình có tâm đối xứng} nếu khi quay hình đó nửa vòng quanh một điểm $O$, ta được hình chồng khít với chính nó."},{t:"p",text:"Điểm $O$ được gọi là \\textbf{tâm đối xứng} của hình."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Quay nửa vòng quanh }O \\Rightarrow\\text{ chồng khít}$"}]},{t:"figure",id:"t6-c5-b22-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình bình hành $ABCD$ có tâm đối xứng là điểm $O$, giao điểm của hai đường chéo."}]}]},{t:"card",kicker:"Phương pháp",title:"Cách nhận biết tâm đối xứng",children:[{t:"p",text:"Để nhận biết một hình có tâm đối xứng hay không, ta thực hiện:"},{t:"list",items:[[{t:"p",text:"Bước 1: Quan sát hình và dự đoán một điểm $O$ có thể là tâm đối xứng."}],[{t:"p",text:"Bước 2: Tưởng tượng quay hình nửa vòng quanh điểm $O$."}],[{t:"p",text:"Bước 3: Kiểm tra hình sau khi quay có chồng khít với hình ban đầu hay không."}]]},{t:"subtitle",text:"Ví dụ"},{t:"list",items:[[{t:"p",text:"Hình chữ nhật có tâm đối xứng tại giao điểm hai đường chéo."}],[{t:"p",text:"Hình tròn có tâm đối xứng chính là tâm của hình tròn."}],[{t:"p",text:"Tam giác đều không có tâm đối xứng."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Một điểm chỉ là tâm đối xứng khi \\textbf{toàn bộ hình} chồng khít với chính nó sau khi quay nửa vòng quanh điểm ấy."}]}]}]}]},{title:"Tâm đối xứng của đoạn thẳng và hình tròn",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Đoạn thẳng",children:[{t:"p",text:"\\textbf{Trung điểm} của một đoạn thẳng là tâm đối xứng của đoạn thẳng đó."},{t:"figure",id:"t6-c5-b22-h2"},{t:"box",variant:"formula",children:[{t:"p",text:"$OA=OB$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu $O$ là trung điểm của đoạn thẳng $AB$ thì $O$ là tâm đối xứng của đoạn thẳng $AB$."}]}]},{t:"card",kicker:"Hình học",title:"Hình tròn",children:[{t:"p",text:"\\textbf{Tâm hình tròn} chính là tâm đối xứng của hình tròn đó."},{t:"figure",id:"t6-c5-b22-h3"},{t:"box",variant:"formula",children:[{t:"p",text:"$O\\text{ là tâm đối xứng}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình tròn có một tâm đối xứng là điểm chính giữa hình tròn."}]}]}]}]},{title:"Tâm đối xứng của một số tứ giác",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Hình bình hành",children:[{t:"figure",id:"t6-c5-b22-h4"},{t:"box",variant:"highlight",children:[{t:"p",text:"Giao điểm của hai đường chéo là \\textbf{tâm đối xứng} của hình bình hành."}]}]},{t:"card",kicker:"Hình học",title:"Hình chữ nhật",children:[{t:"figure",id:"t6-c5-b22-h5"},{t:"box",variant:"highlight",children:[{t:"p",text:"Giao điểm của hai đường chéo là \\textbf{tâm đối xứng} của hình chữ nhật."}]}]},{t:"card",kicker:"Hình học",title:"Hình thoi",children:[{t:"figure",id:"t6-c5-b22-h6"},{t:"box",variant:"highlight",children:[{t:"p",text:"Giao điểm của hai đường chéo là \\textbf{tâm đối xứng} của hình thoi."}]}]},{t:"card",kicker:"Hình học",title:"Hình vuông",children:[{t:"figure",id:"t6-c5-b22-h7"},{t:"box",variant:"highlight",children:[{t:"p",text:"Giao điểm của hai đường chéo là \\textbf{tâm đối xứng} của hình vuông."}]}]}]}]},{title:"Lục giác đều và các hình không có tâm đối xứng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Hình học",title:"Lục giác đều",children:[{t:"p",text:"Lục giác đều có tâm đối xứng tại giao điểm của các đường chéo chính."},{t:"figure",id:"t6-c5-b22-h8"},{t:"box",variant:"highlight",children:[{t:"p",text:"Ba đường chéo nối các cặp đỉnh đối diện của lục giác đều cùng đi qua tâm đối xứng $O$."}]}]},{t:"card",kicker:"Nhận biết",title:"Hình không có tâm",children:[{t:"subtitle",text:"Tam giác đều"},{t:"figure",id:"t6-c5-b22-h9"},{t:"subtitle",text:"Hình thang cân"},{t:"figure",id:"t6-c5-b22-h10"},{t:"box",variant:"highlight",children:[{t:"p",text:"\\textbf{Tam giác đều và hình thang cân} không có tâm đối xứng vì không chồng khít với chính nó khi quay nửa vòng quanh một điểm."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Các hình có tâm",children:[{t:"p",text:"Đoạn thẳng, hình tròn, hình bình hành, hình chữ nhật, hình thoi, hình vuông và lục giác đều."}]},{t:"tip",title:"Các hình không có tâm",children:[{t:"p",text:"Tam giác đều và hình thang cân không có tâm đối xứng."}]},{t:"tip",title:"Cách nhận biết",children:[{t:"p",text:"Tưởng tượng quay hình nửa vòng quanh điểm đang xét. Hình chồng khít thì điểm đó là tâm đối xứng."}]}]},{t:"note",items:[{label:"Vị trí tâm",text:"Đoạn thẳng: trung điểm; hình tròn: tâm hình tròn; các hình bình hành, chữ nhật, thoi, vuông: giao điểm hai đường chéo; lục giác đều: giao điểm các đường chéo chính."},{label:"Phân biệt",text:"Hình bình hành thông thường có tâm đối xứng nhưng không có trục đối xứng. Hình chữ nhật, hình thoi, hình vuông và hình tròn có cả tâm và trục đối xứng."},{label:"Trong thực tế",text:"Một số chữ in hoa như H, N, O, X (tùy kiểu chữ) và họa tiết cân đối có thể có tâm đối xứng. Cần quan sát hình cụ thể để kết luận."}]}]}],texHash:"5aca8a061ca2510a29b781a19a3fbf7fd5d12536",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-10-30T20:28:10+07:00"},zc={schema:wc,kind:Tc,updatedAt:Ic,updatedBy:Mc,data:Nc},Bc=3,Ac="lesson",Dc="2026-11-02T21:46:09+07:00",Hc="tmath-admin",jc={id:"t6-c5-on-tap",kind:"review",chapterId:"chuong-5",number:22.5,title:"Ôn tập Chương V",kicker:"Chương V · Tính đối xứng của hình phẳng trong tự nhiên",chips:["Trục đối xứng","Tâm đối xứng","Nhận biết hình","Bài tập luyện tập"],source:"Chương 5/T6-C5-ÔT.tex",parts:[{title:"Hình có trục đối xứng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Hình có trục đối xứng",children:[{t:"p",text:"Một hình được gọi là \\textbf{hình có trục đối xứng} nếu có một đường thẳng chia hình thành hai phần mà khi gấp hình theo đường thẳng đó, hai phần chồng khít lên nhau."},{t:"p",text:"Đường thẳng đó gọi là \\textbf{trục đối xứng} của hình."},{t:"figure",id:"t6-c5-on-tap-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Đường thẳng $d$ là trục đối xứng của hình thang cân."}]},{t:"box",variant:"hint",children:[{t:"p",text:"Cách nhận biết: Quan sát hình hoặc tưởng tượng gấp hình theo một đường thẳng."}]}]},{t:"card",kicker:"Ghi nhớ",title:"Trục đối xứng của các hình",children:[{t:"props",items:[{sym:"1 trục",text:"Hình thang cân."},{sym:"2 trục",text:"Hình chữ nhật không phải hình vuông; hình thoi không phải hình vuông."},{sym:"3 trục",text:"Tam giác đều."},{sym:"4 trục",text:"Hình vuông."},{sym:"6 trục",text:"Lục giác đều."},{sym:"Vô số trục",text:"Hình tròn."},{sym:"Không có",text:"Hình bình hành thông thường, không phải hình chữ nhật hay hình thoi."}]},{t:"sep"},{t:"subtitle",text:"Đối với đoạn thẳng"},{t:"p",text:"Đường thẳng đi qua trung điểm và vuông góc với đoạn thẳng là một trục đối xứng của đoạn thẳng đó."},{t:"figure",id:"t6-c5-on-tap-h2"}]}]}]},{title:"Hình có tâm đối xứng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Hình có tâm đối xứng",children:[{t:"p",text:"Một hình được gọi là \\textbf{hình có tâm đối xứng} nếu khi quay hình một nửa vòng quanh một điểm, hình chồng khít với chính nó."},{t:"p",text:"Điểm đó gọi là \\textbf{tâm đối xứng} của hình."},{t:"box",variant:"formula",children:[{t:"p",text:"$180^\\circ=\\text{nửa vòng}$"}]},{t:"figure",id:"t6-c5-on-tap-h3"},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình bình hành có tâm đối xứng là giao điểm $O$ của hai đường chéo."}]}]},{t:"card",kicker:"Ghi nhớ",title:"Tâm đối xứng của các hình",children:[{t:"subtitle",text:"Những hình có tâm đối xứng"},{t:"list",items:[[{t:"p",text:"Đoạn thẳng."}],[{t:"p",text:"Hình tròn."}],[{t:"p",text:"Hình bình hành."}],[{t:"p",text:"Hình chữ nhật."}],[{t:"p",text:"Hình thoi."}],[{t:"p",text:"Hình vuông."}],[{t:"p",text:"Lục giác đều."}]]},{t:"sep"},{t:"subtitle",text:"Vị trí tâm đối xứng"},{t:"props",items:[{sym:"Đoạn thẳng",text:"Trung điểm của đoạn thẳng."},{sym:"Hình tròn",text:"Tâm của hình tròn."},{sym:"Các tứ giác",text:"Giao điểm hai đường chéo của hình bình hành, hình chữ nhật, hình thoi, hình vuông."},{sym:"Lục giác đều",text:"Giao điểm các đường chéo nối hai đỉnh đối diện."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Tam giác đều và hình thang cân không có tâm đối xứng."}]}]}]}]},{title:"Phân biệt và ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Trục đối xứng",children:[{t:"box",variant:"hint",children:[{t:"p",text:"Tưởng tượng gấp hình."}]},{t:"p",text:"Hai phần của hình chồng khít lên nhau khi gấp theo một đường thẳng."},{t:"box",variant:"gray",children:[{t:"p",text:"$\\text{Gấp hình}$"}]}],n:1},{t:"tip",title:"Tâm đối xứng",children:[{t:"box",variant:"hint",children:[{t:"p",text:"Tưởng tượng quay hình."}]},{t:"p",text:"Hình chồng khít với chính nó khi quay nửa vòng quanh một điểm."},{t:"box",variant:"gray",children:[{t:"p",text:"$180^\\circ$"}]}],n:2},{t:"tip",title:"Chú ý",children:[{t:"p",text:"Một hình có thể:"},{t:"list",items:[[{t:"p",text:"Có cả trục và tâm đối xứng."}],[{t:"p",text:"Chỉ có một loại đối xứng."}],[{t:"p",text:"Không có loại đối xứng nào."}]]}]}]},{t:"note",items:[{label:"Cả hai loại",text:"Hình chữ nhật, hình thoi, hình vuông, lục giác đều và hình tròn đều có trục đối xứng và tâm đối xứng."},{label:"Chỉ có trục",text:"Tam giác đều và hình thang cân có trục đối xứng nhưng không có tâm đối xứng."},{label:"Chỉ có tâm",text:"Hình bình hành thông thường có tâm đối xứng nhưng không có trục đối xứng."},{label:"Quan sát thực tế",text:"Tính đối xứng của chữ cái, biển báo, đồ vật và họa tiết được xét theo hình dạng cụ thể nhìn thấy."}]}]}],texHash:"ab6a1eaeafa93bf552ca0e604aa4ac33d3f61380",version:1,status:"published",objectives:"",expansion:[],expansionEnabled:!0,updatedAt:"2026-11-02T21:46:08+07:00"},Sc={schema:Bc,kind:Ac,updatedAt:Dc,updatedBy:Hc,data:jc},Lc=3,_c="lesson",Vc="2026-11-29T17:04:24+07:00",Pc="tmath-admin",Gc={id:"t6-c6-b23",kind:"lesson",chapterId:"chuong-6",number:23,title:"Mở rộng phân số. Phân số bằng nhau",kicker:"Toán 6 · Chương VI · Bài 23",chips:["Khái niệm phân số","Phân số bằng nhau","Tính chất cơ bản","Rút gọn","Vận dụng"],source:"content-sources/chuong-6/T6-C6-B23.tex",parts:[{title:"Mở rộng khái niệm phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Phân số",children:[{t:"p",text:"Với $a,b\\in\\mathbb{Z}$ và $b\\ne 0$, ta gọi $\\dfrac{a}{b}$ là một phân số."},{t:"figure",id:"t6-c6-b23-h1"},{t:"list",items:[[{t:"p",text:"$a$ là tử số, $b$ là mẫu số."}],[{t:"p",text:"Tử và mẫu có thể là số nguyên âm."}],[{t:"p",text:"Mẫu số luôn khác $0$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: $\\dfrac{-3}{5}$; $\\dfrac{2}{-7}$; $\\dfrac{-4}{-9}$; $\\dfrac{0}{3}$ đều là phân số."}]}]},{t:"card",kicker:"Biểu diễn",title:"Ý nghĩa của phân số",children:[{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}=a:b\\quad (b\\ne0)$"}]},{t:"p",text:"Mọi số nguyên đều viết được dưới dạng phân số có mẫu bằng $1$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=\\dfrac{a}{1}\\quad (a\\in\\mathbb{Z})$"}]},{t:"subtitle",text:"Minh họa trực quan"},{t:"figure",id:"t6-c6-b23-h2"},{t:"p",text:"Chia hình thành $5$ phần bằng nhau, tô màu $3$ phần."},{t:"box",variant:"highlight",children:[{t:"p",text:"Phần tô màu biểu thị phân số $\\dfrac{3}{5}$."}]}]}]}]},{title:"Hai phân số bằng nhau",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Điều kiện bằng nhau",children:[{t:"p",text:"Cho $a,b,c,d\\in\\mathbb{Z}$ với $b,d\\ne0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}=\\dfrac{c}{d} \\Longleftrightarrow a\\cdot d=b\\cdot c$"}]},{t:"figure",id:"t6-c6-b23-h3"},{t:"p",text:"\\textbf{Mẹo nhớ:} Nhân chéo, so sánh hai tích."}]},{t:"card",kicker:"Ví dụ",title:"Kiểm tra và tìm số",children:[{t:"subtitle",text:"Kiểm tra hai phân số"},{t:"p",text:"Hai phân số $\\dfrac{-2}{3}$ và $\\dfrac{4}{-6}$ bằng nhau vì:"},{t:"math",tex:"(-2)\\cdot(-6)=3\\cdot4=12."},{t:"p",text:"Hai phân số $\\dfrac{2}{5}$ và $\\dfrac{3}{7}$ không bằng nhau vì:"},{t:"math",tex:"2\\cdot7=14\\ne15=5\\cdot3."},{t:"sep"},{t:"subtitle",text:"Tìm số nguyên chưa biết"},{t:"p",text:"Tìm $x\\in\\mathbb{Z}$ biết:"},{t:"math",tex:"\\dfrac{x}{6}=\\dfrac{-2}{3}."},{t:"p",text:"Theo quy tắc nhân chéo:"},{t:"math",tex:`\\begin{aligned}
    x\\cdot3&=6\\cdot(-2)\\\\
    x&=(-12):3\\\\
    x&=-4.
  \\end{aligned}`}]}]},{t:"note",items:[{label:"Điều kiện",text:"Mẫu số phải khác $0$. Tử số có thể bằng $0$."},{label:"Ghi nhớ",text:"Hai phân số bằng nhau không nhất thiết có cùng tử số hoặc cùng mẫu số."}]}]},{title:"Tính chất cơ bản của phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất 1",title:"Nhân cả tử và mẫu",children:[{t:"p",text:"Nếu nhân cả tử và mẫu của một phân số với cùng một số nguyên khác $0$ thì được một phân số bằng phân số đã cho."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b} =\\dfrac{a\\cdot m}{b\\cdot m}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $b\\ne0$; $m\\in\\mathbb{Z}$, $m\\ne0$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: $\\dfrac{-2}{3} =\\dfrac{(-2)\\cdot4}{3\\cdot4} =\\dfrac{-8}{12}$."}]}]},{t:"card",kicker:"Tính chất 2",title:"Chia cả tử và mẫu",children:[{t:"p",text:"Nếu chia cả tử và mẫu của một phân số cho cùng một ước chung của chúng thì được một phân số bằng phân số đã cho."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b} =\\dfrac{a:n}{b:n}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $b\\ne0$; $n\\in\\text{ƯC}(a,b)$, $n\\ne0$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: $\\dfrac{-12}{18} =\\dfrac{(-12):6}{18:6} =\\dfrac{-2}{3}$."}]}]},{t:"card",kicker:"Quy tắc",title:"Đưa về mẫu dương",children:[{t:"p",text:"Khi mẫu số âm, nhân cả tử và mẫu với $-1$ để được phân số có mẫu dương."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{-b} =\\dfrac{-a}{b}\\quad (b>0)$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\dfrac{5}{-7}=\\dfrac{-5}{7};
    \\qquad
    \\dfrac{-3}{-8}=\\dfrac{3}{8}.`},{t:"subtitle",text:"Quy tắc dấu"},{t:"p",text:"Với $a,b$ là các số nguyên dương:"},{t:"table",rows:[[{text:"Phân số"},{text:"Kết quả"}],[{text:"$\\dfrac{-a}{b}$"},{text:"$-\\dfrac{a}{b}$"}],[{text:"$\\dfrac{a}{-b}$"},{text:"$-\\dfrac{a}{b}$"}],[{text:"$\\dfrac{-a}{-b}$"},{text:"$\\dfrac{a}{b}$"}]]}]},{t:"card",kicker:"Quy tắc",title:"Rút gọn phân số",children:[{t:"p",text:"Rút gọn phân số bằng cách chia cả tử và mẫu cho cùng một ước chung có giá trị tuyệt đối lớn hơn $1$."},{t:"subtitle",text:"Phân số tối giản"},{t:"p",text:"Phân số $\\dfrac{a}{b}$ là tối giản nếu tử và mẫu không có ước chung nào khác $1$ và $-1$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{ƯCLN}(|a|,|b|)=1$"}]},{t:"subtitle",text:"Các bước thực hiện"},{t:"list",items:[[{t:"p",text:"Đưa phân số về mẫu dương."}],[{t:"p",text:"Tìm $d=\\text{ƯCLN}(|a|,|b|)$."}],[{t:"p",text:"Chia cả tử và mẫu cho $d$."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: Rút gọn $\\dfrac{-24}{36}$."},{t:"p",text:"Vì $\\text{ƯCLN}(24,36)=12$ nên"},{t:"p",text:"$\\dfrac{-24}{36} =\\dfrac{(-24):12}{36:12} =\\dfrac{-2}{3}$."}]}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:3,children:[{t:"card",kicker:"Dạng 1",title:"Đổi đơn vị",children:[{t:"p",text:"Viết $35$ cm dưới dạng phân số của mét."},{t:"p",text:"Vì $1$ m bằng $100$ cm nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{35}{100} =\\dfrac{7}{20}\\text{ m}$"}]}]},{t:"card",kicker:"Dạng 2",title:"Phần tổng thể",children:[{t:"p",text:"Một lớp có $40$ học sinh, trong đó có $15$ học sinh nữ."},{t:"p",text:"Phân số biểu thị phần học sinh nữ của lớp là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{15}{40} =\\dfrac{3}{8}$"}]}]},{t:"card",kicker:"Dạng 3",title:"Chia đều",children:[{t:"p",text:"Chia đều $3$ chiếc bánh như nhau cho $4$ bạn."},{t:"p",text:"Phần bánh mỗi bạn nhận được là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$3:4=\\dfrac{3}{4}$"}]},{t:"p",text:"Mỗi bạn nhận được $\\dfrac{3}{4}$ chiếc bánh."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Mẫu khác không",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\dfrac{a}{b},\\quad b\\ne0$"}]},{t:"p",text:"$\\dfrac{0}{5}=0$ nhưng $\\dfrac{5}{0}$ không phải là phân số."}]},{t:"tip",title:"Nhớ nhân chéo",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a\\cdot d=b\\cdot c$"}]},{t:"p",text:"Dùng để kiểm tra hai phân số bằng nhau hoặc tìm số chưa biết."}]},{t:"tip",title:"Rút gọn đúng",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\text{ƯCLN}(|a|,|b|)=1$"}]},{t:"p",text:"Ưu tiên mẫu dương. Không chỉ chia riêng tử hoặc riêng mẫu."}]}]}]}],objectives:`Nhận biết phân số với tử và mẫu là số nguyên, mẫu khác $0$.

Kiểm tra hai phân số bằng nhau bằng quy tắc nhân chéo. Vận dụng tính chất cơ bản để đưa về mẫu dương và rút gọn phân số.`,expansion:[],expansionEnabled:!1,status:"published"},qc={schema:Lc,kind:_c,updatedAt:Vc,updatedBy:Pc,data:Gc},Ec=3,Qc="lesson",Oc="2026-11-29T17:04:24+07:00",Kc="tmath-admin",Zc={id:"t6-c6-b24",kind:"lesson",chapterId:"chuong-6",number:24,title:"So sánh phân số. Hỗn số dương",kicker:"Toán 6 · Chương VI · Bài 24",chips:["Quy đồng mẫu","So sánh phân số","Hỗn số dương","Ghi nhớ nhanh"],source:"content-sources/chuong-6/T6-C6-B24.tex",parts:[{title:"Quy đồng mẫu nhiều phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Quy đồng mẫu",children:[{t:"p",text:"Quy đồng mẫu nhiều phân số là viết các phân số đó dưới dạng những phân số bằng chúng và có cùng mẫu số."},{t:"subtitle",text:"Ba bước thực hiện"},{t:"list",items:[[{t:"p",text:"Tìm mẫu chung, thường là BCNN của các mẫu số dương."}],[{t:"p",text:"Tìm thừa số phụ của mỗi mẫu bằng cách chia mẫu chung cho mẫu đó."}],[{t:"p",text:"Nhân cả tử và mẫu của mỗi phân số với thừa số phụ tương ứng."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b} =\\dfrac{a\\cdot k}{b\\cdot k}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$b>0$, $k$ là thừa số phụ nguyên dương."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Trước khi quy đồng, cần đưa các phân số về mẫu dương. Có thể rút gọn trước để mẫu chung nhỏ hơn."}]}]},{t:"card",kicker:"Ví dụ",title:"Quy đồng ba phân số",children:[{t:"p",text:"Quy đồng mẫu các phân số:"},{t:"math",tex:`\\dfrac{-2}{3};\\quad
    \\dfrac{5}{6};\\quad
    \\dfrac{1}{4}.`},{t:"subtitle",text:"Bước 1. Tìm mẫu chung"},{t:"p",text:"$\\text{BCNN}(3,6,4)=12$."},{t:"p",text:"Vậy chọn mẫu chung là $12$."},{t:"subtitle",text:"Bước 2. Tìm thừa số phụ"},{t:"table",rows:[[{text:"Mẫu số"},{text:"$3$"},{text:"$6$"},{text:"$4$"}],[{text:"Thừa số phụ"},{text:"$4$"},{text:"$2$"},{text:"$3$"}]]},{t:"subtitle",text:"Bước 3. Quy đồng"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\dfrac{-2}{3} &=\\dfrac{(-2)\\cdot4}{3\\cdot4} =\\dfrac{-8}{12}\\\\ \\dfrac{5}{6} &=\\dfrac{5\\cdot2}{6\\cdot2} =\\dfrac{10}{12}\\\\ \\dfrac{1}{4} &=\\dfrac{1\\cdot3}{4\\cdot3} =\\dfrac{3}{12} \\end{aligned}$"}]}]}]}]},{title:"So sánh hai phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Hai phân số cùng mẫu",children:[{t:"p",text:"Trong hai phân số có cùng mẫu dương, phân số nào có tử lớn hơn thì phân số đó lớn hơn."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{m}<\\dfrac{b}{m} \\Longleftrightarrow a<b$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $m>0$."}]},{t:"figure",id:"t6-c6-b24-h1"},{t:"p",text:"Vì $2<4$ nên $\\dfrac{2}{5}<\\dfrac{4}{5}$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Với tử số âm: Vì $-5<-2$ nên $\\dfrac{-5}{7}<\\dfrac{-2}{7}$."}]}]},{t:"card",kicker:"Quy tắc",title:"Hai phân số khác mẫu",children:[{t:"p",text:"Muốn so sánh hai phân số không cùng mẫu, ta thực hiện:"},{t:"list",items:[[{t:"p",text:"Đưa các phân số về mẫu dương."}],[{t:"p",text:"Quy đồng mẫu hai phân số."}],[{t:"p",text:"So sánh các tử số."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"So sánh $\\dfrac{-3}{4}$ và $\\dfrac{-2}{3}$."},{t:"p",text:"Ta có $\\text{BCNN}(4,3)=12$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\dfrac{-3}{4}&=\\dfrac{-9}{12}\\\\ \\dfrac{-2}{3}&=\\dfrac{-8}{12} \\end{aligned}$"}]},{t:"p",text:"Vì $-9<-8$ nên"},{t:"math",tex:"\\dfrac{-9}{12}<\\dfrac{-8}{12}."},{t:"p",text:"\\textbf{Kết luận:}"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{-3}{4}<\\dfrac{-2}{3}$"}]}]}]},{t:"note",items:[{label:"Lưu ý",text:"Chỉ áp dụng quy tắc so sánh tử số khi các phân số có cùng mẫu dương."}]}]},{title:"Các cách so sánh và sắp xếp phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Mẹo nhanh",title:"So sánh với số không và một",children:[{t:"p",text:"Xét phân số $\\dfrac{a}{b}$ với $b>0$."},{t:"subtitle",text:"So sánh với số không"},{t:"props",items:[{sym:"$a<0$",text:"$\\dfrac{a}{b}<0$"},{sym:"$a=0$",text:"$\\dfrac{a}{b}=0$"},{sym:"$a>0$",text:"$\\dfrac{a}{b}>0$"}]},{t:"subtitle",text:"So sánh với số một"},{t:"props",items:[{sym:"$a<b$",text:"$\\dfrac{a}{b}<1$"},{sym:"$a=b$",text:"$\\dfrac{a}{b}=1$"},{sym:"$a>b$",text:"$\\dfrac{a}{b}>1$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$\\dfrac{-2}{5}<0<\\dfrac{3}{7}$."},{t:"p",text:"$\\dfrac{4}{5}<1<\\dfrac{7}{6}$."}]}]},{t:"card",kicker:"Ví dụ",title:"Sắp xếp nhiều phân số",children:[{t:"p",text:"Sắp xếp các phân số sau theo thứ tự tăng dần:"},{t:"math",tex:`\\dfrac{1}{2};\\quad
    \\dfrac{-2}{3};\\quad
    \\dfrac{3}{4};\\quad
    \\dfrac{-1}{6}.`},{t:"subtitle",text:"Quy đồng mẫu"},{t:"p",text:"Chọn mẫu chung là $12$."},{t:"table",rows:[[{text:"Phân số"},{text:"Sau quy đồng"}],[{text:"$\\dfrac{1}{2}$"},{text:"$\\dfrac{6}{12}$"}],[{text:"$\\dfrac{-2}{3}$"},{text:"$\\dfrac{-8}{12}$"}],[{text:"$\\dfrac{3}{4}$"},{text:"$\\dfrac{9}{12}$"}],[{text:"$\\dfrac{-1}{6}$"},{text:"$\\dfrac{-2}{12}$"}]]},{t:"p",text:"Vì $-8<-2<6<9$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{-2}{3}<\\dfrac{-1}{6} <\\dfrac{1}{2}<\\dfrac{3}{4}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Giảm dần: viết theo thứ tự ngược lại."}]}]}]}]},{title:"Hỗn số dương",kind:"core",blocks:[{t:"card",kicker:"Khái niệm",title:"Nhận biết hỗn số dương",children:[{t:"p",text:"Hỗn số dương gồm phần nguyên là một số nguyên dương và phần phân số là một phân số dương nhỏ hơn $1$."},{t:"figure",id:"t6-c6-b24-h2"},{t:"props",items:[{sym:"Hỗn số",text:"$2\\dfrac{3}{4}$"},{sym:"Phần nguyên",text:"$2$"},{sym:"Phần phân số",text:"$\\dfrac{3}{4}$"},{sym:"Cách đọc",text:"Hai và ba phần tư."}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Phân số thành hỗn số",children:[{t:"p",text:"Với phân số $\\dfrac{a}{b}$, trong đó $a,b$ là các số tự nhiên, $a>b>0$ và $a$ không chia hết cho $b$:"},{t:"list",items:[[{t:"p",text:"Chia tử số cho mẫu số."}],[{t:"p",text:"Thương là phần nguyên."}],[{t:"p",text:"Số dư là tử của phần phân số, giữ nguyên mẫu số."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a&=b\\cdot q+r\\\\ \\dfrac{a}{b}&=q\\dfrac{r}{b} \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$0<r<b$, $q$ là thương."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: $17=5\\cdot3+2$ nên"},{t:"p",text:"$\\dfrac{17}{5}=3\\dfrac{2}{5}$."}]}]},{t:"card",kicker:"Quy tắc",title:"Hỗn số thành phân số",children:[{t:"p",text:"Muốn đổi hỗn số dương thành phân số:"},{t:"list",items:[[{t:"p",text:"Nhân phần nguyên với mẫu số."}],[{t:"p",text:"Cộng kết quả với tử số."}],[{t:"p",text:"Giữ nguyên mẫu số."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$q\\dfrac{r}{b} =\\dfrac{q\\cdot b+r}{b}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$q,b,r$ là số nguyên dương, $r<b$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$\\begin{aligned} 4\\dfrac{2}{3} &=\\dfrac{4\\cdot3+2}{3}\\\\ &=\\dfrac{14}{3}. \\end{aligned}$"}]},{t:"p",text:"\\textbf{Mẹo nhớ:} Nhân mẫu, cộng tử, giữ mẫu."}]}]},{t:"note",items:[{label:"Chú ý",text:"Nếu tử số chia hết cho mẫu số thì phân số bằng một số nguyên, không cần viết dưới dạng hỗn số. Ví dụ: $\\dfrac{12}{4}=3$."},{label:"Tránh nhầm",text:"Kí hiệu $2\\dfrac{3}{4}$ là hỗn số, biểu thị hai và ba phần tư, không phải tích của $2$ và $\\dfrac{3}{4}$."}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Quy đồng mẫu",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$M=\\text{BCNN}(b,d)$"}]},{t:"p",text:"Mẫu dương, tìm mẫu chung, tìm thừa số phụ, nhân cả tử và mẫu."}]},{t:"tip",title:"So sánh phân số",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\dfrac{a}{m}<\\dfrac{b}{m}$"}]},{t:"p",text:"Khi $m>0$ và $a<b$."},{t:"p",text:"Khác mẫu thì quy đồng trước khi so sánh."}]},{t:"tip",title:"Đổi hỗn số",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$q\\dfrac{r}{b} =\\dfrac{qb+r}{b}$"}]},{t:"p",text:"Phần nguyên dương."},{t:"p",text:"Phần phân số thỏa mãn:"},{t:"p",text:"$0<\\dfrac{r}{b}<1$."}]}]}]}],objectives:`Quy đồng mẫu và so sánh các phân số.

Nhận biết hỗn số dương; chuyển đổi giữa hỗn số và phân số. Vận dụng để sắp xếp các phân số.`,expansion:[],expansionEnabled:!1,status:"published"},Uc={schema:Ec,kind:Qc,updatedAt:Oc,updatedBy:Kc,data:Zc},Rc=3,Xc="lesson",Wc="2026-11-29T17:04:24+07:00",Yc="tmath-admin",Jc={id:"t6-c6-b25",kind:"lesson",chapterId:"chuong-6",number:25,title:"Phép cộng và phép trừ phân số",kicker:"Toán 6 · Chương VI · Bài 25",chips:["Phép cộng","Số đối","Tính chất","Phép trừ","Vận dụng"],source:"content-sources/chuong-6/T6-C6-B25.tex",parts:[{title:"Phép cộng hai phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Cộng hai phân số cùng mẫu",children:[{t:"p",text:"Muốn cộng hai phân số cùng mẫu, ta cộng các tử số và giữ nguyên mẫu số."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{m}+\\dfrac{b}{m} =\\dfrac{a+b}{m}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $a,b,m\\in\\mathbb{Z}$, $m\\ne0$."}]},{t:"subtitle",text:"Minh họa trực quan"},{t:"figure",id:"t6-c6-b25-h1"},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$\\dfrac{-3}{7}+\\dfrac{5}{7} =\\dfrac{-3+5}{7} =\\dfrac{2}{7}$."}]}]},{t:"card",kicker:"Quy tắc",title:"Cộng hai phân số khác mẫu",children:[{t:"p",text:"Muốn cộng hai phân số khác mẫu, ta quy đồng mẫu rồi cộng các phân số cùng mẫu."},{t:"subtitle",text:"Các bước thực hiện"},{t:"list",items:[[{t:"p",text:"Đưa các phân số về mẫu dương."}],[{t:"p",text:"Quy đồng mẫu các phân số."}],[{t:"p",text:"Cộng các tử số, giữ nguyên mẫu chung."}],[{t:"p",text:"Rút gọn kết quả nếu có thể."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính $\\dfrac{-2}{3}+\\dfrac{5}{6}$."},{t:"p",text:"Vì $\\text{BCNN}(3,6)=6$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\dfrac{-2}{3}+\\dfrac{5}{6} &=\\dfrac{-4}{6}+\\dfrac{5}{6}\\\\ &=\\dfrac{-4+5}{6}\\\\ &=\\dfrac{1}{6}. \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không được cộng riêng tử số và mẫu số:"},{t:"p",text:"$\\dfrac{1}{2}+\\dfrac{1}{3} \\ne\\dfrac{2}{5}$."}]}]}]}]},{title:"Số đối của một phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hai phân số đối nhau",children:[{t:"p",text:"Hai phân số được gọi là đối nhau nếu tổng của chúng bằng $0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}+ \\left(-\\dfrac{a}{b}\\right)=0$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $a,b\\in\\mathbb{Z}$, $b\\ne0$."}]},{t:"p",text:"Số đối của phân số $\\dfrac{a}{b}$ được kí hiệu là $-\\dfrac{a}{b}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$-\\dfrac{a}{b} =\\dfrac{-a}{b} =\\dfrac{a}{-b}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số đối của $\\dfrac{-3}{5}$ là $\\dfrac{3}{5}$."}]}]},{t:"card",kicker:"Minh họa",title:"Nhận biết số đối",children:[{t:"p",text:"Hai phân số đối nhau được biểu diễn bởi hai điểm nằm đối xứng nhau qua điểm $0$ trên trục số."},{t:"figure",id:"t6-c6-b25-h2"},{t:"table",rows:[[{text:"Phân số"},{text:"Số đối"}],[{text:"$\\dfrac{4}{7}$"},{text:"$\\dfrac{-4}{7}$"}],[{text:"$\\dfrac{-5}{9}$"},{text:"$\\dfrac{5}{9}$"}],[{text:"$\\dfrac{3}{-8}$"},{text:"$\\dfrac{3}{8}$"}],[{text:"$0$"},{text:"$0$"}]]}]}]},{t:"note",items:[{label:"Ghi nhớ",text:"Đổi dấu một phân số để được số đối của nó. Tổng hai phân số đối nhau luôn bằng $0$."}]}]},{title:"Tính chất cơ bản của phép cộng",kind:"core",blocks:[{t:"card",kicker:"Tính chất",title:"Giao hoán, kết hợp và cộng với số không",children:[{t:"p",text:"Với $x,y,z$ là các phân số bất kì:"},{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Giao hoán",children:[{t:"p",text:"$x+y=y+x$"}]},{t:"box",variant:"labeled",title:"Kết hợp",children:[{t:"p",text:"$\\begin{aligned} (x+y)+z\\\\ =x+(y+z) \\end{aligned}$"}]},{t:"box",variant:"labeled",title:"Cộng với số không",children:[{t:"p",text:"$x+0=0+x=x$"}]}]},{t:"list",items:[[{t:"p",text:"Đổi chỗ các số hạng."}],[{t:"p",text:"Nhóm các số hạng."}],[{t:"p",text:"Tổng không thay đổi."}]]},{t:"subtitle",text:"Vận dụng tính hợp lí"},{t:"math",tex:`\\begin{aligned}
      A&=\\dfrac{3}{7}+\\dfrac{-2}{5}
      +\\dfrac{4}{7}+\\dfrac{2}{5}\\\\
      &=\\left(\\dfrac{3}{7}+\\dfrac{4}{7}\\right)
      +\\left(\\dfrac{-2}{5}+\\dfrac{2}{5}\\right)\\\\
      &=1+0=1.
    \\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Ưu tiên nhóm các phân số cùng mẫu hoặc các cặp phân số đối nhau."}]}]}]},{title:"Phép trừ hai phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Trừ hai phân số",children:[{t:"p",text:"Muốn trừ một phân số cho một phân số, ta cộng số bị trừ với số đối của số trừ."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}-\\dfrac{c}{d} =\\dfrac{a}{b}+\\left(-\\dfrac{c}{d}\\right)$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$a,b,c,d\\in\\mathbb{Z}$; $b,d\\ne0$."}]},{t:"subtitle",text:"Trường hợp cùng mẫu"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{m}-\\dfrac{b}{m} =\\dfrac{a-b}{m}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$m\\ne0$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$\\begin{aligned} \\dfrac{2}{3}-\\dfrac{-1}{6} &=\\dfrac{2}{3}+\\dfrac{1}{6}\\\\ &=\\dfrac{4}{6}+\\dfrac{1}{6}\\\\ &=\\dfrac{5}{6}. \\end{aligned}$"}]}]},{t:"card",kicker:"Quy tắc",title:"Bỏ dấu ngoặc",children:[{t:"p",text:"Với $x,y,z$ là các phân số bất kì:"},{t:"subtitle",text:"Trước ngoặc có dấu cộng"},{t:"p",text:"Giữ nguyên dấu các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$x+(y-z)=x+y-z$"}]},{t:"subtitle",text:"Trước ngoặc có dấu trừ"},{t:"p",text:"Đổi dấu tất cả các số hạng trong ngoặc."},{t:"box",variant:"formula",children:[{t:"p",text:"$x-(y-z)=x-y+z$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$\\begin{aligned} B&=\\dfrac{5}{7} -\\left(\\dfrac{2}{7}-\\dfrac{3}{7}\\right)\\\\ &=\\dfrac{5}{7}-\\dfrac{2}{7}+\\dfrac{3}{7}\\\\ &=\\dfrac{6}{7}. \\end{aligned}$"}]},{t:"p",text:"\\textbf{Chú ý:} Không chỉ đổi dấu số hạng đầu tiên trong ngoặc."}]}]}]},{title:"Các dạng toán vận dụng",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng toán",title:"Tìm số chưa biết",children:[{t:"props",items:[{sym:"Số hạng",text:"$x+a=b$\\\\ $x=b-a$"},{sym:"Số bị trừ",text:"$x-a=b$\\\\ $x=b+a$"},{sym:"Số trừ",text:"$a-x=b$\\\\ $x=a-b$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm $x$ biết $x+\\dfrac{1}{4}=\\dfrac{5}{6}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} x&=\\dfrac{5}{6}-\\dfrac{1}{4}\\\\ &=\\dfrac{10}{12}-\\dfrac{3}{12}\\\\ &=\\dfrac{7}{12}. \\end{aligned}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Bài toán thực tế",children:[{t:"p",text:"Ngày thứ nhất, An đọc được $\\dfrac{1}{4}$ cuốn sách. Ngày thứ hai, An đọc được $\\dfrac{1}{3}$ cuốn sách."},{t:"subtitle",text:"Phần sách đã đọc"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{1}{4}+\\dfrac{1}{3} =\\dfrac{7}{12}$"}]},{t:"subtitle",text:"Phần sách còn lại"},{t:"box",variant:"formula",children:[{t:"p",text:"$1-\\dfrac{7}{12}=\\dfrac{5}{12}$"}]},{t:"figure",id:"t6-c6-b25-h3"},{t:"p",text:"An còn phải đọc $\\dfrac{5}{12}$ cuốn sách."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Cộng phân số",text:"Cùng mẫu thì cộng tử, giữ mẫu; khác mẫu thì quy đồng trước khi cộng."},{label:"Trừ phân số",text:"Giữ nguyên số bị trừ, đổi phép trừ thành phép cộng với số đối của số trừ."},{label:"Tính hợp lí",text:"Nhóm cùng mẫu, nhóm số đối, chú ý quy tắc dấu ngoặc và rút gọn kết quả."}]}]}],objectives:`Thực hiện phép cộng, phép trừ phân số và tìm số đối.

Vận dụng tính chất của phép cộng, quy tắc dấu ngoặc để tính hợp lí, tìm số chưa biết và giải bài toán thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},Fc={schema:Rc,kind:Xc,updatedAt:Wc,updatedBy:Yc,data:Jc},th=3,nh="lesson",eh="2026-11-29T17:04:24+07:00",ih="tmath-admin",ch={id:"t6-c6-b26",kind:"lesson",chapterId:"chuong-6",number:26,title:"Phép nhân và phép chia phân số",kicker:"Toán 6 · Chương VI · Bài 26",chips:["Phép nhân","Tính chất","Phân số nghịch đảo","Phép chia","Vận dụng"],source:"content-sources/chuong-6/T6-C6-B26.tex",parts:[{title:"Phép nhân hai phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Nhân hai phân số",children:[{t:"p",text:"Muốn nhân hai phân số, ta nhân các tử số với nhau và nhân các mẫu số với nhau."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}\\cdot\\dfrac{c}{d} =\\dfrac{a\\cdot c}{b\\cdot d}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$a,b,c,d\\in\\mathbb{Z}$; $b,d\\ne0$."}]},{t:"subtitle",text:"Minh họa trực quan"},{t:"figure",id:"t6-c6-b26-h1"},{t:"p",text:"Phần tô màu đậm biểu thị tích của hai phân số."}]},{t:"card",kicker:"Quy tắc",title:"Nhân số nguyên với phân số",children:[{t:"p",text:"Muốn nhân một số nguyên với một phân số, ta nhân số nguyên đó với tử số và giữ nguyên mẫu số."},{t:"box",variant:"formula",children:[{t:"p",text:"$m\\cdot\\dfrac{a}{b} =\\dfrac{m\\cdot a}{b}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$m,a,b\\in\\mathbb{Z}$; $b\\ne0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`(-3)\\cdot\\dfrac{2}{5}
    =\\dfrac{(-3)\\cdot2}{5}
    =\\dfrac{-6}{5}.`},{t:"sep"},{t:"subtitle",text:"Quy tắc dấu của tích"},{t:"p",text:"Sau khi đưa các phân số về mẫu dương:"},{t:"table",rows:[[{text:"Dấu hai thừa số"},{text:"Dấu tích"}],[{text:"$(+)\\cdot(+)$"},{text:"$+$"}],[{text:"$(-)\\cdot(-)$"},{text:"$+$"}],[{text:"$(+)\\cdot(-)$"},{text:"$-$"}],[{text:"$(-)\\cdot(+)$"},{text:"$-$"}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hai thừa số cùng dấu: tích dương."},{t:"p",text:"Hai thừa số khác dấu: tích âm."},{t:"p",text:"Có thừa số bằng $0$: tích bằng $0$."}]}]}]}]},{title:"Tính chất cơ bản của phép nhân",kind:"core",blocks:[{t:"card",kicker:"Tính chất",title:"Các tính chất của phép nhân phân số",children:[{t:"p",text:"Với $x,y,z$ là các phân số bất kì:"},{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Giao hoán",children:[{t:"p",text:"$x\\cdot y=y\\cdot x$"}]},{t:"box",variant:"labeled",title:"Kết hợp",children:[{t:"p",text:"$\\begin{aligned} (x\\cdot y)\\cdot z\\\\ =x\\cdot(y\\cdot z) \\end{aligned}$"}]},{t:"box",variant:"labeled",title:"Nhân với một",children:[{t:"p",text:"$x\\cdot1=1\\cdot x=x$"}]}]},{t:"list",items:[[{t:"p",text:"Đổi chỗ các thừa số."}],[{t:"p",text:"Nhóm các thừa số."}],[{t:"p",text:"Tích không thay đổi."}]]},{t:"subtitle",text:"Tính chất phân phối"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} x\\cdot(y+z)&=x\\cdot y+x\\cdot z\\\\ x\\cdot(y-z)&=x\\cdot y-x\\cdot z \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Có thể vận dụng theo chiều ngược lại để đặt thừa số chung."}]}]},{t:"grid",cols:2,children:[{t:"card",kicker:"Ví dụ",title:"Rút gọn trước khi nhân",children:[{t:"math",tex:`\\begin{aligned}
      A&=\\dfrac{-14}{15}\\cdot\\dfrac{25}{21}\\\\
       &=\\dfrac{(-2)\\cdot5}{3\\cdot3}\\\\
       &=\\dfrac{-10}{9}.
    \\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Rút gọn $14$ với $21$ cho $7$; rút gọn $25$ với $15$ cho $5$."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Chỉ rút gọn các thừa số ở tử với các thừa số ở mẫu trong một tích."}]}]},{t:"card",kicker:"Ví dụ",title:"Đặt thừa số chung",children:[{t:"math",tex:`\\begin{aligned}
      B&=\\dfrac{3}{7}\\cdot\\dfrac{2}{5}
        +\\dfrac{3}{7}\\cdot\\dfrac{3}{5}\\\\
       &=\\dfrac{3}{7}\\cdot
        \\left(\\dfrac{2}{5}+\\dfrac{3}{5}\\right)\\\\
       &=\\dfrac{3}{7}\\cdot1\\\\
       &=\\dfrac{3}{7}.
    \\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Sử dụng tính chất phân phối của phép nhân đối với phép cộng."}]}]}]}]},{title:"Phép chia phân số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hai phân số nghịch đảo",children:[{t:"p",text:"Hai phân số được gọi là nghịch đảo của nhau nếu tích của chúng bằng $1$."},{t:"p",text:"Phân số nghịch đảo của $\\dfrac{a}{b}$ là $\\dfrac{b}{a}$, với $a,b\\ne0$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}\\cdot\\dfrac{b}{a}=1$"}]},{t:"figure",id:"t6-c6-b26-h2"},{t:"table",rows:[[{text:"Phân số"},{text:"Nghịch đảo"}],[{text:"$\\dfrac{2}{5}$"},{text:"$\\dfrac{5}{2}$"}],[{text:"$\\dfrac{-3}{7}$"},{text:"$\\dfrac{-7}{3}$"}],[{text:"$4$"},{text:"$\\dfrac{1}{4}$"}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Số $0$ không có số nghịch đảo."}]}]},{t:"card",kicker:"Quy tắc",title:"Chia hai phân số",children:[{t:"p",text:"Muốn chia một phân số cho một phân số khác $0$, ta nhân phân số bị chia với phân số nghịch đảo của số chia."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{b}:\\dfrac{c}{d} =\\dfrac{a}{b}\\cdot\\dfrac{d}{c}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$a,b,c,d\\in\\mathbb{Z}$; $b,c,d\\ne0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
      \\dfrac{-3}{5}:\\dfrac{9}{10}
      &=\\dfrac{-3}{5}\\cdot\\dfrac{10}{9}\\\\
      &=\\dfrac{-2}{3}.
    \\end{aligned}`},{t:"sep"},{t:"subtitle",text:"Các trường hợp đặc biệt"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} m:\\dfrac{a}{b}&=\\dfrac{m\\cdot b}{a}\\\\ \\dfrac{a}{b}:n&=\\dfrac{a}{b\\cdot n} \\end{aligned}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$b\\ne0$; công thức thứ nhất có $a\\ne0$, công thức thứ hai có $n\\ne0$. Các chữ là số nguyên."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"$3:\\dfrac{2}{7} =3\\cdot\\dfrac{7}{2} =\\dfrac{21}{2}$."}]}]}]}]},{title:"Thực hiện phép tính và tìm số chưa biết",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Thứ tự thực hiện phép tính",children:[{t:"list",items:[[{t:"p",text:"Thực hiện phép tính trong ngoặc trước."}],[{t:"p",text:"Thực hiện phép nhân và phép chia trước phép cộng và phép trừ."}],[{t:"p",text:"Các phép tính cùng mức ưu tiên được thực hiện từ trái sang phải."}]]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
      A&=\\dfrac{1}{2}
        +\\dfrac{3}{4}\\cdot\\dfrac{2}{3}
        -\\dfrac{1}{5}:\\dfrac{2}{5}\\\\
       &=\\dfrac{1}{2}+\\dfrac{1}{2}
        -\\dfrac{1}{2}\\\\
       &=\\dfrac{1}{2}.
    \\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Rút gọn kết quả sau mỗi phép tính nếu có thể."}]}]},{t:"card",kicker:"Dạng toán",title:"Tìm số chưa biết",children:[{t:"p",text:"Với $a,b$ là các phân số:"},{t:"props",items:[{sym:"Thừa số",text:"$a\\cdot x=b$\\\\ $x=b:a$, với $a\\ne0$."},{sym:"Số bị chia",text:"$x:a=b$\\\\ $x=b\\cdot a$, với $a\\ne0$."},{sym:"Số chia",text:"$a:x=b$\\\\ $x=a:b$, với $a,b\\ne0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm $x$ biết $\\dfrac{2}{3}\\cdot x=\\dfrac{-4}{9}$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} x&=\\dfrac{-4}{9}:\\dfrac{2}{3}\\\\ &=\\dfrac{-4}{9}\\cdot\\dfrac{3}{2}\\\\ &=\\dfrac{-2}{3}. \\end{aligned}$"}]}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Vận dụng",title:"Tính diện tích",children:[{t:"p",text:"Một mảnh vườn hình chữ nhật có chiều dài $\\dfrac{5}{4}$ m, chiều rộng $\\dfrac{2}{3}$ m."},{t:"figure",id:"t6-c6-b26-h3"},{t:"p",text:"Diện tích mảnh vườn là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{5}{4}\\cdot\\dfrac{2}{3} =\\dfrac{5}{6}\\ \\text{m}^2$"}]}]},{t:"card",kicker:"Vận dụng",title:"Chia thành các phần bằng nhau",children:[{t:"p",text:"Một sợi dây dài $\\dfrac{3}{2}$ m được cắt thành các đoạn dài $\\dfrac{1}{4}$ m."},{t:"figure",id:"t6-c6-b26-h4"},{t:"p",text:"Số đoạn dây cắt được là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{3}{2}:\\dfrac{1}{4} =\\dfrac{3}{2}\\cdot4=6$"}]},{t:"p",text:"Đáp số: $6$ đoạn dây."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Phép nhân",text:"Tử nhân tử, mẫu nhân mẫu. Có thể rút gọn các thừa số trước khi nhân."},{label:"Phép chia",text:"Giữ nguyên phân số bị chia, đổi phép chia thành phép nhân và đảo phân số chia. Số chia phải khác $0$."},{label:"Tránh nhầm",text:"Số đối của $\\dfrac{2}{3}$ là $\\dfrac{-2}{3}$, còn số nghịch đảo của $\\dfrac{2}{3}$ là $\\dfrac{3}{2}$."}]}]}],objectives:`Thực hiện phép nhân, phép chia phân số và tìm phân số nghịch đảo.

Vận dụng tính chất phép nhân để tính hợp lí, thực hiện phép tính, tìm số chưa biết và giải bài toán thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},hh={schema:th,kind:nh,updatedAt:eh,updatedBy:ih,data:ch},ah=3,sh="lesson",oh="2026-11-29T17:04:24+07:00",dh="tmath-admin",lh={id:"t6-c6-b27",kind:"lesson",chapterId:"chuong-6",number:27,title:"Hai bài toán về phân số",kicker:"Toán 6 · Chương VI · Bài 27",chips:["Tìm giá trị phân số","Tìm số ban đầu","Sơ đồ đoạn thẳng","Vận dụng"],source:"content-sources/chuong-6/T6-C6-B27.tex",parts:[{title:"Tìm giá trị phân số của một số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Tìm giá trị phân số",children:[{t:"p",text:"Muốn tìm $\\dfrac{m}{n}$ của một số $a$ cho trước, ta tính:"},{t:"box",variant:"formula",children:[{t:"p",text:"$b=a\\cdot\\dfrac{m}{n}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$m,n\\in\\mathbb{N}$; $m,n\\ne0$."}]},{t:"props",items:[{sym:"$a$",text:"Số cho trước."},{sym:"$\\dfrac{m}{n}$",text:"Phân số đã biết."},{sym:"$b$",text:"Giá trị phân số cần tìm."}]},{t:"subtitle",text:"Các bước thực hiện"},{t:"list",items:[[{t:"p",text:"Xác định số cho trước."}],[{t:"p",text:"Xác định phân số tương ứng."}],[{t:"p",text:"Lấy số cho trước nhân với phân số."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: Tìm $\\dfrac{3}{5}$ của $40$."},{t:"p",text:"$40\\cdot\\dfrac{3}{5}=24$."}]}]},{t:"card",kicker:"Minh họa",title:"Sơ đồ đoạn thẳng",children:[{t:"p",text:"Tìm $\\dfrac{3}{5}$ của $40$."},{t:"figure",id:"t6-c6-b27-h1"},{t:"list",items:[[{t:"p",text:"Chia $40$ thành $5$ phần bằng nhau."}],[{t:"p",text:"Mỗi phần có giá trị $40:5=8$."}],[{t:"p",text:"Lấy $3$ phần: $8\\cdot3=24$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$40\\cdot\\dfrac{3}{5}=24$"}]},{t:"p",text:"\\textbf{Ghi nhớ:} Biết số ban đầu, tìm giá trị một phần của số đó thì thực hiện phép nhân."}]}]}]},{title:"Các dạng toán tìm giá trị phân số",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính phần đã sử dụng",children:[{t:"p",text:"Một cửa hàng có $120$ kg cam. Buổi sáng bán được $\\dfrac{3}{8}$ số cam."},{t:"p",text:"Hỏi cửa hàng đã bán bao nhiêu ki-lô-gam cam?"},{t:"subtitle",text:"Phân tích"},{t:"props",items:[{sym:"Ban đầu",text:"$120$ kg."},{sym:"Đã bán",text:"$\\dfrac{3}{8}$ số cam."},{sym:"Cần tìm",text:"Số cam đã bán."}]},{t:"subtitle",text:"Bài giải"},{t:"p",text:"Số cam cửa hàng đã bán là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$120\\cdot\\dfrac{3}{8}=45\\text{ (kg)}$"}]},{t:"p",text:"Đáp số: $45$ kg cam."}]},{t:"card",kicker:"Dạng 2",title:"Tính phần còn lại",children:[{t:"p",text:"Một bạn có $200\\,000$ đồng, đã tiêu hết $\\dfrac{2}{5}$ số tiền."},{t:"p",text:"Hỏi bạn đó còn lại bao nhiêu tiền?"},{t:"subtitle",text:"Cách 1. Tìm số tiền đã tiêu"},{t:"p",text:"Số tiền đã tiêu là:"},{t:"math",tex:"200\\,000\\cdot\\dfrac{2}{5}=80\\,000"},{t:"p",text:"Số tiền còn lại là:"},{t:"math",tex:"200\\,000-80\\,000=120\\,000."},{t:"subtitle",text:"Cách 2. Tìm phân số còn lại"},{t:"p",text:"Phân số chỉ số tiền còn lại là:"},{t:"math",tex:"1-\\dfrac{2}{5}=\\dfrac{3}{5}."},{t:"p",text:"Số tiền còn lại là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$200\\,000\\cdot\\dfrac{3}{5}=120\\,000$"}]},{t:"p",text:"Đáp số: $120\\,000$ đồng."}]}]},{t:"note",items:[{label:"Phần còn lại",text:"Nếu đã sử dụng $\\dfrac{m}{n}$ của một số thì phần còn lại chiếm $1-\\dfrac{m}{n}$ của số đó, với $0<m\\le n$."},{label:"Hỗn số dương",text:"Nếu phân số được cho dưới dạng hỗn số dương, hãy đổi về phân số trước khi tính."}]}]},{title:"Tìm một số biết giá trị phân số của nó",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Tìm số ban đầu",children:[{t:"p",text:"Muốn tìm một số biết $\\dfrac{m}{n}$ của số đó bằng $b$, ta tính:"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b:\\dfrac{m}{n}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$m,n\\in\\mathbb{N}$; $m,n\\ne0$."}]},{t:"subtitle",text:"Đổi phép chia thành phép nhân"},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b\\cdot\\dfrac{n}{m}$"}]},{t:"props",items:[{sym:"$b$",text:"Giá trị phân số đã biết."},{sym:"$\\dfrac{m}{n}$",text:"Phân số tương ứng."},{sym:"$a$",text:"Số ban đầu cần tìm."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: Tìm một số biết $\\dfrac{3}{4}$ của số đó bằng $18$."},{t:"p",text:"$18:\\dfrac{3}{4}=18\\cdot\\dfrac{4}{3}=24$."}]}]},{t:"card",kicker:"Minh họa",title:"Sơ đồ đoạn thẳng",children:[{t:"p",text:"Tìm một số biết $\\dfrac{3}{4}$ của số đó bằng $18$."},{t:"figure",id:"t6-c6-b27-h2"},{t:"list",items:[[{t:"p",text:"$3$ phần có giá trị bằng $18$."}],[{t:"p",text:"Một phần có giá trị $18:3=6$."}],[{t:"p",text:"Cả $4$ phần có giá trị $6\\cdot4=24$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$18:\\dfrac{3}{4}=24$"}]},{t:"p",text:"\\textbf{Ghi nhớ:} Biết giá trị một phần, tìm số ban đầu thì thực hiện phép chia cho phân số tương ứng."}]}]}]},{title:"Các dạng toán tìm số ban đầu",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Biết giá trị một phần",children:[{t:"p",text:"Một lớp có $18$ học sinh nữ, chiếm $\\dfrac{3}{7}$ số học sinh cả lớp."},{t:"p",text:"Hỏi lớp đó có bao nhiêu học sinh?"},{t:"subtitle",text:"Phân tích"},{t:"props",items:[{sym:"Đã biết",text:"$18$ học sinh nữ."},{sym:"Tương ứng",text:"$\\dfrac{3}{7}$ số học sinh."},{sym:"Cần tìm",text:"Số học sinh cả lớp."}]},{t:"subtitle",text:"Bài giải"},{t:"p",text:"Số học sinh của lớp là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 18:\\dfrac{3}{7} &=18\\cdot\\dfrac{7}{3}\\\\ &=42. \\end{aligned}$"}]},{t:"p",text:"Đáp số: $42$ học sinh."}]},{t:"card",kicker:"Dạng 2",title:"Biết giá trị phần còn lại",children:[{t:"p",text:"Một người đã đi được $\\dfrac{5}{8}$ quãng đường và còn phải đi $12$ km."},{t:"p",text:"Hỏi cả quãng đường dài bao nhiêu ki-lô-mét?"},{t:"subtitle",text:"Bước 1. Tìm phân số còn lại"},{t:"p",text:"Phần quãng đường chưa đi chiếm:"},{t:"box",variant:"formula",children:[{t:"p",text:"$1-\\dfrac{5}{8}=\\dfrac{3}{8}$"}]},{t:"subtitle",text:"Bước 2. Tìm cả quãng đường"},{t:"p",text:"Độ dài cả quãng đường là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 12:\\dfrac{3}{8} &=12\\cdot\\dfrac{8}{3}\\\\ &=32\\text{ (km)}. \\end{aligned}$"}]},{t:"p",text:"Đáp số: $32$ km."}]}]}]},{title:"Phân biệt hai bài toán về phân số",kind:"core",blocks:[{t:"card",kicker:"Tổng hợp",title:"Nhận dạng và lựa chọn phép tính",children:[{t:"figure",id:"t6-c6-b27-h3"},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Biết số ban đầu",children:[{t:"p",text:"$b=a\\cdot\\dfrac{m}{n}$"}]},{t:"box",variant:"labeled",title:"Biết giá trị phân số",children:[{t:"p",text:"$a=b:\\dfrac{m}{n}$"}]}]},{t:"list",items:[[{t:"p",text:"Tìm một phần: dùng phép nhân."}],[{t:"p",text:"Tìm số ban đầu: dùng phép chia."}]]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Biết toàn bộ",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a\\cdot\\dfrac{m}{n}$"}]},{t:"p",text:"Biết số ban đầu, tìm giá trị phân số của số đó."}]},{t:"tip",title:"Biết một phần",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$b:\\dfrac{m}{n}$"}]},{t:"p",text:"Biết giá trị phân số, tìm lại số ban đầu."}]},{t:"tip",title:"Tìm phần còn lại",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$1-\\dfrac{m}{n}$"}]},{t:"p",text:"Tìm đúng phân số chỉ phần còn lại trước khi nhân hoặc chia."}]}]},{t:"note",items:[{label:"Tránh nhầm",text:"Không lựa chọn phép tính chỉ dựa vào từ “của”. Cần xác định đề bài cho số ban đầu hay cho giá trị phân số."},{label:"Kiểm tra",text:"Xác định đúng đại lượng tương ứng với phân số, rút gọn kết quả và ghi đầy đủ đơn vị."}]}]}],objectives:`Tìm giá trị phân số của một số và tìm một số biết giá trị phân số của nó.

Phân biệt hai dạng toán, đọc sơ đồ đoạn thẳng và lựa chọn phép tính phù hợp trong bài toán thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},rh={schema:ah,kind:sh,updatedAt:oh,updatedBy:dh,data:lh},gh=3,uh="lesson",$h="2026-11-29T17:04:24+07:00",xh="tmath-admin",mh={id:"t6-c7-b28",kind:"lesson",chapterId:"chuong-7",number:28,title:"Số thập phân",kicker:"Toán 6 · Chương VII · Bài 28",chips:["Phân số thập phân","Số thập phân","Số đối","So sánh","Sắp xếp"],source:"content-sources/chuong-7/T6-C7-B28.tex",parts:[{title:"Phân số thập phân và số thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Phân số thập phân",children:[{t:"p",text:"Phân số thập phân là phân số có mẫu số là lũy thừa của $10$ với số mũ nguyên dương."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{10};\\quad \\dfrac{a}{100};\\quad \\dfrac{a}{1000};\\quad\\ldots$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$a\\in\\mathbb{Z}$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Các phân số thập phân:"},{t:"math",tex:`\\dfrac{7}{10};\\quad
    \\dfrac{-23}{100};\\quad
    \\dfrac{125}{1000}.`},{t:"sep"},{t:"subtitle",text:"Đưa về phân số thập phân"},{t:"p",text:"Một số phân số có thể viết thành phân số thập phân bằng cách sử dụng tính chất cơ bản của phân số."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\dfrac{3}{4}&=\\dfrac{75}{100}\\\\ \\dfrac{-7}{25}&=\\dfrac{-28}{100} \\end{aligned}$"}]}]},{t:"card",kicker:"Khái niệm",title:"Số thập phân",children:[{t:"p",text:"Mỗi phân số thập phân đều viết được dưới dạng số thập phân."},{t:"table",rows:[[{text:"Phân số thập phân"},{text:"Số thập phân"}],[{text:"$\\dfrac{7}{10}$"},{text:"$0{,}7$"}],[{text:"$\\dfrac{23}{100}$"},{text:"$0{,}23$"}],[{text:"$\\dfrac{125}{1000}$"},{text:"$0{,}125$"}],[{text:"$\\dfrac{-35}{10}$"},{text:"$-3{,}5$"}]]},{t:"subtitle",text:"Cấu tạo của số thập phân dương"},{t:"figure",id:"t6-c7-b28-h1"},{t:"p",text:"Số $24{,}375$ có phần nguyên là $24$, phần thập phân gồm các chữ số $3$, $7$, $5$."},{t:"box",variant:"hint",children:[{t:"p",text:"Đọc: Hai mươi tư phẩy ba trăm bảy mươi lăm."}]}]}]}]},{title:"Chuyển đổi giữa phân số và số thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Viết thành số thập phân",children:[{t:"list",items:[[{t:"p",text:"Đếm số chữ số $0$ ở mẫu số."}],[{t:"p",text:"Viết giá trị tuyệt đối của tử số, đặt dấu phẩy sao cho số chữ số ở phần thập phân bằng số chữ số $0$ ở mẫu."}],[{t:"p",text:"Thêm chữ số $0$ nếu cần và giữ dấu của phân số."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} \\dfrac{37}{10}&=3{,}7\\\\ \\dfrac{37}{100}&=0{,}37\\\\ \\dfrac{37}{1000}&=0{,}037\\\\ \\dfrac{-37}{100}&=-0{,}37 \\end{aligned}$"}]},{t:"subtitle",text:"Đổi hỗn số dương"},{t:"math",tex:`2\\dfrac{3}{4}
    =\\dfrac{11}{4}
    =\\dfrac{275}{100}
    =2{,}75.`}]},{t:"card",kicker:"Quy tắc",title:"Viết thành phân số",children:[{t:"list",items:[[{t:"p",text:"Bỏ dấu phẩy để xác định tử số, giữ nguyên dấu của số đã cho."}],[{t:"p",text:"Viết mẫu số là $10$, $100$, $1000$, … tương ứng với số chữ số ở phần thập phân."}],[{t:"p",text:"Rút gọn phân số nếu cần."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 0{,}8&=\\dfrac{8}{10}=\\dfrac{4}{5}\\\\ 2{,}35&=\\dfrac{235}{100} =\\dfrac{47}{20}\\\\ -0{,}125&=\\dfrac{-125}{1000} =\\dfrac{-1}{8} \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Có thể thêm hoặc bỏ các chữ số $0$ tận cùng bên phải phần thập phân mà giá trị của số không thay đổi."},{t:"p",text:"$2{,}5=2{,}50=2{,}500$."}]}]}]}]},{title:"Các hàng của số thập phân",kind:"core",blocks:[{t:"card",kicker:"Kiến thức",title:"Giá trị theo vị trí của chữ số",children:[{t:"p",text:"Xét số thập phân $326{,}475$."},{t:"table",rows:[[{text:"Hàng"},{text:"Trăm"},{text:"Chục"},{text:"Đơn vị"},{text:"Phần mười"},{text:"Phần trăm"},{text:"Phần nghìn"}],[{text:"Chữ số"},{text:"$3$"},{text:"$2$"},{text:"$6$"},{text:"$4$"},{text:"$7$"},{text:"$5$"}],[{text:"Giá trị"},{text:"$300$"},{text:"$20$"},{text:"$6$"},{text:"$\\dfrac{4}{10}$"},{text:"$\\dfrac{7}{100}$"},{text:"$\\dfrac{5}{1000}$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Bên trái dấu phẩy là phần nguyên; bên phải dấu phẩy là phần thập phân."}]}]}]},{title:"Số thập phân âm và số đối",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Số thập phân âm",children:[{t:"p",text:"Số thập phân âm được viết bằng cách thêm dấu trừ vào trước một số thập phân dương."},{t:"box",variant:"formula",children:[{t:"p",text:"$-2{,}5;\\quad -0{,}75;\\quad -12{,}36$"}]},{t:"list",items:[[{t:"p",text:"Số thập phân âm nhỏ hơn $0$."}],[{t:"p",text:"Số thập phân dương lớn hơn $0$."}],[{t:"p",text:"Số $0$ không là số dương cũng không là số âm."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ: Nhiệt độ $-3{,}5^\\circ\\text{C}$ biểu thị nhiệt độ dưới $0^\\circ\\text{C}$."}]}]},{t:"card",kicker:"Định nghĩa",title:"Số đối của số thập phân",children:[{t:"p",text:"Hai số thập phân đối nhau có cùng giá trị tuyệt đối nhưng trái dấu, trừ số $0$ có số đối là chính nó."},{t:"box",variant:"highlight",children:[{t:"p",text:"Số đối của $2{,}5$ là $-2{,}5$."},{t:"p",text:"Số đối của $-0{,}8$ là $0{,}8$."}]},{t:"figure",id:"t6-c7-b28-h2"},{t:"p",text:"Hai số đối nhau nằm ở hai phía của điểm $0$ trên trục số nếu chúng khác $0$."}]}]}]},{title:"So sánh các số thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"So sánh hai số dương",children:[{t:"list",items:[[{t:"p",text:"So sánh phần nguyên. Số nào có phần nguyên lớn hơn thì lớn hơn."}],[{t:"p",text:"Nếu phần nguyên bằng nhau, lần lượt so sánh các chữ số ở phần thập phân từ trái sang phải."}],[{t:"p",text:"Tại hàng đầu tiên có chữ số khác nhau, số nào có chữ số lớn hơn thì lớn hơn."}]]},{t:"subtitle",text:"Ví dụ"},{t:"props",items:[{sym:"Khác phần nguyên",text:"$5{,}12>4{,}98$"},{sym:"Cùng phần nguyên",text:"$3{,}75>3{,}72$"},{sym:"Thêm chữ số không",text:"$2{,}5=2{,}50>2{,}48$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không so sánh phần thập phân như hai số tự nhiên."},{t:"p",text:"Ví dụ: $0{,}9>0{,}12$ vì $0{,}90>0{,}12$."}]}]},{t:"card",kicker:"Quy tắc",title:"So sánh có số âm",children:[{t:"subtitle",text:"Hai số khác dấu"},{t:"p",text:"Mọi số thập phân âm đều nhỏ hơn $0$ và nhỏ hơn mọi số thập phân dương."},{t:"box",variant:"formula",children:[{t:"p",text:"$-2{,}7<0<1{,}5$"}]},{t:"subtitle",text:"Hai số thập phân âm"},{t:"p",text:"Trong hai số thập phân âm, số nào có số đối lớn hơn thì số đó nhỏ hơn."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 3{,}8&>3{,}2\\\\ -3{,}8&<-3{,}2 \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Ví dụ:"},{t:"p",text:"Vì $0{,}65<0{,}7$ nên"},{t:"p",text:"$-0{,}65>-0{,}7$."}]},{t:"p",text:"\\textbf{Mẹo nhớ:} Với hai số âm, so sánh số đối rồi đảo chiều dấu so sánh."}]}]}]},{title:"Sắp xếp và vận dụng thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng toán",title:"Sắp xếp các số",children:[{t:"p",text:"Sắp xếp các số sau theo thứ tự tăng dần:"},{t:"math",tex:`1{,}5;\\quad -2{,}5;\\quad
    0;\\quad -1;\\quad 0{,}5.`},{t:"figure",id:"t6-c7-b28-h3"},{t:"box",variant:"formula",children:[{t:"p",text:"$-2{,}5<-1<0<0{,}5<1{,}5$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Trên trục số, số nằm bên trái nhỏ hơn số nằm bên phải."}]}]},{t:"card",kicker:"Vận dụng",title:"So sánh nhiệt độ",children:[{t:"p",text:"Nhiệt độ tại bốn địa điểm được ghi nhận như sau:"},{t:"table",rows:[[{text:"Địa điểm"},{text:"Nhiệt độ ($^\\circ$C)"}],[{text:"A"},{text:"$-3{,}5$"}],[{text:"B"},{text:"$2{,}8$"}],[{text:"C"},{text:"$-1{,}2$"}],[{text:"D"},{text:"$0{,}5$"}]]},{t:"subtitle",text:"Sắp xếp nhiệt độ"},{t:"box",variant:"formula",children:[{t:"p",text:"$-3{,}5<-1{,}2<0{,}5<2{,}8$"}]},{t:"list",items:[[{t:"p",text:"Nhiệt độ thấp nhất: địa điểm A."}],[{t:"p",text:"Nhiệt độ cao nhất: địa điểm B."}],[{t:"p",text:"Nhiệt độ dưới $0^\\circ\\text{C}$: A và C."}]]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Chuyển đổi",text:"Mẫu số có bao nhiêu chữ số $0$ thì số thập phân tương ứng được viết với bấy nhiêu chữ số sau dấu phẩy."},{label:"So sánh",text:"Cùng dương: so sánh từ trái sang phải theo từng hàng. Cùng âm: so sánh số đối rồi đảo chiều dấu."},{label:"Tránh nhầm",text:"$-5{,}2<-1{,}3$; $0{,}8>0{,}75$; $3{,}4=3{,}40$. Nhiều chữ số hơn ở phần thập phân không có nghĩa là số đó lớn hơn."}]}]}],objectives:`Nhận biết phân số thập phân, số thập phân và các hàng của số thập phân.

Chuyển đổi giữa phân số và số thập phân; tìm số đối, so sánh và sắp xếp các số thập phân.`,expansion:[],expansionEnabled:!1,status:"published"},bh={schema:gh,kind:uh,updatedAt:$h,updatedBy:xh,data:mh},ph=3,vh="lesson",fh="2026-11-29T17:04:24+07:00",kh="tmath-admin",yh={id:"t6-c7-b29",kind:"lesson",chapterId:"chuong-7",number:29,title:"Tính toán với số thập phân",kicker:"Toán 6 · Chương VII · Bài 29",chips:["Cộng và trừ","Nhân và chia","Tính hợp lí","Tìm số chưa biết","Vận dụng"],source:"content-sources/chuong-7/T6-C7-B29.tex",parts:[{title:"Phép cộng và phép trừ số thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Cộng hai số thập phân",children:[{t:"subtitle",text:"Hai số cùng dấu"},{t:"p",text:"Cộng hai giá trị tuyệt đối rồi đặt trước kết quả dấu chung của hai số."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-2{,}5)+(-1{,}3)=-3{,}8$"}]},{t:"subtitle",text:"Hai số khác dấu"},{t:"p",text:"Lấy giá trị tuyệt đối lớn hơn trừ giá trị tuyệt đối nhỏ hơn, rồi đặt trước kết quả dấu của số có giá trị tuyệt đối lớn hơn."},{t:"box",variant:"formula",children:[{t:"p",text:"$(-5{,}7)+2{,}4=-3{,}3$"}]},{t:"p",text:"Hai số đối nhau có tổng bằng $0$."},{t:"subtitle",text:"Minh họa cách đặt tính"},{t:"figure",id:"t6-c7-b29-h1"},{t:"box",variant:"hint",children:[{t:"p",text:"Khi đặt tính, viết các chữ số cùng hàng thẳng cột với nhau."}]}]},{t:"card",kicker:"Quy tắc",title:"Trừ hai số thập phân",children:[{t:"p",text:"Muốn trừ một số thập phân cho một số thập phân, ta cộng số bị trừ với số đối của số trừ."},{t:"box",variant:"formula",children:[{t:"p",text:"$a-b=a+(-b)$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"$a,b$ là các số thập phân bất kì."}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
      5{,}2-7{,}8&=-2{,}6\\\\
      (-3{,}5)-2{,}1&=-5{,}6\\\\
      4{,}2-(-1{,}3)&=5{,}5\\\\
      (-6{,}4)-(-2{,}4)&=-4.
    \\end{aligned}`},{t:"subtitle",text:"Minh họa cách đặt tính"},{t:"figure",id:"t6-c7-b29-h2"},{t:"box",variant:"highlight",children:[{t:"p",text:"Trừ một số âm tức là cộng với số đối dương của số đó."},{t:"p",text:"$2{,}7-(-3{,}1)=2{,}7+3{,}1=5{,}8$."}]}]}]}]},{title:"Phép nhân và phép chia số thập phân",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Nhân hai số thập phân",children:[{t:"list",items:[[{t:"p",text:"Xác định dấu của tích theo quy tắc dấu của phép nhân số nguyên."}],[{t:"p",text:"Nhân hai giá trị tuyệt đối như nhân các số tự nhiên, tạm thời bỏ dấu phẩy."}],[{t:"p",text:"Đếm tổng số chữ số ở phần thập phân của hai thừa số để đặt dấu phẩy vào tích."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính $(-2{,}4)\\cdot1{,}25$."},{t:"figure",id:"t6-c7-b29-h3"},{t:"p",text:"Hai thừa số khác dấu nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(-2{,}4)\\cdot1{,}25=-3$"}]}]},{t:"card",kicker:"Quy tắc",title:"Chia hai số thập phân",children:[{t:"list",items:[[{t:"p",text:"Xác định dấu của thương theo quy tắc dấu của phép chia số nguyên."}],[{t:"p",text:"Dịch dấu phẩy của giá trị tuyệt đối của số chia sang phải để được số tự nhiên."}],[{t:"p",text:"Dịch dấu phẩy của giá trị tuyệt đối của số bị chia sang phải cùng số hàng rồi thực hiện phép chia."}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Số chia phải khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tính $(-7{,}56):1{,}2$."},{t:"figure",id:"t6-c7-b29-h4"},{t:"p",text:"Hai số khác dấu nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$(-7{,}56):1{,}2=-6{,}3$"}]}]}]},{t:"note",items:[{label:"Quy tắc dấu",text:"Khi nhân hoặc chia hai số khác $0$: cùng dấu cho kết quả dương, khác dấu cho kết quả âm."},{label:"Số không",text:"$a\\cdot0=0$; $0:a=0$ với $a\\ne0$. Không thực hiện phép chia cho $0$."}]}]},{title:"Nhân nhẩm và chia nhẩm",kind:"core",blocks:[{t:"card",kicker:"Quy tắc",title:"Dịch chuyển dấu phẩy",children:[{t:"table",rows:[[{text:"Phép tính"},{text:"Dịch dấu phẩy"},{text:"Ví dụ"}],[{text:"Nhân với $10$"},{text:"Sang phải $1$ hàng"},{text:"$2{,}35\\cdot10=23{,}5$"}],[{text:"Nhân với $100$"},{text:"Sang phải $2$ hàng"},{text:"$2{,}35\\cdot100=235$"}],[{text:"Nhân với $0{,}1$"},{text:"Sang trái $1$ hàng"},{text:"$2{,}35\\cdot0{,}1=0{,}235$"}],[{text:"Nhân với $0{,}01$"},{text:"Sang trái $2$ hàng"},{text:"$2{,}35\\cdot0{,}01=0{,}0235$"}],[{text:"Chia cho $10$"},{text:"Sang trái $1$ hàng"},{text:"$36{,}5:10=3{,}65$"}],[{text:"Chia cho $100$"},{text:"Sang trái $2$ hàng"},{text:"$36{,}5:100=0{,}365$"}],[{text:"Chia cho $0{,}1$"},{text:"Sang phải $1$ hàng"},{text:"$3{,}6:0{,}1=36$"}],[{text:"Chia cho $0{,}01$"},{text:"Sang phải $2$ hàng"},{text:"$3{,}6:0{,}01=360$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Thêm chữ số $0$ nếu cần. Khi áp dụng các quy tắc trên cho số âm, giữ nguyên dấu âm."}]}]}]},{title:"Tính chất và tính giá trị biểu thức",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất",title:"Tính nhanh, tính hợp lí",children:[{t:"p",text:"Với $a,b,c$ là các số thập phân:"},{t:"props",items:[{sym:"Giao hoán",text:"$a+b=b+a$\\\\ $a\\cdot b=b\\cdot a$"},{sym:"Kết hợp",text:"$(a+b)+c=a+(b+c)$\\\\ $(ab)c=a(bc)$"},{sym:"Phân phối",text:"$a(b+c)=ab+ac$\\\\ $a(b-c)=ab-ac$"},{sym:"Đặc biệt",text:"$a+0=a$\\\\ $a\\cdot1=a$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
      A&=2{,}7+5{,}8-2{,}7\\\\
       &=2{,}7-2{,}7+5{,}8\\\\
       &=5{,}8.
    \\end{aligned}`},{t:"math",tex:`\\begin{aligned}
      B&=3{,}6\\cdot2{,}5+6{,}4\\cdot2{,}5\\\\
       &=(3{,}6+6{,}4)\\cdot2{,}5\\\\
       &=10\\cdot2{,}5=25.
    \\end{aligned}`}]},{t:"card",kicker:"Quy tắc",title:"Thứ tự thực hiện phép tính",children:[{t:"list",items:[[{t:"p",text:"Thực hiện phép tính trong ngoặc trước, từ ngoặc trong ra ngoặc ngoài."}],[{t:"p",text:"Thực hiện lũy thừa nếu có, sau đó thực hiện nhân và chia, cuối cùng cộng và trừ."}],[{t:"p",text:"Các phép tính cùng mức ưu tiên thực hiện từ trái sang phải."}]]},{t:"subtitle",text:"Quy tắc dấu ngoặc"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} a+(b-c)&=a+b-c\\\\ a-(b+c)&=a-b-c\\\\ a-(b-c)&=a-b+c \\end{aligned}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"math",tex:`\\begin{aligned}
      C&=12{,}5-2{,}4\\cdot(3{,}5-1)\\\\
       &=12{,}5-2{,}4\\cdot2{,}5\\\\
       &=12{,}5-6\\\\
       &=6{,}5.
    \\end{aligned}`},{t:"box",variant:"hint",children:[{t:"p",text:"Có thể vận dụng các tính chất đã học để tính hợp lí hơn."}]}]}]}]},{title:"Tìm số chưa biết và vận dụng thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng toán",title:"Tìm số chưa biết",children:[{t:"props",items:[{sym:"Số hạng",text:"$x+a=b$\\\\ $x=b-a$"},{sym:"Thừa số",text:"$a\\cdot x=b$\\\\ $x=b:a$, với $a\\ne0$."}]},{t:"subtitle",text:"Ví dụ 1"},{t:"p",text:"Tìm $x$ biết $x+2{,}75=5{,}2$."},{t:"math",tex:`\\begin{aligned}
      x&=5{,}2-2{,}75\\\\
       &=2{,}45.
    \\end{aligned}`},{t:"subtitle",text:"Ví dụ 2. Tìm số qua hai bước"},{t:"p",text:"Tìm $x$ biết $2{,}5\\cdot x-1{,}2=6{,}3$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 2{,}5\\cdot x&=6{,}3+1{,}2\\\\ 2{,}5\\cdot x&=7{,}5\\\\ x&=7{,}5:2{,}5\\\\ x&=3. \\end{aligned}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Bài toán thực tế",children:[{t:"subtitle",text:"Mua hàng"},{t:"p",text:"Lan mua $2{,}5$ kg táo với giá $32\\,000$ đồng/kg và $1{,}2$ kg cam với giá $25\\,000$ đồng/kg."},{t:"p",text:"Tổng số tiền Lan phải trả là:"},{t:"math",tex:`\\begin{aligned}
      T&=2{,}5\\cdot32\\,000\\\\
       &\\quad+1{,}2\\cdot25\\,000\\\\
       &=80\\,000+30\\,000\\\\
       &=110\\,000\\text{ (đồng)}.
    \\end{aligned}`},{t:"sep"},{t:"subtitle",text:"Thay đổi nhiệt độ"},{t:"p",text:"Buổi sáng, nhiệt độ là $-2{,}5^\\circ\\text{C}$. Đến trưa, nhiệt độ tăng thêm $6{,}8^\\circ\\text{C}$."},{t:"p",text:"Nhiệt độ lúc trưa là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$-2{,}5+6{,}8=4{,}3^\\circ\\text{C}$"}]},{t:"sep"},{t:"subtitle",text:"Chia đều"},{t:"p",text:"Chia đều $4{,}5$ lít nước vào $6$ chai."},{t:"p",text:"Mỗi chai chứa:"},{t:"math",tex:"4{,}5:6=0{,}75\\text{ (lít)}."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Cộng, trừ",text:"Đặt các dấu phẩy thẳng cột. Khi trừ số âm, chuyển thành cộng với số đối của nó."},{label:"Nhân, chia",text:"Xác định đúng dấu của kết quả. Khi nhân cần đếm chữ số thập phân; khi chia cần đưa số chia về số tự nhiên."},{label:"Tính hợp lí",text:"Nhóm các số đối nhau, nhóm các số tạo tổng hoặc tích tròn và đặt thừa số chung khi thích hợp."},{label:"Vận dụng",text:"Xác định đúng phép tính, kiểm tra dấu của kết quả và ghi đầy đủ đơn vị."}]}]}],objectives:`Thực hiện cộng, trừ, nhân và chia số thập phân.

Vận dụng các tính chất và cách nhân, chia nhẩm để tính hợp lí, tìm số chưa biết và giải bài toán thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},Ch={schema:ph,kind:vh,updatedAt:fh,updatedBy:kh,data:yh},wh=3,Th="lesson",Ih="2026-11-29T17:04:24+07:00",Mh="tmath-admin",Nh={id:"t6-c7-b30",kind:"lesson",chapterId:"chuong-7",number:30,title:"Làm tròn và ước lượng",kicker:"Toán 6 · Chương VII · Bài 30",chips:["Làm tròn số","Số thập phân âm","Ước lượng","Vận dụng"],source:"content-sources/chuong-7/T6-C7-B30.tex",parts:[{title:"Làm tròn số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Làm tròn số thập phân",children:[{t:"p",text:"Muốn làm tròn một số thập phân dương đến một hàng nào đó, ta thực hiện:"},{t:"list",items:[[{t:"p",text:"Xác định hàng cần làm tròn."}],[{t:"p",text:"Xét chữ số ngay bên phải hàng làm tròn."}],[{t:"p",text:"Nếu chữ số đó nhỏ hơn $5$ thì giữ nguyên chữ số ở hàng làm tròn."}],[{t:"p",text:"Nếu chữ số đó lớn hơn hoặc bằng $5$ thì tăng chữ số ở hàng làm tròn thêm $1$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} 0,1,2,3,4&:\\text{ Giữ nguyên}\\\\ 5,6,7,8,9&:\\text{ Tăng thêm }1 \\end{aligned}$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu hàng làm tròn thuộc phần nguyên, thay các chữ số bên phải thuộc phần nguyên bằng $0$ và bỏ phần thập phân."},{t:"p",text:"Nếu hàng làm tròn thuộc phần thập phân, bỏ các chữ số bên phải hàng đó."}]}]},{t:"card",kicker:"Minh họa",title:"Quy tắc làm tròn",children:[{t:"p",text:"Làm tròn đến hàng đơn vị."},{t:"figure",id:"t6-c7-b30-h1"},{t:"subtitle",text:"Hai trường hợp"},{t:"props",items:[{sym:"Nhỏ hơn $5$",text:"$4{,}2\\approx4$"},{sym:"Từ $5$ trở lên",text:"$4{,}7\\approx5$"},{sym:"Đúng bằng $5$",text:"$4{,}5\\approx5$"}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Kí hiệu $\\approx$ đọc là “gần bằng” hoặc “xấp xỉ”."}]}]}]}]},{title:"Làm tròn đến các hàng khác nhau",kind:"core",blocks:[{t:"card",kicker:"Kiến thức",title:"Xác định hàng làm tròn",children:[{t:"p",text:"Xét số thập phân $376{,}584$."},{t:"figure",id:"t6-c7-b30-h2"},{t:"table",rows:[[{text:"Hàng làm tròn"},{text:"Chữ số quyết định"},{text:"Kết quả"}],[{text:"Hàng trăm"},{text:"$7$"},{text:"$400$"}],[{text:"Hàng chục"},{text:"$6$"},{text:"$380$"}],[{text:"Hàng đơn vị"},{text:"$5$"},{text:"$377$"}],[{text:"Hàng phần mười"},{text:"$8$"},{text:"$376{,}6$"}],[{text:"Hàng phần trăm"},{text:"$4$"},{text:"$376{,}58$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Chữ số thập phân thứ nhất thuộc hàng phần mười; chữ số thập phân thứ hai thuộc hàng phần trăm."}]}]}]},{title:"Các trường hợp cần chú ý",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Làm tròn số tự nhiên",children:[{t:"p",text:"Áp dụng quy tắc làm tròn tương tự đối với số tự nhiên."},{t:"props",items:[{sym:"Hàng chục",text:"$127\\approx130$"},{sym:"Hàng trăm",text:"$1248\\approx1200$"},{sym:"Hàng nghìn",text:"$3785\\approx4000$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Thay các chữ số bên phải hàng làm tròn bằng chữ số $0$."}]}]},{t:"card",kicker:"Lưu ý",title:"Trường hợp có nhớ",children:[{t:"p",text:"Nếu chữ số ở hàng làm tròn là $9$ và cần tăng thêm $1$ thì thực hiện nhớ sang hàng bên trái."},{t:"box",variant:"highlight",children:[{t:"p",text:"Làm tròn đến hàng phần mười:"},{t:"p",text:"$7{,}96\\approx8{,}0$."},{t:"p",text:"Làm tròn đến hàng phần trăm:"},{t:"p",text:"$2{,}995\\approx3{,}00$."}]},{t:"box",variant:"hint",children:[{t:"p",text:"Giữ số chữ số thập phân phù hợp với hàng làm tròn được yêu cầu."}]}]}]}]},{title:"Làm tròn số thập phân âm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Làm tròn số âm",children:[{t:"p",text:"Muốn làm tròn một số thập phân âm, ta thực hiện:"},{t:"list",items:[[{t:"p",text:"Tìm số đối của số thập phân âm."}],[{t:"p",text:"Làm tròn số đối đó theo hàng yêu cầu."}],[{t:"p",text:"Đặt dấu trừ trước kết quả nếu kết quả khác $0$."}]]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Làm tròn $-12{,}768$ đến hàng phần trăm."},{t:"math",tex:"12{,}768\\approx12{,}77."},{t:"p",text:"Do đó:"},{t:"box",variant:"formula",children:[{t:"p",text:"$-12{,}768\\approx-12{,}77$"}]}]},{t:"card",kicker:"Ví dụ",title:"Các trường hợp thường gặp",children:[{t:"table",rows:[[{text:"Số ban đầu"},{text:"Hàng làm tròn"},{text:"Kết quả"}],[{text:"$-8{,}3$"},{text:"Đơn vị"},{text:"$-8$"}],[{text:"$-8{,}5$"},{text:"Đơn vị"},{text:"$-9$"}],[{text:"$-3{,}26$"},{text:"Phần mười"},{text:"$-3{,}3$"}],[{text:"$-5{,}243$"},{text:"Phần trăm"},{text:"$-5{,}24$"}],[{text:"$-0{,}32$"},{text:"Đơn vị"},{text:"$0$"}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Không làm tròn số âm bằng cách tùy ý tăng hoặc giảm giá trị của số."},{t:"p",text:"Hãy làm tròn số đối trước rồi đặt lại dấu."}]}]}]}]},{title:"Ước lượng kết quả phép tính",kind:"core",blocks:[{t:"card",kicker:"Phương pháp",title:"Ước lượng bằng cách làm tròn",children:[{t:"p",text:"Ước lượng giúp xác định nhanh giá trị gần đúng của kết quả một phép tính."},{t:"list",items:[[{t:"p",text:"Làm tròn các số trong phép tính đến hàng thích hợp hoặc hàng được yêu cầu."}],[{t:"p",text:"Thực hiện tính nhẩm với các số vừa làm tròn."}],[{t:"p",text:"Sử dụng kết quả để dự đoán hoặc kiểm tra tính hợp lí của phép tính."}]]},{t:"table",rows:[[{text:"Phép tính"},{text:"Sau khi làm tròn"},{text:"Ước lượng"}],[{text:"$12{,}8+9{,}2$"},{text:"$13+9$"},{text:"$22$"}],[{text:"$28{,}7-11{,}2$"},{text:"$29-11$"},{text:"$18$"}],[{text:"$19{,}8\\cdot5{,}1$"},{text:"$20\\cdot5$"},{text:"$100$"}],[{text:"$81{,}2:9{,}8$"},{text:"$81:10$"},{text:"$8{,}1$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Trong bảng trên, các số được làm tròn đến hàng đơn vị trước khi tính."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"Khi ước lượng phép chia, không được làm tròn số chia thành $0$. Kết quả ước lượng không nhất thiết bằng kết quả chính xác."}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính rồi làm tròn",children:[{t:"p",text:"Một mảnh vườn hình chữ nhật có chiều dài $12{,}36$ m và chiều rộng $7{,}42$ m."},{t:"p",text:"Tính chu vi và làm tròn kết quả đến hàng phần mười."},{t:"figure",id:"t6-c7-b30-h3"},{t:"p",text:"Chu vi mảnh vườn là:"},{t:"math",tex:`\\begin{aligned}
      P&=2\\cdot(12{,}36+7{,}42)\\\\
       &=2\\cdot19{,}78\\\\
       &=39{,}56\\text{ (m)}.
    \\end{aligned}`},{t:"p",text:"Làm tròn đến hàng phần mười:"},{t:"box",variant:"formula",children:[{t:"p",text:"$P\\approx39{,}6\\text{ m}$"}]}]},{t:"card",kicker:"Dạng 2",title:"Ước lượng chi phí",children:[{t:"p",text:"Mai muốn mua ba món đồ dùng học tập có giá lần lượt như sau:"},{t:"table",rows:[[{text:"Đồ dùng"},{text:"Giá (nghìn đồng)"}],[{text:"Vở"},{text:"$18{,}5$"}],[{text:"Hộp bút"},{text:"$32{,}4$"}],[{text:"Thước"},{text:"$9{,}8$"}]]},{t:"p",text:"Ước lượng tổng chi phí bằng cách làm tròn giá từng món đến hàng chục nghìn đồng."},{t:"subtitle",text:"Bước 1. Làm tròn"},{t:"math",tex:`\\begin{aligned}
      18{,}5&\\approx20\\\\
      32{,}4&\\approx30\\\\
      9{,}8&\\approx10.
    \\end{aligned}`},{t:"subtitle",text:"Bước 2. Tính nhẩm"},{t:"box",variant:"formula",children:[{t:"p",text:"$20+30+10=60$"}]},{t:"p",text:"Tổng chi phí ước lượng khoảng $60\\,000$ đồng."},{t:"box",variant:"hint",children:[{t:"p",text:"Nếu cần biết chính xác số tiền phải trả, phải tính theo giá thực tế của từng món."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Quy tắc làm tròn",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$0,1,2,3,4$"}]},{t:"p",text:"Giữ nguyên chữ số ở hàng làm tròn."},{t:"box",variant:"gray",children:[{t:"p",text:"$5,6,7,8,9$"}]},{t:"p",text:"Tăng thêm $1$."}]},{t:"tip",title:"Làm tròn số âm",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$-3{,}67\\approx-3{,}7$"}]},{t:"p",text:"Làm tròn số đối rồi thêm dấu trừ nếu kết quả khác $0$."}]},{t:"tip",title:"Ước lượng",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$9{,}8\\cdot4{,}1\\approx40$"}]},{t:"p",text:"Làm tròn các số trước, tính nhẩm sau."},{t:"p",text:"Chọn hàng làm tròn phù hợp."}]}]},{t:"note",items:[{label:"Phân biệt",text:"Làm tròn kết quả: tính trước, làm tròn sau. Ước lượng kết quả: làm tròn các số trước, tính nhẩm sau."},{label:"Tránh nhầm",text:"Chỉ xét chữ số ngay bên phải hàng làm tròn; không làm tròn liên tiếp qua nhiều hàng. Ví dụ: làm tròn trực tiếp $3{,}449$ đến hàng phần mười được $3{,}4$."}]}]}],objectives:`Làm tròn số đến hàng cho trước, kể cả số thập phân âm.

Ước lượng kết quả phép tính và lựa chọn mức làm tròn phù hợp trong thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},zh={schema:wh,kind:Th,updatedAt:Ih,updatedBy:Mh,data:Nh},Bh=3,Ah="lesson",Dh="2026-11-29T17:04:24+07:00",Hh="tmath-admin",jh={id:"t6-c7-b31",kind:"lesson",chapterId:"chuong-7",number:31,title:"Một số bài toán về tỉ số và tỉ số phần trăm",kicker:"Toán 6 · Chương VII · Bài 31",chips:["Tỉ số","Tỉ số phần trăm","Hai bài toán cơ bản","Vận dụng thực tế"],source:"content-sources/chuong-7/T6-C7-B31.tex",parts:[{title:"Tỉ số của hai số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Tỉ số của hai số",children:[{t:"p",text:"Thương trong phép chia số $a$ cho số $b$ ($b\\ne0$) được gọi là tỉ số của $a$ và $b$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a:b=\\dfrac{a}{b}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tỉ số của $12$ và $18$ là:"},{t:"math",tex:"\\dfrac{12}{18}=\\dfrac{2}{3}."},{t:"subtitle",text:"Minh họa trực quan"},{t:"figure",id:"t6-c7-b31-h1"},{t:"box",variant:"hint",children:[{t:"p",text:"Mỗi ô vuông biểu thị $6$ đơn vị."}]}]},{t:"card",kicker:"Quy tắc",title:"Tỉ số của hai đại lượng",children:[{t:"p",text:"Khi tính tỉ số của hai đại lượng cùng loại, phải đưa chúng về cùng một đơn vị đo."},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm tỉ số của $75$ cm và $2$ m."},{t:"p",text:"Đổi $2$ m $=200$ cm."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{75}{200}=\\dfrac{3}{8}$"}]},{t:"subtitle",text:"Minh họa"},{t:"figure",id:"t6-c7-b31-h2"},{t:"box",variant:"highlight",children:[{t:"p",text:"Không được tính tỉ số bằng cách lấy $75:2$ khi hai đại lượng chưa cùng đơn vị đo."}]},{t:"box",variant:"hint",children:[{t:"p",text:"Tỉ số của hai đại lượng cùng loại sau khi đổi về cùng đơn vị không kèm đơn vị đo."}]}]}]}]},{title:"Tỉ số phần trăm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Tỉ số phần trăm",children:[{t:"p",text:"Tỉ số phần trăm là cách biểu diễn tỉ số dưới dạng phần trăm."},{t:"box",variant:"formula",children:[{t:"p",text:"$p\\%=\\dfrac{p}{100}$"}]},{t:"p",text:"Muốn tìm tỉ số phần trăm của hai số $a$ và $b$ ($b\\ne0$), ta chia $a$ cho $b$, nhân kết quả với $100$ rồi viết kí hiệu \\% vào bên phải kết quả."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\left(\\dfrac{a}{b}\\cdot100\\right)\\%$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tỉ số phần trăm của $18$ và $40$ là:"},{t:"math",tex:"\\dfrac{18}{40}\\cdot100\\%=45\\%."},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu kết quả phép chia không viết được dưới dạng số thập phân hữu hạn, có thể làm tròn theo yêu cầu của đề bài."}]}]},{t:"card",kicker:"Minh họa",title:"Ý nghĩa của phần trăm",children:[{t:"p",text:"Một hình vuông được chia thành $100$ ô vuông bằng nhau, trong đó có $35$ ô được tô màu."},{t:"figure",id:"t6-c7-b31-h3"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{35}{100}=0{,}35=35\\%$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Phần chưa tô màu chiếm $65\\%$ diện tích hình vuông."}]}]}]}]},{title:"Chuyển đổi và tính tỉ số",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"Chuyển đổi các cách viết",children:[{t:"table",rows:[[{text:"Phân số"},{text:"Số thập phân"},{text:"Phần trăm"}],[{text:"$\\dfrac{1}{2}$"},{text:"$0{,}5$"},{text:"$50\\%$"}],[{text:"$\\dfrac{1}{4}$"},{text:"$0{,}25$"},{text:"$25\\%$"}],[{text:"$\\dfrac{3}{4}$"},{text:"$0{,}75$"},{text:"$75\\%$"}],[{text:"$\\dfrac{1}{5}$"},{text:"$0{,}2$"},{text:"$20\\%$"}],[{text:"$\\dfrac{5}{4}$"},{text:"$1{,}25$"},{text:"$125\\%$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Đổi sang phần trăm: nhân với $100$ rồi thêm kí hiệu \\%. Đổi từ phần trăm sang số thập phân: bỏ kí hiệu \\% rồi chia cho $100$."}]}]},{t:"card",kicker:"Dạng toán",title:"Tính tỉ số qua số trung gian",children:[{t:"p",text:"Nếu biết tỉ số của $a$ và $b$, tỉ số của $b$ và $c$, ta có:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\dfrac{a}{c} =\\dfrac{a}{b}\\cdot\\dfrac{b}{c}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $b,c\\ne0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Biết $\\dfrac{a}{b}=\\dfrac{2}{3}$ và $\\dfrac{b}{c}=\\dfrac{3}{5}$."},{t:"p",text:"Khi đó:"},{t:"math",tex:`\\dfrac{a}{c}
    =\\dfrac{2}{3}\\cdot\\dfrac{3}{5}
    =\\dfrac{2}{5}=40\\%.`}]}]}]},{title:"Hai bài toán cơ bản về tỉ số phần trăm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tìm giá trị phần trăm",children:[{t:"p",text:"Muốn tìm $p\\%$ của số $a$, ta nhân số $a$ với $p$ rồi chia cho $100$."},{t:"box",variant:"formula",children:[{t:"p",text:"$b=a\\cdot\\dfrac{p}{100}$"}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm $30\\%$ của $250$."},{t:"math",tex:"250\\cdot\\dfrac{30}{100}=75."},{t:"figure",id:"t6-c7-b31-h4"},{t:"p",text:"\\textbf{Nhận dạng:} Biết số ban đầu, cần tìm giá trị phần trăm của số đó."}]},{t:"card",kicker:"Dạng 2",title:"Tìm số ban đầu",children:[{t:"p",text:"Muốn tìm một số biết $p\\%$ của số đó bằng $b$, ta chia $b$ cho $p$ rồi nhân với $100$."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b:\\dfrac{p}{100}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điều kiện: $p\\ne0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Tìm một số biết $25\\%$ của số đó bằng $60$."},{t:"math",tex:"60:\\dfrac{25}{100}=240."},{t:"figure",id:"t6-c7-b31-h5"},{t:"p",text:"\\textbf{Nhận dạng:} Biết giá trị phần trăm, cần tìm lại số ban đầu."}]}]}]},{title:"Vận dụng vào thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Bài toán giảm giá",children:[{t:"p",text:"Một chiếc áo có giá $300\\,000$ đồng, được giảm giá $20\\%$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Giá mới} =\\text{Giá gốc}\\cdot\\dfrac{100-p}{100}$"}]},{t:"p",text:"Trong đó $p\\%$ là mức giảm giá, $0\\le p\\le100$."},{t:"subtitle",text:"Bài giải"},{t:"p",text:"Số tiền được giảm là:"},{t:"math",tex:"300\\,000\\cdot20\\%=60\\,000."},{t:"p",text:"Số tiền phải trả là:"},{t:"math",tex:"300\\,000-60\\,000=240\\,000."},{t:"p",text:"Đáp số: $240\\,000$ đồng."}]},{t:"card",kicker:"Dạng 2",title:"Bài toán lãi suất",children:[{t:"p",text:"Gửi tiết kiệm $5\\,000\\,000$ đồng trong một năm với lãi suất $6\\%$/năm."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Tiền lãi} =\\text{Tiền gửi}\\cdot\\dfrac{p}{100}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Áp dụng cho khoản gửi một năm với lãi suất $p\\%$/năm."}]},{t:"subtitle",text:"Bài giải"},{t:"p",text:"Tiền lãi sau một năm là:"},{t:"math",tex:"5\\,000\\,000\\cdot6\\%=300\\,000."},{t:"p",text:"Tổng số tiền nhận được là:"},{t:"math",tex:"5\\,000\\,000+300\\,000=5\\,300\\,000."},{t:"p",text:"Đáp số: $5\\,300\\,000$ đồng."}]},{t:"card",kicker:"Dạng 3",title:"Tỉ lệ học sinh",children:[{t:"p",text:"Một lớp có $40$ học sinh, trong đó có $24$ học sinh nữ."},{t:"subtitle",text:"Tỉ số phần trăm học sinh nữ"},{t:"math",tex:"\\dfrac{24}{40}\\cdot100\\%=60\\%."},{t:"figure",id:"t6-c7-b31-h6"},{t:"p",text:"Tỉ số phần trăm học sinh nam là:"},{t:"math",tex:"100\\%-60\\%=40\\%."}]},{t:"card",kicker:"Dạng 4",title:"Nồng độ phần trăm",children:[{t:"p",text:"Nồng độ phần trăm theo khối lượng cho biết khối lượng chất tan có trong $100$ đơn vị khối lượng dung dịch."},{t:"box",variant:"formula",children:[{t:"p",text:"$C\\%=\\dfrac{m_{\\text{chất tan}}} {m_{\\text{dung dịch}}}\\cdot100\\%$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các khối lượng phải cùng đơn vị; khối lượng dung dịch khác $0$."}]},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Hòa tan $20$ g muối vào $180$ g nước."},{t:"p",text:"Khối lượng dung dịch là:"},{t:"math",tex:"20+180=200\\text{ (g)}."},{t:"p",text:"Nồng độ phần trăm của dung dịch là:"},{t:"math",tex:"\\dfrac{20}{200}\\cdot100\\%=10\\%."},{t:"p",text:"Đáp số: $10\\%$."}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Tìm tỉ số phần trăm",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$\\dfrac{a}{b}\\cdot100\\%$"}]},{t:"p",text:"Biết hai số, tìm tỉ số phần trăm của chúng."},{t:"p",text:"Điều kiện: $b\\ne0$."}]},{t:"tip",title:"Tìm giá trị phần trăm",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$b=a\\cdot\\dfrac{p}{100}$"}]},{t:"p",text:"Biết số ban đầu và phần trăm tương ứng, thực hiện phép nhân."}]},{t:"tip",title:"Tìm số ban đầu",children:[{t:"box",variant:"gray",children:[{t:"p",text:"$a=b:\\dfrac{p}{100}$"}]},{t:"p",text:"Biết giá trị phần trăm, thực hiện phép chia."},{t:"p",text:"Điều kiện: $p\\ne0$."}]}]},{t:"note",items:[{label:"Đơn vị",text:"Đưa các đại lượng cùng loại về cùng đơn vị đo trước khi tính tỉ số."},{label:"Tránh nhầm",text:"Giảm giá $20\\%$ nghĩa là số tiền phải trả bằng $80\\%$ giá ban đầu. Tăng $20\\%$ nghĩa là giá trị mới bằng $120\\%$ giá trị ban đầu."},{label:"Kiểm tra",text:"Xác định đúng đại lượng được chọn làm $100\\%$ trước khi thực hiện phép tính."}]}]}],objectives:`Tính tỉ số và tỉ số phần trăm của hai số, chú ý thống nhất đơn vị.

Vận dụng hai bài toán cơ bản về tỉ số phần trăm để giải các tình huống thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},Sh={schema:Bh,kind:Ah,updatedAt:Dh,updatedBy:Hh,data:jh},Lh=3,_h="lesson",Vh="2026-11-29T17:04:24+07:00",Ph="tmath-admin",Gh={id:"t6-c8-b32",kind:"lesson",chapterId:"chuong-8",number:32,title:"Điểm và đường thẳng",kicker:"Toán 6 · Chương VIII · Bài 32",chips:["Điểm","Đường thẳng","Ba điểm thẳng hàng","Vị trí tương đối"],source:"content-sources/chuong-8/T6-C8-B32.tex",parts:[{title:"Điểm và đường thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Điểm",children:[{t:"p",text:"Dấu chấm nhỏ trên trang giấy là hình ảnh của một điểm."},{t:"figure",id:"t6-c8-b32-h1"},{t:"list",items:[[{t:"p",text:"Dùng chữ cái in hoa để đặt tên điểm: $A$, $B$, $C$, $M$, $N$, …"}],[{t:"p",text:"Hai điểm có vị trí khác nhau gọi là hai điểm phân biệt."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Hình vẽ trên có ba điểm phân biệt là $A$, $B$ và $C$."}]}]},{t:"card",kicker:"Khái niệm",title:"Đường thẳng",children:[{t:"p",text:"Mép thước thẳng, sợi dây căng thẳng cho ta hình ảnh của đường thẳng."},{t:"figure",id:"t6-c8-b32-h2"},{t:"list",items:[[{t:"p",text:"Dùng chữ cái thường: $a$, $b$, $d$, …"}],[{t:"p",text:"Hoặc dùng tên hai điểm phân biệt thuộc đường thẳng: $MN$, $NM$."}],[{t:"p",text:"Đường thẳng không bị giới hạn về hai phía."}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Hình vẽ chỉ biểu diễn một phần của đường thẳng."}]}]}]}]},{title:"Điểm thuộc và không thuộc đường thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quan hệ",title:"Điểm thuộc đường thẳng",children:[{t:"figure",id:"t6-c8-b32-h3"},{t:"p",text:"Điểm $A$ nằm trên đường thẳng $d$."},{t:"box",variant:"formula",children:[{t:"p",text:"$A\\in d$"}]},{t:"subtitle",text:"Các cách diễn đạt"},{t:"list",items:[[{t:"p",text:"Điểm $A$ thuộc đường thẳng $d$."}],[{t:"p",text:"Điểm $A$ nằm trên đường thẳng $d$."}],[{t:"p",text:"Đường thẳng $d$ đi qua điểm $A$."}],[{t:"p",text:"Đường thẳng $d$ chứa điểm $A$."}]]}]},{t:"card",kicker:"Quan hệ",title:"Điểm không thuộc đường thẳng",children:[{t:"figure",id:"t6-c8-b32-h4"},{t:"p",text:"Điểm $M$ không nằm trên đường thẳng $d$."},{t:"box",variant:"formula",children:[{t:"p",text:"$M\\notin d$"}]},{t:"subtitle",text:"Các cách diễn đạt"},{t:"list",items:[[{t:"p",text:"Điểm $M$ không thuộc đường thẳng $d$."}],[{t:"p",text:"Điểm $M$ không nằm trên đường thẳng $d$."}],[{t:"p",text:"Đường thẳng $d$ không đi qua điểm $M$."}],[{t:"p",text:"Đường thẳng $d$ không chứa điểm $M$."}]]}]}]}]},{title:"Đường thẳng đi qua hai điểm phân biệt",kind:"core",blocks:[{t:"card",kicker:"Tính chất",title:"Đường thẳng qua hai điểm",children:[{t:"box",variant:"formula",children:[{t:"p",text:"Có một và chỉ một đường thẳng đi qua hai điểm phân biệt."}]},{t:"figure",id:"t6-c8-b32-h5"},{t:"box",variant:"hint",children:[{t:"p",text:"Đặt thước thẳng đi qua hai điểm $A$, $B$ rồi dùng bút vẽ đường thẳng. Đường thẳng $AB$ và đường thẳng $BA$ là cùng một đường thẳng."}]}]}]},{title:"Ba điểm thẳng hàng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Ba điểm thẳng hàng",children:[{t:"p",text:"Ba điểm được gọi là thẳng hàng nếu chúng cùng thuộc một đường thẳng."},{t:"figure",id:"t6-c8-b32-h6"},{t:"box",variant:"formula",children:[{t:"p",text:"$A\\in d,\\quad B\\in d,\\quad C\\in d$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Có thể dùng thước thẳng để kiểm tra ba điểm có thẳng hàng hay không."}]}]},{t:"card",kicker:"Khái niệm",title:"Ba điểm không thẳng hàng",children:[{t:"p",text:"Ba điểm được gọi là không thẳng hàng nếu chúng không cùng thuộc bất kì một đường thẳng nào."},{t:"figure",id:"t6-c8-b32-h7"},{t:"box",variant:"formula",children:[{t:"p",text:"$A\\in d,\\quad B\\in d,\\quad C\\notin d$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Điểm $C$ không thuộc đường thẳng duy nhất đi qua $A$ và $B$."}]}]}]}]},{title:"Vị trí tương đối của hai đường thẳng",kind:"core",blocks:[{t:"grid",cols:3,children:[{t:"card",kicker:"Quan hệ",title:"Cắt nhau",children:[{t:"figure",id:"t6-c8-b32-h8"},{t:"p",text:"Hai đường thẳng cắt nhau có đúng một điểm chung."},{t:"box",variant:"formula",children:[{t:"p",text:"$O\\in a,\\ O\\in b$"}]},{t:"p",text:"Điểm $O$ gọi là giao điểm của $a$ và $b$."}]},{t:"card",kicker:"Quan hệ",title:"Song song",children:[{t:"figure",id:"t6-c8-b32-h9"},{t:"p",text:"Hai đường thẳng song song không có điểm chung."},{t:"box",variant:"formula",children:[{t:"p",text:"$a\\parallel b$"}]},{t:"p",text:"Đọc là đường thẳng $a$ song song với đường thẳng $b$."}]},{t:"card",kicker:"Quan hệ",title:"Trùng nhau",children:[{t:"figure",id:"t6-c8-b32-h10"},{t:"p",text:"Hai đường thẳng trùng nhau có vô số điểm chung."},{t:"box",variant:"formula",children:[{t:"p",text:"$a=b$"}]},{t:"p",text:"Mọi điểm thuộc $a$ đều thuộc $b$ và ngược lại."}]}]},{t:"note",items:[{label:"Hai đường thẳng phân biệt",text:"Hai đường thẳng phân biệt hoặc cắt nhau hoặc song song với nhau."},{label:"Nhận biết",text:"Cắt nhau: một điểm chung. Song song: không có điểm chung. Trùng nhau: vô số điểm chung."}]}]},{title:"Các dạng toán thường gặp",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Đọc và nhận biết hình vẽ",children:[{t:"figure",id:"t6-c8-b32-h11"},{t:"list",items:[[{t:"p",text:"$A,B,C$ thẳng hàng."}],[{t:"p",text:"$A,B,D$ không thẳng hàng."}],[{t:"p",text:"$C\\in a$, $C\\in c$, $C\\notin b$."}],[{t:"p",text:"$a\\parallel b$."}],[{t:"p",text:"$a$ và $c$ cắt nhau tại $C$."}],[{t:"p",text:"$b$ và $c$ cắt nhau tại $D$."}]]}]},{t:"card",kicker:"Dạng 2",title:"Đếm số đường thẳng",children:[{t:"p",text:"Cho ba điểm phân biệt $A$, $B$, $C$ không thẳng hàng. Vẽ các đường thẳng đi qua từng cặp điểm."},{t:"figure",id:"t6-c8-b32-h12"},{t:"p",text:"Các đường thẳng vẽ được là $AB$, $AC$, $BC$."},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }3\\text{ đường thẳng phân biệt.}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Nếu ba điểm phân biệt thẳng hàng thì chỉ có một đường thẳng đi qua các cặp điểm đó."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Kí hiệu",text:"Thuộc: $\\in$; không thuộc: $\\notin$; song song: $\\parallel$."},{label:"Tránh nhầm",text:"Đường thẳng $AB$ và đường thẳng $BA$ không phải là hai đường thẳng khác nhau. Khi đếm, mỗi đường thẳng phân biệt chỉ được tính một lần."},{label:"Thực tế",text:"Các cây trồng trên cùng một hàng thẳng cho hình ảnh các điểm thẳng hàng; hai thanh ray thẳng của đường sắt cho hình ảnh hai đường thẳng song song."}]}]}],objectives:`Nhận biết điểm, đường thẳng, điểm thuộc và không thuộc đường thẳng.

Nhận biết ba điểm thẳng hàng và vị trí tương đối của hai đường thẳng; đọc, viết các kí hiệu hình học.`,expansion:[],expansionEnabled:!1,status:"published"},qh={schema:Lh,kind:_h,updatedAt:Vh,updatedBy:Ph,data:Gh},Eh=3,Qh="lesson",Oh="2026-11-29T17:04:24+07:00",Kh="tmath-admin",Zh={id:"t6-c8-b33",kind:"lesson",chapterId:"chuong-8",number:33,title:"Điểm nằm giữa hai điểm. Tia",kicker:"Toán 6 · Chương VIII · Bài 33",chips:["Điểm nằm giữa","Cùng phía và khác phía","Tia","Hai tia đối nhau","Hai tia trùng nhau"],source:"content-sources/chuong-8/T6-C8-B33.tex",parts:[{title:"Điểm nằm giữa hai điểm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Tính chất",title:"Điểm nằm giữa",children:[{t:"p",text:"Trong ba điểm phân biệt thẳng hàng, có một và chỉ một điểm nằm giữa hai điểm còn lại."},{t:"figure",id:"t6-c8-b33-h1"},{t:"list",items:[[{t:"p",text:"Điểm $M$ nằm giữa hai điểm $A$ và $B$."}],[{t:"p",text:"Điểm $A$ không nằm giữa $M$ và $B$."}],[{t:"p",text:"Điểm $B$ không nằm giữa $A$ và $M$."}]]}]},{t:"card",kicker:"Lưu ý",title:"Điều kiện nằm giữa",children:[{t:"p",text:"Nếu một điểm nằm giữa hai điểm khác thì ba điểm đó thẳng hàng."},{t:"figure",id:"t6-c8-b33-h2"},{t:"p",text:"Trong hình trên, ba điểm $A$, $B$, $C$ không thẳng hàng."},{t:"p",text:"Vì vậy, điểm $C$ không nằm giữa hai điểm $A$ và $B$."},{t:"box",variant:"highlight",children:[{t:"p",text:"Muốn xác định điểm nằm giữa, trước hết cần quan sát xem ba điểm có cùng nằm trên một đường thẳng hay không."}]}]}]}]},{title:"Hai điểm cùng phía và khác phía",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quan hệ",title:"Hai điểm cùng phía",children:[{t:"figure",id:"t6-c8-b33-h3"},{t:"p",text:"Hai điểm $A$ và $B$ nằm cùng phía đối với điểm $O$."},{t:"p",text:"Điểm $O$ không nằm giữa hai điểm $A$ và $B$."},{t:"box",variant:"hint",children:[{t:"p",text:"Hai điểm cùng phía nằm về cùng một phía của điểm được chọn làm mốc trên đường thẳng."}]}]},{t:"card",kicker:"Quan hệ",title:"Hai điểm khác phía",children:[{t:"figure",id:"t6-c8-b33-h4"},{t:"p",text:"Hai điểm $A$ và $B$ nằm khác phía đối với điểm $O$."},{t:"p",text:"Điểm $O$ nằm giữa hai điểm $A$ và $B$."},{t:"box",variant:"hint",children:[{t:"p",text:"Hai điểm khác phía nằm về hai phía khác nhau của điểm được chọn làm mốc trên đường thẳng."}]}]}]}]},{title:"Đọc và nhận biết vị trí các điểm",kind:"core",blocks:[{t:"card",kicker:"Ví dụ",title:"Quan sát bốn điểm thẳng hàng",children:[{t:"figure",id:"t6-c8-b33-h5"},{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Quan hệ nằm giữa",children:[{t:"p",text:"$B$ nằm giữa $A$ và $C$.\\\\ $C$ nằm giữa $B$ và $D$.\\\\ $B,C$ đều nằm giữa $A$ và $D$."}]},{t:"box",variant:"labeled",title:"Quan hệ cùng phía, khác phía",children:[{t:"p",text:"$A,C$ khác phía đối với $B$.\\\\ $C,D$ cùng phía đối với $B$.\\\\ $A,B$ cùng phía đối với $C$."}]}]}]},{t:"note",items:[{label:"Ghi nhớ",text:"Với ba điểm phân biệt thẳng hàng, điểm nằm giữa chia hai điểm còn lại về hai phía khác nhau."},{label:"Vẽ hình",text:"Muốn vẽ điểm $M$ nằm giữa $A$ và $B$, đặt thước qua $A$, $B$ rồi đánh dấu $M$ ở phần nằm giữa hai điểm đó."}]}]},{title:"Tia và cách gọi tên tia",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Tia",children:[{t:"p",text:"Hình gồm điểm $O$ và một phần đường thẳng bị chia ra bởi điểm $O$ được gọi là một tia gốc $O$."},{t:"figure",id:"t6-c8-b33-h6"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Tia }Ox$"}]},{t:"list",items:[[{t:"p",text:"Điểm $O$ là gốc của tia."}],[{t:"p",text:"Tia không bị giới hạn về một phía."}],[{t:"p",text:"Khi đọc tên tia, đọc tên gốc trước."}]]}]},{t:"card",kicker:"Kiến thức",title:"Tia đi qua một điểm",children:[{t:"p",text:"Nếu $A$ và $B$ là hai điểm phân biệt thì tia gốc $A$ đi qua $B$ được gọi là tia $AB$."},{t:"figure",id:"t6-c8-b33-h7"},{t:"box",variant:"highlight",children:[{t:"p",text:"Tia $AB$ và tia $BA$ là hai tia khác nhau vì có gốc khác nhau."}]}]}]}]},{title:"Hai tia đối nhau và hai tia trùng nhau",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Hai tia đối nhau",children:[{t:"p",text:"Hai tia chung gốc và tạo thành một đường thẳng được gọi là hai tia đối nhau."},{t:"figure",id:"t6-c8-b33-h8"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Tia }Ox\\text{ và tia }Oy\\text{ đối nhau.}$"}]},{t:"list",items:[[{t:"p",text:"Có chung gốc $O$."}],[{t:"p",text:"Nằm trên cùng một đường thẳng."}],[{t:"p",text:"Hướng về hai phía khác nhau."}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Mỗi điểm trên một đường thẳng là gốc chung của hai tia đối nhau."}]}]},{t:"card",kicker:"Định nghĩa",title:"Hai tia trùng nhau",children:[{t:"p",text:"Hai tia có chung gốc và cùng gồm những điểm như nhau được gọi là hai tia trùng nhau."},{t:"figure",id:"t6-c8-b33-h9"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Tia }OA\\text{ và tia }OB\\text{ trùng nhau.}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Nếu $A,B$ cùng phía đối với $O$ trên một đường thẳng thì hai tia $OA$ và $OB$ trùng nhau."}]}]}]}]},{title:"Phân biệt đường thẳng, tia và đoạn thẳng",kind:"core",blocks:[{t:"card",kicker:"So sánh",title:"Nhận biết qua hình vẽ",children:[{t:"figure",id:"t6-c8-b33-h10"},{t:"table",rows:[[{text:"Hình"},{text:"Đặc điểm"},{text:"Giới hạn"}],[{text:"Đường thẳng"},{text:"Không có gốc"},{text:"Không giới hạn hai phía"}],[{text:"Tia"},{text:"Có một gốc"},{text:"Không giới hạn một phía"}],[{text:"Đoạn thẳng"},{text:"Có hai đầu mút"},{text:"Giới hạn hai phía"}]]}]}]},{title:"Các dạng toán về tia",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Gọi tên các tia",children:[{t:"figure",id:"t6-c8-b33-h11"},{t:"p",text:"Các tia gốc $O$ có thể gọi tên là $Ox$, $Oy$, $OA$, $OB$, $OC$."},{t:"props",items:[{sym:"Trùng nhau",text:"$OA$ và $Ox$;\\\\ $OB$, $OC$ và $Oy$."},{sym:"Đối nhau",text:"$OA$ và $OB$;\\\\ $OA$ và $OC$."},{sym:"Số tia phân biệt",text:"Có đúng hai tia gốc $O$ trên đường thẳng $xy$."}]}]},{t:"card",kicker:"Dạng 2",title:"Đếm các cặp tia đối nhau",children:[{t:"figure",id:"t6-c8-b33-h12"},{t:"p",text:"Trên đường thẳng $xy$ có ba điểm phân biệt $A$, $B$, $C$."},{t:"list",items:[[{t:"p",text:"Gốc $A$: hai tia $Ax$ và $Ay$."}],[{t:"p",text:"Gốc $B$: hai tia $Bx$ và $By$."}],[{t:"p",text:"Gốc $C$: hai tia $Cx$ và $Cy$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{aligned} &6\\text{ tia phân biệt}\\\\ &3\\text{ cặp tia đối nhau} \\end{aligned}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Gọi tên tia",text:"Chữ cái đầu tiên trong tên tia là gốc của tia."},{label:"Đối nhau",text:"Chung gốc, cùng đường thẳng và khác hướng."},{label:"Trùng nhau",text:"Chung gốc, cùng đường thẳng và cùng hướng. Khi đếm số tia phân biệt, các tia trùng nhau chỉ được tính một lần."}]}]}],objectives:`Nhận biết điểm nằm giữa, hai điểm cùng phía hoặc khác phía.

Gọi tên tia, nhận biết hai tia đối nhau và hai tia trùng nhau; phân biệt đường thẳng, tia, đoạn thẳng.`,expansion:[],expansionEnabled:!1,status:"published"},Uh={schema:Eh,kind:Qh,updatedAt:Oh,updatedBy:Kh,data:Zh},Rh=3,Xh="lesson",Wh="2026-11-29T17:04:24+07:00",Yh="tmath-admin",Jh={id:"t6-c8-b34",kind:"lesson",chapterId:"chuong-8",number:34,title:"Đoạn thẳng. Độ dài đoạn thẳng",kicker:"Toán 6 · Chương VIII · Bài 34",chips:["Đoạn thẳng","Giao điểm","Đo độ dài","So sánh","Tính độ dài"],source:"content-sources/chuong-8/T6-C8-B34.tex",parts:[{title:"Đoạn thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Đoạn thẳng",children:[{t:"p",text:"Đoạn thẳng $AB$ là hình gồm hai điểm $A$, $B$ và tất cả các điểm nằm giữa $A$ và $B$."},{t:"figure",id:"t6-c8-b34-h1"},{t:"list",items:[[{t:"p",text:"Hai điểm $A$, $B$ là hai mút của đoạn thẳng."}],[{t:"p",text:"Điểm $M$ thuộc đoạn thẳng $AB$."}],[{t:"p",text:"Đoạn thẳng $AB$ và đoạn thẳng $BA$ là cùng một đoạn thẳng."}]]}]},{t:"card",kicker:"So sánh",title:"Đường thẳng, tia, đoạn thẳng",children:[{t:"figure",id:"t6-c8-b34-h2"},{t:"props",items:[{sym:"Đường thẳng",text:"Không giới hạn về hai phía."},{sym:"Tia",text:"Có một gốc, không giới hạn về một phía."},{sym:"Đoạn thẳng",text:"Có hai mút, giới hạn về hai phía."}]}]}]}]},{title:"Đoạn thẳng cắt đoạn thẳng, tia và đường thẳng",kind:"core",blocks:[{t:"grid",cols:3,children:[{t:"card",kicker:"Giao điểm",title:"Hai đoạn thẳng",children:[{t:"figure",id:"t6-c8-b34-h3"},{t:"p",text:"Đoạn thẳng $AB$ và đoạn thẳng $CD$ cắt nhau tại $I$."}]},{t:"card",kicker:"Giao điểm",title:"Đoạn thẳng và tia",children:[{t:"figure",id:"t6-c8-b34-h4"},{t:"p",text:"Đoạn thẳng $AB$ và tia $Ox$ cắt nhau tại $M$."}]},{t:"card",kicker:"Giao điểm",title:"Đoạn và đường thẳng",children:[{t:"figure",id:"t6-c8-b34-h5"},{t:"p",text:"Đoạn thẳng $AB$ và đường thẳng $d$ cắt nhau tại $N$."}]}]}]},{title:"Nhận biết và đếm đoạn thẳng",kind:"core",blocks:[{t:"card",kicker:"Ví dụ",title:"Các đoạn thẳng tạo bởi bốn điểm",children:[{t:"figure",id:"t6-c8-b34-h6"},{t:"p",text:"Các đoạn thẳng có hai mút là hai trong bốn điểm đã cho:"},{t:"box",variant:"formula",children:[{t:"p",text:"$AB,\\ AC,\\ AD,\\ BC,\\ BD,\\ CD$"}]},{t:"p",text:"Có tất cả $6$ đoạn thẳng phân biệt."},{t:"box",variant:"hint",children:[{t:"p",text:"Các nét cong chỉ dùng để đánh dấu từng cặp mút. Khi đếm, mỗi cặp hai điểm phân biệt xác định một đoạn thẳng."}]}]}]},{title:"Độ dài đoạn thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Độ dài đoạn thẳng",children:[{t:"p",text:"Mỗi đoạn thẳng có một độ dài là một số dương."},{t:"p",text:"Độ dài đoạn thẳng $AB$ còn được gọi là khoảng cách giữa hai điểm $A$ và $B$."},{t:"figure",id:"t6-c8-b34-h7"},{t:"box",variant:"formula",children:[{t:"p",text:"$AB=BA=4\\text{ cm}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các đơn vị đo độ dài thường dùng: mm, cm, dm, m, km."}]},{t:"box",variant:"highlight",children:[{t:"p",text:"$1\\text{ cm}=10\\text{ mm}$."},{t:"p",text:"$1\\text{ m}=10\\text{ dm}=100\\text{ cm}$."}]}]},{t:"card",kicker:"Thực hành",title:"Đo độ dài đoạn thẳng",children:[{t:"list",items:[[{t:"p",text:"Đặt thước dọc theo đoạn thẳng."}],[{t:"p",text:"Đặt vạch số $0$ trùng với một mút."}],[{t:"p",text:"Đọc số chỉ tại mút còn lại."}]]},{t:"figure",id:"t6-c8-b34-h8"},{t:"box",variant:"formula",children:[{t:"p",text:"$AB=3{,}6\\text{ cm}=36\\text{ mm}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Nếu không đặt tại vạch $0$, lấy số chỉ lớn hơn trừ số chỉ nhỏ hơn."}]}]}]}]},{title:"So sánh độ dài các đoạn thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"So sánh hai đoạn thẳng",children:[{t:"p",text:"Hai đoạn thẳng được so sánh dựa vào độ dài của chúng."},{t:"figure",id:"t6-c8-b34-h9"},{t:"box",variant:"formula",children:[{t:"p",text:"$AB=CD<MN$"}]}]},{t:"card",kicker:"Dạng toán",title:"So sánh khác đơn vị",children:[{t:"p",text:"Cho các đoạn thẳng có độ dài:"},{t:"table",rows:[[{text:"Đoạn thẳng"},{text:"Độ dài"}],[{text:"$AB$"},{text:"$45$ mm"}],[{text:"$CD$"},{text:"$5{,}2$ cm"}],[{text:"$MN$"},{text:"$4$ cm"}]]},{t:"p",text:"Đổi $45$ mm $=4{,}5$ cm."},{t:"p",text:"Vì $4<4{,}5<5{,}2$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$MN<AB<CD$"}]},{t:"p",text:"Đoạn $MN$ ngắn nhất, đoạn $CD$ dài nhất."},{t:"box",variant:"hint",children:[{t:"p",text:"Đổi về cùng đơn vị đo trước khi so sánh."}]}]}]}]},{title:"Cộng độ dài các đoạn thẳng",kind:"core",blocks:[{t:"card",kicker:"Tính chất",title:"Khi một điểm nằm giữa hai điểm",children:[{t:"p",text:"Nếu điểm $M$ nằm giữa hai điểm $A$ và $B$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$AM+MB=AB$"}]},{t:"figure",id:"t6-c8-b34-h10"},{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Tính đoạn lớn",children:[{t:"p",text:"$AB=AM+MB$"}]},{t:"box",variant:"labeled",title:"Tính đoạn nhỏ",children:[{t:"p",text:"$AM=AB-MB$"}]},{t:"box",variant:"labeled",title:"Tính đoạn nhỏ",children:[{t:"p",text:"$MB=AB-AM$"}]}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các công thức trên áp dụng khi $M$ nằm giữa $A$ và $B$."}]}]}]},{title:"Tính độ dài và vận dụng thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng toán",title:"Tính độ dài chưa biết",children:[{t:"p",text:"Cho $M$ nằm giữa $A$ và $B$, biết $AB=9$ cm, $AM=3{,}5$ cm."},{t:"figure",id:"t6-c8-b34-h11"},{t:"p",text:"Vì $M$ nằm giữa $A$ và $B$ nên:"},{t:"math",tex:`\\begin{aligned}
      AM+MB&=AB\\\\
      MB&=AB-AM\\\\
        &=9-3{,}5=5{,}5.
    \\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"$MB=5{,}5\\text{ cm}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Đo khoảng cách thực tế",children:[{t:"p",text:"Ba cây $A$, $B$, $C$ được trồng trên một hàng thẳng, cây $B$ nằm giữa hai cây còn lại."},{t:"p",text:"Biết $AB=2{,}5$ m và $BC=3$ m."},{t:"figure",id:"t6-c8-b34-h12"},{t:"p",text:"Khoảng cách giữa cây $A$ và cây $C$ là:"},{t:"math",tex:"AC=AB+BC=2{,}5+3=5{,}5."},{t:"box",variant:"highlight",children:[{t:"p",text:"$AC=5{,}5\\text{ m}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Nhận biết",text:"Đoạn thẳng có hai mút; đoạn thẳng $AB$ và $BA$ là cùng một đoạn thẳng."},{label:"Đo và so sánh",text:"Đọc đúng vạch chia của thước và thống nhất đơn vị đo."},{label:"Tính độ dài",text:"Xác định điểm nằm giữa trước khi sử dụng công thức cộng độ dài các đoạn thẳng."}]}]}],objectives:`Nhận biết, vẽ và đếm đoạn thẳng.

Đo và so sánh độ dài đoạn thẳng; vận dụng quan hệ cộng độ dài để tính khoảng cách.`,expansion:[],expansionEnabled:!1,status:"published"},Fh={schema:Rh,kind:Xh,updatedAt:Wh,updatedBy:Yh,data:Jh},ta=3,na="lesson",ea="2026-11-29T17:04:24+07:00",ia="tmath-admin",ca={id:"t6-c8-b35",kind:"lesson",chapterId:"chuong-8",number:35,title:"Trung điểm của đoạn thẳng",kicker:"Toán 6 · Chương VIII · Bài 35",chips:["Nhận biết trung điểm","Tính độ dài","Vẽ trung điểm","Vận dụng"],source:"content-sources/chuong-8/T6-C8-B35.tex",parts:[{title:"Khái niệm trung điểm của đoạn thẳng",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Trung điểm của đoạn thẳng",children:[{t:"p",text:"Trung điểm $M$ của đoạn thẳng $AB$ là điểm nằm giữa hai điểm $A$, $B$ và cách đều hai điểm đó."},{t:"figure",id:"t6-c8-b35-h1"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\begin{cases} M\\text{ nằm giữa }A,B\\\\ MA=MB \\end{cases}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Trung điểm của đoạn thẳng còn được gọi là điểm chính giữa của đoạn thẳng đó."}]}]},{t:"card",kicker:"Tính chất",title:"Độ dài liên quan đến trung điểm",children:[{t:"p",text:"Nếu $M$ là trung điểm của đoạn thẳng $AB$ thì:"},{t:"box",variant:"formula",children:[{t:"p",text:"$MA=MB=\\dfrac{AB}{2}$"}]},{t:"figure",id:"t6-c8-b35-h2"},{t:"subtitle",text:"Ví dụ"},{t:"p",text:"Cho $AB=8$ cm, $M$ là trung điểm của $AB$."},{t:"p",text:"Khi đó:"},{t:"math",tex:"MA=MB=\\dfrac{8}{2}=4\\text{ cm}."},{t:"box",variant:"highlight",children:[{t:"p",text:"Mỗi đoạn thẳng có hai mút phân biệt chỉ có một trung điểm."}]}]}]}]},{title:"Điều kiện nhận biết trung điểm",kind:"core",blocks:[{t:"card",kicker:"Nhận biết",title:"Phân biệt ba trường hợp",children:[{t:"grid",cols:3,children:[{t:"box",variant:"labeled",title:"Trường hợp 1",children:[{t:"figure",id:"t6-c8-b35-h3"},{t:"p",text:"$M$ nằm giữa $A,B$."},{t:"p",text:"$MA=MB$."}]},{t:"box",variant:"labeled",title:"Trường hợp 2",children:[{t:"figure",id:"t6-c8-b35-h4"},{t:"p",text:"$M$ nằm giữa $A,B$."},{t:"p",text:"$MA\\ne MB$."}]},{t:"box",variant:"labeled",title:"Trường hợp 3",children:[{t:"figure",id:"t6-c8-b35-h5"},{t:"p",text:"$MA=MB$."},{t:"p",text:"$M$ không nằm giữa $A,B$."}]}]},{t:"list",items:[[{t:"p",text:"Trung điểm"}],[{t:"p",text:"Không là trung điểm"}],[{t:"p",text:"Không là trung điểm"}]]}]},{t:"note",items:[{label:"Điều kiện",text:"Để kết luận $M$ là trung điểm của $AB$, cần đồng thời có hai điều kiện: $M$ nằm giữa $A,B$ và $MA=MB$."},{label:"Tránh nhầm",text:"Chỉ biết $MA=MB$ hoặc chỉ biết $M$ nằm giữa $A,B$ thì chưa đủ để kết luận $M$ là trung điểm của $AB$."}]}]},{title:"Cách xác định trung điểm",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Thực hành",title:"Dùng thước có chia khoảng",children:[{t:"p",text:"Xác định trung điểm $M$ của đoạn thẳng $AB$ dài $6$ cm."},{t:"list",items:[[{t:"p",text:"Tính $AB:2=6:2=3$ cm."}],[{t:"p",text:"Đặt vạch $0$ của thước tại $A$."}],[{t:"p",text:"Đánh dấu điểm $M$ tại vạch $3$ cm trên đoạn thẳng $AB$."}]]},{t:"figure",id:"t6-c8-b35-h6"},{t:"box",variant:"highlight",children:[{t:"p",text:"$MA=MB=3\\text{ cm}$"}]}]},{t:"card",kicker:"Thực hành",title:"Dùng cách gấp giấy",children:[{t:"list",items:[[{t:"p",text:"Vẽ đoạn thẳng $AB$ trên giấy."}],[{t:"p",text:"Gấp giấy sao cho điểm $A$ trùng với điểm $B$."}],[{t:"p",text:"Mở giấy, đánh dấu giao điểm $M$ của nếp gấp với đoạn thẳng $AB$."}]]},{t:"figure",id:"t6-c8-b35-h7"},{t:"p",text:"Điểm $M$ vừa xác định là trung điểm của đoạn thẳng $AB$."}]}]}]},{title:"Các dạng toán về trung điểm",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Tính độ dài mỗi nửa",children:[{t:"p",text:"Cho $M$ là trung điểm của đoạn thẳng $AB$ có độ dài $10$ cm. Tính $MA$ và $MB$."},{t:"figure",id:"t6-c8-b35-h8"},{t:"p",text:"Vì $M$ là trung điểm của $AB$ nên:"},{t:"math",tex:`MA=MB=\\dfrac{AB}{2}
    =\\dfrac{10}{2}.`},{t:"box",variant:"highlight",children:[{t:"p",text:"$MA=MB=5\\text{ cm}$"}]}]},{t:"card",kicker:"Dạng 2",title:"Tính độ dài đoạn thẳng",children:[{t:"p",text:"Cho $M$ là trung điểm của đoạn thẳng $AB$, biết $MA=3{,}5$ cm. Tính $AB$."},{t:"figure",id:"t6-c8-b35-h9"},{t:"p",text:"Vì $M$ là trung điểm của $AB$ nên:"},{t:"math",tex:`\\begin{aligned}
      AB&=2\\cdot MA\\\\
        &=2\\cdot3{,}5=7\\text{ cm}.
    \\end{aligned}`},{t:"box",variant:"highlight",children:[{t:"p",text:"$AB=7\\text{ cm}$"}]}]},{t:"card",kicker:"Dạng 3",title:"Nhận biết trung điểm",children:[{t:"p",text:"Cho $M$ nằm giữa $A$ và $B$, biết $AM=4$ cm, $AB=8$ cm."},{t:"p",text:"Hỏi $M$ có là trung điểm của $AB$ không?"},{t:"figure",id:"t6-c8-b35-h10"},{t:"p",text:"Vì $M$ nằm giữa $A$ và $B$ nên:"},{t:"math",tex:"MB=AB-AM=8-4=4\\text{ cm}."},{t:"p",text:"Ta có $MA=MB=4$ cm."},{t:"p",text:"Vậy $M$ là trung điểm của đoạn thẳng $AB$."}]},{t:"card",kicker:"Dạng 4",title:"Hai trung điểm liên tiếp",children:[{t:"p",text:"Cho $AB=12$ cm. Điểm $M$ là trung điểm của $AB$, điểm $N$ là trung điểm của $AM$. Tính $AN$ và $NB$."},{t:"figure",id:"t6-c8-b35-h11"},{t:"p",text:"Vì $M$ là trung điểm của $AB$ nên:"},{t:"math",tex:"AM=MB=12:2=6\\text{ cm}."},{t:"p",text:"Vì $N$ là trung điểm của $AM$ nên:"},{t:"math",tex:"AN=NM=6:2=3\\text{ cm}."},{t:"p",text:"Do $N$ nằm giữa $A$ và $B$ nên:"},{t:"math",tex:"NB=AB-AN=12-3=9\\text{ cm}."}]}]}]},{title:"Vận dụng trong thực tế",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Vận dụng",title:"Xác định chính giữa thanh gỗ",children:[{t:"p",text:"Một thanh gỗ dài $120$ cm. Cần đánh dấu vị trí chính giữa thanh gỗ."},{t:"figure",id:"t6-c8-b35-h12"},{t:"p",text:"Vị trí chính giữa cách mỗi đầu thanh gỗ:"},{t:"box",variant:"formula",children:[{t:"p",text:"$120:2=60\\text{ cm}$"}]}]},{t:"card",kicker:"Vận dụng",title:"Chia đều sợi dây",children:[{t:"p",text:"Một sợi dây dài $8{,}4$ m. Người ta căng thẳng sợi dây rồi cắt tại vị trí chính giữa."},{t:"figure",id:"t6-c8-b35-h13"},{t:"p",text:"Độ dài mỗi phần dây sau khi cắt là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$8{,}4:2=4{,}2\\text{ m}$"}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"grid",cols:3,children:[{t:"tip",title:"Nhận biết",children:[{t:"p",text:"$M$ là trung điểm của $AB$ khi:"},{t:"box",variant:"gray",children:[{t:"p",text:"$\\begin{cases} M\\text{ nằm giữa }A,B\\\\ MA=MB \\end{cases}$"}]}]},{t:"tip",title:"Tìm một nửa",children:[{t:"p",text:"Nếu $M$ là trung điểm của $AB$ thì:"},{t:"box",variant:"gray",children:[{t:"p",text:"$MA=MB=\\dfrac{AB}{2}$"}]}]},{t:"tip",title:"Tìm đoạn lớn",children:[{t:"p",text:"Nếu $M$ là trung điểm của $AB$ thì:"},{t:"box",variant:"gray",children:[{t:"p",text:"$AB=2\\cdot MA$"}]},{t:"p",text:"Hoặc $AB=2\\cdot MB$."}]}]}]}],objectives:`Nhận biết trung điểm của đoạn thẳng dựa trên hai điều kiện: nằm giữa và cách đều hai đầu mút.

Xác định, vẽ trung điểm và tính độ dài các đoạn thẳng liên quan.`,expansion:[],expansionEnabled:!1,status:"published"},ha={schema:ta,kind:na,updatedAt:ea,updatedBy:ia,data:ca},aa=3,sa="lesson",oa="2026-11-29T17:04:24+07:00",da="tmath-admin",la={id:"t6-c8-b36",kind:"lesson",chapterId:"chuong-8",number:36,title:"Góc",kicker:"Toán 6 · Chương VIII · Bài 36",chips:["Khái niệm góc","Đỉnh và cạnh","Góc bẹt","Điểm trong của góc","Đếm góc"],source:"content-sources/chuong-8/T6-C8-B36.tex",parts:[{title:"Góc và các yếu tố của góc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Góc",children:[{t:"p",text:"Góc là hình gồm hai tia chung gốc."},{t:"p",text:"Gốc chung của hai tia gọi là đỉnh của góc. Hai tia gọi là hai cạnh của góc."},{t:"figure",id:"t6-c8-b36-h1"},{t:"props",items:[{sym:"Tên góc",text:"Góc $xOy$"},{sym:"Đỉnh",text:"$O$"},{sym:"Hai cạnh",text:"$Ox$ và $Oy$"},{sym:"Kí hiệu",text:"$\\widehat{xOy}$"}]}]},{t:"card",kicker:"Kiến thức",title:"Cách gọi tên góc",children:[{t:"p",text:"Có thể gọi tên góc bằng ba chữ cái, trong đó chữ cái chỉ đỉnh nằm ở giữa."},{t:"figure",id:"t6-c8-b36-h2"},{t:"p",text:"Các cách gọi tên góc trong hình:"},{t:"list",items:[[{t:"p",text:"Góc $xOy$ hoặc góc $yOx$."}],[{t:"p",text:"Góc $AOB$ hoặc góc $BOA$."}],[{t:"p",text:"Góc $O$ nếu không gây nhầm lẫn."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{xOy}=\\widehat{yOx} =\\widehat{AOB}=\\widehat{BOA}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các kí hiệu trên cùng chỉ một góc trong hình."}]}]}]}]},{title:"Góc bẹt và cách vẽ góc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Định nghĩa",title:"Góc bẹt",children:[{t:"p",text:"Góc bẹt là góc có hai cạnh là hai tia đối nhau."},{t:"figure",id:"t6-c8-b36-h3"},{t:"list",items:[[{t:"p",text:"Đỉnh của góc bẹt là $O$."}],[{t:"p",text:"Hai cạnh là hai tia đối nhau $Ox$ và $Oy$."}],[{t:"p",text:"Hai cạnh tạo thành một đường thẳng."}]]},{t:"box",variant:"highlight",children:[{t:"p",text:"Nếu $O$ nằm giữa hai điểm $A$ và $B$ thì góc $AOB$ là góc bẹt."}]}]},{t:"card",kicker:"Thực hành",title:"Vẽ góc",children:[{t:"p",text:"Vẽ góc $xOy$ bằng thước thẳng."},{t:"list",items:[[{t:"p",text:"Bước 1: Đánh dấu điểm $O$."}],[{t:"p",text:"Bước 2: Vẽ tia $Ox$."}],[{t:"p",text:"Bước 3: Vẽ tia $Oy$ khác tia $Ox$."}]]},{t:"figure",id:"t6-c8-b36-h4"},{t:"box",variant:"hint",children:[{t:"p",text:"Hai tia phải có chung gốc là đỉnh của góc cần vẽ."}]}]}]},{t:"note",items:[{label:"Gọi tên",text:"Khi viết tên góc bằng ba chữ cái, chữ cái chỉ đỉnh luôn nằm ở giữa."},{label:"Tránh nhầm",text:"Góc $AOB$ có đỉnh $O$; góc $OAB$ có đỉnh $A$. Hai cách viết này không thể tùy ý thay thế cho nhau."}]}]},{title:"Điểm trong của một góc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Khái niệm",title:"Điểm trong của góc",children:[{t:"p",text:"Với góc không bẹt, điểm nằm trong miền trong của góc được gọi là điểm trong của góc."},{t:"figure",id:"t6-c8-b36-h5"},{t:"p",text:"Trong hình, các điểm $M$ và $N$ nằm trong góc $xOy$."},{t:"box",variant:"hint",children:[{t:"p",text:"Phần tô màu minh họa một phần miền trong của góc. Miền trong không bị giới hạn bởi cung tròn minh họa."}]}]},{t:"card",kicker:"Nhận biết",title:"Điểm không nằm trong góc",children:[{t:"p",text:"Điểm nằm trên cạnh, tại đỉnh hoặc ở ngoài miền trong của góc không phải là điểm trong của góc."},{t:"figure",id:"t6-c8-b36-h6"},{t:"props",items:[{sym:"Điểm trong",text:"$M$"},{sym:"Trên hai cạnh",text:"$A$, $B$"},{sym:"Ngoài góc",text:"$C$, $D$"},{sym:"Đỉnh góc",text:"$O$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Các điểm $A,B,C,D,O$ đều không phải là điểm trong của góc $xOy$."}]}]}]}]},{title:"Các dạng toán thường gặp",kind:"example",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Dạng 1",title:"Gọi tên và đếm góc",children:[{t:"p",text:"Cho ba tia phân biệt $Ox$, $Oy$, $Oz$ chung gốc $O$."},{t:"figure",id:"t6-c8-b36-h7"},{t:"p",text:"Các góc tạo bởi ba tia đã cho là:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{xOy},\\quad \\widehat{xOz},\\quad \\widehat{yOz}$"}]},{t:"p",text:"Có tất cả $3$ góc phân biệt."},{t:"box",variant:"hint",children:[{t:"p",text:"Mỗi cặp hai tia phân biệt chung gốc tạo thành một góc."}]}]},{t:"card",kicker:"Dạng 2",title:"Đếm góc có góc bẹt",children:[{t:"p",text:"Cho bốn tia phân biệt $Ox$, $Oy$, $Oz$, $Ot$ như hình vẽ."},{t:"figure",id:"t6-c8-b36-h8"},{t:"list",items:[[{t:"p",text:"Ghép $Ox$: $\\widehat{xOy}$, $\\widehat{xOz}$, $\\widehat{xOt}$."}],[{t:"p",text:"Ghép $Oy$: $\\widehat{yOz}$, $\\widehat{yOt}$."}],[{t:"p",text:"Ghép $Oz$: $\\widehat{zOt}$."}]]},{t:"box",variant:"formula",children:[{t:"p",text:"$\\text{Có }3+2+1=6\\text{ góc.}$"}]},{t:"p",text:"Trong đó $\\widehat{xOt}$ là góc bẹt."}]},{t:"card",kicker:"Dạng 3",title:"Xác định đỉnh và cạnh",children:[{t:"figure",id:"t6-c8-b36-h9"},{t:"table",rows:[[{text:"Góc"},{text:"Đỉnh"},{text:"Hai cạnh"}],[{text:"$\\widehat{BAC}$"},{text:"$A$"},{text:"$AB$, $AC$"}],[{text:"$\\widehat{ABC}$"},{text:"$B$"},{text:"$BA$, $BC$"}],[{text:"$\\widehat{ACB}$"},{text:"$C$"},{text:"$CA$, $CB$"}]]},{t:"box",variant:"hint",children:[{t:"p",text:"Các cạnh của góc là các tia tương ứng, không phải chỉ là các đoạn thẳng được vẽ trong tam giác."}]}]},{t:"card",kicker:"Dạng 4",title:"Vẽ điểm trong của góc",children:[{t:"p",text:"Cho góc $AOB$. Vẽ điểm $M$ nằm trong góc $AOB$ và điểm $N$ không nằm trong góc đó."},{t:"figure",id:"t6-c8-b36-h10"},{t:"list",items:[[{t:"p",text:"Vẽ hai tia $OA$ và $OB$ chung gốc."}],[{t:"p",text:"Đánh dấu $M$ trong miền trong của góc."}],[{t:"p",text:"Đánh dấu $N$ ở ngoài miền trong."}]]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Nhận biết góc",text:"Hai tia chung gốc tạo thành một góc; gốc chung là đỉnh, hai tia là hai cạnh."},{label:"Góc bẹt",text:"Hai cạnh của góc bẹt là hai tia đối nhau."},{label:"Đếm góc",text:"Mỗi cặp tia phân biệt chung gốc chỉ được tính một lần; $\\widehat{xOy}$ và $\\widehat{yOx}$ cùng chỉ một góc."},{label:"Điểm trong",text:"Điểm thuộc cạnh hoặc trùng với đỉnh không phải là điểm trong của góc."}]}]}],objectives:`Nhận biết góc, đỉnh, hai cạnh và góc bẹt.

Gọi tên, vẽ góc, nhận biết điểm trong của góc và đếm các góc trên hình.`,expansion:[],expansionEnabled:!1,status:"published"},ra={schema:aa,kind:sa,updatedAt:oa,updatedBy:da,data:la},ga=3,ua="lesson",$a="2026-11-29T17:04:24+07:00",xa="tmath-admin",ma={id:"t6-c8-b37",kind:"lesson",chapterId:"chuong-8",number:37,title:"Số đo góc",kicker:"Toán 6 · Chương VIII · Bài 37",chips:["Số đo góc","Đo góc","Vẽ góc","So sánh góc","Các góc đặc biệt"],source:"content-sources/chuong-8/T6-C8-B37.tex",parts:[{title:"Số đo góc và cách đo góc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Kiến thức",title:"Số đo của một góc",children:[{t:"p",text:"Mỗi góc có một số đo. Đơn vị đo góc thường dùng là độ, kí hiệu là $^\\circ$."},{t:"figure",id:"t6-c8-b37-h1"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{xOy}=60^\\circ$"}]},{t:"list",items:[[{t:"p",text:"Số đo của góc bẹt bằng $180^\\circ$."}],[{t:"p",text:"Số đo mỗi góc không vượt quá $180^\\circ$."}],[{t:"p",text:"Dụng cụ đo góc là thước đo góc."}]]}]},{t:"card",kicker:"Thực hành",title:"Cách đo một góc",children:[{t:"list",items:[[{t:"p",text:"Đặt tâm thước trùng với đỉnh góc."}],[{t:"p",text:"Đặt một cạnh của góc đi qua vạch $0^\\circ$."}],[{t:"p",text:"Đọc số đo tại vạch mà cạnh còn lại đi qua, trên đúng hàng số."}]]},{t:"figure",id:"t6-c8-b37-h2"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{xOy}=60^\\circ$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Đọc hàng số bắt đầu từ vạch $0^\\circ$ ứng với cạnh $Ox$."}]}]}]}]},{title:"Vẽ góc có số đo cho trước",kind:"core",blocks:[{t:"card",kicker:"Thực hành",title:"Vẽ góc có số đo 120 độ",children:[{t:"grid",cols:2,children:[{t:"box",variant:"labeled",title:"Các bước thực hiện",children:[{t:"list",items:[[{t:"p",text:"Vẽ tia $Ox$."}],[{t:"p",text:"Đặt tâm thước tại $O$, vạch $0^\\circ$ nằm trên tia $Ox$."}],[{t:"p",text:"Đánh dấu điểm $M$ tại vạch $120^\\circ$."}],[{t:"p",text:"Vẽ tia $Oy$ đi qua $M$."}]]}]},{t:"box",variant:"labeled",title:"Hình minh họa",children:[{t:"figure",id:"t6-c8-b37-h3"},{t:"p",text:"$\\widehat{xOy}=120^\\circ$."}]}]}]},{t:"note",items:[{label:"Đặt thước",text:"Tâm thước phải trùng với đỉnh góc; một cạnh phải đi qua vạch $0^\\circ$."},{label:"Đọc số đo",text:"Không nhầm hai hàng số trên thước. Ước lượng độ mở của góc trước khi đọc kết quả."}]}]},{title:"So sánh hai góc",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Quy tắc",title:"So sánh góc",children:[{t:"p",text:"Hai góc được so sánh dựa vào số đo của chúng."},{t:"props",items:[{sym:"Bằng nhau",text:"Hai góc có cùng số đo."},{sym:"Lớn hơn",text:"Góc có số đo lớn hơn."},{sym:"Nhỏ hơn",text:"Góc có số đo nhỏ hơn."}]},{t:"figure",id:"t6-c8-b37-h4"},{t:"p",text:"Vì $40^\\circ<70^\\circ$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{A}<\\widehat{B}$"}]}]},{t:"card",kicker:"Ví dụ",title:"Sắp xếp các góc",children:[{t:"p",text:"Cho số đo bốn góc như sau:"},{t:"table",rows:[[{text:"Góc"},{text:"Số đo"}],[{text:"$\\widehat{A}$"},{text:"$125^\\circ$"}],[{text:"$\\widehat{B}$"},{text:"$45^\\circ$"}],[{text:"$\\widehat{C}$"},{text:"$90^\\circ$"}],[{text:"$\\widehat{D}$"},{text:"$45^\\circ$"}]]},{t:"p",text:"Vì $45^\\circ<90^\\circ<125^\\circ$ nên:"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{B}=\\widehat{D} <\\widehat{C}<\\widehat{A}$"}]},{t:"box",variant:"hint",children:[{t:"p",text:"Góc không phụ thuộc vào độ dài phần cạnh được vẽ mà phụ thuộc vào độ mở giữa hai cạnh."}]}]}]}]},{title:"Các góc đặc biệt",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Nhận biết",title:"Góc nhọn",children:[{t:"figure",id:"t6-c8-b37-h5"},{t:"box",variant:"formula",children:[{t:"p",text:"$0^\\circ<\\widehat{O}<90^\\circ$"}]},{t:"p",text:"Ví dụ: $30^\\circ$, $45^\\circ$, $60^\\circ$."}]},{t:"card",kicker:"Nhận biết",title:"Góc vuông",children:[{t:"figure",id:"t6-c8-b37-h6"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{O}=90^\\circ$"}]},{t:"p",text:"Có thể dùng êke để nhận biết góc vuông."}]},{t:"card",kicker:"Nhận biết",title:"Góc tù",children:[{t:"figure",id:"t6-c8-b37-h7"},{t:"box",variant:"formula",children:[{t:"p",text:"$90^\\circ<\\widehat{O}<180^\\circ$"}]},{t:"p",text:"Ví dụ: $100^\\circ$, $120^\\circ$, $150^\\circ$."}]},{t:"card",kicker:"Nhận biết",title:"Góc bẹt",children:[{t:"figure",id:"t6-c8-b37-h8"},{t:"box",variant:"formula",children:[{t:"p",text:"$\\widehat{O}=180^\\circ$"}]},{t:"p",text:"Hai cạnh của góc bẹt là hai tia đối nhau."}]}]}]},{title:"Nhận biết góc trong thực tế",kind:"core",blocks:[{t:"grid",cols:2,children:[{t:"card",kicker:"Thực hành",title:"Kiểm tra góc vuông bằng êke",children:[{t:"figure",id:"t6-c8-b37-h9"},{t:"p",text:"Đặt đỉnh góc vuông của êke trùng với đỉnh $O$."},{t:"p",text:"Nếu hai cạnh góc vuông của êke lần lượt nằm trên hai cạnh của góc $xOy$ thì góc đó là góc vuông."}]},{t:"card",kicker:"Vận dụng",title:"Góc tạo bởi hai kim đồng hồ",children:[{t:"figure",id:"t6-c8-b37-h10"},{t:"props",items:[{sym:"Lúc 3 giờ",text:"Hai kim tạo thành góc vuông $90^\\circ$."},{sym:"Lúc 6 giờ",text:"Hai kim tạo thành góc bẹt $180^\\circ$."}]}]}]}]},{title:"Ghi nhớ nhanh",kind:"summary",blocks:[{t:"note",items:[{label:"Ghi nhớ",text:"Góc nhọn nhỏ hơn góc vuông; góc tù lớn hơn góc vuông nhưng nhỏ hơn góc bẹt."},{label:"Phân loại",text:"Dựa vào số đo góc, không dựa vào độ dài phần cạnh được vẽ."}]}]}],objectives:`Đo, vẽ góc có số đo cho trước và so sánh hai góc.

Phân biệt các góc đặc biệt và nhận biết góc trong các tình huống thực tế.`,expansion:[],expansionEnabled:!1,status:"published"},ba={schema:ga,kind:ua,updatedAt:$a,updatedBy:xa,data:ma},pa=3,va="manifest",fa="2026-12-02T15:42:36+07:00",ka="tmath-admin",ya={contentVersion:9,digest:"11772f6c2c0bf1908d91b64f08665dbdf37bfb4b",builtAt:"2026-12-02T15:42:36+07:00",files:{"content/assessments.json":{sha1:"ce4d9155e87ccde87aaa74529bdadaf681f3e92d",size:5177},"content/assets/svg-gk1-a-h1.svg":{sha1:"dda7e3d97deecba5c07bb648d13e87fea7057740",size:9210},"content/assets/svg-gk1-b-h1.svg":{sha1:"692c2730df6c81a33456461c722174ba3bf8479b",size:9245},"content/assets/svg-gk1-b-h3.svg":{sha1:"a8c032014a4081298e373d310a7b3ac924ef445f",size:23226},"content/assets/svg-t6-c1-b7-h1.svg":{sha1:"ccb4fa22586f52686e46195f503c770c0a0fbbba",size:28708},"content/assets/svg-t6-c4-b20-h6.svg":{sha1:"514d23a89b864fa543685e68cf980f98ede7c810",size:22143},"content/assets/svg-t6-c4-b20-h7.svg":{sha1:"3fd62ad8cf5c3b56629d4abf9d9d1372a3c92eba",size:13507},"content/assets/svg-t6-c5-b21-h1.svg":{sha1:"028a0e3b7e92d99055125d0c197cf3a6ee8f02a9",size:8537},"content/assets/svg-t6-c5-on-tap-h1.svg":{sha1:"622ef811b055f5ca8a453d244df52137379771b9",size:11760},"content/assets/svg-t6-c6-b23-h1.svg":{sha1:"f028ea731a89393e47a0e6d704f8f285f43fb4fb",size:13631},"content/assets/svg-t6-c6-b23-h2.svg":{sha1:"3ff93ea8fffcababd5f797b768a7cb7323235e72",size:4071},"content/assets/svg-t6-c6-b23-h3.svg":{sha1:"5fb885f8e594fe29a247b8dd79797e9def5c7984",size:9228},"content/assets/svg-t6-c6-b24-h1.svg":{sha1:"fbd53cb3dd76156501a7f00f572e21a20b79e29a",size:5395},"content/assets/svg-t6-c6-b24-h2.svg":{sha1:"2fce8a8de4c17cc293f3a7fbfc4c49d4c7fbd44e",size:21778},"content/assets/svg-t6-c6-b25-h1.svg":{sha1:"d814111c8f2ff6a27a49b4b6b1c0b2e3c992e430",size:8912},"content/assets/svg-t6-c6-b25-h2.svg":{sha1:"6d76c8931065a5d03c76c159d9a5ac56213711ac",size:19164},"content/assets/svg-t6-c6-b25-h3.svg":{sha1:"c9b77516c740cc4acd25653cb05a64c2ec5313db",size:20250},"content/assets/svg-t6-c6-b26-h1.svg":{sha1:"f17030fe56cf638dece47989c208b56e35a58862",size:8260},"content/assets/svg-t6-c6-b26-h2.svg":{sha1:"54a396fe2fc2cd236e795e0640fd138901eb5f53",size:19931},"content/assets/svg-t6-c6-b26-h3.svg":{sha1:"c7d156964d3cfdf566086d16bd2c5a3d7916a102",size:11071},"content/assets/svg-t6-c6-b26-h4.svg":{sha1:"f627fd42a06bf96c1baec954b0cd49e02619a416",size:7715},"content/assets/svg-t6-c6-b27-h1.svg":{sha1:"2d634a0511886a976cef23f10ddcb380735eea60",size:21320},"content/assets/svg-t6-c6-b27-h2.svg":{sha1:"5a0f341c45c704988123fd8d1474bd0aca8eb4cf",size:15957},"content/assets/svg-t6-c6-b27-h3.svg":{sha1:"cacd29fb08ed2ee1548bb5b37cf200d8300ea018",size:35219},"content/assets/svg-t6-c7-b28-h1.svg":{sha1:"7ee86fdb4d731544a503e396343261a4dc8799aa",size:25550},"content/assets/svg-t6-c7-b28-h2.svg":{sha1:"498cecaf39b2b8c3583d93887c4391d966b1e42a",size:22648},"content/assets/svg-t6-c7-b28-h3.svg":{sha1:"c1f311241b224ca1d6d9576735356b290b304d57",size:21132},"content/assets/svg-t6-c7-b29-h1.svg":{sha1:"ec98e2610685c9f7efa906a4c1f9bc688fac20af",size:26974},"content/assets/svg-t6-c7-b29-h2.svg":{sha1:"1039d57275d12abe1ed3dc5e2472803de628acfd",size:27748},"content/assets/svg-t6-c7-b29-h3.svg":{sha1:"a06d32e3dd78a1eba9c359294ef6c3f7048b185c",size:27738},"content/assets/svg-t6-c7-b29-h4.svg":{sha1:"904a1ba42dfa88646616edba9e00841223efdf63",size:20178},"content/assets/svg-t6-c7-b30-h1.svg":{sha1:"29d13f52ed4062a52f52bf8d26df1bb7e286738f",size:11247},"content/assets/svg-t6-c7-b30-h2.svg":{sha1:"ef32e6eb4670a47542360a2b58f4aa34fcbeea7e",size:42084},"content/assets/svg-t6-c7-b30-h3.svg":{sha1:"b653552bc5f7590a5af91b52e78e057c4519abc7",size:8930},"content/assets/svg-t6-c7-b31-h1.svg":{sha1:"18e05cd95d462233fadb4591641567ad81ae7ac8",size:9565},"content/assets/svg-t6-c7-b31-h2.svg":{sha1:"b1838250a413e289d1a1a98794a65cd032487f88",size:7664},"content/assets/svg-t6-c7-b31-h3.svg":{sha1:"61eff98b5be48691b40d4868300d944017b7717e",size:15344},"content/assets/svg-t6-c7-b31-h4.svg":{sha1:"8c0a8c6b22e6bb3d434601b252d804cb8950b4f1",size:9268},"content/assets/svg-t6-c7-b31-h5.svg":{sha1:"db2e96a2966d5755188af989701261eacfb980f2",size:9174},"content/assets/svg-t6-c7-b31-h6.svg":{sha1:"fed2deff4e5559d052369bee4afb874a786bb6f0",size:11779},"content/assets/svg-t6-c8-b32-h1.svg":{sha1:"a03b38bbdd562be8d3339c11edb7b7d6e8492911",size:5298},"content/assets/svg-t6-c8-b32-h10.svg":{sha1:"5522f0ca29a8626a211517c18f652a516f901ec8",size:6940},"content/assets/svg-t6-c8-b32-h11.svg":{sha1:"0d377299d6091e104ae9179fe5697b5bc31bfa79",size:13607},"content/assets/svg-t6-c8-b32-h12.svg":{sha1:"5218df45c52c2fc7c5bedc77864eee7682b8bd36",size:5562},"content/assets/svg-t6-c8-b32-h2.svg":{sha1:"3bc3f00115670d11937bad2c7087eaa3f299fce1",size:6590},"content/assets/svg-t6-c8-b32-h3.svg":{sha1:"fc4582bdb0429e1dc3164e3cf4c9e596d8fbb921",size:5519},"content/assets/svg-t6-c8-b32-h4.svg":{sha1:"2c80eec5673e18c13b52060218ba27e346a2f58f",size:6485},"content/assets/svg-t6-c8-b32-h5.svg":{sha1:"72c99e23c9ee7cae89429f639c787747bbdfb476",size:15833},"content/assets/svg-t6-c8-b32-h6.svg":{sha1:"0cc1e146d0d626ee5a12f0d6553b261c8d7ccf58",size:15608},"content/assets/svg-t6-c8-b32-h7.svg":{sha1:"549dc6717f612d085a4d24eac17281eb269fc796",size:17798},"content/assets/svg-t6-c8-b32-h8.svg":{sha1:"401a07d14f37e617c484628aad5b98a2777a1c73",size:4743},"content/assets/svg-t6-c8-b32-h9.svg":{sha1:"c701c02180d035b3ddf146079dc2cadb8ebb14a8",size:3710},"content/assets/svg-t6-c8-b33-h1.svg":{sha1:"95e49902f7d9ead72deec9d167105476584cb522",size:17748},"content/assets/svg-t6-c8-b33-h10.svg":{sha1:"313e30f7b39e12e087f68f6dd8b55ace0f15c1be",size:22414},"content/assets/svg-t6-c8-b33-h11.svg":{sha1:"9d34354ac1e4ccac56c1d6470219e4e90c3d114e",size:9947},"content/assets/svg-t6-c8-b33-h12.svg":{sha1:"97d9374f6cbe6777256aa79d248cfc5368da8994",size:8827},"content/assets/svg-t6-c8-b33-h2.svg":{sha1:"5966330516ea56c176fba8445f304b1b2ce9a105",size:5559},"content/assets/svg-t6-c8-b33-h3.svg":{sha1:"9cc26b311be3e16d8fdb95ec23d7989f4b3defac",size:13337},"content/assets/svg-t6-c8-b33-h4.svg":{sha1:"5db54a3c492c1b4f05113b2800d00dd2fbf071df",size:12977},"content/assets/svg-t6-c8-b33-h5.svg":{sha1:"6c8722e317dc2c8e95472c25e52b3cb7416c6f37",size:8454},"content/assets/svg-t6-c8-b33-h6.svg":{sha1:"7b10a9ae9ae9a169d02ee3def348ed84159f7d84",size:9983},"content/assets/svg-t6-c8-b33-h7.svg":{sha1:"767449213a4a8496c285afc34983e24cccf26750",size:8917},"content/assets/svg-t6-c8-b33-h8.svg":{sha1:"db7b306df7882b6c94f04ab072bbcf10e1bd793a",size:6548},"content/assets/svg-t6-c8-b33-h9.svg":{sha1:"8cf91508a7ab472b29b98530260fc29b2cd510ca",size:9100},"content/assets/svg-t6-c8-b34-h1.svg":{sha1:"5117e13410fcd23b762531d1d7822fd6ada30f84",size:15856},"content/assets/svg-t6-c8-b34-h10.svg":{sha1:"92b4bcc8e81b4450fe1398df4663422d04ca7eaa",size:13115},"content/assets/svg-t6-c8-b34-h11.svg":{sha1:"dedd052053424a8c09fd498a57ebb9ead25454fa",size:14242},"content/assets/svg-t6-c8-b34-h12.svg":{sha1:"121d6ccf086b85edf52ceb733ec6d9db4d9c1fef",size:12249},"content/assets/svg-t6-c8-b34-h2.svg":{sha1:"53061e617002875e8900f35152fdbf4e31f3c484",size:22642},"content/assets/svg-t6-c8-b34-h3.svg":{sha1:"b4d77c850f96e211bf0eeaaf7f1559ae419cdf36",size:8501},"content/assets/svg-t6-c8-b34-h4.svg":{sha1:"1292515bc0dfde9f94ca2c9f2bee8ea1bde2d4e2",size:9309},"content/assets/svg-t6-c8-b34-h5.svg":{sha1:"5349cbd54542d98c8394546663ac6741bfd24aea",size:7456},"content/assets/svg-t6-c8-b34-h6.svg":{sha1:"3ccd57bd8c54cf9c008773a41cd5202d5a4015b2",size:7532},"content/assets/svg-t6-c8-b34-h7.svg":{sha1:"bb9cc95a42f48342b3e2a606d88176880698d94b",size:7240},"content/assets/svg-t6-c8-b34-h8.svg":{sha1:"e0bbe310e5a305ee085cd2352db77b4c16ed5f07",size:19971},"content/assets/svg-t6-c8-b34-h9.svg":{sha1:"028c43c79f4c9f7f19fa460168f9f17f8894565e",size:16999},"content/assets/svg-t6-c8-b35-h1.svg":{sha1:"6862f829f0686539e3610bd45b3c1b5104551282",size:7616},"content/assets/svg-t6-c8-b35-h10.svg":{sha1:"a4c9b96412f4de5eaa86ebf78e39a68198b49b32",size:9856},"content/assets/svg-t6-c8-b35-h11.svg":{sha1:"34f6ac423e162b525376a9cb41c820cd75fd4604",size:14617},"content/assets/svg-t6-c8-b35-h12.svg":{sha1:"90d786dcfe24b210d6c805bfb857edc09ff312f4",size:8126},"content/assets/svg-t6-c8-b35-h13.svg":{sha1:"98f1d1f72910a6ed59e6fb4d13a4576735e168c7",size:10715},"content/assets/svg-t6-c8-b35-h2.svg":{sha1:"3e68f04d39d375ca5ecabb9827f6d678b229c7bc",size:11122},"content/assets/svg-t6-c8-b35-h3.svg":{sha1:"fe0136a8e26fbcceb8dd5fdfac7fccd2be98299a",size:6110},"content/assets/svg-t6-c8-b35-h4.svg":{sha1:"82bde72cd74467d0482042456c0c3acbf8abdc78",size:9498},"content/assets/svg-t6-c8-b35-h5.svg":{sha1:"221ebcc8e2eac6c38b11b235089b0dcdf89622aa",size:6281},"content/assets/svg-t6-c8-b35-h6.svg":{sha1:"fd5221a8af01ba16534b167a81a15fa482aa54f5",size:24350},"content/assets/svg-t6-c8-b35-h7.svg":{sha1:"ed4fdae7ad4c6222cdd2e59cae36167da628f232",size:13259},"content/assets/svg-t6-c8-b35-h8.svg":{sha1:"7b721ffb0f503a650f7d125ba63cacc81ce03366",size:11301},"content/assets/svg-t6-c8-b35-h9.svg":{sha1:"9e13e1a48777a528a2c1705f36d751dc6931b7df",size:13105},"content/assets/svg-t6-c8-b36-h1.svg":{sha1:"f5767d046f0d166373b51128b95a7b8338374a1e",size:14348},"content/assets/svg-t6-c8-b36-h10.svg":{sha1:"940a736c773dac8909f852d8afd677debbeaced5",size:9889},"content/assets/svg-t6-c8-b36-h2.svg":{sha1:"5cc6eaa85461541fa4dabb9d6233f17cafdef58d",size:9270},"content/assets/svg-t6-c8-b36-h3.svg":{sha1:"b380a6a7f2f6f1e25f5307c3752dec4b71014810",size:11592},"content/assets/svg-t6-c8-b36-h4.svg":{sha1:"ca922080fc7c59df5de132cac7204ad39aacac8b",size:16268},"content/assets/svg-t6-c8-b36-h5.svg":{sha1:"aa29d4803dc7a3e285c88bb570be4348fa019f98",size:17741},"content/assets/svg-t6-c8-b36-h6.svg":{sha1:"1fee14c6b1676ad9cd641eced85b224d31a07303",size:14551},"content/assets/svg-t6-c8-b36-h7.svg":{sha1:"8c070274422b1d3afb142b9f47d76fe85fd65531",size:8436},"content/assets/svg-t6-c8-b36-h8.svg":{sha1:"09597b4cfe3ba9584228e5ac5f5bb9b8927f16df",size:9556},"content/assets/svg-t6-c8-b36-h9.svg":{sha1:"cfb9ad60dfb348a515763751454ff4ff10d8f31b",size:5838},"content/assets/svg-t6-c8-b37-h1.svg":{sha1:"1829f33dee33fb1e69c5b0d3abbaeabf85dcc9a7",size:8878},"content/assets/svg-t6-c8-b37-h10.svg":{sha1:"4b46b7869c8294ca2e9d6a0e98591d062eb393a0",size:18478},"content/assets/svg-t6-c8-b37-h2.svg":{sha1:"584e9336916fe1ab73f7e4455deeb50ad4ad18aa",size:29098},"content/assets/svg-t6-c8-b37-h3.svg":{sha1:"3743cb36635ceaade17b30051dd8bb245577c54e",size:24097},"content/assets/svg-t6-c8-b37-h4.svg":{sha1:"6a7e8b32e902791304bc9941ec53e7953428b432",size:6784},"content/assets/svg-t6-c8-b37-h5.svg":{sha1:"8953c93f94d04728523f5cf705304170d5c949b5",size:4516},"content/assets/svg-t6-c8-b37-h6.svg":{sha1:"322cf80416e3fcfd1b852e079973403bdfb60a11",size:4560},"content/assets/svg-t6-c8-b37-h7.svg":{sha1:"3d7d1a853db6ff044aac76e7bea8a1a5a41298bd",size:4963},"content/assets/svg-t6-c8-b37-h8.svg":{sha1:"48452050858b87b9784e3fc1b0acd835c779d1b1",size:5204},"content/assets/svg-t6-c8-b37-h9.svg":{sha1:"2929c7ad8a8d63511935b0b8cbf6a4c0f73a3b1e",size:8507},"content/assets/thi-thu-hk1-2026-de-01-h1-svg.svg":{sha1:"daed38a8498a17d02131029b66d67625988c9f2b",size:1402},"content/assets/thi-thu-hk1-2026-de-01-h2-svg.svg":{sha1:"2f718b9dfab31632ab7922885f9d51dea4ea343e",size:1283},"content/assets/thi-thu-hk1-2026-de-01-h3-svg.svg":{sha1:"79b5ca9a4c07a6dc7ac0b0bd8c81bcb7e5916c07",size:1570},"content/assets/thi-thu-hk1-2026-de-01-h4-svg.svg":{sha1:"53bc5e0a3b92800c01ca7c49805a1d59ceb4840d",size:1537},"content/assets/thi-thu-hk1-2026-de-01-h5-svg.svg":{sha1:"f4016672071ac29f001b77b918cd0259ef026e62",size:1779},"content/assets/thi-thu-hk1-2026-de-02-h1-svg.svg":{sha1:"4c754be6af9673de8ce4234df78b3cea6e23ae6d",size:1337},"content/assets/thi-thu-hk1-2026-de-02-h2-svg.svg":{sha1:"4d41b320c6d52c55f8c2bd8adc0e439a89949a8d",size:1419},"content/assets/thi-thu-hk1-2026-de-02-h3-svg.svg":{sha1:"8f9d8900e417397847f700569781666818bdc865",size:1438},"content/assets/thi-thu-hk1-2026-de-02-h4-svg.svg":{sha1:"457c0430e2f41dfa00eb83a00b1629de851ad6eb",size:1598},"content/assets.json":{sha1:"ca631427cac227fe582fab4a53cd8dee06555e28",size:25295},"content/curriculum.json":{sha1:"5e05bdf3b0b6d4e18cf276c08eb1069962aedb80",size:11292},"content/figures.json":{sha1:"63f4f6ae63e5d2744b83401b307a62776412114f",size:127923},"content/games.json":{sha1:"fc927bda25aeb9967007a007b9e21964c8ba86d3",size:59752},"content/lessons/t6-c1-b1.json":{sha1:"3f100b42920cc6902f6d53ccab34cc81adc880dd",size:15816},"content/lessons/t6-c1-b2.json":{sha1:"3d6a69c968162596a8d5d17be5b8b8b8b3387a24",size:22488},"content/lessons/t6-c1-b3.json":{sha1:"f33e00db52d076b5d466424b75ee890d2cc59a91",size:17633},"content/lessons/t6-c1-b4.json":{sha1:"cc27f7e7270e83cc4c08380021656a05091c6678",size:17903},"content/lessons/t6-c1-b5.json":{sha1:"c80e16b69e738628a5810ec14c8854b0b38e728b",size:19492},"content/lessons/t6-c1-b6.json":{sha1:"5bf8908b6281aa2d5212e38a86538af5020cb947",size:17973},"content/lessons/t6-c1-b7.json":{sha1:"ea9993b417c8cc4ed342b54f01d9f02b592508c2",size:18444},"content/lessons/t6-c1-on-tap.json":{sha1:"cad892084cb98611f5d584e379e482aa79604caf",size:17040},"content/lessons/t6-c2-b10.json":{sha1:"d5e4a0755d21a463e0b29d9db0719e6a896dcb83",size:18187},"content/lessons/t6-c2-b11.json":{sha1:"39091a4aad4414fb1a030827ce23a4fe3865326f",size:23173},"content/lessons/t6-c2-b12.json":{sha1:"812a021d1f9e9f0b8cb2f6e513973c31bce669d3",size:22467},"content/lessons/t6-c2-b8.json":{sha1:"d697cc6e8ab61763f34f2ef4721b40ed7537e40a",size:20250},"content/lessons/t6-c2-b9.json":{sha1:"997611395c4a15680f841658545878032c00102a",size:19002},"content/lessons/t6-c2-on-tap.json":{sha1:"29d0d32d39d78dbf8d041c51213b3781bb6ad67c",size:20870},"content/lessons/t6-c3-b13.json":{sha1:"d7e9c4b0fbfb0ffa3d9a768397176205e14662c9",size:16816},"content/lessons/t6-c3-b14.json":{sha1:"1875a3819fd46dafdfa96bdbb25fdc03a8b828f2",size:19470},"content/lessons/t6-c3-b15.json":{sha1:"56795ecb4348222d992f0e04992e5562a7fc6402",size:15595},"content/lessons/t6-c3-b16.json":{sha1:"ea40136b245545ec98c2d534ae9a029ad7486e67",size:19193},"content/lessons/t6-c3-b17.json":{sha1:"f51e762b255a5fb12466ac0dc14e01c386cac0b3",size:23603},"content/lessons/t6-c3-on-tap.json":{sha1:"c315862af9f4e70f54bbbdcf98f01180cae53ec7",size:17363},"content/lessons/t6-c4-b18.json":{sha1:"1d6e3a4af14686256bb325db4c8b03691e10523e",size:14325},"content/lessons/t6-c4-b19.json":{sha1:"dfb1970cbb0ca79c4dee55be2a63cca136ef3e3e",size:18646},"content/lessons/t6-c4-b20.json":{sha1:"0eca59cc13f5c6cffcfc26bd97bf7437397e216a",size:14376},"content/lessons/t6-c5-b21.json":{sha1:"03938385f3b74e88b67b2e326e9ac65ef89d1386",size:15185},"content/lessons/t6-c5-b22.json":{sha1:"d8fd0e5741e8961b8e0176d02b2c737b40f6fbaa",size:11670},"content/lessons/t6-c5-on-tap.json":{sha1:"6765398b9d34050a4797ee5af22ec769b828dbb7",size:10122},"content/lessons/t6-c6-b23.json":{sha1:"e7f46422eb99f194d1d8c8fec67dcece810d9556",size:15518},"content/lessons/t6-c6-b24.json":{sha1:"5026528fb089f6d41b085f21b41d2684f7a0113e",size:18476},"content/lessons/t6-c6-b25.json":{sha1:"ce4bec79e4377ea82907f005d8556ba3d3593693",size:16255},"content/lessons/t6-c6-b26.json":{sha1:"097482943fa5f104114f17a6e9836a4d0b71f9f5",size:17907},"content/lessons/t6-c6-b27.json":{sha1:"11c271222dda5a40153e2a52f8c2b5c66d0007d6",size:17458},"content/lessons/t6-c7-b28.json":{sha1:"9149aedb97766868528af6621d9aa2a5cd957703",size:19297},"content/lessons/t6-c7-b29.json":{sha1:"35f6222cf9cf9780e6179f3f2cc28d3dd2f099bd",size:17878},"content/lessons/t6-c7-b30.json":{sha1:"798e85d788924c6739b9eb28df5ccb1da0a5f0b8",size:19911},"content/lessons/t6-c7-b31.json":{sha1:"ef2bab2fe290d4dcc16a9442d6f3aaa30d0f93a9",size:19505},"content/lessons/t6-c8-b32.json":{sha1:"a67bb6d086e8a5474c3e8ae4f91b8abffc44063e",size:14663},"content/lessons/t6-c8-b33.json":{sha1:"388c0753363211311750244d57a87aaed2cd106e",size:14646},"content/lessons/t6-c8-b34.json":{sha1:"dd291ecdbe165b3950c784d7016b27cc6ba28b75",size:14300},"content/lessons/t6-c8-b35.json":{sha1:"71832a9158561b2f4ab5db8c295c8f4307b96124",size:14735},"content/lessons/t6-c8-b36.json":{sha1:"4244114a982fe2653c52a2a9876081dc6089c3d4",size:13822},"content/lessons/t6-c8-b37.json":{sha1:"042730b496bbb9c6b71c8d692745892b9a045001",size:12361},"content/practice-sets.json":{sha1:"dc4d1e6d2805895464999cb032ed609b276182bc",size:1820},"content/questions.json":{sha1:"31fae7016b32fa24d85ad7d92f6a88c49310de47",size:152943},"content/quick-quizzes.json":{sha1:"8dc5c1ebbcd21a4402425a6744621497730f135b",size:4997}}},Ca={schema:pa,kind:va,updatedAt:fa,updatedBy:ka,data:ya},wa=3,Ta="practice-sets",Ia="2026-11-02T21:46:09+07:00",Ma="tmath-admin",Na=[{id:"luyen-chuong-1",title:"Bài tập luyện tập – Chương I",chapterId:"chuong-1",questionIds:["t6-c1-on-tap-c1","t6-c1-on-tap-c2","t6-c1-on-tap-c3","t6-c1-on-tap-c4","t6-c1-on-tap-c5","t6-c1-on-tap-c6","t6-c1-on-tap-c7","t6-c1-on-tap-c8","t6-c1-on-tap-c9"]},{id:"luyen-chuong-2",title:"Bài tập luyện tập – Chương II",chapterId:"chuong-2",questionIds:["t6-c2-on-tap-c1","t6-c2-on-tap-c2","t6-c2-on-tap-c3","t6-c2-on-tap-c4","t6-c2-on-tap-c5","t6-c2-on-tap-c6","t6-c2-on-tap-c7","t6-c2-on-tap-c8","t6-c2-on-tap-c9","t6-c2-on-tap-c10","t6-c2-on-tap-c11","t6-c2-on-tap-c12","t6-c2-on-tap-c13"]},{id:"luyen-chuong-3",title:"Bài tập luyện tập – Chương III",chapterId:"chuong-3",questionIds:["t6-c3-on-tap-c1","t6-c3-on-tap-c2","t6-c3-on-tap-c3","t6-c3-on-tap-c4","t6-c3-on-tap-c5","t6-c3-on-tap-c6","t6-c3-on-tap-c7","t6-c3-on-tap-c8","t6-c3-on-tap-c9","t6-c3-on-tap-c10","t6-c3-on-tap-c11","t6-c3-on-tap-c12","t6-c3-on-tap-c13","t6-c3-on-tap-c14"]},{id:"luyen-chuong-5",title:"Bài tập luyện tập – Chương V",chapterId:"chuong-5",questionIds:["t6-c5-on-tap-c1","t6-c5-on-tap-c2","t6-c5-on-tap-c3","t6-c5-on-tap-c4","t6-c5-on-tap-c5","t6-c5-on-tap-c6","t6-c5-on-tap-c7","t6-c5-on-tap-c8","t6-c5-on-tap-c9","t6-c5-on-tap-c10","t6-c5-on-tap-c11","t6-c5-on-tap-c12"]}],za={schema:wa,kind:Ta,updatedAt:Ia,updatedBy:Ma,data:Na},Ba=3,Aa="questions",Da="2026-12-02T08:42:36+00:00",Ha="tmath-admin",ja=[{id:"t6-c1-on-tap-c1",source:"Chương 1/T6-C1-ÔT.tex",position:1,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D1N1-1",chapter:1,lessonId:"t6-c1-b1",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Cho tập hợp $A=\\{0;2;4;6;8\\}$. Khẳng định nào sau đây đúng?"}],options:["$4\\in A$","$5\\in A$","$8\\notin A$","$0\\notin A$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"d43d0e5836b8f23db942aa5a7d356659b30ad13d"},{id:"t6-c1-on-tap-c2",source:"Chương 1/T6-C1-ÔT.tex",position:2,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D1N2-2",chapter:1,lessonId:"t6-c1-b2",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Số $19$ được viết bằng chữ số La Mã là"}],options:["$\\mathrm{XVII}$","$\\mathrm{XVI}$","$\\mathrm{XXI}$","$\\mathrm{XIX}$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"f6ccb2e7d5a856f7582ac20a37d38f5b8310b6b5"},{id:"t6-c1-on-tap-c3",source:"Chương 1/T6-C1-ÔT.tex",position:3,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D1H3-1",chapter:1,lessonId:"t6-c1-b3",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Các số $3\\,405;\\ 3\\,450;\\ 3\\,054;\\ 3\\,504$ được sắp xếp theo thứ tự tăng dần là"}],options:["$3\\,405;\\ 3\\,054;\\ 3\\,450;\\ 3\\,504$","$3\\,054;\\ 3\\,405;\\ 3\\,450;\\ 3\\,504$","$3\\,054;\\ 3\\,450;\\ 3\\,405;\\ 3\\,504$","$3\\,504;\\ 3\\,450;\\ 3\\,405;\\ 3\\,054$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"68244fe924a4d05025e0b140ecb449c75939928b"},{id:"t6-c1-on-tap-c4",source:"Chương 1/T6-C1-ÔT.tex",position:4,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D1H5-2",chapter:1,lessonId:"t6-c1-b5",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Trong phép chia $157$ cho $12$, số dư là"}],options:["$13$","$12$","$1$","$0$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"f4d6717bd02e023561bd4f4a9778ec4a8bb20c6b"},{id:"t6-c1-on-tap-c5",source:"Chương 1/T6-C1-ÔT.tex",position:5,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D1H6-2",chapter:1,lessonId:"t6-c1-b6",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Kết quả của phép tính $2^3\\cdot2^4:2^5$ là"}],options:["$2^7$","$2^{12}$","$2^3$","$2^2$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"1784c4f67dc04316ce069656414728ac630d4864"},{id:"t6-c1-on-tap-c6",source:"Chương 1/T6-C1-ÔT.tex",position:6,part:"PHẦN II. Câu hỏi trả lời ngắn",tag:"6D1H4-1",chapter:1,lessonId:"t6-c1-b4",level:"thong-hieu",difficulty:"co-ban",type:"short",stem:[{t:"p",text:"Tính nhanh giá trị biểu thức $A=125+278+75+122$."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"e8374e7b0a4653a15ba390dc47e9cbcb8347ec7b"},{id:"t6-c1-on-tap-c7",source:"Chương 1/T6-C1-ÔT.tex",position:7,part:"PHẦN II. Câu hỏi trả lời ngắn",tag:"6D1V7-1",chapter:1,lessonId:"t6-c1-b7",level:"van-dung",difficulty:"van-dung",type:"short",stem:[{t:"p",text:"Tính giá trị biểu thức"},{t:"math",tex:"A=200-\\{48:[2\\cdot(7-3)]+3^2\\}."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"f7b73d8744f3190a53e1b423524db4107991a5c4"},{id:"t6-c1-on-tap-c8",source:"Chương 1/T6-C1-ÔT.tex",position:8,part:"PHẦN III. Câu hỏi tự luận",tag:"6D1V5-2",chapter:1,lessonId:"t6-c1-b5",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Trong một chuyến tham quan, nhà trường tổ chức cho $137$ học sinh di chuyển bằng xe ô tô. Mỗi xe chở được tối đa $30$ học sinh."},{t:"list",lettered:!0,items:[[{t:"p",text:"Nếu xếp đủ $30$ học sinh trên mỗi xe, có bao nhiêu xe được xếp đủ và còn dư bao nhiêu học sinh?"}],[{t:"p",text:"Nhà trường cần thuê ít nhất bao nhiêu xe để chở hết số học sinh trên?"}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"c1e4a8e1fa58f2b624419d96db619a4cbdd46e4b"},{id:"t6-c1-on-tap-c9",source:"Chương 1/T6-C1-ÔT.tex",position:9,part:"PHẦN III. Câu hỏi tự luận",tag:"6D1V7-1",chapter:1,lessonId:"t6-c1-b7",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Cho biểu thức"},{t:"math",tex:"P=240-[3^2\\cdot4+2\\cdot(35-17)]."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính giá trị biểu thức $P$."}],[{t:"p",text:"Tìm số tự nhiên $x$, biết"},{t:"math",tex:"5\\cdot(x+7)=120."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"cf93b6a306819d07e9e6b179f23d52fb8851b798"},{id:"t6-c2-on-tap-c1",source:"Chương 2/T6-C2-ÔT.tex",position:1,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D2N1-1",chapter:2,lessonId:"t6-c2-b8",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Cho tập hợp $\\text{Ư}(18)$. Khẳng định nào sau đây đúng?"}],options:["$6\\in\\text{Ư}(18)$","$4\\in\\text{Ư}(18)$","$5\\in\\text{Ư}(18)$","$7\\in\\text{Ư}(18)$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"397c38fd7ec3ce6905fb3c0b925469a5e0bbabc6"},{id:"t6-c2-on-tap-c2",source:"Chương 2/T6-C2-ÔT.tex",position:2,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D2N2-1",chapter:2,lessonId:"t6-c2-b9",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Số nào sau đây chia hết cho cả $2$ và $5$?"}],options:["$235$","$342$","$470$","$525$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"5548f056162c991d9069c14d8dd94c8812879144"},{id:"t6-c2-on-tap-c3",source:"Chương 2/T6-C2-ÔT.tex",position:3,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D2H3-1",chapter:2,lessonId:"t6-c2-b10",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Trong các số $17$, $21$, $29$, $35$, số nào là hợp số?"}],options:["$17$ và $29$","$21$ và $35$","$17$ và $35$","$21$ và $29$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"173672348188cde2211e9ea9697a9035dbdec56a"},{id:"t6-c2-on-tap-c4",source:"Chương 2/T6-C2-ÔT.tex",position:4,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D2H4-2",chapter:2,lessonId:"t6-c2-b11",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Giá trị của $\\text{ƯCLN}(24,36)$ là"}],options:["$6$","$24$","$72$","$12$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"812e556eae305fca2feeb67feeadcff2ba0218a1"},{id:"t6-c2-on-tap-c5",source:"Chương 2/T6-C2-ÔT.tex",position:5,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D2H5-2",chapter:2,lessonId:"t6-c2-b12",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Giá trị của $\\mathrm{BCNN}(8,12)$ là"}],options:["$4$","$12$","$24$","$96$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"8d0d12853ede193e607f11cbcda699d11d34cc43"},{id:"t6-c2-on-tap-c6",source:"Chương 2/T6-C2-ÔT.tex",position:6,part:"PHẦN II. Câu trắc nghiệm đúng sai",tag:"6D2H2-2",chapter:2,lessonId:"t6-c2-b9",level:"thong-hieu",difficulty:"co-ban",type:"true-false",stem:[{t:"p",text:"Cho số tự nhiên $A=3\\,420$. Xét tính đúng sai của các phát biểu sau."}],options:["Số $A$ chia hết cho $2$","Số $A$ chia hết cho $5$","Số $A$ chia hết cho $9$","Số $A$ chia hết cho $3$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"e167c587d7ba62cde2e08c786d10699fff65077a"},{id:"t6-c2-on-tap-c7",source:"Chương 2/T6-C2-ÔT.tex",position:7,part:"PHẦN II. Câu trắc nghiệm đúng sai",tag:"6D2H4-1",chapter:2,lessonId:"t6-c2-b11",level:"thong-hieu",difficulty:"co-ban",type:"true-false",stem:[{t:"p",text:"Cho hai số tự nhiên $18$ và $30$. Xét tính đúng sai của các phát biểu sau."}],options:["$3$ là ước chung của $18$ và $30$","$\\text{ƯCLN}(18,30)=3$","$\\text{ƯC}(18,30)=\\{1;2;3;6\\}$","Hai số $18$ và $30$ nguyên tố cùng nhau"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"c78c9988be37dccb3dfd528bb3ab92242cabfad1"},{id:"t6-c2-on-tap-c8",source:"Chương 2/T6-C2-ÔT.tex",position:8,part:"PHẦN III. Câu hỏi trả lời ngắn",tag:"6D2V2-2",chapter:2,lessonId:"t6-c2-b9",level:"van-dung",difficulty:"van-dung",type:"short",stem:[{t:"p",text:"Tìm chữ số $x$ để số $\\overline{45x}$ chia hết cho cả $2$ và $9$."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"91a4eef84ae1b66f005417376d8d3e58d0cbc51b"},{id:"t6-c2-on-tap-c9",source:"Chương 2/T6-C2-ÔT.tex",position:9,part:"PHẦN III. Câu hỏi trả lời ngắn",tag:"6D2V5-2",chapter:2,lessonId:"t6-c2-b12",level:"van-dung",difficulty:"van-dung",type:"short",stem:[{t:"p",text:"Tìm số tự nhiên nhỏ nhất lớn hơn $100$ và chia hết cho cả $12$ và $18$."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"49ea039310d55312bcc6937a20490d1ae5f1a607"},{id:"t6-c2-on-tap-c10",source:"Chương 2/T6-C2-ÔT.tex",position:10,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D2H3-2",chapter:2,lessonId:"t6-c2-b10",level:"thong-hieu",difficulty:"co-ban",type:"essay",stem:[{t:"p",text:"Phân tích các số sau ra thừa số nguyên tố rồi viết kết quả dưới dạng tích các lũy thừa:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$84$;"}],[{t:"p",text:"$180$;"}],[{t:"p",text:"$225$."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"1f2af950548b13ea6db547e2efb50cf79bd8c21d"},{id:"t6-c2-on-tap-c11",source:"Chương 2/T6-C2-ÔT.tex",position:11,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D2V4-2",chapter:2,lessonId:"t6-c2-b11",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Để chuẩn bị hoa tặng thầy cô giáo nhân ngày Nhà giáo Việt Nam $20/11$, học sinh khối $6$ có $84$ bông hoa hồng và $60$ bông hoa cẩm chướng. Các bông hoa được chia đều thành nhiều bó nhất sao cho mỗi bó có số hoa hồng bằng nhau và số hoa cẩm chướng bằng nhau, không thừa bông nào."},{t:"p",text:"Hỏi có thể chia được nhiều nhất bao nhiêu bó hoa? Khi đó mỗi bó có bao nhiêu bông hoa mỗi loại?"}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"8dae632355dcfe7b91bdd69f86d1484ca769b51d"},{id:"t6-c2-on-tap-c12",source:"Chương 2/T6-C2-ÔT.tex",position:12,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D2V5-2",chapter:2,lessonId:"t6-c2-b12",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Hai chiếc đèn trang trí cùng phát sáng lúc $19$ giờ. Đèn thứ nhất cứ $12$ giây phát sáng một lần, đèn thứ hai cứ $18$ giây phát sáng một lần. Hỏi sau ít nhất bao nhiêu giây thì hai đèn lại cùng phát sáng? Khi đó là $19$ giờ bao nhiêu phút, bao nhiêu giây?"}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"d4e77b87934eaeceb098a7889a5747415f49c63a"},{id:"t6-c2-on-tap-c13",source:"Chương 2/T6-C2-ÔT.tex",position:13,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D2V5-3",chapter:2,lessonId:"t6-c2-b12",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Cho hai phân số $\\dfrac{5}{12}$ và $\\dfrac{7}{18}$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm BCNN của $12$ và $18$."}],[{t:"p",text:"Quy đồng mẫu hai phân số đã cho, sử dụng mẫu chung là BCNN của hai mẫu số."}],[{t:"p",text:"Tính $\\dfrac{5}{12}+\\dfrac{7}{18}$ và $\\dfrac{5}{12}-\\dfrac{1}{18}$."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"1f251464f1d6d48dc38e3388d2f1defa7eb8af53"},{id:"t6-c3-on-tap-c1",source:"Chương 3/T6-C3-ÔT.tex",position:1,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D3N1-1",chapter:3,lessonId:"t6-c3-b13",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Số nào sau đây thuộc tập hợp $\\mathbb{Z}$ nhưng không thuộc tập hợp $\\mathbb{N}$?"}],options:["$0$","$-7$","$5$","$12$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"0ad25b31c2675ee6656ac5058acc3376f7f5b01d"},{id:"t6-c3-on-tap-c2",source:"Chương 3/T6-C3-ÔT.tex",position:2,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D3H2-2",chapter:3,lessonId:"t6-c3-b14",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Kết quả của phép tính $(-14)+9$ là"}],options:["$-23$","$23$","$5$","$-5$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"c864388acc3f17af36049b50ea54c7c4e55075a9"},{id:"t6-c3-on-tap-c3",source:"Chương 3/T6-C3-ÔT.tex",position:3,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D3H3-1",chapter:3,lessonId:"t6-c3-b15",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Giá trị của biểu thức $18-(7-4)$ bằng"}],options:["$15$","$7$","$11$","$29$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"3e27b4bffd7cc21fbaf389cff9678ddcbeebb2b2"},{id:"t6-c3-on-tap-c4",source:"Chương 3/T6-C3-ÔT.tex",position:4,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D3H4-2",chapter:3,lessonId:"t6-c3-b16",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Giá trị của tích $(-3)\\cdot(-5)\\cdot(-2)$ là"}],options:["$30$","$10$","$-30$","$-10$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"7a094e3a375241511a76ddb5c1cd7432977a7a9b"},{id:"t6-c3-on-tap-c5",source:"Chương 3/T6-C3-ÔT.tex",position:5,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6D3H5-2",chapter:3,lessonId:"t6-c3-b17",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Số nào sau đây là ước của $-12$?"}],options:["$5$","$-5$","$7$","$-4$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"cf1dc217f768555815362ae55779a403d42a790e"},{id:"t6-c3-on-tap-c6",source:"Chương 3/T6-C3-ÔT.tex",position:6,part:"PHẦN II. Câu trắc nghiệm đúng sai",tag:"6D3H1-2",chapter:3,lessonId:"t6-c3-b13",level:"thong-hieu",difficulty:"co-ban",type:"true-false",stem:[{t:"p",text:"Cho tập hợp số nguyên $\\mathbb{Z}$ và các số nguyên $-4;-2;0;3$. Xét tính đúng sai của các phát biểu sau."}],options:["Số $0$ thuộc tập hợp $\\mathbb{Z}$","Ta có $-4<-2$","Ta có $-3>-2$","Có đúng $3$ số nguyên $x$ thỏa mãn $-2\\le x<2$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"5cb98eaa25146356bca83b8c6d122cf66b78fe54"},{id:"t6-c3-on-tap-c7",source:"Chương 3/T6-C3-ÔT.tex",position:7,part:"PHẦN II. Câu trắc nghiệm đúng sai",tag:"6D3V5-1",chapter:3,lessonId:"t6-c3-b17",level:"van-dung",difficulty:"van-dung",type:"true-false",stem:[{t:"p",text:"Cho đẳng thức $24=(-6)\\cdot(-4)$. Xét tính đúng sai của các phát biểu sau."}],options:["Số $24$ chia hết cho $-6$","Số $-4$ là ước của $24$","Kết quả của phép chia $24:(-6)$ là $-4$","Không có số nguyên $x$ thỏa mãn $24:(x-2)=-6$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"a6f331106f18097d871b9dc2ba0e375e299825d7"},{id:"t6-c3-on-tap-c8",source:"Chương 3/T6-C3-ÔT.tex",position:8,part:"PHẦN III. Câu hỏi trả lời ngắn",tag:"6D3V3-2",chapter:3,lessonId:"t6-c3-b15",level:"van-dung",difficulty:"van-dung",type:"short",stem:[{t:"p",text:"Tính giá trị biểu thức"},{t:"math",tex:"A=75-(28+25)+28."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"b5161d82bb9bc33806ae9f902c2374e32f0365bf"},{id:"t6-c3-on-tap-c9",source:"Chương 3/T6-C3-ÔT.tex",position:9,part:"PHẦN III. Câu hỏi trả lời ngắn",tag:"6D3H5-1",chapter:3,lessonId:"t6-c3-b17",level:"thong-hieu",difficulty:"co-ban",type:"short",stem:[{t:"p",text:"Tìm số nguyên $x$ biết $x:(-8)=-6$."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"533276f89af5b596bcf9c06b3b701b97cd23a799"},{id:"t6-c3-on-tap-c10",source:"Chương 3/T6-C3-ÔT.tex",position:10,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D3H1-2",chapter:3,lessonId:"t6-c3-b13",level:"thong-hieu",difficulty:"co-ban",type:"essay",stem:[{t:"p",text:"Cho các số nguyên:"},{t:"math",tex:"-5;\\ 3;\\ 0;\\ -2;\\ 7;\\ -8."},{t:"list",lettered:!0,items:[[{t:"p",text:"Sắp xếp các số nguyên trên theo thứ tự tăng dần."}],[{t:"p",text:"Tìm tất cả các số nguyên $x$ thỏa mãn $-4<x\\le3$."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"9acb4c60e6cb8470a8be143610abaa3c26b53415"},{id:"t6-c3-on-tap-c11",source:"Chương 3/T6-C3-ÔT.tex",position:11,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D3V2-4",chapter:3,lessonId:"t6-c3-b14",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Vào buổi sáng, nhiệt độ tại một vùng núi là $-5^\\circ C$. Đến trưa, nhiệt độ tăng thêm $9^\\circ C$. Từ trưa đến tối, nhiệt độ lại giảm $12^\\circ C$. Hỏi nhiệt độ vào buổi tối là bao nhiêu độ C?"}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"136eb5910fc3d9df4c4a9cb87b8a6269f2387d6d"},{id:"t6-c3-on-tap-c12",source:"Chương 3/T6-C3-ÔT.tex",position:12,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D3V3-2",chapter:3,lessonId:"t6-c3-b15",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Thực hiện các yêu cầu sau:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính hợp lí:"},{t:"math",tex:"A=125-(47+25)+47."}],[{t:"p",text:"Tìm số nguyên $x$, biết:"},{t:"math",tex:"x-(18-35)=-6."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"e33cd18a8beacc75f5794571440ec7f8f055f962"},{id:"t6-c3-on-tap-c13",source:"Chương 3/T6-C3-ÔT.tex",position:13,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D3V4-3",chapter:3,lessonId:"t6-c3-b16",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Cho biểu thức:"},{t:"math",tex:"P=(-25)\\cdot17+(-25)\\cdot(-7)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính giá trị của $P$ bằng cách áp dụng tính chất phân phối của phép nhân đối với phép cộng."}],[{t:"p",text:"Tính giá trị của biểu thức $Q=a(b-c)$ khi $a=-12$, $b=15$, $c=5$."}]]}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"0360ed31f3366d481582c94ae5b7de4e1ef42f89"},{id:"t6-c3-on-tap-c14",source:"Chương 3/T6-C3-ÔT.tex",position:14,part:"PHẦN IV. Câu hỏi tự luận",tag:"6D3V5-2",chapter:3,lessonId:"t6-c3-b17",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Tìm tất cả các số nguyên $x$ thỏa mãn đồng thời hai điều kiện:"},{t:"math",tex:"-3\\le x\\le5"},{t:"p",text:"và $x+1$ là ước của $-12$."}],gameEligible:!1,hints:[],status:"published",version:1,texHash:"ccbd596c331962f531d9290f4d4e02666c4c5925"},{id:"t6-c5-on-tap-c1",source:"Chương 5/T6-C5-ÔT.tex",position:1,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6H2N1-1",chapter:5,lessonId:"t6-c5-b21",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Trong các hình sau, hình nào có trục đối xứng?"}],options:["Hình bình hành không phải hình chữ nhật hay hình thoi","Hình thang cân","Tam giác có ba cạnh không bằng nhau","Hình thang không cân"],gameEligible:!0,hints:[],version:1,status:"published",texHash:"5f30e28e275343a4cb2d779e78fd8f7427d3bab5"},{id:"t6-c5-on-tap-c2",source:"Chương 5/T6-C5-ÔT.tex",position:2,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6H2N1-2",chapter:5,lessonId:"t6-c5-b21",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Một hình vuông có bao nhiêu trục đối xứng?"}],options:["$3$","$6$","$2$","$4$"],gameEligible:!0,hints:[],version:1,status:"published",texHash:"d843ec911f4b4c344a094432333ad9fc400b7c16"},{id:"t6-c5-on-tap-c3",source:"Chương 5/T6-C5-ÔT.tex",position:3,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6H2N2-1",chapter:5,lessonId:"t6-c5-b22",level:"nhan-biet",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Trong các hình sau, hình nào có tâm đối xứng?"}],options:["Hình bình hành","Tam giác đều","Hình thang cân không phải hình chữ nhật","Tam giác có ba cạnh không bằng nhau"],gameEligible:!0,hints:[],version:1,status:"published",texHash:"a338884f3382485529734939536c7de512d8b398"},{id:"t6-c5-on-tap-c4",source:"Chương 5/T6-C5-ÔT.tex",position:4,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6H2H2-2",chapter:5,lessonId:"t6-c5-b22",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Cho hình thoi $ABCD$, hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Điểm nào sau đây là tâm đối xứng của hình thoi?"}],options:["Đỉnh $A$","Trung điểm của cạnh $AB$","Điểm $O$","Trung điểm của cạnh $AD$"],gameEligible:!0,hints:[],version:1,status:"published",texHash:"ecc79c13c56ec2765d36f12797d2b5913b20b976"},{id:"t6-c5-on-tap-c5",source:"Chương 5/T6-C5-ÔT.tex",position:5,part:"PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn",tag:"6H2H1-2",chapter:5,lessonId:"t6-c5-b21",level:"thong-hieu",difficulty:"co-ban",type:"single",stem:[{t:"p",text:"Cho bốn hình: hình chữ nhật, hình thang cân, hình bình hành thông thường và lục giác đều. Có bao nhiêu hình có trục đối xứng?"}],options:["$1$","$3$","$4$","$2$"],gameEligible:!0,hints:[],version:1,status:"published",texHash:"78b15af594ec1ad17ed6a267ece4b8ed9590b450"},{id:"t6-c5-on-tap-c6",source:"Chương 5/T6-C5-ÔT.tex",position:6,part:"PHẦN II. Câu hỏi trả lời ngắn",tag:"6H2H1-1",chapter:5,lessonId:"t6-c5-b21",level:"thong-hieu",difficulty:"co-ban",type:"short",stem:[{t:"p",text:"Họa tiết dưới đây được tạo bởi bốn hình tròn nhỏ bằng nhau, đặt ở bốn hướng quanh một điểm. Hỏi họa tiết có bao nhiêu trục đối xứng?"},{t:"figure",id:"t6-c5-on-tap-h4"}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"570180de60971c71f34e6a683557f71a97618443"},{id:"t6-c5-on-tap-c7",source:"Chương 5/T6-C5-ÔT.tex",position:7,part:"PHẦN II. Câu hỏi trả lời ngắn",tag:"6H2H2-1",chapter:5,lessonId:"t6-c5-b22",level:"thong-hieu",difficulty:"co-ban",type:"short",stem:[{t:"p",text:"Cho họa tiết gồm bốn hình tròn nhỏ bằng nhau như hình dưới đây. Quy ước ghi $1$ nếu điểm $O$ là tâm đối xứng của họa tiết, ghi $0$ nếu điểm $O$ không phải là tâm đối xứng. Hãy ghi số thích hợp."},{t:"figure",id:"t6-c5-on-tap-h5"}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"c17a66c87c833356f69774425c7de1cb0ddcab35"},{id:"t6-c5-on-tap-c8",source:"Chương 5/T6-C5-ÔT.tex",position:8,part:"PHẦN III. Câu hỏi tự luận",tag:"6H2H1-1",chapter:5,lessonId:"t6-c5-b21",level:"thong-hieu",difficulty:"co-ban",type:"essay",stem:[{t:"p",text:"Cho họa tiết được ghép từ ba hình vuông nhỏ bằng nhau như hình vẽ."},{t:"figure",id:"t6-c5-on-tap-h6"},{t:"list",lettered:!0,items:[[{t:"p",text:"Họa tiết trên có trục đối xứng không?"}],[{t:"p",text:"Nếu có, hãy cho biết số trục đối xứng và vẽ trục đối xứng của họa tiết."}]]}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"c266e4ecafefee5eb175bba31010601088701c9c"},{id:"t6-c5-on-tap-c9",source:"Chương 5/T6-C5-ÔT.tex",position:9,part:"PHẦN III. Câu hỏi tự luận",tag:"6H2V1-2",chapter:5,lessonId:"t6-c5-b21",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Trong một hoạt động thiết kế họa tiết trang trí, học sinh chuẩn bị sáu tấm bìa có dạng:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tam giác đều."}],[{t:"p",text:"Hình chữ nhật không phải hình vuông."}],[{t:"p",text:"Hình thoi không phải hình vuông."}],[{t:"p",text:"Hình vuông."}],[{t:"p",text:"Lục giác đều."}],[{t:"p",text:"Hình thang cân."}]]},{t:"list",lettered:!0,items:[[{t:"p",text:"Hãy cho biết số trục đối xứng của mỗi tấm bìa."}],[{t:"p",text:"Nếu chỉ chọn những tấm bìa có ít nhất $3$ trục đối xứng thì những tấm bìa nào được chọn?"}],[{t:"p",text:"Vẽ các trục đối xứng của tấm bìa hình vuông."}]]}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"c7a4a675fb275fab95bb1afc1049b75172ce5bf5"},{id:"t6-c5-on-tap-c10",source:"Chương 5/T6-C5-ÔT.tex",position:10,part:"PHẦN III. Câu hỏi tự luận",tag:"6H2V2-1",chapter:5,lessonId:"t6-c5-b22",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Một họa tiết trang trí được tạo bởi hai hình tròn bằng nhau có tâm lần lượt là $A$ và $B$. Điểm $O$ là trung điểm của đoạn thẳng $AB$ như hình vẽ."},{t:"figure",id:"t6-c5-on-tap-h9"},{t:"list",lettered:!0,items:[[{t:"p",text:"Họa tiết trên có tâm đối xứng không? Nếu có, hãy chỉ ra tâm đối xứng."}],[{t:"p",text:"Nếu thêm một hình tròn thứ ba có cùng kích thước, tâm là $O$, thì họa tiết mới có còn tâm đối xứng không? Hãy giải thích bằng cách hình dung quay họa tiết nửa vòng."}]]}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"34fc083440bd6a71ea336ade2405e8e8ae230f29"},{id:"t6-c5-on-tap-c11",source:"Chương 5/T6-C5-ÔT.tex",position:11,part:"PHẦN III. Câu hỏi tự luận",tag:"6H2H2-2",chapter:5,lessonId:"t6-c5-b22",level:"thong-hieu",difficulty:"co-ban",type:"essay",stem:[{t:"p",text:"Cho hình chữ nhật $ABCD$ và hình thang cân $MNPQ$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Vẽ hai đường chéo của hình chữ nhật $ABCD$, gọi giao điểm của chúng là $O$. Hỏi điểm $O$ có phải tâm đối xứng của hình chữ nhật không?"}],[{t:"p",text:"Hình thang cân $MNPQ$ có tâm đối xứng không?"}],[{t:"p",text:"Trong hai hình trên, hình nào có cả trục đối xứng và tâm đối xứng?"}]]}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"3221c7e758f7445d56a1e300451b1d8a6713ed24"},{id:"t6-c5-on-tap-c12",source:"Chương 5/T6-C5-ÔT.tex",position:12,part:"PHẦN III. Câu hỏi tự luận",tag:"6H2V2-2",chapter:5,lessonId:"t6-c5-b22",level:"van-dung",difficulty:"van-dung",type:"essay",stem:[{t:"p",text:"Để thiết kế biểu tượng cho một câu lạc bộ, các bạn học sinh muốn chọn một hình vừa có trục đối xứng vừa có tâm đối xứng."},{t:"p",text:"Các hình được đề xuất gồm: hình vuông, hình chữ nhật không phải hình vuông, hình thoi không phải hình vuông, hình thang cân, hình bình hành thông thường, lục giác đều và tam giác đều."},{t:"list",lettered:!0,items:[[{t:"p",text:"Hãy chọn tất cả các hình thỏa mãn đồng thời hai yêu cầu: có trục đối xứng và có tâm đối xứng."}],[{t:"p",text:"Với mỗi hình được chọn, hãy cho biết số trục đối xứng và vị trí tâm đối xứng."}],[{t:"p",text:"Nếu câu lạc bộ yêu cầu biểu tượng phải có ít nhất $4$ trục đối xứng và có tâm đối xứng thì những hình nào phù hợp?"}]]}],gameEligible:!1,hints:[],version:1,status:"published",texHash:"2f178b0d8b4979dfb3841aa025a5163f51647ae6"},{id:"kttx-1-a-c1",source:"KTTX/KTTX TOÁN 6 LẦN 1.-Atex.tex",position:1,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện phép tính (4 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính hợp lí:"},{t:"math",tex:"125+368+75+132."}],[{t:"p",text:"Thực hiện phép tính:"},{t:"math",tex:"180-\\left[72:2^3+3\\cdot(15-9)\\right]."}]]}],points:4,gameEligible:!1,hints:[],status:"published",version:1,texHash:"2f63c72390c4f033a9a0c0c3c140f7907991823c"},{id:"kttx-1-a-c2",source:"KTTX/KTTX TOÁN 6 LẦN 1.-Atex.tex",position:2,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Tìm $x\\in\\mathbb{N}$ biết (4 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"$x+48=125$."}],[{t:"p",text:"$156-4\\cdot x=84$."}]]}],points:4,gameEligible:!1,hints:[],status:"published",version:1,texHash:"7de3791cce0932390ad4b2a1461588ccdf4410d3"},{id:"kttx-1-a-c3",source:"KTTX/KTTX TOÁN 6 LẦN 1.-Atex.tex",position:3,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Nhân dịp Ngày Nhà giáo Việt Nam $20/11$, học sinh lớp $6A$ chuẩn bị $96$ bông hoa hồng và $72$ bông hoa cẩm chướng để kết thành các bó hoa tặng thầy cô giáo. Các bông hoa được chia đều vào các bó sao cho mỗi bó có số hoa hồng như nhau, số hoa cẩm chướng như nhau và không thừa bông nào."},{t:"p",text:"Hỏi có thể kết được nhiều nhất bao nhiêu bó hoa? Khi đó, mỗi bó có bao nhiêu bông hoa mỗi loại? (2 điểm)"}],points:2,gameEligible:!1,hints:[],status:"published",version:1,texHash:"35dabdcb1dd4dc5535a274b52312043b33fe2a7e"},{id:"kttx-1-b-c1",source:"KTTX/KTTX-TOÁN 6 LẦN 1.B.tex",position:1,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện phép tính (4 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính hợp lí:"},{t:"math",tex:"148+275+52+125."}],[{t:"p",text:"Thực hiện phép tính:"},{t:"math",tex:"250-\\left[96:2^4+4\\cdot(18-9)\\right]."}]]}],points:4,gameEligible:!1,hints:[],status:"published",version:1,texHash:"c3db25e07336432a25e42a3487089b23a2185c7f"},{id:"kttx-1-b-c2",source:"KTTX/KTTX-TOÁN 6 LẦN 1.B.tex",position:2,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Tìm $x\\in\\mathbb{N}$ biết (4 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"$x+56=143$."}],[{t:"p",text:"$185-5\\cdot x=110$."}]]}],points:4,gameEligible:!1,hints:[],status:"published",version:1,texHash:"21d6d2e6d3c3de3592fd1c5840192cd792b3989b"},{id:"kttx-1-b-c3",source:"KTTX/KTTX-TOÁN 6 LẦN 1.B.tex",position:3,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Trong một hoạt động ngoại khóa, học sinh khối $6$ của một trường THCS được xếp thành các hàng, mỗi hàng $12$ học sinh hoặc mỗi hàng $18$ học sinh thì đều vừa đủ, không thừa học sinh nào. Biết số học sinh tham gia lớn hơn $100$ và nhỏ hơn $130$."},{t:"p",text:"Hỏi có bao nhiêu học sinh tham gia hoạt động ngoại khóa? (2 điểm)"}],points:2,gameEligible:!1,hints:[],status:"published",version:1,texHash:"3af9482dfb90afb68690302bab2f1c0848d29d5b"},{id:"kttx-2-a-c1",source:"KTTX/T6-KTTX LẦN 2.A.tex",position:1,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Tính chu vi và diện tích hình chữ nhật sau. (5 điểm)"},{t:"figure",id:"kttx-2-a-h1"}],points:5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"c080099532599e889e6da18eaa84c5b6b7ac8484"},{id:"kttx-2-a-c2",source:"KTTX/T6-KTTX LẦN 2.A.tex",position:2,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Cho một khu vườn hình chữ nhật có chiều dài $35$ m, chiều rộng $15$ m. (5 điểm)"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính diện tích khu vườn. (2 điểm)"}],[{t:"p",text:"Người ta dự định làm hàng rào xung quanh khu vườn, nhưng chừa lại một cổng ra vào rộng $2$ m. Biết mỗi mét hàng rào có giá $80\\,000$ đồng và chi phí lắp đặt toàn bộ hàng rào là $600\\,000$ đồng. Tính tổng số tiền cần để hoàn thành hàng rào khu vườn. (3 điểm)"}]]}],points:5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"9019563ea39c45146505b4953430a60cacfa072a"},{id:"kttx-2-b-c1",source:"KTTX/T6-KTTX LẦN 2.B.tex",position:1,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Tính chu vi và diện tích hình chữ nhật sau. (5 điểm)"},{t:"figure",id:"kttx-2-b-h1"}],points:5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"285762787a1e632a4e2cd91bc138abceb927e4af"},{id:"kttx-2-b-c2",source:"KTTX/T6-KTTX LẦN 2.B.tex",position:2,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Một sân trường hình chữ nhật có chiều dài $35$ m, chiều rộng $15$ m. Nhà trường dự định lát gạch toàn bộ sân trường. (5 điểm)"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính diện tích sân trường. (2 điểm)"}],[{t:"p",text:"Người ta sử dụng loại gạch hình vuông có cạnh $50$ cm để lát sân. Biết các viên gạch được lát khít nhau, không có khe hở và không bị cắt bỏ. Hỏi cần bao nhiêu viên gạch để lát kín toàn bộ sân trường? (3 điểm)"}]]}],points:5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"1986a2752ccc9a2fb55deed5c711e53fb9675edf"},{id:"gk1-a-c1",source:"KTĐK/T6-KTGK1- A.tex",position:1,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Cho tập hợp $A=\\{1;3;5;7;9\\}$. Khẳng định nào sau đây là đúng?"}],options:["$4\\in A$","$7\\in A$","$2\\in A$","$9\\notin A$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"29b372b0c9c5a3dd6352e2541043c3f2d6dc4f81"},{id:"gk1-a-c2",source:"KTĐK/T6-KTGK1- A.tex",position:2,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Giá trị của lũy thừa $3^3$ bằng"}],options:["$9$","$6$","$18$","$27$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"967c2ab4a8d352308704a2ba00d5a746288d78f0"},{id:"gk1-a-c3",source:"KTĐK/T6-KTGK1- A.tex",position:3,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào là số nguyên tố?"}],options:["$13$","$15$","$21$","$27$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"80cb6035f163e45b613a10601f64ded5fd3548fd"},{id:"gk1-a-c4",source:"KTĐK/T6-KTGK1- A.tex",position:4,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào chia hết cho cả $2$ và $5$?"}],options:["$245$","$326$","$370$","$415$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"b39d76ebac9f347ce5ecc3f6273e0fe05e1d4932"},{id:"gk1-a-c5",source:"KTĐK/T6-KTGK1- A.tex",position:5,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Số nào sau đây là ước của $42$?"}],options:["$5$","$8$","$9$","$7$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"485a6bff16f1735f6fb93605a8a0b58fb9486d8f"},{id:"gk1-a-c6",source:"KTĐK/T6-KTGK1- A.tex",position:6,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào là bội của $9$?"}],options:["$25$","$36$","$43$","$52$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"10126161e9045d89a00a5f29baf98ef63ccb4459"},{id:"gk1-a-c7",source:"KTĐK/T6-KTGK1- A.tex",position:7,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Quan sát các hình sau. Hình nào là hình thoi?"},{t:"figure",id:"gk1-a-h1"}],options:["Hình A","Hình B","Hình C","Hình D"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"844aa1072ad52c9590dd7866d86bf8a8e542aee0"},{id:"gk1-a-c8",source:"KTĐK/T6-KTGK1- A.tex",position:8,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Cho hình chữ nhật $ABCD$ có kích thước như hình vẽ. Chu vi của hình chữ nhật $ABCD$ là"},{t:"figure",id:"gk1-a-h2"}],options:["$13$ cm","$26$ cm","$40$ cm","$26$ cm$^2$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"de6e22b3e63706b8d52b51089a5ab8795bee931e"},{id:"gk1-a-c9",source:"KTĐK/T6-KTGK1- A.tex",position:9,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện phép tính (2,25 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"$156-72:9$."}],[{t:"p",text:"$36\\cdot47+36\\cdot53$."}],[{t:"p",text:"$240:\\left[80-2\\cdot(15-5)^2:5\\right]$."}]]}],points:2.25,gameEligible:!1,hints:[],status:"published",version:1,texHash:"97266655c6dfabf26bc7bf7fc220b0bc3b89f102"},{id:"gk1-a-c10",source:"KTĐK/T6-KTGK1- A.tex",position:10,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện các yêu cầu sau (1,25 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm số tự nhiên $x$, biết: $4x+19=91$."}],[{t:"p",text:"Tìm $\\text{ƯCLN}(48;72)$."}]]}],points:1.25,gameEligible:!1,hints:[],status:"published",version:1,texHash:"cef88f268188e2d7dfb63149714257f01fd384c7"},{id:"gk1-a-c11",source:"KTĐK/T6-KTGK1- A.tex",position:11,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Nhân dịp Ngày Nhà giáo Việt Nam $20/11$, Liên đội một trường THCS chuẩn bị $84$ bông hoa hồng và $60$ bông hoa cẩm chướng để kết thành các bó hoa giống nhau. Các bông hoa được chia đều vào các bó sao cho mỗi bó có số hoa hồng như nhau, số hoa cẩm chướng như nhau và không thừa bông nào."},{t:"p",text:"Hỏi có thể kết được nhiều nhất bao nhiêu bó hoa? Khi đó, mỗi bó có bao nhiêu bông hoa mỗi loại? (1,0 điểm)"}],points:1,gameEligible:!1,hints:[],status:"published",version:1,texHash:"9cef626ff147e6e7def2cce758f26f8b966d44cd"},{id:"gk1-a-c12",source:"KTĐK/T6-KTGK1- A.tex",position:12,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Để chuẩn bị cho năm học mới, bạn Mai mang $250\\,000$ đồng đến nhà sách. Mai mua $12$ quyển vở với giá $11\\,000$ đồng mỗi quyển, $4$ chiếc bút bi với giá $6\\,000$ đồng mỗi chiếc và một hộp bút màu có giá $58\\,000$ đồng."},{t:"p",text:"Hỏi Mai có đủ tiền mua tất cả các đồ dùng học tập trên không? Nếu đủ thì Mai còn lại bao nhiêu tiền? (1,5 điểm)"}],points:1.5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"b40fe33917a4ec5db64817b634746635a93f8cc7"},{id:"gk1-a-c13",source:"KTĐK/T6-KTGK1- A.tex",position:13,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Một sân trường hình chữ nhật có chiều dài $24$ m và chiều rộng $15$ m. Nhà trường dự định lát gạch toàn bộ sân trường bằng các viên gạch hình vuông có cạnh $50$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính chu vi và diện tích sân trường."}],[{t:"p",text:"Biết các viên gạch được lát khít nhau, không có khe hở và không bị cắt bỏ. Hỏi cần bao nhiêu viên gạch để lát kín toàn bộ sân trường?"}]]},{t:"p",text:"(2,0 điểm)"}],points:2,gameEligible:!1,hints:[],status:"published",version:1,texHash:"c8253327daa25973c16061f2c7441d39beeb40ea"},{id:"gk1-b-c1",source:"KTĐK/T6-KTGK1.B.tex",position:1,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Cho tập hợp $B=\\{2;4;6;8;10\\}$. Khẳng định nào sau đây là đúng?"}],options:["$3\\in B$","$5\\in B$","$8\\in B$","$10\\notin B$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"d949aa9f44c07ed3e60570a5791efccd614a3735"},{id:"gk1-b-c2",source:"KTĐK/T6-KTGK1.B.tex",position:2,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Giá trị của lũy thừa $4^3$ bằng"}],options:["$12$","$16$","$48$","$64$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"f22ed7379397cf9ce3e274a7bf0146b870d9475b"},{id:"gk1-b-c3",source:"KTĐK/T6-KTGK1.B.tex",position:3,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào là số nguyên tố?"}],options:["$19$","$21$","$25$","$27$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"0cecc0d209a69ccf37fa5c33473445f9d3b479bc"},{id:"gk1-b-c4",source:"KTĐK/T6-KTGK1.B.tex",position:4,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào chia hết cho cả $2$ và $5$?"}],options:["$425$","$540$","$632$","$715$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"e9015c5e06f77cebec62460ef23dc09f282c2757"},{id:"gk1-b-c5",source:"KTĐK/T6-KTGK1.B.tex",position:5,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Số nào sau đây là ước của $54$?"}],options:["$5$","$8$","$9$","$12$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"9145b409d5e25ba53a428ffc80814884326c79d9"},{id:"gk1-b-c6",source:"KTĐK/T6-KTGK1.B.tex",position:6,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Trong các số sau, số nào là bội của $8$?"}],options:["$26$","$35$","$42$","$48$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"039699b28dcef42f3823a2f0f144b37ff7e110ef"},{id:"gk1-b-c7",source:"KTĐK/T6-KTGK1.B.tex",position:7,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Quan sát các hình sau. Hình nào là hình lục giác đều?"},{t:"figure",id:"gk1-b-h1"}],options:["Hình A","Hình B","Hình C","Hình D"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"992c2b52366cc997e8223a74272ecaa29448fe31"},{id:"gk1-b-c8",source:"KTĐK/T6-KTGK1.B.tex",position:8,part:"Trắc nghiệm",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"single",stem:[{t:"p",text:"Cho hình vuông $MNPQ$ có kích thước như hình vẽ. Diện tích hình vuông $MNPQ$ là"},{t:"figure",id:"gk1-b-h2"}],options:["$14$ cm$^2$","$28$ cm","$49$ cm","$49$ cm$^2$"],gameEligible:!0,hints:[],status:"published",version:1,texHash:"0b9a037bf92ef0c6106e3e06a15cfbecfd1c92f3"},{id:"gk1-b-c9",source:"KTĐK/T6-KTGK1.B.tex",position:9,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện phép tính (2,25 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"$185-96:12$."}],[{t:"p",text:"$45\\cdot38+45\\cdot62$."}],[{t:"p",text:"$360:\\left[90-3\\cdot(18-8)^2:5\\right]$."}]]}],points:2.25,gameEligible:!1,hints:[],status:"published",version:1,texHash:"36eb53d80f9918554bb62bb2096b11672414775c"},{id:"gk1-b-c10",source:"KTĐK/T6-KTGK1.B.tex",position:10,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Thực hiện các yêu cầu sau (1,25 điểm)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm số tự nhiên $x$, biết: $5x+23=108$."}],[{t:"p",text:"Tìm $\\text{BCNN}(24;36)$."}]]}],points:1.25,gameEligible:!1,hints:[],status:"published",version:1,texHash:"e960a7070ac4c840b6da740834e1ca2b95cdb2a9"},{id:"gk1-b-c11",source:"KTĐK/T6-KTGK1.B.tex",position:11,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Học sinh khối $6$ của một trường THCS tham gia hoạt động ngoại khóa. Khi xếp thành các hàng, mỗi hàng $12$ học sinh hoặc mỗi hàng $18$ học sinh thì đều vừa đủ, không thừa học sinh nào. Biết số học sinh tham gia lớn hơn $100$ và nhỏ hơn $130$."},{t:"p",text:"Hỏi có bao nhiêu học sinh tham gia hoạt động ngoại khóa? (1,0 điểm)"}],points:1,gameEligible:!1,hints:[],status:"published",version:1,texHash:"6e399ce3d39733759fea1b49cdfe5f709d6c7f47"},{id:"gk1-b-c12",source:"KTĐK/T6-KTGK1.B.tex",position:12,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Nhân dịp Ngày Nhà giáo Việt Nam $20/11$, bạn An mang $300\\,000$ đồng đến nhà sách để mua đồ dùng chuẩn bị làm thiệp tặng thầy cô. An mua $8$ tờ giấy màu với giá $12\\,000$ đồng mỗi tờ, $5$ cây bút trang trí với giá $9\\,000$ đồng mỗi cây và một hộp màu có giá $75\\,000$ đồng."},{t:"p",text:"Hỏi An có đủ tiền mua tất cả các đồ dùng trên không? Nếu đủ thì An được trả lại bao nhiêu tiền? (1,5 điểm)"}],points:1.5,gameEligible:!1,hints:[],status:"published",version:1,texHash:"c14883982d265e084c3884bf831abf022250501e"},{id:"gk1-b-c13",source:"KTĐK/T6-KTGK1.B.tex",position:13,part:"Tự luận",tag:null,chapter:null,lessonId:null,level:null,difficulty:null,type:"essay",stem:[{t:"p",text:"Một khu vườn hình chữ nhật có chiều dài $30$ m và chiều rộng $18$ m. Người ta dự định làm một lối đi rộng đều $2$ m sát phía trong xung quanh khu vườn. Phần đất còn lại ở giữa dùng để trồng cây."},{t:"figure",id:"gk1-b-h3"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính chu vi và diện tích của khu vườn."}],[{t:"p",text:"Tính diện tích phần đất còn lại để trồng cây."}]]},{t:"p",text:"(2,0 điểm)"}],points:2,gameEligible:!1,hints:[],status:"published",version:1,texHash:"f06f615a9541c3e37b9cc01ce395cc1935eba03b"},{id:"kn-t6-c1-b1-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b1",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Cho tập hợp $A=\\{x\\in\\mathbb N\\mid x<4\\}$. Khẳng định nào sau đây đúng?"}],options:["$4\\in A$","$0\\notin A$","$3\\in A$","$A=\\{1;2;3\\}$"],hints:["Liệt kê các số tự nhiên nhỏ hơn 4, nhớ rằng 0 cũng là số tự nhiên."],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b1-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b1",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Gọi $B$ là tập hợp các số tự nhiên lớn hơn $5$ và không vượt quá $10$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Viết tập hợp $B$ bằng hai cách: liệt kê các phần tử và chỉ ra tính chất đặc trưng cho các phần tử."}],[{t:"p",text:"Điền kí hiệu $\\in$ hoặc $\\notin$ thích hợp: $5\\ \\square\\ B$; $10\\ \\square\\ B$."}]]}],hints:["“Không vượt quá 10” nghĩa là nhỏ hơn hoặc bằng 10."],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp $B$ (liệt kê phần tử)"},{id:"kn-t6-c1-b1-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b1",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Gọi $C$ là tập hợp các số tự nhiên có hai chữ số mà tổng hai chữ số bằng $5$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Viết tập hợp $C$ bằng cách liệt kê các phần tử."}],[{t:"p",text:"Tập hợp $C$ có bao nhiêu phần tử?"}],[{t:"p",text:"Viết tập hợp $D$ gồm các phần tử của $C$ là số chẵn."}]]}],hints:["Xét lần lượt chữ số hàng chục từ 1 đến 5."],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số phần tử của tập hợp $C$"},{id:"kn-t6-c1-b2-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b2",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Trong số $8\\,532\\,079$, chữ số $5$ có giá trị là"}],options:["$5$","$500$","$500\\,000$","$50\\,000$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b2-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b2",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Viết số tự nhiên gồm $5$ triệu, $3$ trăm nghìn, $4$ nghìn và $6$ chục."}],[{t:"p",text:"Viết số đó thành tổng giá trị các chữ số của nó."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Số cần viết ở câu a"},{id:"kn-t6-c1-b2-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b2",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Đọc các số La Mã: $\\mathrm{XIV}$; $\\mathrm{XXVI}$; $\\mathrm{XXIX}$."}],[{t:"p",text:"Viết các số $12$; $24$; $30$ bằng số La Mã."}],[{t:"p",text:"Viết số tự nhiên nhỏ nhất và số tự nhiên lớn nhất có bốn chữ số khác nhau."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số nhỏ nhất có bốn chữ số khác nhau"},{id:"kn-t6-c1-b3-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b3",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tập hợp các số tự nhiên $x$ thỏa mãn $7\\le x<10$ là"}],options:["$\\{7;8;9;10\\}$","$\\{8;9\\}$","$\\{7;8;9\\}$","$\\{8;9;10\\}$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b3-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b3",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Viết tập hợp $A=\\{x\\in\\mathbb N\\mid 12<x\\le 16\\}$ bằng cách liệt kê các phần tử."}],[{t:"p",text:"Viết ba số tự nhiên liên tiếp tăng dần, trong đó số ở giữa là $a$ ($a\\in\\mathbb N^*$)."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp $A$ (liệt kê phần tử)"},{id:"kn-t6-c1-b3-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b3",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Chiều cao của năm bạn trong nhóm học tập là: An $148$ cm; Bình $152$ cm; Chi $145$ cm; Dũng $150$ cm; Mai $147$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Sắp xếp các số đo chiều cao trên theo thứ tự tăng dần."}],[{t:"p",text:"Bạn nào cao nhất? Bạn nào thấp nhất?"}],[{t:"p",text:"Viết tập hợp $M$ các số đo chiều cao (theo cm) lớn hơn $147$ và nhỏ hơn $152$ trong các số đo trên."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp $M$"},{id:"kn-t6-c1-b4-c1",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b4",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Khi tính $25+37+75=(25+75)+37$, ta đã sử dụng tính chất nào của phép cộng?"}],options:["Chỉ tính chất giao hoán","Chỉ tính chất kết hợp","Tính chất giao hoán và tính chất kết hợp","Tính chất phân phối của phép nhân đối với phép cộng"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b4-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b4",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Số tự nhiên $x$ thỏa mãn $x-245=155$ là"}],options:["$90$","$300$","$400$","$390$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b4-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b4",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Tính nhanh:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$135+360+65+40$;"}],[{t:"p",text:"$463+318+137+82$."}]]}],hints:["Nhóm các số hạng có tổng tròn trăm."],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu a"},{id:"kn-t6-c1-b4-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b4",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Một cửa hàng buổi sáng bán được $1\\,250\\,000$ đồng. Buổi chiều bán được nhiều hơn buổi sáng $380\\,000$ đồng. Buổi tối bán được ít hơn buổi chiều $520\\,000$ đồng."},{t:"list",lettered:!0,items:[[{t:"p",text:"Buổi chiều cửa hàng bán được bao nhiêu tiền?"}],[{t:"p",text:"Buổi tối cửa hàng bán được bao nhiêu tiền?"}],[{t:"p",text:"Cả ngày cửa hàng bán được bao nhiêu tiền?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số tiền cả ngày (đồng)"},{id:"kn-t6-c1-b5-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b5",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tính nhanh $25\\cdot37\\cdot4$ được kết quả là"}],options:["$3\\,700$","$370$","$37\\,000$","$925$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b5-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b5",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tính nhanh $36\\cdot47+36\\cdot53$."}],[{t:"p",text:"Tìm số tự nhiên $x$, biết $12\\cdot x=144$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu a"},{id:"kn-t6-c1-b5-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b5",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Thư viện cần đóng $1\\,250$ quyển sách vào các thùng. Mỗi thùng chứa được nhiều nhất $48$ quyển."},{t:"list",lettered:!0,items:[[{t:"p",text:"Nếu xếp đầy từng thùng thì được bao nhiêu thùng đầy và còn dư bao nhiêu quyển?"}],[{t:"p",text:"Cần ít nhất bao nhiêu thùng để đóng hết số sách?"}],[{t:"p",text:"Viết phép chia ở câu a dưới dạng $a=b\\cdot q+r$ và nêu điều kiện của số dư $r$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số thùng ít nhất cần dùng"},{id:"kn-t6-c1-b6-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b6",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Viết gọn tích $5\\cdot5\\cdot5\\cdot5$ dưới dạng lũy thừa được"}],options:["$4^5$","$5^4$","$5\\cdot4$","$5^5$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b6-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b6",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tính $2^5$; $3^4$; $10^3$."}],[{t:"p",text:"Viết kết quả dưới dạng một lũy thừa: $7^3\\cdot7^5$; $\\ a^9:a^4$ ($a\\neq0$)."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Giá trị của $3^4$"},{id:"kn-t6-c1-b6-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b6",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"So sánh $2^3$ và $3^2$."}],[{t:"p",text:"Tìm số tự nhiên $n$, biết $2^n=64$."}],[{t:"p",text:"Một tế bào cứ sau mỗi giờ lại phân chia thành $2$ tế bào. Hỏi sau $5$ giờ, từ $1$ tế bào ban đầu có bao nhiêu tế bào? Viết kết quả dưới dạng lũy thừa rồi tính."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số tế bào sau 5 giờ"},{id:"kn-t6-c1-b7-c1",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b7",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Giá trị của biểu thức $20-2\\cdot3^2$ là"}],options:["$162$","$2$","$196$","$14$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b7-c2",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b7",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Với biểu thức có các dấu ngoặc, thứ tự thực hiện các phép tính là"}],options:["$(\\ )\\to[\\ ]\\to\\{\\ \\}$","$\\{\\ \\}\\to[\\ ]\\to(\\ )$","$[\\ ]\\to(\\ )\\to\\{\\ \\}$","$(\\ )\\to\\{\\ \\}\\to[\\ ]$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c1-b7-c3",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b7",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Tính:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$5\\cdot2^3-18:3^2$;"}],[{t:"p",text:"$80-[130-(12-4)^2]$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu b"},{id:"kn-t6-c1-b7-c4",source:null,origin:"tro-ly",chapter:1,lessonId:"t6-c1-b7",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm số tự nhiên $x$, biết $3\\cdot x+15=60$."}],[{t:"p",text:"Tìm số tự nhiên $x$, biết $2\\cdot(x-5)=4^2$."}],[{t:"p",text:"Bạn Minh mua $3$ quyển vở, mỗi quyển giá $12\\,000$ đồng và $2$ chiếc bút, mỗi chiếc giá $8\\,000$ đồng. Minh đưa cho cô bán hàng $100\\,000$ đồng. Viết biểu thức tính số tiền Minh được trả lại rồi tính."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số tiền Minh được trả lại (đồng)"},{id:"kn-t6-c2-b8-c2",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b8",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tổng nào sau đây chia hết cho $7$?"}],options:["$14+21$","$14+20$","$21+15$","$35+12$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c2-b8-c3",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b8",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Viết tập hợp $\\text{Ư}(12)$."}],[{t:"p",text:"Viết tập hợp các bội của $6$ nhỏ hơn $40$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp $\\text{Ư}(12)$"},{id:"kn-t6-c2-b8-c4",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b8",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Không tính tổng, giải thích vì sao $36+48+60$ chia hết cho $12$."}],[{t:"p",text:"Tìm $x\\in\\{15;18;21;24\\}$ để $45+x$ chia hết cho $9$."}],[{t:"p",text:"Lớp có $24$ học sinh được chia đều thành các nhóm, mỗi nhóm có nhiều hơn $2$ và ít hơn $10$ bạn. Mỗi nhóm có thể có bao nhiêu bạn?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Các số bạn mỗi nhóm có thể có (câu c)"},{id:"kn-t6-c2-b9-c2",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b9",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Số nào sau đây chia hết cho $9$?"}],options:["$1\\,234$","$2\\,025$","$3\\,012$","$4\\,105$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c2-b9-c3",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b9",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho các số $1\\,230$; $2\\,345$; $4\\,512$; $6\\,075$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Số nào chia hết cho $2$? Số nào chia hết cho $5$?"}],[{t:"p",text:"Số nào chia hết cho cả $3$ và $5$? Giải thích."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Các số chia hết cho cả 3 và 5"},{id:"kn-t6-c2-b9-c4",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b9",difficulty:"nang-cao",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm tất cả các chữ số thích hợp thay cho dấu $*$ để số $\\overline{37*}$ chia hết cho $3$."}],[{t:"p",text:"Tìm số tự nhiên lớn nhất có ba chữ số khác nhau chia hết cho cả $2$, $5$ và $9$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số cần tìm ở câu b"},{id:"kn-t6-c2-b10-c2",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b10",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Kết quả phân tích số $60$ ra thừa số nguyên tố là"}],options:["$60=2\\cdot30$","$60=2^2\\cdot3\\cdot5$","$60=4\\cdot15$","$60=2\\cdot3\\cdot10$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c2-b10-c3",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b10",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Trong các số $2$; $9$; $11$; $15$; $23$; $27$, số nào là số nguyên tố?"}],[{t:"p",text:"Phân tích số $120$ ra thừa số nguyên tố."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Các số nguyên tố trong câu a"},{id:"kn-t6-c2-b10-c4",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b10",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Phân tích số $84$ ra thừa số nguyên tố."}],[{t:"p",text:"Viết tập hợp các ước nguyên tố của $84$."}],[{t:"p",text:"Bác Ba muốn trồng $84$ cây giống thành các hàng, mỗi hàng có số cây như nhau và số hàng là một số nguyên tố. Bác có thể trồng thành mấy hàng? Khi đó mỗi hàng có bao nhiêu cây?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp các ước nguyên tố của $84$"},{id:"kn-t6-c2-b11-c2",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b11",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Hai số nào sau đây là hai số nguyên tố cùng nhau?"}],options:["$12$ và $18$","$9$ và $16$","$15$ và $25$","$14$ và $21$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c2-b11-c3",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b11",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Viết các tập hợp $\\text{Ư}(18)$, $\\text{Ư}(24)$ rồi tìm $\\text{ƯC}(18,24)$."}],[{t:"p",text:"Tìm $\\text{ƯCLN}(18,24)$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"$\\text{ƯC}(18,24)$"},{id:"kn-t6-c2-b11-c4",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b11",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Lớp 6A có $24$ bạn nam và $18$ bạn nữ. Cô giáo muốn chia cả lớp thành các nhóm sao cho số bạn nam ở các nhóm bằng nhau và số bạn nữ ở các nhóm cũng bằng nhau."},{t:"list",lettered:!0,items:[[{t:"p",text:"Có thể chia được nhiều nhất bao nhiêu nhóm?"}],[{t:"p",text:"Khi đó mỗi nhóm có bao nhiêu bạn nam, bao nhiêu bạn nữ?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số nhóm nhiều nhất"},{id:"kn-t6-c2-b12-c2",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b12",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tập hợp các bội chung của $4$ và $6$ nhỏ hơn $30$ là"}],options:["$\\{0;12;24\\}$","$\\{12;24\\}$","$\\{0;6;12;18;24\\}$","$\\{24\\}$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c2-b12-c3",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b12",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm $\\text{BCNN}(12,30)$ bằng cách phân tích các số ra thừa số nguyên tố."}],[{t:"p",text:"Viết tập hợp các bội chung của $12$ và $30$ nhỏ hơn $200$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"$\\text{BCNN}(12,30)$"},{id:"kn-t6-c2-b12-c4",source:null,origin:"tro-ly",chapter:2,lessonId:"t6-c2-b12",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Học sinh khối 6 của một trường khi xếp hàng $10$, hàng $12$ hay hàng $15$ đều vừa đủ, không thừa ai. Biết số học sinh khối 6 trong khoảng từ $150$ đến $200$. Tính số học sinh khối 6 của trường."}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số học sinh khối 6"},{id:"kn-t6-c4-b18-c1",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b18",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tam giác đều là tam giác có"}],options:["ba cạnh bằng nhau và ba góc bằng nhau","ba cạnh bằng nhau nhưng ba góc khác nhau","chỉ hai cạnh bằng nhau","ba góc vuông"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b18-c2",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b18",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Hình lục giác đều có bao nhiêu đường chéo chính?"}],options:["$2$","$3$","$6$","$9$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b18-c3",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b18",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho hình vuông $ABCD$ có cạnh $6$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Nêu các đặc điểm về cạnh, góc và đường chéo của hình vuông $ABCD$."}],[{t:"p",text:"Tính chu vi hình vuông $ABCD$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Chu vi hình vuông (cm)"},{id:"kn-t6-c4-b18-c4",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b18",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Hình lục giác đều $ABCDEF$ được ghép từ $6$ tam giác đều chung đỉnh $O$ (tâm của lục giác). Mỗi tam giác đều có cạnh $4$ cm. Đường chéo chính $AD$ đi qua tâm $O$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính độ dài mỗi cạnh của hình lục giác đều."}],[{t:"p",text:"Tính chu vi hình lục giác đều."}],[{t:"p",text:"Tính độ dài đường chéo chính $AD$."}],[{t:"p",text:"Kể tên các tam giác đều có đỉnh $O$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Độ dài đường chéo chính $AD$ (cm)"},{id:"kn-t6-c4-b19-c1",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b19",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Trong các hình sau, hình nào luôn có hai đường chéo bằng nhau?"}],options:["Hình bình hành","Hình thoi","Hình chữ nhật","Hình thang bất kì"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b19-c2",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b19",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Khẳng định nào sau đây đúng với mọi hình thoi?"}],options:["Bốn góc bằng nhau","Hai đường chéo vuông góc với nhau","Hai đường chéo bằng nhau","Chỉ có hai cạnh bằng nhau"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b19-c3",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b19",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $BC=5$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính độ dài các cạnh $CD$ và $AD$."}],[{t:"p",text:"Nêu đặc điểm về góc và đường chéo của hình chữ nhật."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Độ dài $CD$ (cm)"},{id:"kn-t6-c4-b19-c4",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b19",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho hình bình hành $MNPQ$ có $MN=7$ cm, $NP=4$ cm. Hai đường chéo $MP$ và $NQ$ cắt nhau tại $O$, biết $MP=10$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính độ dài các cạnh $PQ$ và $MQ$."}],[{t:"p",text:"Tính độ dài $OM$ và $OP$."}],[{t:"p",text:"Tính chu vi hình bình hành $MNPQ$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Chu vi hình bình hành $MNPQ$ (cm)"},{id:"kn-t6-c4-b20-c1",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b20",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Diện tích hình chữ nhật có chiều dài $12$ cm, chiều rộng $5$ cm là"}],options:["$34\\ \\text{cm}^2$","$60\\ \\text{cm}^2$","$17\\ \\text{cm}^2$","$60\\ \\text{cm}$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b20-c2",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b20",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Hình thoi có độ dài hai đường chéo là $6$ cm và $8$ cm. Diện tích hình thoi là"}],options:["$48\\ \\text{cm}^2$","$24\\ \\text{cm}^2$","$14\\ \\text{cm}^2$","$28\\ \\text{cm}^2$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c4-b20-c3",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b20",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Một hình bình hành có độ dài một cạnh là $10$ cm và chiều cao tương ứng với cạnh đó là $6$ cm; cạnh còn lại dài $7$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính diện tích hình bình hành."}],[{t:"p",text:"Tính chu vi hình bình hành."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Diện tích hình bình hành ($\\text{cm}^2$)"},{id:"kn-t6-c4-b20-c4",source:null,origin:"tro-ly",chapter:4,lessonId:"t6-c4-b20",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Một mảnh vườn hình chữ nhật có chiều dài $25$ m, chiều rộng $16$ m."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính diện tích mảnh vườn."}],[{t:"p",text:"Người ta rào xung quanh vườn, chừa một lối vào rộng $3$ m không rào. Tính chiều dài hàng rào."}],[{t:"p",text:"Trong vườn có một bồn hoa hình thoi với hai đường chéo dài $4$ m và $6$ m. Tính diện tích phần đất còn lại để trồng rau."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Diện tích phần trồng rau ($\\text{m}^2$)"},{id:"kn-t6-c3-b13-c1",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Số nào sau đây là \\textbf{số nguyên âm}?"}],options:["$0$","$5$","$-7$","$12$"],hints:["Số nguyên âm có dấu “−” đứng trước."],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b13-c2",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Khẳng định nào sau đây \\textbf{đúng}?"}],options:["$-5>-2$","$-3<-8$","$-4<1$","$0<-1$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b13-c3",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho các số nguyên: $3;\\ -5;\\ 0;\\ -1;\\ 7;\\ -9$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Sắp xếp các số trên theo thứ tự tăng dần."}],[{t:"p",text:"Trong các số trên, số nào là số nguyên âm lớn nhất?"}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Số nguyên âm lớn nhất"},{id:"kn-t6-c3-b13-c4",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b13",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Nhiệt độ lúc $6$ giờ sáng tại bốn điểm đo $A, B, C, D$ lần lượt là $4^\\circ\\mathrm{C};\\ -6^\\circ\\mathrm{C};\\ 0^\\circ\\mathrm{C};\\ -2^\\circ\\mathrm{C}$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Điểm đo nào lạnh nhất?"}],[{t:"p",text:"Sắp xếp các nhiệt độ trên theo thứ tự tăng dần."}],[{t:"p",text:"Trên trục số, điểm biểu diễn nhiệt độ tại $B$ nằm bên nào điểm $0$ và cách điểm $0$ bao nhiêu đơn vị?"}],[{t:"p",text:"Có bao nhiêu số nguyên $x$ thỏa mãn: nhiệt độ tại $B$ $<x<$ nhiệt độ tại $D$?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Số các số nguyên $x$ ở câu d"},{id:"kn-t6-c3-b14-c1",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Kết quả của phép tính $(-12)+(-8)$ là"}],options:["$20$","$-20$","$-4$","$4$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b14-c2",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Số đối của $-15$ là"}],options:["$-15$","$0$","$15$","$-51$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b14-c3",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Tính:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$(-25)+18$;"}],[{t:"p",text:"$14-(-9)$;"}],[{t:"p",text:"$(-7)-12$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu b"},{id:"kn-t6-c3-b14-c4",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b14",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Một tàu ngầm đang ở độ cao $-45$ m so với mực nước biển (tức là $45$ m dưới mực nước biển)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tàu nổi lên $18$ m. Tính độ cao mới của tàu."}],[{t:"p",text:"Sau đó tàu lặn xuống thêm $30$ m. Tính độ cao của tàu lúc này."}],[{t:"p",text:"So với vị trí ban đầu, lúc này tàu cao hơn hay thấp hơn bao nhiêu mét?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Tàu thấp hơn vị trí ban đầu bao nhiêu mét"},{id:"kn-t6-c3-b15-c1",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b15",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Bỏ dấu ngoặc trong biểu thức $15-(a-b+7)$ ta được"}],options:["$15-a+b-7$","$15-a-b+7$","$15+a-b-7$","$15-a+b+7$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b15-c2",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b15",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Giá trị của biểu thức $(-28)+(28-37)$ là"}],options:["$37$","$-93$","$-37$","$19$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b15-c3",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b15",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Tính hợp lí:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$(135-49)-135$;"}],[{t:"p",text:"$(-56)-(44-100)$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu b"},{id:"kn-t6-c3-b15-c4",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b15",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm số nguyên $x$, biết $25-(x+10)=-7$."}],[{t:"p",text:"Tính $A=(372-195)-(372+5)$."}],[{t:"p",text:"Cho $a=-12$. Tính $B=(a+30)-(a-20)$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Giá trị của $x$ ở câu a"},{id:"kn-t6-c3-b16-c1",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b16",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tích $(-6)\\cdot7$ bằng"}],options:["$42$","$1$","$-13$","$-42$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b16-c2",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b16",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Giá trị của tích $(-2)\\cdot(-3)\\cdot(-5)\\cdot4$ là"}],options:["$120$","$-120$","$-30$","$30$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b16-c3",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b16",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Tính (hợp lí nếu có thể):"},{t:"list",lettered:!0,items:[[{t:"p",text:"$(-15)\\cdot(-4)$;"}],[{t:"p",text:"$(-25)\\cdot8\\cdot(-4)$;"}],[{t:"p",text:"$13\\cdot(-7)+13\\cdot(-3)$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả câu c"},{id:"kn-t6-c3-b16-c4",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b16",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Một cửa hàng ghi kết quả bán hàng như sau: mỗi chiếc áo bán ra lãi $25$ nghìn đồng (ghi là $+25$), mỗi chiếc quần bán ra lỗ $10$ nghìn đồng (ghi là $-10$)."},{t:"list",lettered:!0,items:[[{t:"p",text:"Ngày thứ nhất cửa hàng bán $8$ chiếc quần. Viết phép nhân số nguyên biểu thị kết quả bán quần và tính kết quả đó."}],[{t:"p",text:"Ngày thứ nhất cửa hàng còn bán được $12$ chiếc áo. Tính kết quả bán hàng cả ngày."}],[{t:"p",text:"Ngày thứ hai cửa hàng bán $5$ chiếc áo và $15$ chiếc quần. Ngày thứ hai cửa hàng lãi hay lỗ, bao nhiêu nghìn đồng?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Kết quả ngày thứ hai (nghìn đồng, lỗ ghi số âm)"},{id:"kn-t6-c3-b17-c1",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b17",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Kết quả của phép chia $(-72):9$ là"}],options:["$-8$","$8$","$-63$","$-81$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b17-c2",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b17",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tập hợp tất cả các ước của $-6$ là"}],options:["$\\{1;2;3;6\\}$","$\\{-1;-2;-3;-6\\}$","$\\{-6;-3;-2;-1;1;2;3;6\\}$","$\\{0;1;2;3;6\\}$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c3-b17-c3",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b17",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm số nguyên $x$, biết $x\\cdot(-4)=36$."}],[{t:"p",text:"Viết tất cả các bội của $-5$ lớn hơn $-20$ và nhỏ hơn $15$."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Giá trị của $x$ ở câu a"},{id:"kn-t6-c3-b17-c4",source:null,origin:"tro-ly",chapter:3,lessonId:"t6-c3-b17",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tìm tất cả các ước của $8$."}],[{t:"p",text:"Tìm các số nguyên $x$ là bội của $3$ và $-10<x<10$."}],[{t:"p",text:"Tìm các số nguyên $n$ sao cho $n+2$ là ước của $5$."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Tập hợp các giá trị của $n$ ở câu c (viết dạng $\\{\\ldots\\}$)"},{id:"kn-t6-c5-b21-c1",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b21",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Hình nào sau đây \\textbf{không có} trục đối xứng?"}],options:["Hình vuông","Hình bình hành (không phải hình chữ nhật, hình thoi)","Tam giác đều","Hình thang cân"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c5-b21-c2",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b21",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Lục giác đều có bao nhiêu trục đối xứng?"}],options:["$3$","$4$","$6$","$12$"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c5-b21-c3",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b21",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho các hình: hình chữ nhật (không phải hình vuông), tam giác đều, hình thoi (không phải hình vuông), hình tròn."},{t:"list",lettered:!0,items:[[{t:"p",text:"Hình nào có đúng $2$ trục đối xứng?"}],[{t:"p",text:"Hình nào có vô số trục đối xứng?"}],[{t:"p",text:"Tính tổng số trục đối xứng của hình chữ nhật và tam giác đều."}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Tổng số trục đối xứng ở câu c"},{id:"kn-t6-c5-b21-c4",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b21",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $BC=5$ cm."},{t:"list",lettered:!0,items:[[{t:"p",text:"Hình chữ nhật $ABCD$ có bao nhiêu trục đối xứng? Mô tả các trục đối xứng đó."}],[{t:"p",text:"Đường thẳng $AC$ có phải là trục đối xứng của hình chữ nhật $ABCD$ không? Vì sao?"}],[{t:"p",text:"Gấp hình chữ nhật theo trục đối xứng đi qua trung điểm của $AB$ và $CD$, ta được hai hình chữ nhật nhỏ chồng khít nhau. Tính chu vi mỗi hình chữ nhật nhỏ."}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Chu vi mỗi hình chữ nhật nhỏ (cm)"},{id:"kn-t6-c5-b22-c1",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b22",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Hình nào sau đây \\textbf{không có} tâm đối xứng?"}],options:["Hình vuông","Hình tròn","Hình thang cân","Lục giác đều"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c5-b22-c2",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b22",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"single",stem:[{t:"p",text:"Tâm đối xứng của hình thoi $ABCD$ là"}],options:["đỉnh $A$","trung điểm của cạnh $AB$","giao điểm của hai đường chéo","hình thoi không có tâm đối xứng"],hints:[],version:1,status:"draft",gameEligible:!0},{id:"kn-t6-c5-b22-c3",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b22",difficulty:"co-ban",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"list",lettered:!0,items:[[{t:"p",text:"Đoạn thẳng $AB$ dài $12$ cm có tâm đối xứng là điểm $O$. Điểm $O$ là điểm nào của đoạn thẳng $AB$? Tính độ dài $OA$."}],[{t:"p",text:"Trong các hình: tam giác đều, hình chữ nhật, hình thang cân, hình nào vừa có trục đối xứng vừa có tâm đối xứng?"}]]}],hints:[],points:3,version:1,status:"draft",gameEligible:!1,finalLabel:"Độ dài $OA$ (cm)"},{id:"kn-t6-c5-b22-c4",source:null,origin:"tro-ly",chapter:5,lessonId:"t6-c5-b22",difficulty:"van-dung",level:null,part:null,tag:"kiem-tra-nhanh",type:"essay",stem:[{t:"p",text:"Cho hình bình hành $ABCD$ (không phải hình chữ nhật, hình thoi) có hai đường chéo $AC=10$ cm, $BD=16$ cm cắt nhau tại $O$."},{t:"list",lettered:!0,items:[[{t:"p",text:"Điểm $O$ có phải là tâm đối xứng của hình bình hành $ABCD$ không? Vì sao?"}],[{t:"p",text:"Tính độ dài $OA$ và $OB$."}],[{t:"p",text:"Hình bình hành $ABCD$ có trục đối xứng không?"}]]}],hints:[],points:5,version:1,status:"draft",gameEligible:!1,finalLabel:"Độ dài $OB$ (cm)"},{type:"single",stem:[{t:"p",text:"Cho tập hợp $A=\\{x\\in\\mathbb{N}\\mid x<4\\}$. Tập hợp $A$ được viết bằng cách liệt kê các phần tử là"}],options:["$A=\\{1;2;3;4\\}$","$A=\\{0;1;2;3\\}$","$A=\\{0;1;2;3;4\\}$","$A=\\{1;2;3\\}$"],id:"thi-thu-hk1-2026-de-01-c1",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:1,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b1",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"f8c8747562df8aef799aa71a1b832dc3a2cde669"},{type:"single",stem:[{t:"p",text:"Tích $5\\cdot5\\cdot5$ được viết dưới dạng lũy thừa là"}],options:["$3^5$","$5^2$","$15^3$","$5^3$"],id:"thi-thu-hk1-2026-de-01-c2",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:2,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b6",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"d4545cd238862141ba6c803e1867dca57c5a7a0b"},{type:"single",stem:[{t:"p",text:"Trong các số sau đây, số nào chia hết cho cả $2$ và $5$?"}],options:["$120$","$125$","$132$","$105$"],id:"thi-thu-hk1-2026-de-01-c3",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:3,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:2,lessonId:"t6-c2-b9",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"224acb72b81971b52ad40899f719ede042bb3a13"},{type:"single",stem:[{t:"p",text:"Một tàu ngầm đang ở độ sâu $25$ m so với mực nước biển. Số nguyên biểu thị vị trí của tàu ngầm so với mực nước biển là"}],options:["$25$","$0$","$-25$","$-52$"],id:"thi-thu-hk1-2026-de-01-c4",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:4,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"dd1f378090958b22407ca85612a51077b5c80c2a"},{type:"single",stem:[{t:"p",text:"Các số nguyên $-4;2;0;-7$ được sắp xếp theo thứ tự tăng dần là"}],options:["$2;0;-4;-7$","$-7;-4;0;2$","$-4;-7;0;2$","$0;2;-4;-7$"],id:"thi-thu-hk1-2026-de-01-c5",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:5,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"e9832597d3410606582e5eb0b08f84024e37ffbf"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào là hình lục giác đều?"},{t:"figure",id:"thi-thu-hk1-2026-de-01-h1"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-01-c6",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:6,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:4,lessonId:"t6-c4-b18",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"8c4f8c1451e5b3e3f1e64bec5f1832ec2dda63b0"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào không có trục đối xứng?"},{t:"figure",id:"thi-thu-hk1-2026-de-01-h2"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-01-c7",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:7,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:5,lessonId:"t6-c5-b21",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"f8089549ba144389bff97b7fac44c86837610b04"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào có tâm đối xứng?"},{t:"figure",id:"thi-thu-hk1-2026-de-01-h3"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-01-c8",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:8,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:5,lessonId:"t6-c5-b22",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"a2b474074657d11a569449c7763b54e7620a47f6"},{type:"essay",stem:[{t:"p",text:"\\textbf{(2,25 điểm)} Thực hiện phép tính (tính hợp lý nếu có thể):"},{t:"list",lettered:!0,items:[[{t:"p",text:"$(-85)+36$. \\textit{(1,0 điểm)}"}],[{t:"p",text:"$25\\cdot(-12)+(-8)\\cdot25$. \\textit{(0,75 điểm)}"}],[{t:"p",text:"$2^2-2^3+2^4-2^5$. \\textit{(0,5 điểm)}"}]]}],points:2.25,id:"thi-thu-hk1-2026-de-01-c9",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:9,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"cced2a937d1d3845d81c0c0d1657f1170d2de09a"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,25 điểm)} Tìm số nguyên $x$, biết:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$x+15=-20$. \\textit{(0,75 điểm)}"}],[{t:"p",text:"$2\\cdot(x-5)=-2^3-4$. \\textit{(0,5 điểm)}"}]]}],points:1.25,id:"thi-thu-hk1-2026-de-01-c10",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:10,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"30d09afa16aa2ada80589fd81a688ad240696efa"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,0 điểm)} Hưởng ứng chương trình “Xuân yêu thương”, học sinh của một trường THCS đã quyên góp được một số quyển vở để tặng các bạn có hoàn cảnh khó khăn."},{t:"p",text:"Biết rằng khi đóng số vở thành từng phần gồm $8$ quyển, $12$ quyển hoặc $15$ quyển thì đều vừa đủ. Số vở quyên góp được trong khoảng từ $100$ đến $200$ quyển."},{t:"p",text:"Tính số quyển vở mà học sinh của trường đã quyên góp được."}],points:1,id:"thi-thu-hk1-2026-de-01-c11",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:11,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:2,lessonId:"t6-c2-b12",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"2c52bcbb1dc942731610351fe7d6f07a7d108e64"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,5 điểm)} Nhân dịp cuối năm, một nhà sách thực hiện chương trình khuyến mãi. Giá bán một số dụng cụ học tập được cho trong bảng sau:"},{t:"table",rows:[[{text:"\\textbf{Sản phẩm}"},{text:"\\textbf{Đơn giá}"}],[{text:"Vở"},{text:"$7\\,000$ đồng/quyển"}],[{text:"Bút bi"},{text:"$4\\,000$ đồng/cây"}],[{text:"Hộp bút"},{text:"$35\\,000$ đồng/hộp"}]]},{t:"p",text:"Bạn Minh mang theo $160\\,000$ đồng để mua $10$ quyển vở, $5$ cây bút bi và $1$ hộp bút."},{t:"p",text:"Khi thanh toán, Minh được giảm trực tiếp $10\\,000$ đồng trên tổng hóa đơn."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính số tiền Minh phải trả sau khi được giảm giá. \\textit{(0,75 điểm)}"}],[{t:"p",text:"Với số tiền còn lại, Minh có thể mua thêm nhiều nhất bao nhiêu quyển vở theo đơn giá trong bảng trên? \\textit{(0,75 điểm)}"}]]}],points:1.5,id:"thi-thu-hk1-2026-de-01-c12",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:12,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b5",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"38ceebf2d38981506be690191baeef7c9b071bc5"},{type:"essay",stem:[{t:"p",text:"\\textbf{(2,0 điểm)} Nhằm tạo không gian vui chơi cho học sinh, nhà trường dự định lát gạch một khu vực sân trường có dạng hình chữ L với các kích thước như hình vẽ dưới đây."},{t:"figure",id:"thi-thu-hk1-2026-de-01-h4"},{t:"p",text:"\\textit{Hình minh họa khu vực sân trường}"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính chu vi và diện tích khu vực sân trường. \\textit{(1,0 điểm)}"}],[{t:"p",text:"Để lát gạch toàn bộ khu vực sân trên, nhà trường đang cân nhắc hai phương án sau: \\textit{(1,0 điểm)}"},{t:"table",rows:[[{text:"\\textbf{Nội dung}"},{text:"\\textbf{Phương án A}"},{text:"\\textbf{Phương án B}"}],[{text:"Diện tích mỗi viên gạch"},{text:"$1\\,600$ cm$^2$"},{text:"$2\\,500$ cm$^2$"}],[{text:"Giá mỗi viên gạch"},{text:"$16\\,000$ đồng"},{text:"$24\\,000$ đồng"}],[{text:"Chi phí vận chuyển"},{text:"$200\\,000$ đồng"},{text:"Miễn phí"}]]},{t:"p",text:"Biết rằng nhà trường có ngân sách $7\\,000\\,000$ đồng để mua gạch và chi trả chi phí vận chuyển."},{t:"p",text:"Bỏ qua diện tích các khe giữa những viên gạch và giả sử không có hao hụt gạch khi thi công."},{t:"p",text:"Hỏi nhà trường nên chọn phương án nào để lát đủ khu vực sân mà không vượt quá ngân sách? Giải thích."}]]}],points:2,id:"thi-thu-hk1-2026-de-01-c13",source:"de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex",position:13,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:4,lessonId:"t6-c4-b20",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"67fe0f362daa8cd4cc9d769509bd205219aef92d"},{type:"single",stem:[{t:"p",text:"Cho tập hợp $B=\\{3;6;9;12\\}$. Khẳng định nào sau đây đúng?"}],options:["$4\\in B$","$6\\in B$","$9\\notin B$","$12\\notin B$"],id:"thi-thu-hk1-2026-de-02-c1",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:1,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b1",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"b34cb049f1a62a545baa22bbfd1a7d14f18f525c"},{type:"single",stem:[{t:"p",text:"Giá trị của $4^3$ bằng"}],options:["$12$","$16$","$81$","$64$"],id:"thi-thu-hk1-2026-de-02-c2",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:2,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b6",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"9388f2daa5fc16b3e0277c5b260cd8ee359c48b1"},{type:"single",stem:[{t:"p",text:"Số nào sau đây là ước của $36$?"}],options:["$9$","$5$","$7$","$8$"],id:"thi-thu-hk1-2026-de-02-c3",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:3,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:2,lessonId:"t6-c2-b8",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"118ee5f7abd53b3668323062678f3ad41c8678f1"},{type:"single",stem:[{t:"p",text:"Số đối của số nguyên $-2027$ là"}],options:["$-2027$","$0$","$2027$","$2026$"],id:"thi-thu-hk1-2026-de-02-c4",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:4,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"e3ee0500166a5dc588d0a7c397019be3a446965e"},{type:"single",stem:[{t:"p",text:"Khẳng định nào sau đây đúng?"}],options:["$-15>-6$","$-4>-9$","$-8>0$","$3<-5$"],id:"thi-thu-hk1-2026-de-02-c5",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:5,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b13",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"4e3f28fe459efcfe3eb26f983f950ba46b9b25b2"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào là hình thoi?"},{t:"figure",id:"thi-thu-hk1-2026-de-02-h1"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-02-c6",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:6,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:4,lessonId:"t6-c4-b19",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"d1833e2e35f69fded8f990e29e22268c9e7cc438"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào có trục đối xứng?"},{t:"figure",id:"thi-thu-hk1-2026-de-02-h2"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-02-c7",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:7,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:5,lessonId:"t6-c5-b21",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"fc251b5741716b2ef113a6d696e97281539ee455"},{type:"single",stem:[{t:"p",text:"Trong các hình dưới đây, hình nào có tâm đối xứng?"},{t:"figure",id:"thi-thu-hk1-2026-de-02-h3"}],options:["Hình 1","Hình 2","Hình 3","Hình 4"],id:"thi-thu-hk1-2026-de-02-c8",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:8,part:"Phần I. Trắc nghiệm (2 điểm)",tag:null,chapter:5,lessonId:"t6-c5-b22",difficulty:"co-ban",points:.25,version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"2b20407965ebbac90babb854ba38dda73c3d82a5"},{type:"essay",stem:[{t:"p",text:"\\textbf{(2,25 điểm)} Thực hiện phép tính (tính hợp lí nếu có thể):"},{t:"list",lettered:!0,items:[[{t:"p",text:"$(-135)+89$. (1,0 điểm)"}],[{t:"p",text:"$42\\cdot(-35)+(-65)\\cdot42$. (0,75 điểm)"}],[{t:"p",text:"$3^2-3^3+3^4-3^5+3^6-3^7$. (0,5 điểm)"}]]}],points:2.25,id:"thi-thu-hk1-2026-de-02-c9",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:9,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"02e7fdef06527021f2cc1b7917cc9794aea495f6"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,25 điểm)} Tìm số nguyên $x$, biết:"},{t:"list",lettered:!0,items:[[{t:"p",text:"$x+19=-27$. (0,75 điểm)"}],[{t:"p",text:"$4\\cdot(x-8)=-2^5-4$. (0,5 điểm)"}]]}],points:1.25,id:"thi-thu-hk1-2026-de-02-c10",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:10,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:3,lessonId:"t6-c3-b14",difficulty:"co-ban",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"425e6b8b099eacabb856b3fa85a78febaf6e0f14"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,0 điểm)} Trong chương trình “Trao yêu thương”, các bạn học sinh quyên góp được một số quyển vở để tặng học sinh có hoàn cảnh khó khăn. Biết rằng khi đóng thành từng phần gồm $16$ quyển, $20$ quyển hoặc $24$ quyển thì đều vừa đủ. Số vở quyên góp được trong khoảng từ $300$ đến $500$ quyển. Tính số quyển vở mà các bạn học sinh đã quyên góp được."}],points:1,id:"thi-thu-hk1-2026-de-02-c11",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:11,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:2,lessonId:"t6-c2-b12",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"f051bc3c50b423f710a4fc0c6590057a44a99a9a"},{type:"essay",stem:[{t:"p",text:"\\textbf{(1,5 điểm)} Nhân dịp cuối năm, một cửa hàng thực hiện chương trình khuyến mãi như sau:"},{t:"table",rows:[[{text:"\\textbf{Vở}"},{text:"\\textbf{Bút bi}"},{text:"\\textbf{Hộp bút}"}],[{text:"$9\\,000$ đồng/quyển"},{text:"$6\\,000$ đồng/cây"},{text:"$48\\,000$ đồng/hộp"}]]},{t:"p",text:"Bạn Minh mang theo $250\\,000$ đồng để mua $14$ quyển vở, $7$ cây bút bi và $1$ hộp bút. Khi thanh toán, Minh được giảm trực tiếp $20\\,000$ đồng trên tổng hóa đơn."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính số tiền Minh phải trả sau khi được giảm giá. (0,75 điểm)"}],[{t:"p",text:"Với số tiền còn lại, Minh có thể mua thêm nhiều nhất bao nhiêu quyển vở theo giá niêm yết? (0,75 điểm)"}]]}],points:1.5,id:"thi-thu-hk1-2026-de-02-c12",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:12,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:1,lessonId:"t6-c1-b5",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"a2b6977010da676d447e461d130e36ba03e4f2fd"},{type:"essay",stem:[{t:"p",text:"\\textbf{(2,0 điểm)} Nhà trường dự định xây dựng một khu vườn xanh hình chữ nhật có chiều dài $14$ m và chiều rộng $9$ m. Bên trong khu vườn có một bồn hoa hình chữ nhật, cách đều các cạnh của khu vườn $1$ m. Phần diện tích còn lại được dùng làm lối đi."},{t:"figure",id:"thi-thu-hk1-2026-de-02-h4"},{t:"p",text:"Hình minh họa khu vườn xanh của nhà trường."},{t:"list",lettered:!0,items:[[{t:"p",text:"Tính chu vi và diện tích khu vườn. (1,0 điểm)"}],[{t:"p",text:"Để lát toàn bộ lối đi, nhà trường đang cân nhắc hai phương án: (1,0 điểm)"},{t:"table",rows:[[{text:"\\textbf{Nội dung}"},{text:"\\textbf{Phương án A}"},{text:"\\textbf{Phương án B}"}],[{text:"Diện tích mỗi viên gạch"},{text:"$1\\,600$ cm$^2$"},{text:"$2\\,500$ cm$^2$"}],[{text:"Giá mỗi viên gạch"},{text:"$19\\,000$ đồng"},{text:"$32\\,000$ đồng"}],[{text:"Chi phí vận chuyển"},{text:"$250\\,000$ đồng"},{text:"Miễn phí"}]]},{t:"p",text:"Biết rằng nhà trường có ngân sách $5\\,400\\,000$ đồng và bỏ qua diện tích các khe giữa những viên gạch."},{t:"p",text:"Hỏi nhà trường nên chọn phương án nào để lát đủ lối đi mà không vượt quá ngân sách? Giải thích."}]]},{t:"p",text:"Để thống nhất cách tính số gạch, giả sử được cắt và tận dụng các phần gạch còn lại, không tính hao hụt khi thi công."}],points:2,id:"thi-thu-hk1-2026-de-02-c13",source:"toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex",position:13,part:"Phần II. Tự luận (8 điểm)",tag:null,chapter:4,lessonId:"t6-c4-b20",difficulty:"van-dung",version:1,status:"published",gameEligible:!1,origin:"tex",hints:[],texHash:"3e1961adf35bee0b0a71a76c21b4411169c7822d"}],Sa={schema:Ba,kind:Aa,updatedAt:Da,updatedBy:Ha,data:ja},La=3,_a="quick-quizzes",Va="2026-11-02T21:46:09+07:00",Pa="tmath-admin",Ga=[{lessonId:"t6-c1-b1",questionIds:["t6-c1-on-tap-c1","kn-t6-c1-b1-c2","kn-t6-c1-b1-c3","kn-t6-c1-b1-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b2",questionIds:["t6-c1-on-tap-c2","kn-t6-c1-b2-c2","kn-t6-c1-b2-c3","kn-t6-c1-b2-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b3",questionIds:["t6-c1-on-tap-c3","kn-t6-c1-b3-c2","kn-t6-c1-b3-c3","kn-t6-c1-b3-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b4",questionIds:["kn-t6-c1-b4-c1","kn-t6-c1-b4-c2","kn-t6-c1-b4-c3","kn-t6-c1-b4-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b5",questionIds:["t6-c1-on-tap-c4","kn-t6-c1-b5-c2","kn-t6-c1-b5-c3","kn-t6-c1-b5-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b6",questionIds:["t6-c1-on-tap-c5","kn-t6-c1-b6-c2","kn-t6-c1-b6-c3","kn-t6-c1-b6-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c1-b7",questionIds:["kn-t6-c1-b7-c1","kn-t6-c1-b7-c2","kn-t6-c1-b7-c3","kn-t6-c1-b7-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c2-b8",questionIds:["t6-c2-on-tap-c1","kn-t6-c2-b8-c2","kn-t6-c2-b8-c3","kn-t6-c2-b8-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c2-b9",questionIds:["t6-c2-on-tap-c2","kn-t6-c2-b9-c2","kn-t6-c2-b9-c3","kn-t6-c2-b9-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c2-b10",questionIds:["t6-c2-on-tap-c3","kn-t6-c2-b10-c2","kn-t6-c2-b10-c3","kn-t6-c2-b10-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c2-b11",questionIds:["t6-c2-on-tap-c4","kn-t6-c2-b11-c2","kn-t6-c2-b11-c3","kn-t6-c2-b11-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c2-b12",questionIds:["t6-c2-on-tap-c5","kn-t6-c2-b12-c2","kn-t6-c2-b12-c3","kn-t6-c2-b12-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c4-b18",questionIds:["kn-t6-c4-b18-c1","kn-t6-c4-b18-c2","kn-t6-c4-b18-c3","kn-t6-c4-b18-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c4-b19",questionIds:["kn-t6-c4-b19-c1","kn-t6-c4-b19-c2","kn-t6-c4-b19-c3","kn-t6-c4-b19-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c4-b20",questionIds:["kn-t6-c4-b20-c1","kn-t6-c4-b20-c2","kn-t6-c4-b20-c3","kn-t6-c4-b20-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c3-b13",questionIds:["kn-t6-c3-b13-c1","kn-t6-c3-b13-c2","kn-t6-c3-b13-c3","kn-t6-c3-b13-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c3-b14",questionIds:["kn-t6-c3-b14-c1","kn-t6-c3-b14-c2","kn-t6-c3-b14-c3","kn-t6-c3-b14-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c3-b15",questionIds:["kn-t6-c3-b15-c1","kn-t6-c3-b15-c2","kn-t6-c3-b15-c3","kn-t6-c3-b15-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c3-b16",questionIds:["kn-t6-c3-b16-c1","kn-t6-c3-b16-c2","kn-t6-c3-b16-c3","kn-t6-c3-b16-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c3-b17",questionIds:["kn-t6-c3-b17-c1","kn-t6-c3-b17-c2","kn-t6-c3-b17-c3","kn-t6-c3-b17-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c5-b21",questionIds:["kn-t6-c5-b21-c1","kn-t6-c5-b21-c2","kn-t6-c5-b21-c3","kn-t6-c5-b21-c4"],points:[1,1,3,5],status:"draft"},{lessonId:"t6-c5-b22",questionIds:["kn-t6-c5-b22-c1","kn-t6-c5-b22-c2","kn-t6-c5-b22-c3","kn-t6-c5-b22-c4"],points:[1,1,3,5],status:"draft"}],qa={schema:La,kind:_a,updatedAt:Va,updatedBy:Pa,data:Ga},Ea=3,Qa="answer-keys",Oa="2026-12-02T08:42:36+00:00",Ka="tmath-admin",Za={"t6-c1-on-tap-c1":{version:1,answer:0,solution:[{t:"p",text:"Tập hợp $A$ có các phần tử $0;2;4;6;8$ nên $4\\in A$. Các khẳng định còn lại đều sai."}]},"t6-c1-on-tap-c2":{version:1,answer:3,solution:[{t:"p",text:"Số $19=10+9$, trong đó $10=\\mathrm X$ và $9=\\mathrm{IX}$. Vậy $19=\\mathrm{XIX}$."}]},"t6-c1-on-tap-c3":{version:1,answer:1,solution:[{t:"p",text:"Cả bốn số đều có bốn chữ số, cùng chữ số hàng nghìn bằng $3$. So sánh tiếp từ hàng trăm đến hàng đơn vị, ta được:"},{t:"math",tex:"3\\,054<3\\,405<3\\,450<3\\,504."}]},"t6-c1-on-tap-c4":{version:1,answer:2,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"157=12\\cdot13+1."},{t:"p",text:"Vì $0<1<12$ nên phép chia $157$ cho $12$ có thương $13$, dư $1$."}]},"t6-c1-on-tap-c5":{version:1,answer:3,solution:[{t:"p",text:"Áp dụng quy tắc nhân và chia hai lũy thừa cùng cơ số:"},{t:"math",tex:`\\begin{aligned}
2^3\\cdot2^4:2^5
&=2^{3+4}:2^5\\\\
&=2^{7-5}\\\\
&=2^2.
\\end{aligned}`}]},"t6-c1-on-tap-c6":{version:1,answer:"600",solution:[{t:"p",text:"Áp dụng tính chất giao hoán và kết hợp của phép cộng:"},{t:"math",tex:`\\begin{aligned}
A&=125+278+75+122\\\\
&=(125+75)+(278+122)\\\\
&=200+400\\\\
&=600.
\\end{aligned}`},{t:"p",text:"Vậy $A=600$."}]},"t6-c1-on-tap-c7":{version:1,answer:"185",solution:[{t:"p",text:"Thực hiện phép tính trong ngoặc tròn, ngoặc vuông, ngoặc nhọn theo đúng thứ tự:"},{t:"math",tex:`\\begin{aligned}
A&=200-\\{48:[2\\cdot(7-3)]+3^2\\}\\\\
&=200-\\{48:[2\\cdot4]+9\\}\\\\
&=200-\\{48:8+9\\}\\\\
&=200-\\{6+9\\}\\\\
&=200-15\\\\
&=185.
\\end{aligned}`},{t:"p",text:"Vậy $A=185$."}]},"t6-c1-on-tap-c8":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta thực hiện phép chia:"},{t:"math",tex:"137=30\\cdot4+17."},{t:"p",text:"Vậy xếp được $4$ xe đủ $30$ học sinh và còn dư $17$ học sinh."}],[{t:"p",text:"Vì còn $17$ học sinh chưa có chỗ ngồi nên cần thêm $1$ xe."},{t:"p",text:"Số xe ít nhất phải thuê là:"},{t:"math",tex:"4+1=5\\text{ (xe)}."},{t:"p",text:"Đáp số: $5$ xe."}]]}]},"t6-c1-on-tap-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
P&=240-[3^2\\cdot4+2\\cdot(35-17)]\\\\
&=240-[9\\cdot4+2\\cdot18]\\\\
&=240-[36+36]\\\\
&=240-72\\\\
&=168.
\\end{aligned}`},{t:"p",text:"Vậy $P=168$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
5\\cdot(x+7)&=120\\\\
x+7&=120:5\\\\
x+7&=24\\\\
x&=24-7\\\\
x&=17.
\\end{aligned}`},{t:"p",text:"Kiểm tra:"},{t:"math",tex:"5\\cdot(17+7)=5\\cdot24=120."},{t:"p",text:"Vậy $x=17$."}]]}]},"t6-c2-on-tap-c1":{version:1,answer:0,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"\\text{Ư}(18)=\\{1;2;3;6;9;18\\}."},{t:"p",text:"Vì $6$ là ước của $18$ nên $6\\in\\text{Ư}(18)$."}]},"t6-c2-on-tap-c2":{version:1,answer:2,solution:[{t:"p",text:"Một số chia hết cho cả $2$ và $5$ khi chữ số tận cùng là $0$. Trong các số đã cho, chỉ có $470$ thỏa mãn."}]},"t6-c2-on-tap-c3":{version:1,answer:1,solution:[{t:"p",text:"Ta có $21=3\\cdot7$ và $35=5\\cdot7$, nên cả hai số đều có nhiều hơn hai ước và là hợp số."},{t:"p",text:"Hai số $17$ và $29$ là số nguyên tố."}]},"t6-c2-on-tap-c4":{version:1,answer:3,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"24=2^3\\cdot3,\\qquad36=2^2\\cdot3^2."},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(24,36)=2^2\\cdot3=12."}]},"t6-c2-on-tap-c5":{version:1,answer:2,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"8=2^3,\\qquad12=2^2\\cdot3."},{t:"p",text:"Do đó:"},{t:"math",tex:"\\mathrm{BCNN}(8,12)=2^3\\cdot3=24."}]},"t6-c2-on-tap-c6":{version:1,answer:[!0,!0,!1,!0],solution:[{t:"p",text:"Tổng các chữ số của $A$ là:"},{t:"math",tex:"3+4+2+0=9."},{t:"list",lettered:!0,items:[[{t:"p",text:"Chữ số tận cùng của $A$ là $0$ nên $A\\vdots2$. Phát biểu đúng."}],[{t:"p",text:"Chữ số tận cùng của $A$ là $0$ nên $A\\vdots5$. Phát biểu đúng."}],[{t:"p",text:"Tổng các chữ số bằng $9$, chia hết cho $9$, nên $A\\vdots9$. Phát biểu sai."}],[{t:"p",text:"Tổng các chữ số bằng $9$, chia hết cho $3$, nên $A\\vdots3$. Phát biểu đúng."}]]}]},"t6-c2-on-tap-c7":{version:1,answer:[!0,!1,!0,!1],solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"18=2\\cdot3^2,\\qquad30=2\\cdot3\\cdot5."},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(18,30)=2\\cdot3=6."},{t:"p",text:"Vậy:"},{t:"math",tex:"\\text{ƯC}(18,30)=\\text{Ư}(6)=\\{1;2;3;6\\}."},{t:"list",lettered:!0,items:[[{t:"p",text:"Vì $18\\vdots3$ và $30\\vdots3$ nên $3$ là ước chung. Phát biểu đúng."}],[{t:"p",text:"ƯCLN của $18$ và $30$ bằng $6$, không phải $3$. Phát biểu sai."}],[{t:"p",text:"Các ước chung là $1$, $2$, $3$, $6$. Phát biểu đúng."}],[{t:"p",text:"Hai số có ƯCLN bằng $6\\ne1$, nên không nguyên tố cùng nhau. Phát biểu sai."}]]}]},"t6-c2-on-tap-c8":{version:1,answer:"0",solution:[{t:"p",text:"Vì $\\overline{45x}$ chia hết cho $2$ nên:"},{t:"math",tex:"x\\in\\{0;2;4;6;8\\}."},{t:"p",text:"Tổng các chữ số là $4+5+x=9+x$."},{t:"p",text:"Vì $0\\le x\\le9$ nên $9+x$ chia hết cho $9$ khi $x=0$ hoặc $x=9$."},{t:"p",text:"Kết hợp điều kiện chia hết cho $2$, ta được $x=0$."}]},"t6-c2-on-tap-c9":{version:1,answer:"108",solution:[{t:"p",text:"Số cần tìm là bội chung của $12$ và $18$."},{t:"p",text:"Ta có:"},{t:"math",tex:"12=2^2\\cdot3,\\qquad18=2\\cdot3^2."},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."},{t:"p",text:"Các bội dương đầu tiên của $36$ là:"},{t:"math",tex:"36;\\ 72;\\ 108;\\ 144."},{t:"p",text:"Số nhỏ nhất lớn hơn $100$ trong các bội đó là $108$."}]},"t6-c2-on-tap-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`84=2\\cdot42=2\\cdot2\\cdot21
=2^2\\cdot3\\cdot7.`},{t:"p",text:"Vậy $84=2^2\\cdot3\\cdot7$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
180&=2\\cdot90\\\\
&=2\\cdot2\\cdot45\\\\
&=2^2\\cdot3^2\\cdot5.
\\end{aligned}`},{t:"p",text:"Vậy $180=2^2\\cdot3^2\\cdot5$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`225=3\\cdot75=3\\cdot3\\cdot25
=3^2\\cdot5^2.`},{t:"p",text:"Vậy $225=3^2\\cdot5^2$."}]]}]},"t6-c2-on-tap-c11":{version:1,answer:null,solution:[{t:"p",text:"Số bó hoa nhiều nhất có thể chia được là $\\text{ƯCLN}(84,60)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
84&=2^2\\cdot3\\cdot7,\\\\
60&=2^2\\cdot3\\cdot5.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(84,60)=2^2\\cdot3=12."},{t:"p",text:"Vậy có thể chia được nhiều nhất $12$ bó hoa."},{t:"p",text:"Số bông hoa hồng trong mỗi bó là:"},{t:"math",tex:"84:12=7\\text{ (bông)}."},{t:"p",text:"Số bông hoa cẩm chướng trong mỗi bó là:"},{t:"math",tex:"60:12=5\\text{ (bông)}."},{t:"p",text:"Vậy chia được nhiều nhất $12$ bó hoa; mỗi bó có $7$ bông hoa hồng và $5$ bông hoa cẩm chướng."}]},"t6-c2-on-tap-c12":{version:1,answer:null,solution:[{t:"p",text:"Số giây ít nhất để hai đèn lại cùng phát sáng là $\\mathrm{BCNN}(12,18)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."},{t:"p",text:"Vậy sau ít nhất $36$ giây, hai đèn lại cùng phát sáng."},{t:"p",text:"Do đó, thời điểm hai đèn cùng phát sáng tiếp theo là $19$ giờ $00$ phút $36$ giây."}]},"t6-c2-on-tap-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:"12=2^2\\cdot3,\\qquad18=2\\cdot3^2."},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."}],[{t:"p",text:"Mẫu chung là $36$."},{t:"p",text:"Thừa số phụ của mẫu $12$ là:"},{t:"math",tex:"36:12=3."},{t:"p",text:"Thừa số phụ của mẫu $18$ là:"},{t:"math",tex:"36:18=2."},{t:"p",text:"Vậy:"},{t:"math",tex:`\\begin{aligned}
\\dfrac{5}{12}&=\\dfrac{5\\cdot3}{12\\cdot3}
=\\dfrac{15}{36},\\\\
\\dfrac{7}{18}&=\\dfrac{7\\cdot2}{18\\cdot2}
=\\dfrac{14}{36}.
\\end{aligned}`}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
\\dfrac{5}{12}+\\dfrac{7}{18}
&=\\dfrac{15}{36}+\\dfrac{14}{36}\\\\
&=\\dfrac{29}{36}.
\\end{aligned}`},{t:"p",text:"Tương tự:"},{t:"math",tex:`\\begin{aligned}
\\dfrac{5}{12}-\\dfrac{1}{18}
&=\\dfrac{15}{36}-\\dfrac{2}{36}\\\\
&=\\dfrac{13}{36}.
\\end{aligned}`}]]}]},"t6-c3-on-tap-c1":{version:1,answer:1,solution:[{t:"p",text:"Số $-7$ là số nguyên âm nên $-7\\in\\mathbb{Z}$ và $-7\\notin\\mathbb{N}$."}]},"t6-c3-on-tap-c2":{version:1,answer:3,solution:[{t:"p",text:"Hai số nguyên khác dấu nên:"},{t:"math",tex:"(-14)+9=-(14-9)=-5."}]},"t6-c3-on-tap-c3":{version:1,answer:0,solution:[{t:"p",text:"Áp dụng quy tắc dấu ngoặc:"},{t:"math",tex:`\\begin{aligned}
18-(7-4)&=18-7+4\\\\
&=15.
\\end{aligned}`}]},"t6-c3-on-tap-c4":{version:1,answer:2,solution:[{t:"p",text:"Tích có ba thừa số âm nên mang dấu âm."},{t:"math",tex:"(-3)\\cdot(-5)\\cdot(-2)=15\\cdot(-2)=-30."}]},"t6-c3-on-tap-c5":{version:1,answer:3,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"(-12):(-4)=3."},{t:"p",text:"Vì $-12$ chia hết cho $-4$ nên $-4$ là ước của $-12$."}]},"t6-c3-on-tap-c6":{version:1,answer:[!0,!0,!1,!1],solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Số $0$ là số nguyên nên $0\\in\\mathbb{Z}$. Phát biểu đúng."}],[{t:"p",text:"Trên trục số, $-4$ nằm bên trái $-2$ nên $-4<-2$. Phát biểu đúng."}],[{t:"p",text:"Ta có $-3<-2$, không phải $-3>-2$. Phát biểu sai."}],[{t:"p",text:"Các số nguyên thỏa mãn $-2\\le x<2$ là $-2;-1;0;1$, gồm $4$ số. Phát biểu sai."}]]}]},"t6-c3-on-tap-c7":{version:1,answer:[!0,!0,!0,!1],solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Vì $24=(-6)\\cdot(-4)$ nên $24$ chia hết cho $-6$. Phát biểu đúng."}],[{t:"p",text:"Vì $24=(-4)\\cdot(-6)$ nên $-4$ là ước của $24$. Phát biểu đúng."}],[{t:"p",text:"Ta có $24:(-6)=-4$. Phát biểu đúng."}],[{t:"p",text:"Từ $24:(x-2)=-6$, suy ra $x-2=24:(-6)=-4$, nên $x=-2$. Vẫn tồn tại số nguyên thỏa mãn. Phát biểu sai."}]]}]},"t6-c3-on-tap-c8":{version:1,answer:"50",solution:[{t:"p",text:"Áp dụng quy tắc dấu ngoặc:"},{t:"math",tex:`\\begin{aligned}
A&=75-28-25+28\\\\
&=(75-25)+(-28+28)\\\\
&=50+0\\\\
&=50.
\\end{aligned}`},{t:"p",text:"Vậy đáp án là $50$."}]},"t6-c3-on-tap-c9":{version:1,answer:"48",solution:[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
x:(-8)&=-6\\\\
x&=(-6)\\cdot(-8)\\\\
x&=48.
\\end{aligned}`},{t:"p",text:"Vậy $x=48$."}]},"t6-c3-on-tap-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Theo thứ tự tăng dần, ta có:"},{t:"math",tex:"-8<-5<-2<0<3<7."}],[{t:"p",text:"Vì $x\\in\\mathbb{Z}$ và $-4<x\\le3$ nên:"},{t:"math",tex:"x\\in\\{-3;-2;-1;0;1;2;3\\}."},{t:"p",text:"Có tất cả $7$ số nguyên thỏa mãn."}]]}]},"t6-c3-on-tap-c11":{version:1,answer:null,solution:[{t:"p",text:"Nhiệt độ lúc trưa là:"},{t:"math",tex:"(-5)+9=4\\ (^\\circ C)."},{t:"p",text:"Nhiệt độ vào buổi tối là:"},{t:"math",tex:"4-12=-8\\ (^\\circ C)."},{t:"p",text:"Vậy nhiệt độ vào buổi tối là $-8^\\circ C$."}]},"t6-c3-on-tap-c12":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
A&=125-47-25+47\\\\
&=(125-25)+(-47+47)\\\\
&=100+0\\\\
&=100.
\\end{aligned}`}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
x-(18-35)&=-6\\\\
x-(-17)&=-6\\\\
x+17&=-6\\\\
x&=-6-17\\\\
x&=-23.
\\end{aligned}`},{t:"p",text:"Vậy $x=-23$."}]]}]},"t6-c3-on-tap-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Áp dụng tính chất phân phối:"},{t:"math",tex:`\\begin{aligned}
P&=(-25)\\cdot17+(-25)\\cdot(-7)\\\\
&=(-25)[17+(-7)]\\\\
&=(-25)\\cdot10\\\\
&=-250.
\\end{aligned}`}],[{t:"p",text:"Thay $a=-12$, $b=15$, $c=5$ vào $Q$, ta có:"},{t:"math",tex:`\\begin{aligned}
Q&=(-12)(15-5)\\\\
&=(-12)\\cdot10\\\\
&=-120.
\\end{aligned}`}]]}]},"t6-c3-on-tap-c14":{version:1,answer:null,solution:[{t:"p",text:"Các ước của $-12$ là:"},{t:"math",tex:"\\pm1;\\ \\pm2;\\ \\pm3;\\ \\pm4;\\ \\pm6;\\ \\pm12."},{t:"p",text:"Vì $-3\\le x\\le5$ nên:"},{t:"math",tex:"-2\\le x+1\\le6."},{t:"p",text:"Do $x+1$ là ước của $-12$, ta có:"},{t:"math",tex:"x+1\\in\\{-2;-1;1;2;3;4;6\\}."},{t:"p",text:"Suy ra:"},{t:"math",tex:"x\\in\\{-3;-2;0;1;2;3;5\\}."},{t:"p",text:"Vậy các số nguyên cần tìm là:"},{t:"math",tex:"\\boxed{x\\in\\{-3;-2;0;1;2;3;5\\}}."}]},"t6-c5-on-tap-c1":{version:1,answer:1,solution:[{t:"p",text:"Hình thang cân có một trục đối xứng là đường thẳng đi qua trung điểm của hai đáy."},{t:"p",text:"Các hình còn lại được nêu trong câu hỏi không có trục đối xứng."},{t:"p",text:"Chọn B."}]},"t6-c5-on-tap-c2":{version:1,answer:3,solution:[{t:"p",text:"Hình vuông có $4$ trục đối xứng, gồm hai đường thẳng đi qua trung điểm của hai cặp cạnh đối diện và hai đường thẳng chứa hai đường chéo."},{t:"p",text:"Chọn D."}]},"t6-c5-on-tap-c3":{version:1,answer:0,solution:[{t:"p",text:"Hình bình hành có tâm đối xứng là giao điểm của hai đường chéo."},{t:"p",text:"Các hình còn lại không có tâm đối xứng."},{t:"p",text:"Chọn A."}]},"t6-c5-on-tap-c4":{version:1,answer:2,solution:[{t:"p",text:"Tâm đối xứng của hình thoi là giao điểm hai đường chéo."},{t:"p",text:"Vì $AC$ và $BD$ cắt nhau tại $O$ nên $O$ là tâm đối xứng của hình thoi $ABCD$."},{t:"p",text:"Chọn C."}]},"t6-c5-on-tap-c5":{version:1,answer:1,solution:[{t:"p",text:"Các hình có trục đối xứng là:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Hình chữ nhật."}],[{t:"p",text:"Hình thang cân."}],[{t:"p",text:"Lục giác đều."}]]},{t:"p",text:"Hình bình hành thông thường không có trục đối xứng."},{t:"p",text:"Vậy có $3$ hình có trục đối xứng."},{t:"p",text:"Chọn B."}]},"t6-c5-on-tap-c6":{version:1,answer:"4",solution:[{t:"p",text:"Quan sát họa tiết, ta nhận thấy có thể gấp hình để hai phần chồng khít theo bốn đường thẳng:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Đường thẳng thẳng đứng đi qua tâm họa tiết."}],[{t:"p",text:"Đường thẳng nằm ngang đi qua tâm họa tiết."}],[{t:"p",text:"Hai đường thẳng chéo đi qua tâm họa tiết và tạo với đường nằm ngang các góc $45^\\circ$."}]]},{t:"p",text:"Vậy họa tiết có $4$ trục đối xứng."}]},"t6-c5-on-tap-c7":{version:1,answer:"1",solution:[{t:"p",text:"Khi quay họa tiết một nửa vòng quanh điểm $O$, mỗi hình tròn nhỏ chuyển đến đúng vị trí của một hình tròn nhỏ khác."},{t:"p",text:"Do đó, toàn bộ họa tiết chồng khít với chính nó."},{t:"p",text:"Vậy $O$ là tâm đối xứng của họa tiết. Số cần ghi là $1$."}]},"t6-c5-on-tap-c8":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Họa tiết có trục đối xứng vì có thể gấp theo một đường thẳng chéo để hai phần của họa tiết chồng khít lên nhau."}],[{t:"p",text:"Họa tiết có đúng một trục đối xứng. Trục đó là đường thẳng đi qua đỉnh dưới bên trái và đỉnh lõm của họa tiết như hình sau:"}]]},{t:"figure",id:"t6-c5-on-tap-h7"},{t:"p",text:"Vậy họa tiết có $1$ trục đối xứng."}]},"t6-c5-on-tap-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Số trục đối xứng của các tấm bìa lần lượt là:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Tam giác đều: $3$ trục."}],[{t:"p",text:"Hình chữ nhật không phải hình vuông: $2$ trục."}],[{t:"p",text:"Hình thoi không phải hình vuông: $2$ trục."}],[{t:"p",text:"Hình vuông: $4$ trục."}],[{t:"p",text:"Lục giác đều: $6$ trục."}],[{t:"p",text:"Hình thang cân: $1$ trục."}]]}],[{t:"p",text:"Những tấm bìa có ít nhất $3$ trục đối xứng là tam giác đều, hình vuông và lục giác đều."}],[{t:"p",text:"Hình vuông có $4$ trục đối xứng như hình dưới đây:"}]]},{t:"figure",id:"t6-c5-on-tap-h8"},{t:"p",text:"Hai trục đi qua trung điểm các cặp cạnh đối diện và hai trục chứa hai đường chéo của hình vuông."}]},"t6-c5-on-tap-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Họa tiết ban đầu có tâm đối xứng là điểm $O$."},{t:"p",text:"Khi quay họa tiết nửa vòng quanh $O$, hình tròn tâm $A$ đến đúng vị trí hình tròn tâm $B$ và ngược lại."},{t:"p",text:"Do đó, toàn bộ họa tiết chồng khít với chính nó."}],[{t:"p",text:"Khi thêm hình tròn thứ ba có tâm $O$ và cùng kích thước, họa tiết mới vẫn có tâm đối xứng là $O$."},{t:"p",text:"Thật vậy, khi quay nửa vòng quanh $O$, hai hình tròn tâm $A$ và $B$ đổi vị trí cho nhau, còn hình tròn tâm $O$ chồng khít với chính nó."}]]},{t:"p",text:"Vậy họa tiết mới vẫn nhận $O$ làm tâm đối xứng."}]},"t6-c5-on-tap-c11":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Vẽ hai đường chéo $AC$ và $BD$ cắt nhau tại $O$."},{t:"p",text:"Hình chữ nhật có tâm đối xứng là giao điểm hai đường chéo. Do đó, $O$ là tâm đối xứng của hình chữ nhật $ABCD$."}],[{t:"p",text:"Hình thang cân không có tâm đối xứng vì khi quay hình nửa vòng quanh một điểm, hình không chồng khít với chính nó."}],[{t:"p",text:"Hình chữ nhật có $2$ trục đối xứng và một tâm đối xứng."},{t:"p",text:"Hình thang cân có $1$ trục đối xứng nhưng không có tâm đối xứng."}]]},{t:"p",text:"Vậy hình chữ nhật $ABCD$ là hình có cả trục đối xứng và tâm đối xứng."}]},"t6-c5-on-tap-c12":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Những hình vừa có trục đối xứng vừa có tâm đối xứng là:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Hình vuông."}],[{t:"p",text:"Hình chữ nhật không phải hình vuông."}],[{t:"p",text:"Hình thoi không phải hình vuông."}],[{t:"p",text:"Lục giác đều."}]]},{t:"p",text:"Hình thang cân và tam giác đều không có tâm đối xứng."},{t:"p",text:"Hình bình hành thông thường có tâm đối xứng nhưng không có trục đối xứng."}],[{t:"p",text:"Số trục và vị trí tâm đối xứng của các hình được chọn:"},{t:"table",rows:[[{text:"Hình"},{text:"Số trục"},{text:"Vị trí tâm"}],[{text:"Hình vuông"},{text:"$4$"},{text:"Giao hai đường chéo"}],[{text:"Hình chữ nhật"},{text:"$2$"},{text:"Giao hai đường chéo"}],[{text:"Hình thoi"},{text:"$2$"},{text:"Giao hai đường chéo"}],[{text:"Lục giác đều"},{text:"$6$"},{text:"Giao các đường chéo chính"}]]}],[{t:"p",text:"Xét những hình vừa được chọn:"},{t:"list",lettered:!0,items:[[{t:"p",text:"Hình vuông có $4$ trục đối xứng."}],[{t:"p",text:"Hình chữ nhật có $2$ trục đối xứng."}],[{t:"p",text:"Hình thoi có $2$ trục đối xứng."}],[{t:"p",text:"Lục giác đều có $6$ trục đối xứng."}]]},{t:"p",text:"Vậy hai hình phù hợp với yêu cầu cuối cùng là hình vuông và lục giác đều."}]]}]},"kttx-1-a-c1":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
&125+368+75+132\\\\
&=(125+75)+(368+132)\\\\
&=200+500\\\\
&=700.
\\end{aligned}`}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
&180-\\left[72:2^3+3\\cdot(15-9)\\right]\\\\
&=180-\\left[72:8+3\\cdot6\\right]\\\\
&=180-(9+18)\\\\
&=180-27\\\\
&=153.
\\end{aligned}`}]]}]},"kttx-1-a-c2":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
x+48&=125\\\\
x&=125-48\\\\
x&=77.
\\end{aligned}`},{t:"p",text:"Vậy $x=77$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
156-4\\cdot x&=84\\\\
4\\cdot x&=156-84\\\\
4\\cdot x&=72\\\\
x&=72:4\\\\
x&=18.
\\end{aligned}`},{t:"p",text:"Vậy $x=18$."}]]}]},"kttx-1-a-c3":{version:1,answer:null,solution:[{t:"p",text:"Số bó hoa nhiều nhất có thể kết được là $\\text{ƯCLN}(96,72)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
96&=2^5\\cdot3,\\\\
72&=2^3\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(96,72)=2^3\\cdot3=24."},{t:"p",text:"Vậy có thể kết được nhiều nhất $24$ bó hoa."},{t:"p",text:"Số bông hoa hồng trong mỗi bó là:"},{t:"math",tex:"96:24=4\\text{ (bông)}."},{t:"p",text:"Số bông hoa cẩm chướng trong mỗi bó là:"},{t:"math",tex:"72:24=3\\text{ (bông)}."},{t:"p",text:"Vậy có thể kết được nhiều nhất $24$ bó hoa, mỗi bó gồm $4$ bông hoa hồng và $3$ bông hoa cẩm chướng."}]},"kttx-1-b-c1":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
&148+275+52+125\\\\
&=(148+52)+(275+125)\\\\
&=200+400\\\\
&=600.
\\end{aligned}`}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
&250-\\left[96:2^4+4\\cdot(18-9)\\right]\\\\
&=250-\\left[96:16+4\\cdot9\\right]\\\\
&=250-(6+36)\\\\
&=250-42\\\\
&=208.
\\end{aligned}`}]]}]},"kttx-1-b-c2":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
x+56&=143\\\\
x&=143-56\\\\
x&=87.
\\end{aligned}`},{t:"p",text:"Vậy $x=87$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
185-5\\cdot x&=110\\\\
5\\cdot x&=185-110\\\\
5\\cdot x&=75\\\\
x&=75:5\\\\
x&=15.
\\end{aligned}`},{t:"p",text:"Vậy $x=15$."}]]}]},"kttx-1-b-c3":{version:1,answer:null,solution:[{t:"p",text:"Số học sinh tham gia là bội chung của $12$ và $18$, đồng thời lớn hơn $100$ và nhỏ hơn $130$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\mathrm{BCNN}(12,18)=2^2\\cdot3^2=36."},{t:"p",text:"Do đó:"},{t:"math",tex:`\\begin{aligned}
\\mathrm{BC}(12,18)
&=\\mathrm{B}(36)\\\\
&=\\{0;36;72;108;144;180;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Vì số học sinh lớn hơn $100$ và nhỏ hơn $130$ nên số học sinh thỏa mãn là $108$."},{t:"p",text:"Vậy có $108$ học sinh tham gia hoạt động ngoại khóa."}]},"kttx-2-a-c1":{version:1,answer:null,solution:[{t:"p",text:"Chu vi hình chữ nhật là:"},{t:"math",tex:"(9+5)\\cdot2=28\\text{ (cm)}."},{t:"p",text:"Diện tích hình chữ nhật là:"},{t:"math",tex:"9\\cdot5=45\\text{ (cm}^2\\text{)}."},{t:"p",text:"Vậy chu vi hình chữ nhật là $28$ cm và diện tích là $45$ cm$^2$."}]},"kttx-2-a-c2":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Diện tích khu vườn là:"},{t:"math",tex:"35\\cdot15=525\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy diện tích khu vườn là $525$ m$^2$."}],[{t:"p",text:"Chu vi khu vườn là:"},{t:"math",tex:"(35+15)\\cdot2=100\\text{ (m)}."},{t:"p",text:"Chiều dài hàng rào cần làm là:"},{t:"math",tex:"100-2=98\\text{ (m)}."},{t:"p",text:"Số tiền mua hàng rào là:"},{t:"math",tex:"98\\cdot80\\,000=7\\,840\\,000\\text{ (đồng)}."},{t:"p",text:"Tổng số tiền cần để hoàn thành hàng rào là:"},{t:"math",tex:`7\\,840\\,000+600\\,000
=8\\,440\\,000\\text{ (đồng)}.`},{t:"p",text:"Vậy tổng số tiền cần để hoàn thành hàng rào khu vườn là $8\\,440\\,000$ đồng."}]]}]},"kttx-2-b-c1":{version:1,answer:null,solution:[{t:"p",text:"Chu vi hình chữ nhật là:"},{t:"math",tex:"(9+5)\\cdot2=28\\text{ (cm)}."},{t:"p",text:"Diện tích hình chữ nhật là:"},{t:"math",tex:"9\\cdot5=45\\text{ (cm}^2\\text{)}."},{t:"p",text:"Vậy chu vi hình chữ nhật là $28$ cm và diện tích là $45$ cm$^2$."}]},"kttx-2-b-c2":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Diện tích sân trường là:"},{t:"math",tex:"35\\cdot15=525\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy diện tích sân trường là $525$ m$^2$."}],[{t:"p",text:"Đổi $50$ cm $=0{,}5$ m."},{t:"p",text:"Diện tích một viên gạch hình vuông là:"},{t:"math",tex:"0{,}5\\cdot0{,}5=0{,}25\\text{ (m}^2\\text{)}."},{t:"p",text:"Số viên gạch cần dùng để lát kín sân trường là:"},{t:"math",tex:"525:0{,}25=2100\\text{ (viên)}."},{t:"p",text:"Vậy cần $2100$ viên gạch để lát kín toàn bộ sân trường."}]]}]},"gk1-a-c1":{version:1,answer:1,solution:[{t:"p",text:"Vì $7$ là phần tử của tập hợp $A$ nên $7\\in A$."}]},"gk1-a-c2":{version:1,answer:3,solution:[{t:"p",text:"Ta có $3^3=3\\cdot3\\cdot3=27$."}]},"gk1-a-c3":{version:1,answer:0,solution:[{t:"p",text:"Số $13$ là số nguyên tố vì $13>1$ và chỉ có hai ước là $1$ và $13$."}]},"gk1-a-c4":{version:1,answer:2,solution:[{t:"p",text:"Số chia hết cho cả $2$ và $5$ phải có chữ số tận cùng là $0$."},{t:"p",text:"Vậy số cần tìm là $370$."}]},"gk1-a-c5":{version:1,answer:3,solution:[{t:"p",text:"Vì $42:7=6$ nên $7$ là ước của $42$."}]},"gk1-a-c6":{version:1,answer:1,solution:[{t:"p",text:"Vì $36=9\\cdot4$ nên $36$ là bội của $9$."}]},"gk1-a-c7":{version:1,answer:2,solution:[{t:"p",text:"Hình C là hình thoi vì có bốn cạnh bằng nhau."}]},"gk1-a-c8":{version:1,answer:1,solution:[{t:"p",text:"Chu vi hình chữ nhật là:"},{t:"math",tex:"P=2(8+5)=26\\text{ (cm)}."},{t:"p",text:"Vậy chu vi hình chữ nhật $ABCD$ bằng $26$ cm."}]},"gk1-a-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:`\\begin{aligned}
156-72:9
&=156-8\\\\
&=148.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
36\\cdot47+36\\cdot53
&=36\\cdot(47+53)\\\\
&=36\\cdot100\\\\
&=3600.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
&240:\\left[80-2\\cdot(15-5)^2:5\\right]\\\\
&=240:\\left[80-2\\cdot10^2:5\\right]\\\\
&=240:\\left[80-2\\cdot100:5\\right]\\\\
&=240:(80-40)\\\\
&=240:40\\\\
&=6.
\\end{aligned}`}]]}]},"gk1-a-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
4x+19&=91\\\\
4x&=91-19\\\\
4x&=72\\\\
x&=72:4\\\\
x&=18.
\\end{aligned}`},{t:"p",text:"Vậy $x=18$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
48&=2^4\\cdot3,\\\\
72&=2^3\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(48;72)=2^3\\cdot3=24."},{t:"p",text:"Vậy $\\text{ƯCLN}(48;72)=24$."}]]}]},"gk1-a-c11":{version:1,answer:null,solution:[{t:"p",text:"Số bó hoa nhiều nhất có thể kết được là $\\text{ƯCLN}(84;60)$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
84&=2^2\\cdot3\\cdot7,\\\\
60&=2^2\\cdot3\\cdot5.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{ƯCLN}(84;60)=2^2\\cdot3=12."},{t:"p",text:"Vậy có thể kết được nhiều nhất $12$ bó hoa."},{t:"p",text:"Số bông hoa hồng trong mỗi bó là:"},{t:"math",tex:"84:12=7\\text{ (bông)}."},{t:"p",text:"Số bông hoa cẩm chướng trong mỗi bó là:"},{t:"math",tex:"60:12=5\\text{ (bông)}."},{t:"p",text:"Vậy có thể kết được nhiều nhất $12$ bó hoa, mỗi bó gồm $7$ bông hoa hồng và $5$ bông hoa cẩm chướng."}]},"gk1-a-c12":{version:1,answer:null,solution:[{t:"p",text:"Số tiền mua $12$ quyển vở là:"},{t:"math",tex:"12\\cdot11\\,000=132\\,000\\text{ (đồng)}."},{t:"p",text:"Số tiền mua $4$ chiếc bút bi là:"},{t:"math",tex:"4\\cdot6\\,000=24\\,000\\text{ (đồng)}."},{t:"p",text:"Tổng số tiền Mai cần trả là:"},{t:"math",tex:`132\\,000+24\\,000+58\\,000
=214\\,000\\text{ (đồng)}.`},{t:"p",text:"Vì $214\\,000<250\\,000$ nên Mai đủ tiền mua tất cả các đồ dùng học tập."},{t:"p",text:"Số tiền Mai còn lại là:"},{t:"math",tex:"250\\,000-214\\,000=36\\,000\\text{ (đồng)}."},{t:"p",text:"Vậy Mai đủ tiền mua các đồ dùng học tập và còn lại $36\\,000$ đồng."}]},"gk1-a-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Chu vi sân trường là:"},{t:"math",tex:"(24+15)\\cdot2=78\\text{ (m)}."},{t:"p",text:"Diện tích sân trường là:"},{t:"math",tex:"24\\cdot15=360\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy chu vi sân trường là $78$ m và diện tích là $360$ m$^2$."}],[{t:"p",text:"Đổi $50$ cm $=0{,}5$ m."},{t:"p",text:"Diện tích một viên gạch hình vuông là:"},{t:"math",tex:"0{,}5\\cdot0{,}5=0{,}25\\text{ (m}^2\\text{)}."},{t:"p",text:"Số viên gạch cần dùng để lát kín sân trường là:"},{t:"math",tex:"360:0{,}25=1440\\text{ (viên)}."},{t:"p",text:"Vậy cần $1440$ viên gạch để lát kín toàn bộ sân trường."}]]}]},"gk1-b-c1":{version:1,answer:2,solution:[{t:"p",text:"Vì $8$ là phần tử của tập hợp $B$ nên $8\\in B$."}]},"gk1-b-c2":{version:1,answer:3,solution:[{t:"p",text:"Ta có:"},{t:"math",tex:"4^3=4\\cdot4\\cdot4=64."}]},"gk1-b-c3":{version:1,answer:0,solution:[{t:"p",text:"Số $19$ là số nguyên tố vì $19>1$ và chỉ có hai ước là $1$ và $19$."}]},"gk1-b-c4":{version:1,answer:1,solution:[{t:"p",text:"Số chia hết cho cả $2$ và $5$ phải có chữ số tận cùng là $0$."},{t:"p",text:"Vậy số cần tìm là $540$."}]},"gk1-b-c5":{version:1,answer:2,solution:[{t:"p",text:"Vì $54:9=6$ nên $9$ là ước của $54$."}]},"gk1-b-c6":{version:1,answer:3,solution:[{t:"p",text:"Vì $48=8\\cdot6$ nên $48$ là bội của $8$."}]},"gk1-b-c7":{version:1,answer:2,solution:[{t:"p",text:"Hình C là hình lục giác đều vì có sáu cạnh bằng nhau và sáu góc bằng nhau."}]},"gk1-b-c8":{version:1,answer:3,solution:[{t:"p",text:"Diện tích hình vuông là:"},{t:"math",tex:"S=7\\cdot7=49\\text{ (cm}^2\\text{)}."},{t:"p",text:"Vậy diện tích hình vuông $MNPQ$ bằng $49$ cm$^2$."}]},"gk1-b-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:`\\begin{aligned}
185-96:12
&=185-8\\\\
&=177.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
45\\cdot38+45\\cdot62
&=45\\cdot(38+62)\\\\
&=45\\cdot100\\\\
&=4500.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
&360:\\left[90-3\\cdot(18-8)^2:5\\right]\\\\
&=360:\\left[90-3\\cdot10^2:5\\right]\\\\
&=360:\\left[90-3\\cdot100:5\\right]\\\\
&=360:(90-60)\\\\
&=360:30\\\\
&=12.
\\end{aligned}`}]]}]},"gk1-b-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
5x+23&=108\\\\
5x&=108-23\\\\
5x&=85\\\\
x&=85:5\\\\
x&=17.
\\end{aligned}`},{t:"p",text:"Vậy $x=17$."}],[{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
24&=2^3\\cdot3,\\\\
36&=2^2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{BCNN}(24;36)=2^3\\cdot3^2=72."},{t:"p",text:"Vậy $\\text{BCNN}(24;36)=72$."}]]}]},"gk1-b-c11":{version:1,answer:null,solution:[{t:"p",text:"Số học sinh cần tìm là bội chung của $12$ và $18$."},{t:"p",text:"Ta có:"},{t:"math",tex:`\\begin{aligned}
12&=2^2\\cdot3,\\\\
18&=2\\cdot3^2.
\\end{aligned}`},{t:"p",text:"Suy ra:"},{t:"math",tex:"\\text{BCNN}(12;18)=2^2\\cdot3^2=36."},{t:"p",text:"Do đó:"},{t:"math",tex:`\\begin{aligned}
\\text{BC}(12;18)
&=\\text{B}(36)\\\\
&=\\{0;36;72;108;144;\\ldots\\}.
\\end{aligned}`},{t:"p",text:"Vì số học sinh lớn hơn $100$ và nhỏ hơn $130$ nên số học sinh thỏa mãn là $108$."},{t:"p",text:"Vậy có $108$ học sinh tham gia hoạt động ngoại khóa."}]},"gk1-b-c12":{version:1,answer:null,solution:[{t:"p",text:"Số tiền mua $8$ tờ giấy màu là:"},{t:"math",tex:"8\\cdot12\\,000=96\\,000\\text{ (đồng)}."},{t:"p",text:"Số tiền mua $5$ cây bút trang trí là:"},{t:"math",tex:"5\\cdot9\\,000=45\\,000\\text{ (đồng)}."},{t:"p",text:"Tổng số tiền An cần trả là:"},{t:"math",tex:`96\\,000+45\\,000+75\\,000
=216\\,000\\text{ (đồng)}.`},{t:"p",text:"Vì $216\\,000<300\\,000$ nên An đủ tiền mua các đồ dùng trên."},{t:"p",text:"Số tiền An được trả lại là:"},{t:"math",tex:"300\\,000-216\\,000=84\\,000\\text{ (đồng)}."},{t:"p",text:"Vậy An đủ tiền mua các đồ dùng và được trả lại $84\\,000$ đồng."}]},"gk1-b-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Chu vi khu vườn là:"},{t:"math",tex:"(30+18)\\cdot2=96\\text{ (m)}."},{t:"p",text:"Diện tích khu vườn là:"},{t:"math",tex:"30\\cdot18=540\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy chu vi khu vườn là $96$ m và diện tích là $540$ m$^2$."}],[{t:"p",text:"Chiều dài phần đất trồng cây là:"},{t:"math",tex:"30-2\\cdot2=26\\text{ (m)}."},{t:"p",text:"Chiều rộng phần đất trồng cây là:"},{t:"math",tex:"18-2\\cdot2=14\\text{ (m)}."},{t:"p",text:"Diện tích phần đất còn lại để trồng cây là:"},{t:"math",tex:"26\\cdot14=364\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy diện tích phần đất còn lại để trồng cây là $364$ m$^2$."}]]}]},"kn-t6-c1-b1-c2":{version:1,answer:2,solution:[{t:"p",text:"Ta có $A=\\{0;1;2;3\\}$ nên $3\\in A$."},{t:"p",text:"$4\\notin A$ vì $4$ không nhỏ hơn $4$; $0\\in A$ vì $0\\in\\mathbb N$ và $0<4$; $A$ có cả phần tử $0$ nên $A\\neq\\{1;2;3\\}$."}]},"kn-t6-c1-b1-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Liệt kê: $B=\\{6;7;8;9;10\\}$."},{t:"p",text:"Tính chất đặc trưng: $B=\\{x\\in\\mathbb N\\mid 5<x\\le 10\\}$ (hoặc $B=\\{x\\in\\mathbb N\\mid 5<x<11\\}$)."}],[{t:"p",text:"$5\\notin B$ (vì $5$ không lớn hơn $5$); $10\\in B$ (vì $10$ không vượt quá $10$)."}]]}],rubric:[{text:"Liệt kê đúng $B=\\{6;7;8;9;10\\}$",points:1,final:!0},{text:"Viết đúng tính chất đặc trưng, ví dụ $B=\\{x\\in\\mathbb N\\mid 5<x\\le 10\\}$ (chấp nhận cách viết tương đương đúng)",points:1},{text:"Điền đúng $5\\notin B$",points:.5},{text:"Điền đúng $10\\in B$",points:.5}],finalAnswer:{label:"Tập hợp $B$ (liệt kê phần tử)",kind:"set",accept:["{6;7;8;9;10}"]}},"kn-t6-c1-b1-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Chữ số hàng chục khác $0$ và không lớn hơn $5$. Xét lần lượt chữ số hàng chục là $1;2;3;4;5$ thì chữ số hàng đơn vị tương ứng là $4;3;2;1;0$."},{t:"p",text:"Vậy $C=\\{14;23;32;41;50\\}$."}],[{t:"p",text:"Tập hợp $C$ có $5$ phần tử."}],[{t:"p",text:"$D=\\{14;32;50\\}$."}]]}],rubric:[{text:"Câu a: liệt kê đúng, đủ $C=\\{14;23;32;41;50\\}$ (thiếu hoặc thừa mỗi số trừ $0{,}5$ điểm)",points:2},{text:"Câu b: $C$ có $5$ phần tử",points:1,final:!0},{text:"Câu c: $D=\\{14;32;50\\}$ (thiếu số $50$ hoặc thừa số lẻ trừ $0{,}5$ điểm/số)",points:2}],finalAnswer:{label:"Số phần tử của tập hợp $C$",kind:"number",accept:["5"]}},"kn-t6-c1-b2-c2":{version:1,answer:2,solution:[{t:"p",text:"Chữ số $5$ đứng ở hàng trăm nghìn nên có giá trị $5\\cdot100\\,000=500\\,000$."}]},"kn-t6-c1-b2-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Số cần viết là $5\\,304\\,060$."}],[{t:"math",tex:"5\\,304\\,060=5\\cdot1\\,000\\,000+3\\cdot100\\,000+4\\cdot1\\,000+6\\cdot10."}]]}],rubric:[{text:"Câu a: viết đúng $5\\,304\\,060$",points:1.5,final:!0},{text:"Câu b: viết đúng tổng $5\\cdot1\\,000\\,000+3\\cdot100\\,000+4\\cdot1\\,000+6\\cdot10$ (chấp nhận có thêm các số hạng bằng $0$)",points:1.5}],finalAnswer:{label:"Số cần viết ở câu a",kind:"number",accept:["5304060"]}},"kn-t6-c1-b2-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$\\mathrm{XIV}=14$; $\\mathrm{XXVI}=26$; $\\mathrm{XXIX}=29$."}],[{t:"p",text:"$12=\\mathrm{XII}$; $24=\\mathrm{XXIV}$; $30=\\mathrm{XXX}$."}],[{t:"p",text:"Số nhỏ nhất có bốn chữ số khác nhau là $1\\,023$ (chữ số hàng nghìn khác $0$ và nhỏ nhất là $1$, các hàng sau lần lượt nhỏ nhất là $0;2;3$). Số lớn nhất là $9\\,876$."}]]}],rubric:[{text:"Câu a: đọc đúng mỗi số $0{,}5$ điểm",points:1.5},{text:"Câu b: viết đúng mỗi số $0{,}5$ điểm",points:1.5},{text:"Câu c: số nhỏ nhất $1\\,023$ (có giải thích)",points:1,final:!0},{text:"Câu c: số lớn nhất $9\\,876$",points:1}],finalAnswer:{label:"Số nhỏ nhất có bốn chữ số khác nhau",kind:"number",accept:["1023"]}},"kn-t6-c1-b3-c2":{version:1,answer:2,solution:[{t:"p",text:"$x$ có thể bằng $7$ (vì $7\\le x$) nhưng không bằng $10$ (vì $x<10$). Vậy tập hợp cần tìm là $\\{7;8;9\\}$."}]},"kn-t6-c1-b3-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$A=\\{13;14;15;16\\}$."}],[{t:"p",text:"Ba số đó là $a-1;\\ a;\\ a+1$ (vì $a\\ge1$ nên $a-1$ là số tự nhiên)."}]]}],rubric:[{text:"Câu a: $A=\\{13;14;15;16\\}$",points:1.5,final:!0},{text:"Câu b: viết đúng $a-1;\\ a;\\ a+1$",points:1.5}],finalAnswer:{label:"Tập hợp $A$ (liệt kê phần tử)",kind:"set",accept:["{13;14;15;16}"]}},"kn-t6-c1-b3-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$145<147<148<150<152$."}],[{t:"p",text:"Bình cao nhất ($152$ cm), Chi thấp nhất ($145$ cm)."}],[{t:"p",text:"$M=\\{148;150\\}$."}]]}],rubric:[{text:"Câu a: sắp xếp đúng thứ tự tăng dần",points:2},{text:"Câu b: nêu đúng bạn cao nhất và bạn thấp nhất (mỗi ý $0{,}5$ điểm)",points:1},{text:"Câu c: $M=\\{148;150\\}$",points:2,final:!0}],finalAnswer:{label:"Tập hợp $M$",kind:"set",accept:["{148;150}"]}},"kn-t6-c1-b4-c1":{version:1,answer:2,solution:[{t:"p",text:"Đổi chỗ $37$ và $75$ là dùng tính chất giao hoán; nhóm $25$ với $75$ là dùng tính chất kết hợp."}]},"kn-t6-c1-b4-c2":{version:1,answer:2,solution:[{t:"p",text:"$x=155+245=400$. Thử lại: $400-245=155$."}]},"kn-t6-c1-b4-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:"135+360+65+40=(135+65)+(360+40)=200+400=600."}],[{t:"math",tex:"463+318+137+82=(463+137)+(318+82)=600+400=1\\,000."}]]}],rubric:[{text:"Câu a: nhóm hợp lí và ra kết quả $600$",points:1.5,final:!0},{text:"Câu b: nhóm hợp lí và ra kết quả $1\\,000$",points:1.5}],finalAnswer:{label:"Kết quả câu a",kind:"number",accept:["600"]}},"kn-t6-c1-b4-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Buổi chiều: $1\\,250\\,000+380\\,000=1\\,630\\,000$ (đồng)."}],[{t:"p",text:"Buổi tối: $1\\,630\\,000-520\\,000=1\\,110\\,000$ (đồng)."}],[{t:"p",text:"Cả ngày: $1\\,250\\,000+1\\,630\\,000+1\\,110\\,000=3\\,990\\,000$ (đồng)."}]]}],rubric:[{text:"Câu a: phép tính và kết quả $1\\,630\\,000$ đồng",points:1.5},{text:"Câu b: phép tính và kết quả $1\\,110\\,000$ đồng",points:1.5},{text:"Câu c: phép tính và kết quả $3\\,990\\,000$ đồng (sai từ câu trước nhưng cách làm đúng: cho $1$ điểm)",points:2,final:!0}],finalAnswer:{label:"Số tiền cả ngày (đồng)",kind:"number",accept:["3990000"]}},"kn-t6-c1-b5-c2":{version:1,answer:0,solution:[{t:"p",text:"$25\\cdot37\\cdot4=(25\\cdot4)\\cdot37=100\\cdot37=3\\,700$."}]},"kn-t6-c1-b5-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:"36\\cdot47+36\\cdot53=36\\cdot(47+53)=36\\cdot100=3\\,600."}],[{t:"p",text:"$x=144:12=12$. Thử lại: $12\\cdot12=144$."}]]}],rubric:[{text:"Câu a: dùng tính chất phân phối, ra $3\\,600$",points:1.5,final:!0},{text:"Câu b: $x=12$ (có phép tính)",points:1.5}],finalAnswer:{label:"Kết quả câu a",kind:"number",accept:["3600"]}},"kn-t6-c1-b5-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$1\\,250:48$ được thương $26$, dư $2$. Vậy có $26$ thùng đầy, còn dư $2$ quyển."}],[{t:"p",text:"$2$ quyển còn dư cần thêm một thùng nữa: ít nhất $26+1=27$ thùng."}],[{t:"p",text:"$1\\,250=48\\cdot26+2$; số dư phải nhỏ hơn số chia: $r<48$ (ở đây $r=2$, phép chia có dư nên $0<r<48$)."}]]}],rubric:[{text:"Câu a: $26$ thùng đầy, dư $2$ quyển",points:2},{text:"Câu b: ít nhất $27$ thùng (có giải thích)",points:1.5,final:!0},{text:"Câu c: $1\\,250=48\\cdot26+2$ ($1$ điểm); nêu được $r<48$ – chấp nhận $0\\le r<48$ hoặc $0<r<48$ ($0{,}5$ điểm)",points:1.5}],finalAnswer:{label:"Số thùng ít nhất cần dùng",kind:"number",accept:["27"]}},"kn-t6-c1-b6-c2":{version:1,answer:1,solution:[{t:"p",text:"Tích của $4$ thừa số bằng nhau, mỗi thừa số bằng $5$, là $5^4$."}]},"kn-t6-c1-b6-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$2^5=32$; $3^4=81$; $10^3=1\\,000$."}],[{t:"p",text:"$7^3\\cdot7^5=7^{3+5}=7^8$; $\\ a^9:a^4=a^{9-4}=a^5$."}]]}],rubric:[{text:"Câu a: $2^5=32$",points:.5},{text:"Câu a: $3^4=81$",points:.5,final:!0},{text:"Câu a: $10^3=1\\,000$",points:.5},{text:"Câu b: mỗi kết quả đúng $0{,}75$ điểm",points:1.5}],finalAnswer:{label:"Giá trị của $3^4$",kind:"number",accept:["81"]}},"kn-t6-c1-b6-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$2^3=8$, $3^2=9$ nên $2^3<3^2$."}],[{t:"p",text:"$64=2^6$ nên $n=6$."}],[{t:"p",text:"Sau mỗi giờ số tế bào gấp đôi: sau $5$ giờ có $2^5=32$ tế bào."}]]}],rubric:[{text:"Câu a: tính đúng và kết luận $2^3<3^2$",points:1.5},{text:"Câu b: $n=6$",points:1.5},{text:"Câu c: viết được $2^5$ ($1$ điểm) và tính đúng $32$ tế bào ($1$ điểm)",points:2,final:!0}],finalAnswer:{label:"Số tế bào sau 5 giờ",kind:"number",accept:["32"]}},"kn-t6-c1-b7-c1":{version:1,answer:1,solution:[{t:"p",text:"Lũy thừa trước, rồi đến nhân, cuối cùng là trừ: $20-2\\cdot9=20-18=2$."}]},"kn-t6-c1-b7-c2":{version:1,answer:0,solution:[{t:"p",text:"Thực hiện trong ngoặc tròn trước, rồi đến ngoặc vuông, cuối cùng là ngoặc nhọn."}]},"kn-t6-c1-b7-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:"5\\cdot2^3-18:3^2=5\\cdot8-18:9=40-2=38."}],[{t:"math",tex:"80-[130-(12-4)^2]=80-[130-8^2]=80-[130-64]=80-66=14."}]]}],rubric:[{text:"Câu a: đúng thứ tự, ra $38$",points:1.5},{text:"Câu b: đúng thứ tự ngoặc, ra $14$",points:1.5,final:!0}],finalAnswer:{label:"Kết quả câu b",kind:"number",accept:["14"]}},"kn-t6-c1-b7-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$3\\cdot x=60-15=45$, $x=45:3=15$."}],[{t:"p",text:"$2\\cdot(x-5)=16$, $x-5=8$, $x=13$."}],[{t:"math",tex:"100\\,000-(3\\cdot12\\,000+2\\cdot8\\,000)=100\\,000-(36\\,000+16\\,000)=100\\,000-52\\,000=48\\,000"},{t:"p",text:"Minh được trả lại $48\\,000$ đồng."}]]}],rubric:[{text:"Câu a: $x=15$",points:1.5},{text:"Câu b: $x=13$",points:1.5},{text:"Câu c: viết đúng biểu thức ($1$ điểm), tính đúng $48\\,000$ đồng ($1$ điểm)",points:2,final:!0}],finalAnswer:{label:"Số tiền Minh được trả lại (đồng)",kind:"number",accept:["48000"]}},"kn-t6-c2-b8-c2":{version:1,answer:0,solution:[{t:"p",text:"$14$ và $21$ đều chia hết cho $7$ nên $14+21$ chia hết cho $7$. Ở các tổng còn lại có đúng một số hạng không chia hết cho $7$ nên tổng không chia hết cho $7$."}]},"kn-t6-c2-b8-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$\\text{Ư}(12)=\\{1;2;3;4;6;12\\}$."}],[{t:"p",text:"Các bội của $6$ nhỏ hơn $40$: $\\{0;6;12;18;24;30;36\\}$."}]]}],rubric:[{text:"Câu a: $\\text{Ư}(12)=\\{1;2;3;4;6;12\\}$ (thiếu mỗi ước trừ $0{,}25$ điểm)",points:1.5,final:!0},{text:"Câu b: đủ $7$ bội, kể cả $0$ (thiếu số $0$ trừ $0{,}25$ điểm)",points:1.5}],finalAnswer:{label:"Tập hợp $\\text{Ư}(12)$",kind:"set",accept:["{1;2;3;4;6;12}"]}},"kn-t6-c2-b8-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$36$, $48$, $60$ đều chia hết cho $12$ nên tổng chia hết cho $12$ (tính chất chia hết của một tổng)."}],[{t:"p",text:"$45$ chia hết cho $9$ nên $45+x$ chia hết cho $9$ khi $x$ chia hết cho $9$. Trong các số đã cho chỉ có $18$. Vậy $x=18$."}],[{t:"p",text:"Số bạn mỗi nhóm là ước của $24$, lớn hơn $2$ và nhỏ hơn $10$: $3;4;6;8$ bạn."}]]}],rubric:[{text:"Câu a: nêu đúng mỗi số hạng chia hết cho 12 và dùng tính chất chia hết của tổng",points:2},{text:"Câu b: $x=18$ (có giải thích)",points:1.5},{text:"Câu c: tìm đúng $3;4;6;8$ (thiếu mỗi giá trị trừ $0{,}5$ điểm)",points:1.5,final:!0}],finalAnswer:{label:"Các số bạn mỗi nhóm có thể có (câu c)",kind:"set",accept:["{3;4;6;8}"]}},"kn-t6-c2-b9-c2":{version:1,answer:1,solution:[{t:"p",text:"Tổng các chữ số của $2\\,025$ là $2+0+2+5=9$ chia hết cho $9$. Các số còn lại có tổng chữ số lần lượt là $10$; $6$; $10$, không chia hết cho $9$."}]},"kn-t6-c2-b9-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Chia hết cho $2$: $1\\,230$; $4\\,512$. Chia hết cho $5$: $1\\,230$; $2\\,345$; $6\\,075$."}],[{t:"p",text:"Các số chia hết cho $5$ là $1\\,230$; $2\\,345$; $6\\,075$; tổng các chữ số lần lượt là $6$; $14$; $18$. Vậy các số chia hết cho cả $3$ và $5$ là $1\\,230$; $6\\,075$."}]]}],rubric:[{text:"Câu a: đúng các số chia hết cho 2 ($0{,}75$ điểm) và cho 5 ($0{,}75$ điểm)",points:1.5},{text:"Câu b: $1\\,230$; $6\\,075$ có giải thích",points:1.5,final:!0}],finalAnswer:{label:"Các số chia hết cho cả 3 và 5",kind:"set",accept:["{1230;6075}"]}},"kn-t6-c2-b9-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$3+7+*=10+*$ chia hết cho $3$ nên $*\\in\\{2;5;8\\}$."}],[{t:"p",text:"Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$. Số có dạng $\\overline{ab0}$ chia hết cho $9$ khi $a+b$ chia hết cho $9$."},{t:"p",text:"Với $a=9$ thì $b=0$ hoặc $b=9$, đều có chữ số lặp lại. Với $a=8$ thì $b=1$. Vậy số cần tìm là $810$."}]]}],rubric:[{text:"Câu a: tìm đủ $2;5;8$ (mỗi chữ số $0{,}5$ điểm, giải thích $0{,}5$ điểm)",points:2},{text:"Câu b: lập luận tận cùng là $0$ ($1$ điểm), xét tổng chữ số chia hết cho $9$ ($1$ điểm), kết luận $810$ ($1$ điểm)",points:3,final:!0}],finalAnswer:{label:"Số cần tìm ở câu b",kind:"number",accept:["810"]}},"kn-t6-c2-b10-c2":{version:1,answer:1,solution:[{t:"p",text:"$60=2\\cdot2\\cdot3\\cdot5=2^2\\cdot3\\cdot5$. Các cách viết khác còn thừa số $30$; $4$; $15$; $10$ không phải số nguyên tố."}]},"kn-t6-c2-b10-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Các số nguyên tố: $2$; $11$; $23$ (các số $9$; $15$; $27$ đều có ước $3$)."}],[{t:"p",text:"$120=2^3\\cdot3\\cdot5$."}]]}],rubric:[{text:"Câu a: đúng $2$; $11$; $23$ (mỗi số $0{,}5$ điểm, chọn thừa trừ $0{,}5$ điểm)",points:1.5,final:!0},{text:"Câu b: $120=2^3\\cdot3\\cdot5$",points:1.5}],finalAnswer:{label:"Các số nguyên tố trong câu a",kind:"set",accept:["{2;11;23}"]}},"kn-t6-c2-b10-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$84=2^2\\cdot3\\cdot7$."}],[{t:"p",text:"Các ước nguyên tố của $84$ là $\\{2;3;7\\}$."}],[{t:"p",text:"Số hàng là ước nguyên tố của $84$: trồng $2$ hàng (mỗi hàng $42$ cây), $3$ hàng (mỗi hàng $28$ cây) hoặc $7$ hàng (mỗi hàng $12$ cây)."}]]}],rubric:[{text:"Câu a: $84=2^2\\cdot3\\cdot7$",points:1.5},{text:"Câu b: $\\{2;3;7\\}$",points:1,final:!0},{text:"Câu c: nêu đủ $3$ cách và số cây mỗi hàng (mỗi cách đúng $0{,}5$ điểm, lập luận $1$ điểm)",points:2.5}],finalAnswer:{label:"Tập hợp các ước nguyên tố của $84$",kind:"set",accept:["{2;3;7}"]}},"kn-t6-c2-b11-c2":{version:1,answer:1,solution:[{t:"p",text:"$\\text{ƯCLN}(9,16)=1$ nên $9$ và $16$ nguyên tố cùng nhau. Các cặp còn lại có ƯCLN lần lượt là $6$; $5$; $7$ (khác $1$)."}]},"kn-t6-c2-b11-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$\\text{Ư}(18)=\\{1;2;3;6;9;18\\}$; $\\text{Ư}(24)=\\{1;2;3;4;6;8;12;24\\}$; $\\text{ƯC}(18,24)=\\{1;2;3;6\\}$."}],[{t:"p",text:"$\\text{ƯCLN}(18,24)=6$."}]]}],rubric:[{text:"Câu a: viết đúng hai tập hợp ước ($1$ điểm) và $\\text{ƯC}(18,24)=\\{1;2;3;6\\}$ ($1$ điểm)",points:2,final:!0},{text:"Câu b: $\\text{ƯCLN}(18,24)=6$",points:1}],finalAnswer:{label:"$\\text{ƯC}(18,24)$",kind:"set",accept:["{1;2;3;6}"]}},"kn-t6-c2-b11-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Số nhóm là ước chung của $24$ và $18$; số nhóm nhiều nhất là $\\text{ƯCLN}(24,18)$."},{t:"math",tex:"24=2^3\\cdot3;\\quad 18=2\\cdot3^2;\\quad \\text{ƯCLN}(24,18)=2\\cdot3=6."},{t:"p",text:"Chia được nhiều nhất $6$ nhóm."}],[{t:"p",text:"Mỗi nhóm có $24:6=4$ bạn nam và $18:6=3$ bạn nữ."}]]}],rubric:[{text:"Câu a: lập luận số nhóm là ƯCLN ($1$ điểm), tìm đúng $\\text{ƯCLN}(24,18)=6$ ($1{,}5$ điểm), kết luận ($0{,}5$ điểm)",points:3,final:!0},{text:"Câu b: mỗi nhóm 4 bạn nam (1 điểm), 3 bạn nữ (1 điểm)",points:2}],finalAnswer:{label:"Số nhóm nhiều nhất",kind:"number",accept:["6"]}},"kn-t6-c2-b12-c2":{version:1,answer:0,solution:[{t:"p",text:"$\\text{BCNN}(4,6)=12$ nên các bội chung của $4$ và $6$ là bội của $12$: $0;12;24;36;\\dots$ Các bội chung nhỏ hơn $30$ là $\\{0;12;24\\}$."}]},"kn-t6-c2-b12-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:"12=2^2\\cdot3;\\quad 30=2\\cdot3\\cdot5;\\quad \\text{BCNN}(12,30)=2^2\\cdot3\\cdot5=60."}],[{t:"p",text:"Các bội chung là bội của $60$: $\\{0;60;120;180\\}$."}]]}],rubric:[{text:"Câu a: phân tích đúng ($1$ điểm), $\\text{BCNN}=60$ ($1$ điểm)",points:2,final:!0},{text:"Câu b: $\\{0;60;120;180\\}$ (kể cả số $0$; thiếu $0$ trừ $0{,}25$ điểm)",points:1}],finalAnswer:{label:"$\\text{BCNN}(12,30)$",kind:"number",accept:["60"]}},"kn-t6-c2-b12-c4":{version:1,answer:null,solution:[{t:"p",text:"Gọi số học sinh là $x$ ($150\\le x\\le200$). Khi đó $x$ là bội chung của $10$, $12$, $15$."},{t:"math",tex:"10=2\\cdot5;\\quad 12=2^2\\cdot3;\\quad 15=3\\cdot5;\\quad \\text{BCNN}(10,12,15)=2^2\\cdot3\\cdot5=60."},{t:"p",text:"Bội chung của $10$, $12$, $15$ là bội của $60$: $0;60;120;180;240;\\dots$ Vì $150\\le x\\le200$ nên $x=180$."},{t:"p",text:"Vậy khối 6 có $180$ học sinh."}],rubric:[{text:"Lập luận số học sinh là bội chung của 10, 12, 15",points:1},{text:"Tìm đúng $\\text{BCNN}(10,12,15)=60$",points:2},{text:"Liệt kê các bội của $60$",points:1},{text:"Chọn đúng $x=180$ và kết luận",points:1,final:!0}],finalAnswer:{label:"Số học sinh khối 6",kind:"number",accept:["180"]}},"kn-t6-c4-b18-c1":{version:1,answer:0,solution:[{t:"p",text:"Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau."}]},"kn-t6-c4-b18-c2":{version:1,answer:1,solution:[{t:"p",text:"Hình lục giác đều $ABCDEF$ có ba đường chéo chính $AD$, $BE$, $CF$ và chúng bằng nhau."}]},"kn-t6-c4-b18-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Bốn cạnh bằng nhau: $AB=BC=CD=DA$; các cạnh đối song song ($AB\\parallel CD$, $AD\\parallel BC$); bốn góc bằng nhau và đều là góc vuông; hai đường chéo bằng nhau: $AC=BD$."}],[{t:"p",text:"Chu vi: $4\\cdot6=24$ (cm)."}]]}],rubric:[{text:"Câu a: cạnh bằng nhau, cạnh đối song song ($0{,}75$ điểm), góc ($0{,}75$ điểm), đường chéo ($0{,}5$ điểm)",points:2},{text:"Câu b: $24$ cm",points:1,final:!0}],finalAnswer:{label:"Chu vi hình vuông (cm)",kind:"number",accept:["24"]}},"kn-t6-c4-b18-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Mỗi cạnh của lục giác là một cạnh của tam giác đều nên dài $4$ cm."}],[{t:"p",text:"Chu vi: $6\\cdot4=24$ (cm)."}],[{t:"p",text:"$AD=OA+OD=4+4=8$ (cm)."}],[{t:"p",text:"$OAB$, $OBC$, $OCD$, $ODE$, $OEF$, $OFA$."}]]}],rubric:[{text:"Câu a: $4$ cm",points:1},{text:"Câu b: $24$ cm",points:1.5},{text:"Câu c: $AD=8$ cm (giải thích $AD=OA+OD$ hoặc đường chéo chính dài gấp đôi cạnh)",points:1.5,final:!0},{text:"Câu d: kể đủ $6$ tam giác",points:1}],finalAnswer:{label:"Độ dài đường chéo chính $AD$ (cm)",kind:"number",accept:["8"]}},"kn-t6-c4-b19-c1":{version:1,answer:2,solution:[{t:"p",text:"Hình chữ nhật có hai đường chéo bằng nhau. Hình bình hành, hình thoi và hình thang nói chung không có tính chất này."}]},"kn-t6-c4-b19-c2":{version:1,answer:1,solution:[{t:"p",text:"Hình thoi có bốn cạnh bằng nhau, hai đường chéo vuông góc với nhau, các cạnh đối song song, các góc đối bằng nhau."}]},"kn-t6-c4-b19-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Các cạnh đối của hình chữ nhật bằng nhau: $CD=AB=8$ cm; $AD=BC=5$ cm."}],[{t:"p",text:"Bốn góc đều là góc vuông; hai đường chéo bằng nhau ($AC=BD$)."}]]}],rubric:[{text:"Câu a: $CD=8$ cm ($0{,}5$ điểm), $AD=5$ cm ($0{,}5$ điểm)",points:1,final:!0},{text:"Câu b: bốn góc vuông (1 điểm), hai đường chéo bằng nhau (1 điểm)",points:2}],finalAnswer:{label:"Độ dài $CD$ (cm)",kind:"number",accept:["8"]}},"kn-t6-c4-b19-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Các cạnh đối của hình bình hành bằng nhau: $PQ=MN=7$ cm; $MQ=NP=4$ cm."}],[{t:"p",text:"Hai đường chéo cắt nhau tại trung điểm mỗi đường nên $OM=OP=10:2=5$ (cm)."}],[{t:"p",text:"Chu vi: $2\\cdot(7+4)=22$ (cm)."}]]}],rubric:[{text:"Câu a: mỗi cạnh $0{,}75$ điểm",points:1.5},{text:"Câu b: $OM=OP=5$ cm, nêu được tính chất đường chéo",points:1.5},{text:"Câu c: chu vi $22$ cm",points:2,final:!0}],finalAnswer:{label:"Chu vi hình bình hành $MNPQ$ (cm)",kind:"number",accept:["22"]}},"kn-t6-c4-b20-c1":{version:1,answer:1,solution:[{t:"p",text:"$S=12\\cdot5=60\\ (\\text{cm}^2)$. Chú ý đơn vị diện tích là $\\text{cm}^2$."}]},"kn-t6-c4-b20-c2":{version:1,answer:1,solution:[{t:"p",text:"$S=\\dfrac{6\\cdot8}{2}=24\\ (\\text{cm}^2)$."}]},"kn-t6-c4-b20-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$S=10\\cdot6=60\\ (\\text{cm}^2)$."}],[{t:"p",text:"$C=2\\cdot(10+7)=34$ (cm)."}]]}],rubric:[{text:"Câu a: $60\\ \\text{cm}^2$ (đúng đơn vị)",points:1.5,final:!0},{text:"Câu b: $34$ cm",points:1.5}],finalAnswer:{label:"Diện tích hình bình hành ($\\text{cm}^2$)",kind:"number",accept:["60"]}},"kn-t6-c4-b20-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$S=25\\cdot16=400\\ (\\text{m}^2)$."}],[{t:"p",text:"Chu vi vườn: $2\\cdot(25+16)=82$ (m). Hàng rào dài $82-3=79$ (m)."}],[{t:"p",text:"Diện tích bồn hoa: $\\dfrac{4\\cdot6}{2}=12\\ (\\text{m}^2)$. Phần trồng rau: $400-12=388\\ (\\text{m}^2)$."}]]}],rubric:[{text:"Câu a: $400\\ \\text{m}^2$",points:1.5},{text:"Câu b: chu vi $82$ m ($0{,}75$ điểm), hàng rào $79$ m ($0{,}75$ điểm)",points:1.5},{text:"Câu c: diện tích bồn hoa $12\\ \\text{m}^2$ ($1$ điểm), phần trồng rau $388\\ \\text{m}^2$ ($1$ điểm)",points:2,final:!0}],finalAnswer:{label:"Diện tích phần trồng rau ($\\text{m}^2$)",kind:"number",accept:["388"]}},"kn-t6-c3-b13-c1":{version:1,answer:2,solution:[{t:"p",text:"Số nguyên âm là số có dấu $-$ đứng trước một số tự nhiên khác $0$, nên $-7$ là số nguyên âm."},{t:"p",text:"Số $0$ không phải số nguyên âm cũng không phải số nguyên dương."}]},"kn-t6-c3-b13-c2":{version:1,answer:2,solution:[{t:"p",text:"Trên trục số nằm ngang, $-4$ nằm bên trái $1$ nên $-4<1$."},{t:"p",text:"$-5<-2$; $-3>-8$; $0>-1$ nên các khẳng định còn lại sai."}]},"kn-t6-c3-b13-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$-9<-5<-1<0<3<7$."}],[{t:"p",text:"Các số nguyên âm là $-5;\\ -1;\\ -9$. Số nguyên âm lớn nhất là $-1$ (nằm gần điểm $0$ nhất, bên trái $0$)."}]]}],rubric:[{text:"Câu a: sắp xếp đúng thứ tự tăng dần",points:2},{text:"Câu b: số nguyên âm lớn nhất là $-1$",points:1,final:!0}],finalAnswer:{label:"Số nguyên âm lớn nhất",kind:"number",accept:["-1"]}},"kn-t6-c3-b13-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Nhiệt độ thấp nhất là $-6^\\circ\\mathrm{C}$ nên điểm đo $B$ lạnh nhất."}],[{t:"p",text:"$-6<-2<0<4$."}],[{t:"p",text:"Điểm $-6$ nằm bên trái điểm $0$ và cách điểm $0$ là $6$ đơn vị."}],[{t:"p",text:"$-6<x<-2$ nên $x\\in\\{-5;-4;-3\\}$: có $3$ số nguyên."}]]}],rubric:[{text:"Câu a: điểm đo $B$",points:1},{text:"Câu b: sắp xếp đúng",points:1.5},{text:"Câu c: bên trái, cách $6$ đơn vị",points:1},{text:"Câu d: $3$ số nguyên ($-5;-4;-3$)",points:1.5,final:!0}],finalAnswer:{label:"Số các số nguyên $x$ ở câu d",kind:"number",accept:["3"]}},"kn-t6-c3-b14-c1":{version:1,answer:1,solution:[{t:"p",text:"Cộng hai số nguyên âm: cộng hai phần số tự nhiên rồi đặt dấu $-$ trước kết quả: $(-12)+(-8)=-(12+8)=-20$."}]},"kn-t6-c3-b14-c2":{version:1,answer:2,solution:[{t:"p",text:"Hai số đối nhau có tổng bằng $0$: $(-15)+15=0$. Vậy số đối của $-15$ là $15$."}]},"kn-t6-c3-b14-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$(-25)+18=-(25-18)=-7$."}],[{t:"p",text:"$14-(-9)=14+9=23$."}],[{t:"p",text:"$(-7)-12=(-7)+(-12)=-19$."}]]}],rubric:[{text:"Câu a: $-7$",points:1},{text:"Câu b: $23$",points:1,final:!0},{text:"Câu c: $-19$",points:1}],finalAnswer:{label:"Kết quả câu b",kind:"number",accept:["23"]}},"kn-t6-c3-b14-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$(-45)+18=-27$ (m)."}],[{t:"p",text:"$(-27)-30=-57$ (m)."}],[{t:"p",text:"$(-57)-(-45)=-12$ nên tàu thấp hơn vị trí ban đầu $12$ m."}]]}],rubric:[{text:"Câu a: $-27$ m",points:1.5},{text:"Câu b: $-57$ m",points:1.5},{text:"Câu c: thấp hơn $12$ m",points:2,final:!0}],finalAnswer:{label:"Tàu thấp hơn vị trí ban đầu bao nhiêu mét",kind:"number",accept:["12"]}},"kn-t6-c3-b15-c1":{version:1,answer:0,solution:[{t:"p",text:"Dấu $-$ đứng trước ngoặc: bỏ ngoặc thì đổi dấu mọi số hạng trong ngoặc: $15-(a-b+7)=15-a+b-7$."}]},"kn-t6-c3-b15-c2":{version:1,answer:2,solution:[{t:"p",text:"$(-28)+(28-37)=(-28)+28-37=0-37=-37$."}]},"kn-t6-c3-b15-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$(135-49)-135=135-49-135=(135-135)-49=-49$."}],[{t:"p",text:"$(-56)-(44-100)=-56-44+100=-100+100=0$."}]]}],rubric:[{text:"Câu a: $-49$",points:1.5},{text:"Câu b: $0$",points:1.5,final:!0}],finalAnswer:{label:"Kết quả câu b",kind:"number",accept:["0"]}},"kn-t6-c3-b15-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$25-x-10=-7$ nên $15-x=-7$, suy ra $x=15-(-7)=22$."}],[{t:"p",text:"$A=372-195-372-5=(372-372)-(195+5)=-200$."}],[{t:"p",text:"$B=a+30-a+20=(a-a)+(30+20)=50$ (giá trị không phụ thuộc vào $a$)."}]]}],rubric:[{text:"Câu a: bỏ ngoặc đúng, $x=22$",points:2,final:!0},{text:"Câu b: $A=-200$",points:1.5},{text:"Câu c: $B=50$",points:1.5}],finalAnswer:{label:"Giá trị của $x$ ở câu a",kind:"number",accept:["22"]}},"kn-t6-c3-b16-c1":{version:1,answer:3,solution:[{t:"p",text:"Hai số khác dấu có tích là số âm: $(-6)\\cdot7=-(6\\cdot7)=-42$."}]},"kn-t6-c3-b16-c2":{version:1,answer:1,solution:[{t:"p",text:"Tích có $3$ thừa số âm (số lẻ) nên mang dấu $-$: $(-2)\\cdot(-3)\\cdot(-5)\\cdot4=-(2\\cdot3\\cdot5\\cdot4)=-120$."}]},"kn-t6-c3-b16-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$(-15)\\cdot(-4)=60$."}],[{t:"p",text:"$(-25)\\cdot8\\cdot(-4)=[(-25)\\cdot(-4)]\\cdot8=100\\cdot8=800$."}],[{t:"p",text:"$13\\cdot(-7)+13\\cdot(-3)=13\\cdot[(-7)+(-3)]=13\\cdot(-10)=-130$."}]]}],rubric:[{text:"Câu a: $60$",points:1},{text:"Câu b: $800$",points:1},{text:"Câu c: $-130$",points:1,final:!0}],finalAnswer:{label:"Kết quả câu c",kind:"number",accept:["-130"]}},"kn-t6-c3-b16-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$8\\cdot(-10)=-80$ (nghìn đồng), tức là lỗ $80$ nghìn đồng."}],[{t:"p",text:"$12\\cdot25+8\\cdot(-10)=300-80=220$ (nghìn đồng): lãi $220$ nghìn đồng."}],[{t:"p",text:"$5\\cdot25+15\\cdot(-10)=125-150=-25$ (nghìn đồng): cửa hàng lỗ $25$ nghìn đồng."}]]}],rubric:[{text:"Câu a: $8\\cdot(-10)=-80$",points:1.5},{text:"Câu b: lãi $220$ nghìn đồng",points:1.5},{text:"Câu c: lỗ $25$ nghìn đồng",points:2,final:!0}],finalAnswer:{label:"Kết quả ngày thứ hai (nghìn đồng, lỗ ghi số âm)",kind:"number",accept:["-25"]}},"kn-t6-c3-b17-c1":{version:1,answer:0,solution:[{t:"p",text:"Hai số khác dấu: thương là số âm. $(-72):9=-(72:9)=-8$."}]},"kn-t6-c3-b17-c2":{version:1,answer:2,solution:[{t:"p",text:"Các ước của $-6$ gồm các ước dương $1;2;3;6$ và các số đối của chúng: $-1;-2;-3;-6$."}]},"kn-t6-c3-b17-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$x=36:(-4)=-9$."}],[{t:"p",text:"Các bội của $-5$ là $0;\\ \\pm5;\\ \\pm10;\\ \\pm15;\\ \\pm20;\\ldots$ Các bội lớn hơn $-20$ và nhỏ hơn $15$ là $-15;-10;-5;0;5;10$."}]]}],rubric:[{text:"Câu a: $x=-9$",points:1.5,final:!0},{text:"Câu b: đủ và đúng các bội",points:1.5}],finalAnswer:{label:"Giá trị của $x$ ở câu a",kind:"number",accept:["-9"]}},"kn-t6-c3-b17-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Các ước của $8$ là $-8;-4;-2;-1;1;2;4;8$."}],[{t:"p",text:"$x\\in\\{-9;-6;-3;0;3;6;9\\}$."}],[{t:"p",text:"Các ước của $5$ là $-5;-1;1;5$. Từ $n+2\\in\\{-5;-1;1;5\\}$ suy ra $n\\in\\{-7;-3;-1;3\\}$."}]]}],rubric:[{text:"Câu a: đủ $8$ ước (cả ước âm)",points:1.5},{text:"Câu b: đủ $7$ số",points:1.5},{text:"Câu c: $n\\in\\{-7;-3;-1;3\\}$",points:2,final:!0}],finalAnswer:{label:"Tập hợp các giá trị của $n$ ở câu c (viết dạng $\\{\\ldots\\}$)",kind:"set",accept:["{-7;-3;-1;3}"]}},"kn-t6-c5-b21-c1":{version:1,answer:1,solution:[{t:"p",text:"Hình bình hành thông thường không có trục đối xứng. Hình vuông có $4$, tam giác đều có $3$, hình thang cân có $1$ trục đối xứng."}]},"kn-t6-c5-b21-c2":{version:1,answer:2,solution:[{t:"p",text:"Lục giác đều có $6$ trục đối xứng: $3$ đường thẳng nối hai đỉnh đối diện và $3$ đường thẳng nối trung điểm hai cạnh đối diện."}]},"kn-t6-c5-b21-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Hình chữ nhật và hình thoi (mỗi hình có $2$ trục đối xứng)."}],[{t:"p",text:"Hình tròn (mọi đường thẳng đi qua tâm đều là trục đối xứng)."}],[{t:"p",text:"$2+3=5$ trục đối xứng."}]]}],rubric:[{text:"Câu a: hình chữ nhật và hình thoi",points:1},{text:"Câu b: hình tròn",points:1},{text:"Câu c: $5$",points:1,final:!0}],finalAnswer:{label:"Tổng số trục đối xứng ở câu c",kind:"number",accept:["5"]}},"kn-t6-c5-b21-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Có $2$ trục đối xứng: đường thẳng đi qua trung điểm của $AB$ và $CD$; đường thẳng đi qua trung điểm của $AD$ và $BC$."}],[{t:"p",text:"Không. Vì $AB\\neq BC$ nên khi gấp theo đường chéo $AC$, hai phần của hình không chồng khít lên nhau."}],[{t:"p",text:"Mỗi hình chữ nhật nhỏ có kích thước $8:2=4$ cm và $5$ cm, chu vi là $2\\cdot(4+5)=18$ (cm)."}]]}],rubric:[{text:"Câu a: $2$ trục, mô tả đúng",points:2},{text:"Câu b: không, giải thích đúng",points:1.5},{text:"Câu c: $18$ cm",points:1.5,final:!0}],finalAnswer:{label:"Chu vi mỗi hình chữ nhật nhỏ (cm)",kind:"number",accept:["18"]}},"kn-t6-c5-b22-c1":{version:1,answer:2,solution:[{t:"p",text:"Hình thang cân (và tam giác đều) không có tâm đối xứng. Hình vuông, hình tròn, lục giác đều đều có tâm đối xứng."}]},"kn-t6-c5-b22-c2":{version:1,answer:2,solution:[{t:"p",text:"Giao điểm của hai đường chéo là tâm đối xứng của hình thoi."}]},"kn-t6-c5-b22-c3":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"$O$ là trung điểm của đoạn thẳng $AB$ nên $OA=12:2=6$ (cm)."}],[{t:"p",text:"Hình chữ nhật (có $2$ trục đối xứng và có tâm đối xứng là giao điểm hai đường chéo). Tam giác đều và hình thang cân không có tâm đối xứng."}]]}],rubric:[{text:"Câu a: $O$ là trung điểm, $OA=6$ cm",points:2,final:!0},{text:"Câu b: hình chữ nhật",points:1}],finalAnswer:{label:"Độ dài $OA$ (cm)",kind:"number",accept:["6"]}},"kn-t6-c5-b22-c4":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Có. Giao điểm của hai đường chéo là tâm đối xứng của hình bình hành."}],[{t:"p",text:"Hai đường chéo cắt nhau tại trung điểm của mỗi đường nên $OA=10:2=5$ (cm), $OB=16:2=8$ (cm)."}],[{t:"p",text:"Không. Hình bình hành thông thường (không phải hình chữ nhật, hình thoi) không có trục đối xứng."}]]}],rubric:[{text:"Câu a: có, giải thích đúng",points:1.5},{text:"Câu b: $OA=5$ cm, $OB=8$ cm",points:2,final:!0},{text:"Câu c: không có trục đối xứng",points:1.5}],finalAnswer:{label:"Độ dài $OB$ (cm)",kind:"number",accept:["8"]}},"thi-thu-hk1-2026-de-01-c1":{version:1,answer:1,solution:[{t:"p",text:"Các số tự nhiên nhỏ hơn $4$ là $0;1;2;3$. Vậy $A=\\{0;1;2;3\\}$."}]},"thi-thu-hk1-2026-de-01-c2":{version:1,answer:3,solution:[{t:"p",text:"Tích gồm ba thừa số bằng $5$ được viết dưới dạng lũy thừa là $5^3$."}]},"thi-thu-hk1-2026-de-01-c3":{version:1,answer:0,solution:[{t:"p",text:"Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$. Vậy số cần tìm là $120$."}]},"thi-thu-hk1-2026-de-01-c4":{version:1,answer:2,solution:[{t:"p",text:"Chọn mực nước biển làm mốc $0$. Tàu ngầm ở dưới mực nước biển $25$ m nên vị trí của tàu ngầm được biểu thị bằng số nguyên $-25$."}]},"thi-thu-hk1-2026-de-01-c5":{version:1,answer:1,solution:[{t:"p",text:"Ta có $-7<-4<0<2$. Vậy thứ tự tăng dần là $-7;-4;0;2$."}]},"thi-thu-hk1-2026-de-01-c6":{version:1,answer:3,solution:[{t:"p",text:"Hình 4 là hình lục giác đều vì có sáu cạnh bằng nhau và sáu góc bằng nhau."}]},"thi-thu-hk1-2026-de-01-c7":{version:1,answer:0,solution:[{t:"p",text:"Hình 1 là hình bình hành không phải hình chữ nhật hay hình thoi nên không có trục đối xứng."},{t:"p",text:"Hình thang cân, hình tròn và tam giác đều đều có trục đối xứng."}]},"thi-thu-hk1-2026-de-01-c8":{version:1,answer:2,solution:[{t:"p",text:"Khi quay Hình 3 một nửa vòng quanh điểm chính giữa, hình nhận được trùng khít với hình ban đầu."},{t:"p",text:"Vậy Hình 3 có tâm đối xứng."}]},"thi-thu-hk1-2026-de-01-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:"(-85)+36=-(85-36)=-49."}],[{t:"math",tex:`\\begin{aligned}
25\\cdot(-12)+(-8)\\cdot25
&=25\\cdot[(-12)+(-8)]\\\\
&=25\\cdot(-20)\\\\
&=-500.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
2^2-2^3+2^4-2^5
&=4-8+16-32\\\\
&=-20.
\\end{aligned}`}]]}],rubric:[{text:"a) Cộng hai số nguyên khác dấu và tìm được kết quả $-49$.",points:1},{text:"b) Đặt thừa số chung $25$ và tính được $-500$.",points:.75},{text:"c) Tính các lũy thừa, thực hiện đúng thứ tự và được $-20$.",points:.5}]},"thi-thu-hk1-2026-de-01-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:`\\begin{aligned}
x+15&=-20\\\\
x&=-20-15\\\\
x&=-35.
\\end{aligned}`},{t:"p",text:"Vậy $x=-35$."}],[{t:"math",tex:`\\begin{aligned}
2\\cdot(x-5)&=-2^3-4\\\\
2\\cdot(x-5)&=-8-4\\\\
2\\cdot(x-5)&=-12\\\\
x-5&=-6\\\\
x&=-1.
\\end{aligned}`},{t:"p",text:"Vậy $x=-1$."}]]}],rubric:[{text:"a) Chuyển vế đúng và kết luận $x=-35$.",points:.75},{text:"b) Tính $-2^3-4=-12$, giải và kết luận $x=-1$.",points:.5}]},"thi-thu-hk1-2026-de-01-c11":{version:1,answer:null,solution:[{t:"p",text:"Gọi $x$ là số quyển vở học sinh của trường đã quyên góp được."},{t:"p",text:"Theo đề bài, ta có"},{t:"math",tex:"x\\in\\mathbb{N}^*,\\quad100\\le x\\le200."},{t:"p",text:"Vì $x$ chia hết cho $8$, $12$ và $15$ nên"},{t:"math",tex:"x\\in\\mathrm{BC}(8;12;15)."},{t:"p",text:"Ta có"},{t:"math",tex:"8=2^3;\\quad12=2^2\\cdot3;\\quad15=3\\cdot5."},{t:"p",text:"Do đó"},{t:"math",tex:`\\mathrm{BCNN}(8;12;15)
=2^3\\cdot3\\cdot5=120.`},{t:"p",text:"Suy ra"},{t:"math",tex:`x\\in\\mathrm{B}(120)
=\\{0;120;240;360;\\ldots\\}.`},{t:"p",text:"Vì $100\\le x\\le200$ nên $x=120$."},{t:"p",text:"Vậy học sinh của trường đã quyên góp được $120$ quyển vở."}],rubric:[{text:"Lập điều kiện chia hết và tìm được $\\mathrm{BCNN}(8;12;15)=120$.",points:.5},{text:"Chọn đúng bội trong khoảng đã cho và kết luận $120$ quyển vở.",points:.5}]},"thi-thu-hk1-2026-de-01-c12":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Số tiền mua $10$ quyển vở là"},{t:"math",tex:"10\\cdot7\\,000=70\\,000\\text{ (đồng)}."},{t:"p",text:"Số tiền mua $5$ cây bút bi là"},{t:"math",tex:"5\\cdot4\\,000=20\\,000\\text{ (đồng)}."},{t:"p",text:"Số tiền Minh phải trả sau khi được giảm giá là"},{t:"math",tex:`70\\,000+20\\,000+35\\,000-10\\,000
=115\\,000\\text{ (đồng)}.`}],[{t:"p",text:"Số tiền Minh còn lại là"},{t:"math",tex:"160\\,000-115\\,000=45\\,000\\text{ (đồng)}."},{t:"p",text:"Ta có"},{t:"math",tex:"45\\,000=7\\,000\\cdot6+3\\,000."},{t:"p",text:"Vậy Minh có thể mua thêm nhiều nhất $6$ quyển vở và còn dư $3\\,000$ đồng."}]]}],rubric:[{text:"a) Tính tiền hàng và tiền sau giảm giá: $115\\,000$ đồng.",points:.75},{text:"b) Còn $45\\,000$ đồng, mua thêm tối đa $6$ quyển và dư $3\\,000$ đồng.",points:.75}]},"thi-thu-hk1-2026-de-01-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Độ dài cạnh nằm ngang phía trong của hình chữ L là"},{t:"math",tex:"12-6=6\\text{ (m)}."},{t:"p",text:"Độ dài cạnh thẳng đứng phía trong của hình chữ L là"},{t:"math",tex:"8-4=4\\text{ (m)}."},{t:"p",text:"Chu vi khu vực sân trường là"},{t:"math",tex:"12+4+6+4+6+8=40\\text{ (m)}."},{t:"p",text:"Chia khu vực sân trường thành hai hình chữ nhật như hình sau:"},{t:"figure",id:"thi-thu-hk1-2026-de-01-h5"},{t:"p",text:"Diện tích hình chữ nhật thứ nhất là"},{t:"math",tex:"6\\cdot8=48\\text{ (m}^2\\text{)}."},{t:"p",text:"Diện tích hình chữ nhật thứ hai là"},{t:"math",tex:"6\\cdot4=24\\text{ (m}^2\\text{)}."},{t:"p",text:"Diện tích khu vực sân trường là"},{t:"math",tex:"48+24=72\\text{ (m}^2\\text{)}."},{t:"p",text:"Vậy khu vực sân trường có chu vi $40$ m và diện tích $72$ m$^2$."}],[{t:"p",text:"Đổi $72$ m$^2=720\\,000$ cm$^2$."},{t:"p",text:"\\textbf{Phương án A:}"},{t:"p",text:"Số viên gạch cần dùng là"},{t:"math",tex:"720\\,000:1\\,600=450\\text{ (viên)}."},{t:"p",text:"Tổng chi phí mua gạch và vận chuyển là"},{t:"math",tex:`450\\cdot16\\,000+200\\,000
=7\\,400\\,000\\text{ (đồng)}.`},{t:"p",text:"\\textbf{Phương án B:}"},{t:"p",text:"Số viên gạch cần dùng là"},{t:"math",tex:"720\\,000:2\\,500=288\\text{ (viên)}."},{t:"p",text:"Tổng chi phí mua gạch là"},{t:"math",tex:`288\\cdot24\\,000
=6\\,912\\,000\\text{ (đồng)}.`},{t:"p",text:"Ta có"},{t:"math",tex:"6\\,912\\,000<7\\,000\\,000<7\\,400\\,000."},{t:"p",text:"Phương án A vượt ngân sách"},{t:"math",tex:`7\\,400\\,000-7\\,000\\,000
=400\\,000\\text{ (đồng)}.`},{t:"p",text:"Phương án B còn dư"},{t:"math",tex:`7\\,000\\,000-6\\,912\\,000
=88\\,000\\text{ (đồng)}.`},{t:"p",text:"Vậy nhà trường nên chọn \\textbf{phương án B} để lát đủ khu vực sân trường mà không vượt quá ngân sách."}]]}],rubric:[{text:"a) Tính các cạnh còn thiếu là $6$ m và $4$ m.",points:.25},{text:"a) Tính chu vi $40$ m.",points:.25},{text:"a) Tính diện tích $72$ m$^2$.",points:.5},{text:"b) Phương án A cần $450$ viên, tổng chi phí $7\\,400\\,000$ đồng.",points:.5},{text:"b) Phương án B cần $288$ viên, chi phí $6\\,912\\,000$ đồng; chọn B, dư $88\\,000$ đồng.",points:.5}]},"thi-thu-hk1-2026-de-02-c1":{version:1,answer:1,solution:[{t:"p",text:"Các phần tử của tập hợp $B$ là $3;6;9;12$. Do đó $6\\in B$."}]},"thi-thu-hk1-2026-de-02-c2":{version:1,answer:3,solution:[{t:"p",text:"Ta có $4^3=4\\cdot4\\cdot4=64$."}]},"thi-thu-hk1-2026-de-02-c3":{version:1,answer:0,solution:[{t:"p",text:"Vì $36=9\\cdot4$ nên $36$ chia hết cho $9$. Vậy $9$ là ước của $36$."}]},"thi-thu-hk1-2026-de-02-c4":{version:1,answer:2,solution:[{t:"p",text:"Hai số $-2027$ và $2027$ là hai số đối nhau. Vậy số đối của $-2027$ là $2027$."}]},"thi-thu-hk1-2026-de-02-c5":{version:1,answer:1,solution:[{t:"p",text:"Trong hai số nguyên âm, số có số đối nhỏ hơn là số lớn hơn. Vì $4<9$ nên $-4>-9$."}]},"thi-thu-hk1-2026-de-02-c6":{version:1,answer:3,solution:[{t:"p",text:"Hình 4 là tứ giác có bốn cạnh bằng nhau. Do đó Hình 4 là hình thoi."}]},"thi-thu-hk1-2026-de-02-c7":{version:1,answer:0,solution:[{t:"p",text:"Hình 1 có một đường thẳng đứng chia hình thành hai phần đối xứng với nhau. Vậy Hình 1 có trục đối xứng."}]},"thi-thu-hk1-2026-de-02-c8":{version:1,answer:2,solution:[{t:"p",text:"Hình 3 là hình chữ nhật, có tâm đối xứng là giao điểm của hai đường chéo."}]},"thi-thu-hk1-2026-de-02-c9":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:`\\begin{aligned}
(-135)+89
&=-(135-89)\\\\
&=-46.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
42\\cdot(-35)+(-65)\\cdot42
&=42\\cdot[(-35)+(-65)]\\\\
&=42\\cdot(-100)\\\\
&=-4200.
\\end{aligned}`}],[{t:"math",tex:`\\begin{aligned}
&3^2-3^3+3^4-3^5+3^6-3^7\\\\
&=(3^2-3^3)+(3^4-3^5)+(3^6-3^7)\\\\
&=3^2(1-3)+3^4(1-3)+3^6(1-3)\\\\
&=(-2)\\cdot(3^2+3^4+3^6)\\\\
&=(-2)\\cdot(9+81+729)\\\\
&=(-2)\\cdot819\\\\
&=-1638.
\\end{aligned}`}]]}],rubric:[{text:"a) Cộng đúng và tìm được kết quả $-46$.",points:1},{text:"b) Đặt thừa số chung $42$ và tính được $-4200$.",points:.75},{text:"c) Tính hoặc nhóm các lũy thừa đúng, được $-1638$.",points:.5}]},"thi-thu-hk1-2026-de-02-c10":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"math",tex:`\\begin{aligned}
x+19&=-27\\\\
x&=-27-19\\\\
x&=-46.
\\end{aligned}`},{t:"p",text:"Vậy $x=-46$."}],[{t:"math",tex:`\\begin{aligned}
4\\cdot(x-8)&=-2^5-4\\\\
4\\cdot(x-8)&=-32-4\\\\
4\\cdot(x-8)&=-36\\\\
x-8&=(-36):4\\\\
x-8&=-9\\\\
x&=-9+8\\\\
x&=-1.
\\end{aligned}`},{t:"p",text:"Vậy $x=-1$."}]]}],rubric:[{text:"a) Chuyển vế đúng và kết luận $x=-46$.",points:.75},{text:"b) Tính $-2^5-4=-36$, giải và kết luận $x=-1$.",points:.5}]},"thi-thu-hk1-2026-de-02-c11":{version:1,answer:null,solution:[{t:"p",text:"Gọi $x$ là số quyển vở mà các bạn học sinh đã quyên góp được ($x\\in\\mathbb{N}^*$, $300\\le x\\le500$)."},{t:"p",text:"Theo đề bài, $x$ chia hết cho cả $16$, $20$ và $24$."},{t:"p",text:"Do đó $x\\in\\mathrm{BC}(16;20;24)$."},{t:"p",text:"Ta có"},{t:"math",tex:`\\begin{aligned}
16&=2^4,\\\\
20&=2^2\\cdot5,\\\\
24&=2^3\\cdot3.
\\end{aligned}`},{t:"p",text:"Suy ra"},{t:"math",tex:`\\mathrm{BCNN}(16;20;24)
=2^4\\cdot3\\cdot5=240.`},{t:"p",text:"Do đó"},{t:"math",tex:`x\\in\\mathrm{B}(240)
=\\{0;240;480;720;\\ldots\\}.`},{t:"p",text:"Vì $300\\le x\\le500$ nên $x=480$."},{t:"p",text:"Vậy các bạn học sinh đã quyên góp được $480$ quyển vở."}],rubric:[{text:"Lập điều kiện chia hết và tìm được $\\mathrm{BCNN}(16;20;24)=240$.",points:.5},{text:"Chọn bội trong khoảng đã cho và kết luận $480$ quyển vở.",points:.5}]},"thi-thu-hk1-2026-de-02-c12":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Tổng số tiền mua vở, bút bi và hộp bút trước khi giảm giá là"},{t:"math",tex:`\\begin{aligned}
&14\\cdot9\\,000+7\\cdot6\\,000+48\\,000\\\\
&=126\\,000+42\\,000+48\\,000\\\\
&=216\\,000\\ \\text{(đồng)}.
\\end{aligned}`},{t:"p",text:"Số tiền Minh phải trả sau khi được giảm giá là"},{t:"math",tex:"216\\,000-20\\,000=196\\,000\\ \\text{(đồng)}."}],[{t:"p",text:"Số tiền Minh còn lại là"},{t:"math",tex:"250\\,000-196\\,000=54\\,000\\ \\text{(đồng)}."},{t:"p",text:"Số quyển vở Minh có thể mua thêm nhiều nhất là"},{t:"math",tex:"54\\,000:9\\,000=6\\ \\text{(quyển)}."},{t:"p",text:"Vậy Minh có thể mua thêm nhiều nhất $6$ quyển vở."}]]}],rubric:[{text:"a) Tính tiền hàng $216\\,000$ đồng, sau giảm giá còn $196\\,000$ đồng.",points:.75},{text:"b) Còn $54\\,000$ đồng, mua thêm tối đa $6$ quyển vở.",points:.75}]},"thi-thu-hk1-2026-de-02-c13":{version:1,answer:null,solution:[{t:"list",lettered:!0,items:[[{t:"p",text:"Chu vi khu vườn hình chữ nhật là"},{t:"math",tex:"(14+9)\\cdot2=46\\ \\text{(m)}."},{t:"p",text:"Diện tích khu vườn hình chữ nhật là"},{t:"math",tex:"14\\cdot9=126\\ \\text{(m}^2\\text{)}."}],[{t:"p",text:"Chiều dài bồn hoa là"},{t:"math",tex:"14-2\\cdot1=12\\ \\text{(m)}."},{t:"p",text:"Chiều rộng bồn hoa là"},{t:"math",tex:"9-2\\cdot1=7\\ \\text{(m)}."},{t:"p",text:"Diện tích bồn hoa là"},{t:"math",tex:"12\\cdot7=84\\ \\text{(m}^2\\text{)}."},{t:"p",text:"Diện tích lối đi cần lát gạch là"},{t:"math",tex:"126-84=42\\ \\text{(m}^2\\text{)}."},{t:"p",text:"Đổi $42$ m$^2=420\\,000$ cm$^2$."},{t:"p",text:"\\textbf{Phương án A:}"},{t:"p",text:"Ta có"},{t:"math",tex:"420\\,000=262\\cdot1\\,600+800."},{t:"p",text:"Do đó số viên gạch cần mua ít nhất là $263$ viên (có cắt gạch để lát phần còn thiếu)."},{t:"p",text:"Tổng chi phí mua gạch và vận chuyển là"},{t:"math",tex:`\\begin{aligned}
263\\cdot19\\,000+250\\,000
&=4\\,997\\,000+250\\,000\\\\
&=5\\,247\\,000\\ \\text{(đồng)}.
\\end{aligned}`},{t:"p",text:"\\textbf{Phương án B:}"},{t:"p",text:"Số viên gạch cần mua là"},{t:"math",tex:"420\\,000:2\\,500=168\\ \\text{(viên)}."},{t:"p",text:"Tổng chi phí mua gạch là"},{t:"math",tex:`168\\cdot32\\,000
=5\\,376\\,000\\ \\text{(đồng)}.`},{t:"p",text:"So sánh với ngân sách:"},{t:"math",tex:"5\\,247\\,000<5\\,376\\,000<5\\,400\\,000."},{t:"p",text:"Cả hai phương án đều không vượt quá ngân sách. Tuy nhiên, phương án A tiết kiệm hơn phương án B:"},{t:"math",tex:`5\\,376\\,000-5\\,247\\,000
=129\\,000\\ \\text{(đồng)}.`},{t:"p",text:"Vậy xét theo chi phí tính được và giả thiết có thể tận dụng phần gạch cắt, nhà trường nên chọn phương án A vì lát đủ diện tích lối đi, không vượt quá ngân sách và tiết kiệm chi phí hơn."}]]},{t:"p",text:"Lưu ý khi tự chấm: theo yêu cầu không vượt ngân sách, cả A và B đều đáp ứng. Nếu ưu tiên tổng chi phí thấp hơn và tận dụng được gạch cắt thì nên chọn A. Chấp nhận phương án B khi bài làm tính đúng chi phí và giải thích phù hợp yêu cầu ngân sách."}],rubric:[{text:"a) Tính chu vi khu vườn $46$ m.",points:.5},{text:"a) Tính diện tích khu vườn $126$ m$^2$.",points:.5},{text:"b) Tính bồn hoa $12\\times7=84$ m$^2$, lối đi $42$ m$^2$.",points:.25},{text:"b) Phương án A cần ít nhất $263$ viên, chi phí $5\\,247\\,000$ đồng nếu tận dụng gạch cắt.",points:.25},{text:"b) Phương án B cần $168$ viên, chi phí $5\\,376\\,000$ đồng.",points:.25},{text:"b) Cả hai phương án trong ngân sách; A tiết kiệm hơn $129\\,000$ đồng. Chấp nhận chọn B nếu giải thích đúng yêu cầu ngân sách.",points:.25}]}},Ua={schema:Ea,kind:Qa,updatedAt:Oa,updatedBy:Ka,data:Za},Ra=3,Xa="question-history",Wa="2026-10-30T20:28:10+07:00",Ya="tmath-admin",Ja=[],Fa={schema:Ra,kind:Xa,updatedAt:Wa,updatedBy:Ya,data:Ja},ts=3,ns="config",es="2026-10-30T20:28:10+07:00",is="tmath-admin",cs={app:"TMath",textFormat:"latex",render:{math:{engine:"mathjax",version:"3.2.2",inline:[["$","$"],["\\(","\\)"]],display:[["$$","$$"],["\\[","\\]"]]},figures:{engine:"tikzjax",package:"@drgrice1/tikzjax",version:"1.0.0-beta24"}},assets:{folder:"content/assets",imageUrl:"https://lh3.googleusercontent.com/d/{driveId}"},timezone:"Asia/Ho_Chi_Minh",schoolYear:"2026-2027"},hs={schema:ts,kind:ns,updatedAt:es,updatedBy:is,data:cs},as="/tmath-toan-6/assets/svg-gk1-a-h1-DhF6PR4p.svg",ss="/tmath-toan-6/assets/svg-gk1-b-h1-BSKz5sTG.svg",os="/tmath-toan-6/assets/svg-gk1-b-h3-Dods4Fow.svg",ds="/tmath-toan-6/assets/svg-t6-c1-b7-h1-Cz6zrSZn.svg",ls="/tmath-toan-6/assets/svg-t6-c4-b20-h6-B9_MyFKq.svg",rs="/tmath-toan-6/assets/svg-t6-c4-b20-h7-BLBsWCYv.svg",gs="/tmath-toan-6/assets/svg-t6-c5-b21-h1-CoScZEAN.svg",us="/tmath-toan-6/assets/svg-t6-c5-on-tap-h1-DWxMLQH0.svg",$s="/tmath-toan-6/assets/svg-t6-c6-b23-h1-Xqfn03vN.svg",xs="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0nVVRGLTgnPz4KPCEtLSBUaGlzIGZpbGUgd2FzIGdlbmVyYXRlZCBieSBkdmlzdmdtIDMuNiAtLT4KPHN2ZyBkYXRhLXRtYXRoLXNjYWxlPSIxLjgiIHZlcnNpb249JzEuMScgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB4bWxuczp4bGluaz0naHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaycgd2lkdGg9JzE1NC41MDU0MDFwdCcgaGVpZ2h0PSc5MC41NjU5MDRwdCcgdmlld0JveD0nLTcwLjAwNzQ3NiAtNzAuMDA3NDc5IDg1LjgzNjMzNCA1MC4zMTQzOTEnPgo8ZGVmcz4KPHBhdGggaWQ9J2cwLTUxJyBkPSdNMi4wMTY0MzgtMi42NjIwMTdDMi42NDYwNzctMi42NjIwMTcgMy4wNDQ1ODMtMi4xOTk3NTEgMy4wNDQ1ODMtMS4zNjI4ODlDMy4wNDQ1ODMtLjM2NjYyNSAyLjQ3ODcwNS0uMDcxNzMxIDIuMDU2Mjg5LS4wNzE3MzFDMS42MTc5MzMtLjA3MTczMSAxLjAyMDE3NC0uMjMxMTMzIC43NDEyMi0uNjUzNTQ5QzEuMDI4MTQ0LS42NTM1NDkgMS4yMjczOTctLjgzNjg2MiAxLjIyNzM5Ny0xLjA5OTg3NUMxLjIyNzM5Ny0xLjM1NDkxOSAxLjA0NDA4NS0xLjUzODIzMiAuNzg5MDQxLTEuNTM4MjMyQy41NzM4NDgtMS41MzgyMzIgLjM1MDY4NS0xLjQwMjc0IC4zNTA2ODUtMS4wODM5MzVDLjM1MDY4NS0uMzI2Nzc1IDEuMTYzNjM2IC4xNjczNzIgMi4wNzIyMjkgLjE2NzM3MkMzLjEzMjI1NCAuMTY3MzcyIDMuODczNDc0LS41NjU4NzggMy44NzM0NzQtMS4zNjI4ODlDMy44NzM0NzQtMi4wMjQ0MDggMy4zNDc0NDctMi42MzAxMzcgMi41MzQ0OTYtMi44MDU0NzlDMy4xNjQxMzQtMy4wMjg2NDMgMy42MzQzNzEtMy41NzA2MSAzLjYzNDM3MS00LjIwODIxOVMyLjkxNzA2MS01LjMwMDEyNSAyLjA4ODE2OS01LjMwMDEyNUMxLjIzNTM2Ny01LjMwMDEyNSAuNTg5Nzg4LTQuODM3ODU4IC41ODk3ODgtNC4yMzIxM0MuNTg5Nzg4LTMuOTM3MjM1IC43ODkwNDEtMy44MDk3MTQgLjk5NjI2NC0zLjgwOTcxNEMxLjI0MzMzNy0zLjgwOTcxNCAxLjQwMjc0LTMuOTg1MDU2IDEuNDAyNzQtNC4yMTYxODlDMS40MDI3NC00LjUxMTA4MyAxLjE0NzY5Ni00LjYyMjY2NSAuOTcyMzU0LTQuNjMwNjM1QzEuMzA3MDk4LTUuMDY4OTkxIDEuOTIwNzk3LTUuMDkyOTAyIDIuMDY0MjU5LTUuMDkyOTAyQzIuMjcxNDgyLTUuMDkyOTAyIDIuODc3MjEtNS4wMjkxNDEgMi44NzcyMS00LjIwODIxOUMyLjg3NzIxLTMuNjUwMzExIDIuNjQ2MDc3LTMuMzE1NTY3IDIuNTM0NDk2LTMuMTg4MDQ1QzIuMjk1MzkyLTIuOTQwOTcxIDIuMTEyMDgtMi45MjUwMzEgMS42MjU5MDMtMi44OTMxNTFDMS40NzQ0NzEtMi44ODUxODEgMS40MTA3MS0yLjg3NzIxIDEuNDEwNzEtMi43NzM1OTlDMS40MTA3MS0yLjY2MjAxNyAxLjQ4MjQ0MS0yLjY2MjAxNyAxLjYxNzkzMy0yLjY2MjAxN0gyLjAxNjQzOFonLz4KPHBhdGggaWQ9J2cwLTUzJyBkPSdNMS4xMTU4MTYtNC40NzkyMDNDMS4yMTk0MjctNC40NDczMjMgMS41MzgyMzItNC4zNjc2MjEgMS44NzI5NzYtNC4zNjc2MjFDMi44NjkyNC00LjM2NzYyMSAzLjQ3NDk2OS01LjA2ODk5MSAzLjQ3NDk2OS01LjE4ODU0M0MzLjQ3NDk2OS01LjI3NjIxNCAzLjQxOTE3OC01LjMwMDEyNSAzLjM3OTMyOC01LjMwMDEyNUMzLjM2MzM4Ny01LjMwMDEyNSAzLjM0NzQ0Ny01LjMwMDEyNSAzLjI3NTcxNi01LjI2MDI3NEMyLjk2NDg4Mi01LjE0MDcyMiAyLjU5ODI1Ny01LjA0NTA4MSAyLjE2Nzg3LTUuMDQ1MDgxQzEuNjk3NjM0LTUuMDQ1MDgxIDEuMzA3MDk4LTUuMTY0NjMzIDEuMDYwMDI1LTUuMjYwMjc0Qy45ODAzMjQtNS4zMDAxMjUgLjk2NDM4NC01LjMwMDEyNSAuOTU2NDEzLTUuMzAwMTI1Qy44NTI4MDItNS4zMDAxMjUgLjg1MjgwMi01LjIxMjQ1MyAuODUyODAyLTUuMDY4OTkxVi0yLjczMzc0OEMuODUyODAyLTIuNTkwMjg2IC44NTI4MDItMi40OTQ2NDUgLjk4MDMyNC0yLjQ5NDY0NUMxLjA0NDA4NS0yLjQ5NDY0NSAxLjA2Nzk5NS0yLjUyNjUyNiAxLjEwNzg0Ni0yLjU5MDI4NkMxLjIwMzQ4Ny0yLjcwOTgzOCAxLjUwNjM1MS0zLjExNjMxNCAyLjE4MzgxMS0zLjExNjMxNEMyLjYzMDEzNy0zLjExNjMxNCAyLjg0NTMzLTIuNzQ5Njg5IDIuOTE3MDYxLTIuNTk4MjU3QzMuMDUyNTUzLTIuMzExMzMzIDMuMDY4NDkzLTEuOTQ0NzA3IDMuMDY4NDkzLTEuNjMzODczQzMuMDY4NDkzLTEuMzM4OTc5IDMuMDYwNTIzLS45MDg1OTMgMi44MzczNi0uNTU3OTA4QzIuNjg1OTI4LS4zMTg4MDQgMi4zNjcxMjMtLjA3MTczMSAxLjk0NDcwNy0uMDcxNzMxQzEuNDI2NjUtLjA3MTczMSAuOTE2NTYzLS4zOTg1MDYgLjczMzI1LS45MTY1NjNDLjc1NzE2MS0uOTA4NTkzIC44MDQ5ODEtLjkwODU5MyAuODEyOTUxLS45MDg1OTNDMS4wMzYxMTUtLjkwODU5MyAxLjIxMTQ1Ny0xLjA1MjA1NSAxLjIxMTQ1Ny0xLjI5OTEyOEMxLjIxMTQ1Ny0xLjU5NDAyMiAuOTgwMzI0LTEuNjk3NjM0IC44MjA5MjItMS42OTc2MzRDLjY3NzQ2LTEuNjk3NjM0IC40MjI0MTYtMS42MTc5MzMgLjQyMjQxNi0xLjI3NTIxOEMuNDIyNDE2LS41NTc5MDggMS4wNDQwODUgLjE2NzM3MiAxLjk2MDY0OCAuMTY3MzcyQzIuOTU2OTEyIC4xNjczNzIgMy44MDE3NDMtLjYwNTcyOSAzLjgwMTc0My0xLjU5NDAyMkMzLjgwMTc0My0yLjUxODU1NSAzLjEzMjI1NC0zLjMzOTQ3NyAyLjE5MTc4MS0zLjMzOTQ3N0MxLjc5MzI3NS0zLjMzOTQ3NyAxLjQxODY4LTMuMjExOTU1IDEuMTE1ODE2LTIuOTQwOTcxVi00LjQ3OTIwM1onLz4KPC9kZWZzPgo8ZyBpZD0ncGFnZTEnPgo8ZyBzdHJva2UtbWl0ZXJsaW1pdD0nMTAnIHRyYW5zZm9ybT0ndHJhbnNsYXRlKC02OS42MDg5NzcsLTQxLjI2MjUzMilzY2FsZSgwLjk5NjI2NCwtMC45OTYyNjQpJz4KPGcgZmlsbD0nIzAwMCcgc3Ryb2tlPScjMDAwJz4KPGcgc3Ryb2tlLXdpZHRoPScwLjQnPgo8ZyBmaWxsPScjMjQ1N2Q2JyBzdHJva2U9JyMyNDU3ZDYnPgo8cGF0aCBkPSdNMCAwVjI4LjQ1Mjc0SDUxLjIxNTAxVjBaTTUxLjIxNTAxIDI4LjQ1Mjc0JyBzdHJva2U9J25vbmUnLz4KPC9nPgo8ZyBmaWxsPScjMmEzMTUwJyBzdHJva2U9JyMyYTMxNTAnPgo8ZyBzdHJva2Utd2lkdGg9JzAuOCc+CjxwYXRoIGQ9J00wIDBWMjguNDUyNzRIODUuMzU4MjNWMFpNODUuMzU4MjMgMjguNDUyNzQnIGZpbGw9J25vbmUnLz4KPC9nPgo8L2c+CjxnIGZpbGw9JyMyYTMxNTAnIHN0cm9rZT0nIzJhMzE1MCc+CjxwYXRoIGQ9J00xNy4wNzE4MSAwVjI4LjQ1Mjc0JyBmaWxsPSdub25lJy8+CjwvZz4KPGcgZmlsbD0nIzJhMzE1MCcgc3Ryb2tlPScjMmEzMTUwJz4KPHBhdGggZD0nTTM0LjE0MzIgMFYyOC40NTI3NCcgZmlsbD0nbm9uZScvPgo8L2c+CjxnIGZpbGw9JyMyYTMxNTAnIHN0cm9rZT0nIzJhMzE1MCc+CjxwYXRoIGQ9J001MS4yMTUwMSAwVjI4LjQ1Mjc0JyBmaWxsPSdub25lJy8+CjwvZz4KPGcgZmlsbD0nIzJhMzE1MCcgc3Ryb2tlPScjMmEzMTUwJz4KPHBhdGggZD0nTTY4LjI4NjQgMFYyOC40NTI3NCcgZmlsbD0nbm9uZScvPgo8L2c+CjxnIGZpbGw9JyMyYTMxNTAnIHN0cm9rZT0nIzJhMzE1MCc+CjxnIGZpbGw9JyMyYTMxNTAnIHN0cm9rZT0nIzJhMzE1MCc+CjwvZz4KPGcgdHJhbnNmb3JtPSd0cmFuc2xhdGUoMzkuMzU0MDgsLTEyLjMyNTMpJz4KPGcgc3Ryb2tlPSdub25lJyB0cmFuc2Zvcm09J3NjYWxlKC0xLjAwMzc1LDEuMDAzNzUpdHJhbnNsYXRlKC02OS42MDg5NzcsLTQxLjI2MjUzMilzY2FsZSgtMSwtMSknPgo8ZyBmaWxsPScjMmEzMTUwJz4KPGcgc3Ryb2tlPSdub25lJz4KPGcgZmlsbD0nIzJhMzE1MCc+Cjx1c2UgeD0nLTY4LjQxMzQ2MycgeT0nLTQ2LjgxMjM2OScgeGxpbms6aHJlZj0nI2cwLTUxJy8+CjwvZz4KPHJlY3QgeD0nLTY4LjQxMzQ2MycgeT0nLTQzLjQzNDM5NicgaGVpZ2h0PScuMzU4NjU2JyB3aWR0aD0nNC4yMzQxODMnIGZpbGw9JyMyYTMxNTAnLz4KPGcgZmlsbD0nIzJhMzE1MCc+Cjx1c2UgeD0nLTY4LjQxMzQ2MycgeT0nLTM1LjI5MjA2MycgeGxpbms6aHJlZj0nI2cwLTUzJy8+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9zdmc+",ms="/tmath-toan-6/assets/svg-t6-c6-b23-h3-B2qF1PxC.svg",bs="/tmath-toan-6/assets/svg-t6-c6-b24-h1-CezIdWgX.svg",ps="/tmath-toan-6/assets/svg-t6-c6-b24-h2-BfKUTto2.svg",vs="/tmath-toan-6/assets/svg-t6-c6-b25-h1-DnHN25jw.svg",fs="/tmath-toan-6/assets/svg-t6-c6-b25-h2-CK08Yiwu.svg",ks="/tmath-toan-6/assets/svg-t6-c6-b25-h3-MWW8N0h4.svg",ys="/tmath-toan-6/assets/svg-t6-c6-b26-h1-Dw0SETKP.svg",Cs="/tmath-toan-6/assets/svg-t6-c6-b26-h2-CHzwlVOU.svg",ws="/tmath-toan-6/assets/svg-t6-c6-b26-h3-CPI5Q3z9.svg",Ts="/tmath-toan-6/assets/svg-t6-c6-b26-h4-CWUrxy0c.svg",Is="/tmath-toan-6/assets/svg-t6-c6-b27-h1-BBpKU3Kb.svg",Ms="/tmath-toan-6/assets/svg-t6-c6-b27-h2-D1Nu5Bwa.svg",Ns="/tmath-toan-6/assets/svg-t6-c6-b27-h3-BVZ_pY-s.svg",zs="/tmath-toan-6/assets/svg-t6-c7-b28-h1-B9GafFRJ.svg",Bs="/tmath-toan-6/assets/svg-t6-c7-b28-h2-CiGfhF51.svg",As="/tmath-toan-6/assets/svg-t6-c7-b28-h3-BezyKBA-.svg",Ds="/tmath-toan-6/assets/svg-t6-c7-b29-h1-Bh_zEJxG.svg",Hs="/tmath-toan-6/assets/svg-t6-c7-b29-h2-Df_jSBPf.svg",js="/tmath-toan-6/assets/svg-t6-c7-b29-h3-CfsuRtjm.svg",Ss="/tmath-toan-6/assets/svg-t6-c7-b29-h4-BO5JNWWq.svg",Ls="/tmath-toan-6/assets/svg-t6-c7-b30-h1-BefAmyZ8.svg",_s="/tmath-toan-6/assets/svg-t6-c7-b30-h2-iIkpqd1q.svg",Vs="/tmath-toan-6/assets/svg-t6-c7-b30-h3-BKoVVWR_.svg",Ps="/tmath-toan-6/assets/svg-t6-c7-b31-h1-Ci86t92B.svg",Gs="/tmath-toan-6/assets/svg-t6-c7-b31-h2-CmkKexyz.svg",qs="/tmath-toan-6/assets/svg-t6-c7-b31-h3-C2h36nkQ.svg",Es="/tmath-toan-6/assets/svg-t6-c7-b31-h4-2aljWhzy.svg",Qs="/tmath-toan-6/assets/svg-t6-c7-b31-h5-Cjd1QJl0.svg",Os="/tmath-toan-6/assets/svg-t6-c7-b31-h6-BATLHasI.svg",Ks="/tmath-toan-6/assets/svg-t6-c8-b32-h1-BC7ookL4.svg",Zs="/tmath-toan-6/assets/svg-t6-c8-b32-h10-BV5knV89.svg",Us="/tmath-toan-6/assets/svg-t6-c8-b32-h11-cSfuO3qg.svg",Rs="/tmath-toan-6/assets/svg-t6-c8-b32-h12-5Yxko4iJ.svg",Xs="/tmath-toan-6/assets/svg-t6-c8-b32-h2-D9Yij6u8.svg",Ws="/tmath-toan-6/assets/svg-t6-c8-b32-h3-09uZ-zvS.svg",Ys="/tmath-toan-6/assets/svg-t6-c8-b32-h4-CMeJB8gY.svg",Js="/tmath-toan-6/assets/svg-t6-c8-b32-h5-DxIrq1t6.svg",Fs="/tmath-toan-6/assets/svg-t6-c8-b32-h6-DWUAvHtl.svg",to="/tmath-toan-6/assets/svg-t6-c8-b32-h7-CUIi1Vhd.svg",no="/tmath-toan-6/assets/svg-t6-c8-b32-h8-DntdxT64.svg",eo="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0nMS4wJyBlbmNvZGluZz0nVVRGLTgnPz4KPCEtLSBUaGlzIGZpbGUgd2FzIGdlbmVyYXRlZCBieSBkdmlzdmdtIDMuNiAtLT4KPHN2ZyBkYXRhLXRtYXRoLXNjYWxlPSIxLjgiIHZlcnNpb249JzEuMScgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB4bWxuczp4bGluaz0naHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaycgd2lkdGg9JzE1NC41MDUzNjVwdCcgaGVpZ2h0PScxMDcuODA1ODk1cHQnIHZpZXdCb3g9Jy03MC4wMDc0NzYgLTcwLjAwNzQ3NiA4NS44MzYzMTQgNTkuODkyMTY0Jz4KPGRlZnM+CjxwYXRoIGlkPSdnMC05NycgZD0nTTMuMTI0Mjg0LTMuMDM2NjEzQzMuMDUyNTUzLTMuMTcyMTA1IDIuODIxNDItMy41MTQ4MTkgMi4zMzUyNDMtMy41MTQ4MTlDMS4zODY4LTMuNTE0ODE5IC4zNDI3MTUtMi40MDY5NzQgLjM0MjcxNS0xLjIyNzM5N0MuMzQyNzE1LS4zOTg1MDYgLjg3NjcxMiAuMDc5NzAxIDEuNDkwNDExIC4wNzk3MDFDMi4wMDA0OTggLjA3OTcwMSAyLjQzODg1NC0uMzI2Nzc1IDIuNTgyMzE2LS40ODYxNzdDMi43MjU3NzggLjA2Mzc2MSAzLjI2Nzc0NiAuMDc5NzAxIDMuMzYzMzg3IC4wNzk3MDFDMy43MzAwMTIgLjA3OTcwMSAzLjkxMzMyNS0uMjIzMTYzIDMuOTc3MDg2LS4zNTg2NTVDNC4xMzY0ODgtLjY0NTU3OSA0LjI0ODA3LTEuMTA3ODQ2IDQuMjQ4MDctMS4xMzk3MjZDNC4yNDgwNy0xLjE4NzU0NyA0LjIxNjE4OS0xLjI0MzMzNyA0LjEyMDU0OC0xLjI0MzMzN1M0LjAwODk2Ni0xLjE5NTUxNyAzLjk2MTE0Ni0uOTk2MjY0QzMuODQ5NTY0LS41NTc5MDggMy42OTgxMzItLjE0MzQ2MiAzLjM4NzI5OC0uMTQzNDYyQzMuMjAzOTg1LS4xNDM0NjIgMy4xMzIyNTQtLjI5NDg5NCAzLjEzMjI1NC0uNTE4MDU3QzMuMTMyMjU0LS42NTM1NDkgMy4yMDM5ODUtLjkyNDUzMyAzLjI1MTgwNi0xLjEyMzc4NlMzLjQxOTE3OC0xLjgwMTI0NSAzLjQ1MTA1OS0xLjk0NDcwN0wzLjYxMDQ2MS0yLjU1MDQzNkMzLjY1MDMxMS0yLjc0MTcxOSAzLjczNzk4My0zLjA3NjQ2MyAzLjczNzk4My0zLjExNjMxNEMzLjczNzk4My0zLjI5OTYyNiAzLjU4NjU1LTMuMzYzMzg3IDMuNDgyOTM5LTMuMzYzMzg3QzMuMzYzMzg3LTMuMzYzMzg3IDMuMTY0MTM0LTMuMjgzNjg2IDMuMTI0Mjg0LTMuMDM2NjEzWk0yLjU4MjMxNi0uODYwNzcyQzIuMTgzODExLS4zMTA4MzQgMS43NjkzNjUtLjE0MzQ2MiAxLjUxNDMyMS0uMTQzNDYyQzEuMTQ3Njk2LS4xNDM0NjIgLjk2NDM4NC0uNDc4MjA3IC45NjQzODQtLjg5MjY1M0MuOTY0Mzg0LTEuMjY3MjQ4IDEuMTc5NTc3LTIuMTIwMDUgMS4zNTQ5MTktMi40NzA3MzVDMS41ODYwNTItMi45NTY5MTIgMS45NzY1ODgtMy4yOTE2NTYgMi4zNDMyMTMtMy4yOTE2NTZDMi44NjEyNy0zLjI5MTY1NiAzLjAxMjcwMi0yLjcwOTgzOCAzLjAxMjcwMi0yLjYxNDE5N0MzLjAxMjcwMi0yLjU4MjMxNiAyLjgxMzQ1LTEuODAxMjQ1IDIuNzY1NjI5LTEuNTk0MDIyQzIuNjYyMDE3LTEuMjE5NDI3IDIuNjYyMDE3LTEuMjAzNDg3IDIuNTgyMzE2LS44NjA3NzJaJy8+CjxwYXRoIGlkPSdnMC05OCcgZD0nTTEuOTQ0NzA3LTUuMjkyMTU0QzEuOTUyNjc3LTUuMzA4MDk1IDEuOTc2NTg4LTUuNDExNzA2IDEuOTc2NTg4LTUuNDE5Njc2QzEuOTc2NTg4LTUuNDU5NTI3IDEuOTQ0NzA3LTUuNTMxMjU4IDEuODQ5MDY2LTUuNTMxMjU4QzEuODE3MTg2LTUuNTMxMjU4IDEuNTcwMTEyLTUuNTA3MzQ3IDEuMzg2OC01LjQ5MTQwN0wuOTQwNDczLTUuNDU5NTI3Qy43NjUxMzEtNS40NDM1ODcgLjY4NTQzLTUuNDM1NjE2IC42ODU0My01LjI5MjE1NEMuNjg1NDMtNS4xODA1NzMgLjc5NzAxMS01LjE4MDU3MyAuODkyNjUzLTUuMTgwNTczQzEuMjc1MjE4LTUuMTgwNTczIDEuMjc1MjE4LTUuMTMyNzUyIDEuMjc1MjE4LTUuMDYxMDIxQzEuMjc1MjE4LTUuMDEzMiAxLjE5NTUxNy00LjY5NDM5NiAxLjE0NzY5Ni00LjUxMTA4M0wuNDU0Mjk2LTEuNzM3NDg0Qy4zOTA1MzUtMS40NjY1MDEgLjM5MDUzNS0xLjM0Njk0OSAuMzkwNTM1LTEuMjExNDU3Qy4zOTA1MzUtLjM5MDUzNSAuODkyNjUzIC4wNzk3MDEgMS41MDYzNTEgLjA3OTcwMUMyLjQ4NjY3NSAuMDc5NzAxIDMuNTA2ODQ5LTEuMDUyMDU1IDMuNTA2ODQ5LTIuMjA3NzIxQzMuNTA2ODQ5LTIuOTk2NzYyIDIuOTk2NzYyLTMuNTE0ODE5IDIuMzU5MTUzLTMuNTE0ODE5QzEuOTEyODI3LTMuNTE0ODE5IDEuNTcwMTEyLTMuMjI3ODk1IDEuMzk0NzctMy4wNzY0NjNMMS45NDQ3MDctNS4yOTIxNTRaTTEuNTA2MzUxLS4xNDM0NjJDMS4yMTk0MjctLjE0MzQ2MiAuOTMyNTAzLS4zNjY2MjUgLjkzMjUwMy0uOTQ4NDQzQy45MzI1MDMtMS4xNjM2MzYgLjk2NDM4NC0xLjM2Mjg4OSAxLjA2MDAyNS0xLjc0NTQ1NUMxLjExNTgxNi0xLjk3NjU4OCAxLjE3MTYwNi0yLjE5OTc1MSAxLjIzNTM2Ny0yLjQzMDg4NEMxLjI3NTIxOC0yLjU3NDM0NiAxLjI3NTIxOC0yLjU5MDI4NiAxLjM3MDg1OS0yLjcwOTgzOEMxLjY0MTg0My0zLjA0NDU4MyAyLjAwMDQ5OC0zLjI5MTY1NiAyLjMzNTI0My0zLjI5MTY1NkMyLjczMzc0OC0zLjI5MTY1NiAyLjg4NTE4MS0yLjkwMTEyMSAyLjg4NTE4MS0yLjU0MjQ2NkMyLjg4NTE4MS0yLjI0NzU3MiAyLjcwOTgzOC0xLjM5NDc3IDIuNDcwNzM1LS45MjQ1MzNDMi4yNjM1MTItLjQ5NDE0NyAxLjg4MDk0Ni0uMTQzNDYyIDEuNTA2MzUxLS4xNDM0NjJaJy8+CjwvZGVmcz4KPGcgaWQ9J3BhZ2UxJz4KPGcgc3Ryb2tlLW1pdGVybGltaXQ9JzEwJyB0cmFuc2Zvcm09J3RyYW5zbGF0ZSgtMjcuMDg5MzE4LC00MS4xMTMwMDgpc2NhbGUoMC45OTYyNjQsLTAuOTk2MjY0KSc+CjxnIGZpbGw9JyMwMDAnIHN0cm9rZT0nIzAwMCc+CjxnIHN0cm9rZS13aWR0aD0nMC40Jz4KPGcgZmlsbD0nIzI0NTdkNicgc3Ryb2tlPScjMjQ1N2Q2Jz4KPGcgc3Ryb2tlLXdpZHRoPScwLjgnPgo8cGF0aCBkPSdNLTQyLjY3OTExIDE4LjQ5NDFINDIuNjc5MTEnIGZpbGw9J25vbmUnLz4KPGcgdHJhbnNmb3JtPSd0cmFuc2xhdGUoMzQuNDMyMSwyMi4yMjYyNCknPgo8ZyBzdHJva2U9J25vbmUnIHRyYW5zZm9ybT0nc2NhbGUoLTEuMDAzNzUsMS4wMDM3NSl0cmFuc2xhdGUoLTI3LjA4OTMxOCwtNDEuMTEzMDA4KXNjYWxlKC0xLC0xKSc+CjxnIGZpbGw9JyMyNDU3ZDYnPgo8ZyBzdHJva2U9J25vbmUnPgo8ZyBmaWxsPScjMjQ1N2Q2Jz4KPHVzZSB4PSctMjcuMDg5MzE4JyB5PSctNDEuMTEzMDA4JyB4bGluazpocmVmPScjZzAtOTcnLz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8ZyBmaWxsPScjZTg1OTBjJyBzdHJva2U9JyNlODU5MGMnPgo8ZyBzdHJva2Utd2lkdGg9JzAuOCc+CjxwYXRoIGQ9J00tNDIuNjc5MTEtMTguNDk0MUg0Mi42NzkxMScgZmlsbD0nbm9uZScvPgo8ZyB0cmFuc2Zvcm09J3RyYW5zbGF0ZSgzNS4zMTA3OSwtMjcuNzgxNzgpJz4KPGcgc3Ryb2tlPSdub25lJyB0cmFuc2Zvcm09J3NjYWxlKC0xLjAwMzc1LDEuMDAzNzUpdHJhbnNsYXRlKC0yNy4wODkzMTgsLTQxLjExMzAwOClzY2FsZSgtMSwtMSknPgo8ZyBmaWxsPScjZTg1OTBjJz4KPGcgc3Ryb2tlPSdub25lJz4KPGcgZmlsbD0nI2U4NTkwYyc+Cjx1c2UgeD0nLTI3LjA4OTMxOCcgeT0nLTQxLjExMzAwOCcgeGxpbms6aHJlZj0nI2cwLTk4Jy8+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L2c+CjwvZz4KPC9nPgo8L3N2Zz4=",io="/tmath-toan-6/assets/svg-t6-c8-b33-h1-D1McRpVN.svg",co="/tmath-toan-6/assets/svg-t6-c8-b33-h10-BKrUeqfb.svg",ho="/tmath-toan-6/assets/svg-t6-c8-b33-h11-Cyuox6ef.svg",ao="/tmath-toan-6/assets/svg-t6-c8-b33-h12-DP4R8oa_.svg",so="/tmath-toan-6/assets/svg-t6-c8-b33-h2-wC5OBaM7.svg",oo="/tmath-toan-6/assets/svg-t6-c8-b33-h3-7srZNh7L.svg",lo="/tmath-toan-6/assets/svg-t6-c8-b33-h4-DHU5JKkt.svg",ro="/tmath-toan-6/assets/svg-t6-c8-b33-h5-CnrCx2u-.svg",go="/tmath-toan-6/assets/svg-t6-c8-b33-h6-3myOkhIw.svg",uo="/tmath-toan-6/assets/svg-t6-c8-b33-h7-BE3uUQhD.svg",$o="/tmath-toan-6/assets/svg-t6-c8-b33-h8-Djk54ao7.svg",xo="/tmath-toan-6/assets/svg-t6-c8-b33-h9-CxuM7ide.svg",mo="/tmath-toan-6/assets/svg-t6-c8-b34-h1-C9T22u4s.svg",bo="/tmath-toan-6/assets/svg-t6-c8-b34-h10-CSQt3TQ_.svg",po="/tmath-toan-6/assets/svg-t6-c8-b34-h11-CDlSfnfW.svg",vo="/tmath-toan-6/assets/svg-t6-c8-b34-h12-VnZOMQ0i.svg",fo="/tmath-toan-6/assets/svg-t6-c8-b34-h2-Cdo_o-xr.svg",ko="/tmath-toan-6/assets/svg-t6-c8-b34-h3-rrWOxb9I.svg",yo="/tmath-toan-6/assets/svg-t6-c8-b34-h4-CjYESy3d.svg",Co="/tmath-toan-6/assets/svg-t6-c8-b34-h5-CrYL0iCJ.svg",wo="/tmath-toan-6/assets/svg-t6-c8-b34-h6-CNeV5Wir.svg",To="/tmath-toan-6/assets/svg-t6-c8-b34-h7-BIz9JTrw.svg",Io="/tmath-toan-6/assets/svg-t6-c8-b34-h8-JJO2jAFq.svg",Mo="/tmath-toan-6/assets/svg-t6-c8-b34-h9-C0bbI5AN.svg",No="/tmath-toan-6/assets/svg-t6-c8-b35-h1-DENcGZQz.svg",zo="/tmath-toan-6/assets/svg-t6-c8-b35-h10-BkPilisJ.svg",Bo="/tmath-toan-6/assets/svg-t6-c8-b35-h11-C8swQp1M.svg",Ao="/tmath-toan-6/assets/svg-t6-c8-b35-h12-DiN8ajfs.svg",Do="/tmath-toan-6/assets/svg-t6-c8-b35-h13-QZejyqWv.svg",Ho="/tmath-toan-6/assets/svg-t6-c8-b35-h2-pJIsvHyE.svg",jo="/tmath-toan-6/assets/svg-t6-c8-b35-h3-By0wSuOG.svg",So="/tmath-toan-6/assets/svg-t6-c8-b35-h4-BYe4veg-.svg",Lo="/tmath-toan-6/assets/svg-t6-c8-b35-h5-DQ8aF7-h.svg",_o="/tmath-toan-6/assets/svg-t6-c8-b35-h6-aZLDQoFp.svg",Vo="/tmath-toan-6/assets/svg-t6-c8-b35-h7-DGSrMCWl.svg",Po="/tmath-toan-6/assets/svg-t6-c8-b35-h8-6Vsln5t7.svg",Go="/tmath-toan-6/assets/svg-t6-c8-b35-h9-ByRIzT-Y.svg",qo="/tmath-toan-6/assets/svg-t6-c8-b36-h1-BAedvsRw.svg",Eo="/tmath-toan-6/assets/svg-t6-c8-b36-h10-DIcI-Qgk.svg",Qo="/tmath-toan-6/assets/svg-t6-c8-b36-h2-DSLp-Bnl.svg",Oo="/tmath-toan-6/assets/svg-t6-c8-b36-h3-CANbVW3A.svg",Ko="/tmath-toan-6/assets/svg-t6-c8-b36-h4-DsJ8tjvN.svg",Zo="/tmath-toan-6/assets/svg-t6-c8-b36-h5-DGsQ3qhF.svg",Uo="/tmath-toan-6/assets/svg-t6-c8-b36-h6-leNKMBPJ.svg",Ro="/tmath-toan-6/assets/svg-t6-c8-b36-h7-Bh-1262w.svg",Xo="/tmath-toan-6/assets/svg-t6-c8-b36-h8-CJSvIMsY.svg",Wo="/tmath-toan-6/assets/svg-t6-c8-b36-h9-W3jPRbML.svg",Yo="/tmath-toan-6/assets/svg-t6-c8-b37-h1-Bw7jGnN5.svg",Jo="/tmath-toan-6/assets/svg-t6-c8-b37-h10-C-XvzKcq.svg",Fo="/tmath-toan-6/assets/svg-t6-c8-b37-h2-BM4Z0Ae2.svg",td="/tmath-toan-6/assets/svg-t6-c8-b37-h3-bDVCvQuc.svg",nd="/tmath-toan-6/assets/svg-t6-c8-b37-h4-cUrG9JjW.svg",ed="/tmath-toan-6/assets/svg-t6-c8-b37-h5-AThhIJMa.svg",id="/tmath-toan-6/assets/svg-t6-c8-b37-h6-B9bDcs-z.svg",cd="/tmath-toan-6/assets/svg-t6-c8-b37-h7-C-vTQXol.svg",hd="/tmath-toan-6/assets/svg-t6-c8-b37-h8-D6eenyt7.svg",ad="/tmath-toan-6/assets/svg-t6-c8-b37-h9-DEUsW7nW.svg",sd="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjYwMDAwLDAuMDAwMDAgMC42MDAwMCwwLjAwMDAwIDAuNjAwMDAsMS4yMDAwMCAtMC42MDAwMCwxLjIwMDAwIi8+PC9nPjx0ZXh0IHg9IjkwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDE8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjcwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuODUwMDAsMC42MDAwMCAwLjAwMDAwLDEuMjAwMDAgMC44NTAwMCwwLjYwMDAwIDAuMDAwMDAsMC4wMDAwMCIvPjwvZz48dGV4dCB4PSIyNzAiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMjwvdGV4dD48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NTAsMTMyKSBzY2FsZSg2NCwtNjQpIiBmaWxsPSIjRThFRkZEIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iLjAyOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlnb24gcG9pbnRzPSIwLjAwMDAwLDEuNDAwMDAgLTAuNzEzMjksMC44ODE3NiAtMC40NDA4NCwwLjA0MzI0IDAuNDQwODQsMC4wNDMyNCAwLjcxMzI5LDAuODgxNzYiLz48L2c+PHRleHQgeD0iNDUwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDM8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjMwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iMC43NTAwMCwwLjY1MDAwIDAuMzc1MDAsMS4yOTk1MiAtMC4zNzUwMCwxLjI5OTUyIC0wLjc1MDAwLDAuNjUwMDAgLTAuMzc1MDAsMC4wMDA0OCAwLjM3NTAwLDAuMDAwNDgiLz48L2c+PHRleHQgeD0iNjMwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDQ8L3RleHQ+PC9nPjwvc3ZnPg==",od="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjg1MDAwLDAuMDAwMDAgMC40MDAwMCwwLjAwMDAwIDAuODUwMDAsMC45MDAwMCAtMC40MDAwMCwwLjkwMDAwIi8+PC9nPjx0ZXh0IHg9IjkwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDE8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjcwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuODUwMDAsMC4wMDAwMCAwLjg1MDAwLDAuMDAwMDAgMC40NTAwMCwwLjkwMDAwIC0wLjQ1MDAwLDAuOTAwMDAiLz48L2c+PHRleHQgeD0iMjcwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDI8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDUwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxjaXJjbGUgY3g9IjAiIGN5PSIuNiIgcj0iLjYiLz48L2c+PHRleHQgeD0iNDUwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDM8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjMwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuNzAwMDAsMC4wMDAwMCAwLjcwMDAwLDAuMDAwMDAgMC4wMDAwMCwxLjIxMjQwIi8+PC9nPjx0ZXh0IHg9IjYzMCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCA0PC90ZXh0PjwvZz48L3N2Zz4=",dd="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjgwMDAwLDAuMjUwMDAgMC4wMDAwMCwwLjI1MDAwIDAuMDAwMDAsMC4wMDAwMCAwLjgwMDAwLDAuNjAwMDAgMC4wMDAwMCwxLjIwMDAwIDAuMDAwMDAsMC45NTAwMCAtMC44MDAwMCwwLjk1MDAwIi8+PC9nPjx0ZXh0IHg9IjkwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDE8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjcwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuODAwMDAsMC4wMDAwMCAwLjgwMDAwLDAuMDAwMDAgMC40MDAwMCwwLjk1MDAwIC0wLjQwMDAwLDAuOTUwMDAiLz48L2c+PHRleHQgeD0iMjcwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDI8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDUwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuMjUwMDAsMS4zNTAwMCAwLjI1MDAwLDEuMzUwMDAgMC4yNTAwMCwwLjg1MDAwIDAuNzUwMDAsMC44NTAwMCAwLjc1MDAwLDAuMzUwMDAgMC4yNTAwMCwwLjM1MDAwIDAuMjUwMDAsLTAuMTUwMDAgLTAuMjUwMDAsLTAuMTUwMDAgLTAuMjUwMDAsMC4zNTAwMCAtMC43NTAwMCwwLjM1MDAwIC0wLjc1MDAwLDAuODUwMDAgLTAuMjUwMDAsMC44NTAwMCIvPjwvZz48dGV4dCB4PSI0NTAiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMzwvdGV4dD48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2MzAsMTMyKSBzY2FsZSg2NCwtNjQpIiBmaWxsPSIjRThFRkZEIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iLjAyOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlnb24gcG9pbnRzPSItMC43MDAwMCwwLjAwMDAwIDAuNzAwMDAsMC4wMDAwMCAwLjcwMDAwLDAuMzUwMDAgLTAuMjAwMDAsMC4zNTAwMCAtMC4yMDAwMCwxLjE1MDAwIC0wLjcwMDAwLDEuMTUwMDAiLz48L2c+PHRleHQgeD0iNjMwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDQ8L3RleHQ+PC9nPjwvc3ZnPg==",ld="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NjAgNDQ1IiByb2xlPSJpbWciPjx0aXRsZT5Tw6JuIGjDrG5oIGNo4buvIEwgY8OzIGPhuqFuaCDEkcOheSAxMiBtLCBj4bqhbmggdHLDoWkgOCBtLCBj4bqhbmggdHLDqm4gNiBtIHbDoCBj4bqhbmggcGjhuqNpIDQgbTwvdGl0bGU+PGRlZnM+PG1hcmtlciBpZD0iYXJyb3ciIG1hcmtlcldpZHRoPSI2IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjMiIHJlZlk9IjMiIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCwwIEw2LDMgTDAsNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEiLz48L21hcmtlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjY2MCIgaGVpZ2h0PSI0NDUiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmaWxsPSIjMTcyNjNGIj48cG9seWdvbiBwb2ludHM9IjEwMCwzNjUgNTMyLDM2NSA1MzIsMjIxIDMxNiwyMjEgMzE2LDc3IDEwMCw3NyIgZmlsbD0iI0ZGRjBFNiIvPjxwb2x5Z29uIHBvaW50cz0iMTAwLDM2NSA1MzIsMzY1IDUzMiwyMjEgMzE2LDIyMSAzMTYsNzcgMTAwLDc3IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMi41Ii8+PHBhdGggZD0iTTEwMCw0MDIgTDUzMiw0MDIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iMzE2IiB5PSI0MzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTkiPjEyIG08L3RleHQ+PHBhdGggZD0iTTYwLDc3IEw2MCwzNjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iMzAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxOSI+OCBtPC90ZXh0PjxwYXRoIGQ9Ik0xMDAsNDAgTDMxNiw0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEuNSIgbWFya2VyLXN0YXJ0PSJ1cmwoI2Fycm93KSIgbWFya2VyLWVuZD0idXJsKCNhcnJvdykiLz48dGV4dCB4PSIyMDgiIHk9IjI2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE5Ij42IG08L3RleHQ+PHBhdGggZD0iTTU4MCwyMjEgTDU4MCwzNjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iNjE0IiB5PSIzMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTkiPjQgbTwvdGV4dD48dGV4dCB4PSIyMDgiIHk9IjIwNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxOCI+U8OCTiBUUsav4bucTkc8L3RleHQ+PC9nPjwvc3ZnPg==",rd="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NjAgNDQ1IiByb2xlPSJpbWciPjx0aXRsZT5Tw6JuIGjDrG5oIGNo4buvIEwgY8OzIGPhuqFuaCDEkcOheSAxMiBtLCBj4bqhbmggdHLDoWkgOCBtLCBj4bqhbmggdHLDqm4gNiBtIHbDoCBj4bqhbmggcGjhuqNpIDQgbTwvdGl0bGU+PGRlZnM+PG1hcmtlciBpZD0iYXJyb3ciIG1hcmtlcldpZHRoPSI2IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjMiIHJlZlk9IjMiIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCwwIEw2LDMgTDAsNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEiLz48L21hcmtlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjY2MCIgaGVpZ2h0PSI0NDUiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmaWxsPSIjMTcyNjNGIj48cG9seWdvbiBwb2ludHM9IjEwMCwzNjUgNTMyLDM2NSA1MzIsMjIxIDMxNiwyMjEgMzE2LDc3IDEwMCw3NyIgZmlsbD0iI0ZGRjBFNiIvPjxyZWN0IHg9IjEwMCIgeT0iNzciIHdpZHRoPSIyMTYiIGhlaWdodD0iMjg4IiBmaWxsPSIjRThFRkZEIi8+PHJlY3QgeD0iMzE2IiB5PSIyMjEiIHdpZHRoPSIyMTYiIGhlaWdodD0iMTQ0IiBmaWxsPSIjRTNGNEVDIi8+PHBhdGggZD0iTTMxNiwzNjUgVjIyMSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1kYXNoYXJyYXk9IjcgNSIvPjxwb2x5Z29uIHBvaW50cz0iMTAwLDM2NSA1MzIsMzY1IDUzMiwyMjEgMzE2LDIyMSAzMTYsNzcgMTAwLDc3IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMi41Ii8+PHBhdGggZD0iTTEwMCw0MDIgTDUzMiw0MDIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iMzE2IiB5PSI0MzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTkiPjEyIG08L3RleHQ+PHBhdGggZD0iTTYwLDc3IEw2MCwzNjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iMzAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxOSI+OCBtPC90ZXh0PjxwYXRoIGQ9Ik0xMDAsNDAgTDMxNiw0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9IjEuNSIgbWFya2VyLXN0YXJ0PSJ1cmwoI2Fycm93KSIgbWFya2VyLWVuZD0idXJsKCNhcnJvdykiLz48dGV4dCB4PSIyMDgiIHk9IjI2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE5Ij42IG08L3RleHQ+PHBhdGggZD0iTTU4MCwyMjEgTDU4MCwzNjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iNjE0IiB5PSIzMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTkiPjQgbTwvdGV4dD48dGV4dCB4PSIyMDgiIHk9IjIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMTwvdGV4dD48dGV4dCB4PSI0MjQiIHk9IjMwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMjwvdGV4dD48L2c+PC9zdmc+",gd="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjY1MDAwLDAuMDAwMDAgMC42NTAwMCwwLjAwMDAwIDAuMDAwMDAsMS4wNTAwMCIvPjwvZz48dGV4dCB4PSI5MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAxPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjc1MDAwLDAuMDAwMDAgMC43NTAwMCwwLjAwMDAwIDAuNzUwMDAsMC45NTAwMCAtMC43NTAwMCwwLjk1MDAwIi8+PC9nPjx0ZXh0IHg9IjI3MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAyPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjgwMDAwLDAuMDAwMDAgMC41NTAwMCwwLjAwMDAwIDAuOTAwMDAsMC45NTAwMCAtMC40NTAwMCwwLjk1MDAwIi8+PC9nPjx0ZXh0IHg9IjQ1MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAzPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYzMCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjgwMDAwLDAuNTUwMDAgMC4wMDAwMCwxLjE1MDAwIDAuODAwMDAsMC41NTAwMCAwLjAwMDAwLC0wLjA1MDAwIi8+PC9nPjx0ZXh0IHg9IjYzMCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCA0PC90ZXh0PjwvZz48L3N2Zz4=",ud="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNIDAsLS4wNSBDIC0uMjUsLjE1IC0uNzgsLjQ4IC0uNzIsLjgwIEMgLS42OCwxLjIwIC0uMjAsMS4yNSAwLC45MyBDIC4yMCwxLjI1IC42OCwxLjIwIC43MiwuODAgQyAuNzgsLjQ4IC4yNSwuMTUgMCwtLjA1IFoiLz48L2c+PHRleHQgeD0iOTAiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMTwvdGV4dD48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNzAsMTMyKSBzY2FsZSg2NCwtNjQpIiBmaWxsPSIjRThFRkZEIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iLjAyOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlnb24gcG9pbnRzPSItMC44MDAwMCwwLjAwMDAwIDAuNTAwMDAsMC4wMDAwMCAwLjkwMDAwLDAuOTUwMDAgLTAuNDAwMDAsMC45NTAwMCIvPjwvZz48dGV4dCB4PSIyNzAiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggMjwvdGV4dD48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0NTAsMTMyKSBzY2FsZSg2NCwtNjQpIiBmaWxsPSIjRThFRkZEIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iLjAyOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlnb24gcG9pbnRzPSItMC43MDAwMCwwLjAwMDAwIDAuODAwMDAsMC4wMDAwMCAwLjgwMDAwLDAuMzUwMDAgLTAuMTUwMDAsMC4zNTAwMCAtMC4xNTAwMCwxLjA1MDAwIC0wLjcwMDAwLDEuMDUwMDAiLz48L2c+PHRleHQgeD0iNDUwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDM8L3RleHQ+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjMwLDEzMikgc2NhbGUoNjQsLTY0KSIgZmlsbD0iI0U4RUZGRCIgc3Ryb2tlPSIjMzM0MTU1IiBzdHJva2Utd2lkdGg9Ii4wMjgiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5Z29uIHBvaW50cz0iLTAuNzUwMDAsMC4wMDAwMCAwLjc1MDAwLDAuMDAwMDAgLTAuNzUwMDAsMS4wMDAwMCIvPjwvZz48dGV4dCB4PSI2MzAiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SMOsbmggNDwvdGV4dD48L2c+PC9zdmc+",$d="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgMTkyIiByb2xlPSJpbWciPjx0aXRsZT5C4buRbiBow6xuaCDEkcaw4bujYyDEkcOhbmggc+G7kSB04burIEjDrG5oIDEgxJHhur9uIEjDrG5oIDQ8L3RpdGxlPjxyZWN0IHdpZHRoPSI3MjAiIGhlaWdodD0iMTkyIiByeD0iMTIiIGZpbGw9IndoaXRlIi8+PGcgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE3IiBmaWxsPSIjMTcyNjNGIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjcwMDAwLDAuMDAwMDAgMC43MDAwMCwwLjAwMDAwIDAuMDAwMDAsMS4xMDAwMCIvPjwvZz48dGV4dCB4PSI5MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAxPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI3MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjgwMDAwLDAuMDAwMDAgMC44MDAwMCwwLjAwMDAwIDAuNDUwMDAsMC45NTAwMCAtMC40NTAwMCwwLjk1MDAwIi8+PC9nPjx0ZXh0IHg9IjI3MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAyPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ1MCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9Ii0wLjgwMDAwLDAuMDAwMDAgMC44MDAwMCwwLjAwMDAwIDAuODAwMDAsMC45MDAwMCAtMC44MDAwMCwwLjkwMDAwIi8+PC9nPjx0ZXh0IHg9IjQ1MCIgeT0iMTc0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Iw6xuaCAzPC90ZXh0PjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYzMCwxMzIpIHNjYWxlKDY0LC02NCkiIGZpbGw9IiNFOEVGRkQiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIuMDI4IiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWdvbiBwb2ludHM9IjAuMDAwMDAsMS4yNTAwMCAtMC4xODgwOSwwLjc1ODg5IC0wLjcxMzI5LDAuNzMxNzYgLTAuMzA0MzQsMC40MDExMSAtMC40NDA4NCwtMC4xMDY3NiAtMC4wMDAwMCwwLjE4MDAwIDAuNDQwODQsLTAuMTA2NzYgMC4zMDQzNCwwLjQwMTExIDAuNzEzMjksMC43MzE3NiAwLjE4ODA5LDAuNzU4ODkiLz48L2c+PHRleHQgeD0iNjMwIiB5PSIxNzQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkjDrG5oIDQ8L3RleHQ+PC9nPjwvc3ZnPg==",xd="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MjAgNDc1IiByb2xlPSJpbWciPjx0aXRsZT5LaHUgdsaw4budbiBow6xuaCBjaOG7ryBuaOG6rXQgMTQgbSBuaMOibiA5IG0sIGLhu5NuIGhvYSBiw6puIHRyb25nIGPDoWNoIMSR4buBdSBi4buRbiBj4bqhbmggMSBtPC90aXRsZT48ZGVmcz48bWFya2VyIGlkPSJhcnJvdyIgbWFya2VyV2lkdGg9IjYiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iMyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wLDAgTDYsMyBMMCw2IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMSIvPjwvbWFya2VyPjwvZGVmcz48cmVjdCB3aWR0aD0iNzIwIiBoZWlnaHQ9IjQ3NSIgZmlsbD0id2hpdGUiLz48ZyBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZpbGw9IiMxNzI2M0YiPjxyZWN0IHg9IjEwNSIgeT0iNzgiIHdpZHRoPSI0OTAiIGhlaWdodD0iMzE1IiBmaWxsPSIjRkZGMEU2IiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMi41Ii8+PHJlY3QgeD0iMTQwIiB5PSIxMTMiIHdpZHRoPSI0MjAiIGhlaWdodD0iMjQ1IiBmaWxsPSIjRTNGNEVDIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMiIvPjx0ZXh0IHg9IjM1MCIgeT0iMjQ1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjIyIj5C4buSTiBIT0E8L3RleHQ+PHBhdGggZD0iTTEwNSw0MCBMNTk1LDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMS41IiBtYXJrZXItc3RhcnQ9InVybCgjYXJyb3cpIiBtYXJrZXItZW5kPSJ1cmwoI2Fycm93KSIvPjx0ZXh0IHg9IjM1MCIgeT0iMjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMTkiPjE0IG08L3RleHQ+PHBhdGggZD0iTTU3LDc4IEw1NywzOTMiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNDE1NSIgc3Ryb2tlLXdpZHRoPSIxLjUiIG1hcmtlci1zdGFydD0idXJsKCNhcnJvdykiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+PHRleHQgeD0iMjciIHk9IjI0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxOSI+OSBtPC90ZXh0PjxwYXRoIGQ9Ik0xMDUsMjgwIEwxNDAsMjgwIiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzQxNTUiIHN0cm9rZS13aWR0aD0iMS41IiBtYXJrZXItc3RhcnQ9InVybCgjYXJyb3cpIiBtYXJrZXItZW5kPSJ1cmwoI2Fycm93KSIvPjx0ZXh0IHg9IjEyMiIgeT0iMjY3IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE5Ij4xIG08L3RleHQ+PHJlY3QgeD0iMTEwIiB5PSI0MzUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIyMiIgZmlsbD0iI0ZGRjBFNiIgc3Ryb2tlPSIjMzM0MTU1Ii8+PHRleHQgeD0iMTUyIiB5PSI0NTIiIGZvbnQtc2l6ZT0iMTciPkzhu5FpIMSRaTwvdGV4dD48cmVjdCB4PSIzNjUiIHk9IjQzNSIgd2lkdGg9IjMwIiBoZWlnaHQ9IjIyIiBmaWxsPSIjRTNGNEVDIiBzdHJva2U9IiMzMzQxNTUiLz48dGV4dCB4PSI0MDgiIHk9IjQ1MiIgZm9udC1zaXplPSIxNyI+QuG7k24gaG9hPC90ZXh0PjwvZz48L3N2Zz4=",zt=Object.assign({"./data/content/assessments.json":bn,"./data/content/assets.json":Cn,"./data/content/curriculum.json":zn,"./data/content/figures.json":Sn,"./data/content/games.json":qn,"./data/content/lessons/t6-c1-b1.json":Un,"./data/content/lessons/t6-c1-b2.json":Fn,"./data/content/lessons/t6-c1-b3.json":he,"./data/content/lessons/t6-c1-b4.json":re,"./data/content/lessons/t6-c1-b5.json":be,"./data/content/lessons/t6-c1-b6.json":Ce,"./data/content/lessons/t6-c1-b7.json":ze,"./data/content/lessons/t6-c1-on-tap.json":Se,"./data/content/lessons/t6-c2-b10.json":qe,"./data/content/lessons/t6-c2-b11.json":Ue,"./data/content/lessons/t6-c2-b12.json":Fe,"./data/content/lessons/t6-c2-b8.json":hi,"./data/content/lessons/t6-c2-b9.json":ri,"./data/content/lessons/t6-c2-on-tap.json":bi,"./data/content/lessons/t6-c3-b13.json":Ci,"./data/content/lessons/t6-c3-b14.json":zi,"./data/content/lessons/t6-c3-b15.json":Si,"./data/content/lessons/t6-c3-b16.json":qi,"./data/content/lessons/t6-c3-b17.json":Ui,"./data/content/lessons/t6-c3-on-tap.json":Fi,"./data/content/lessons/t6-c4-b18.json":hc,"./data/content/lessons/t6-c4-b19.json":rc,"./data/content/lessons/t6-c4-b20.json":bc,"./data/content/lessons/t6-c5-b21.json":Cc,"./data/content/lessons/t6-c5-b22.json":zc,"./data/content/lessons/t6-c5-on-tap.json":Sc,"./data/content/lessons/t6-c6-b23.json":qc,"./data/content/lessons/t6-c6-b24.json":Uc,"./data/content/lessons/t6-c6-b25.json":Fc,"./data/content/lessons/t6-c6-b26.json":hh,"./data/content/lessons/t6-c6-b27.json":rh,"./data/content/lessons/t6-c7-b28.json":bh,"./data/content/lessons/t6-c7-b29.json":Ch,"./data/content/lessons/t6-c7-b30.json":zh,"./data/content/lessons/t6-c7-b31.json":Sh,"./data/content/lessons/t6-c8-b32.json":qh,"./data/content/lessons/t6-c8-b33.json":Uh,"./data/content/lessons/t6-c8-b34.json":Fh,"./data/content/lessons/t6-c8-b35.json":ha,"./data/content/lessons/t6-c8-b36.json":ra,"./data/content/lessons/t6-c8-b37.json":ba,"./data/content/manifest.json":Ca,"./data/content/practice-sets.json":za,"./data/content/questions.json":Sa,"./data/content/quick-quizzes.json":qa,"./data/private/answer-keys.json":Ua,"./data/private/question-history.json":Fa,"./data/system/config.json":hs}),md=Object.assign({"./data/content/assets/svg-gk1-a-h1.svg":as,"./data/content/assets/svg-gk1-b-h1.svg":ss,"./data/content/assets/svg-gk1-b-h3.svg":os,"./data/content/assets/svg-t6-c1-b7-h1.svg":ds,"./data/content/assets/svg-t6-c4-b20-h6.svg":ls,"./data/content/assets/svg-t6-c4-b20-h7.svg":rs,"./data/content/assets/svg-t6-c5-b21-h1.svg":gs,"./data/content/assets/svg-t6-c5-on-tap-h1.svg":us,"./data/content/assets/svg-t6-c6-b23-h1.svg":$s,"./data/content/assets/svg-t6-c6-b23-h2.svg":xs,"./data/content/assets/svg-t6-c6-b23-h3.svg":ms,"./data/content/assets/svg-t6-c6-b24-h1.svg":bs,"./data/content/assets/svg-t6-c6-b24-h2.svg":ps,"./data/content/assets/svg-t6-c6-b25-h1.svg":vs,"./data/content/assets/svg-t6-c6-b25-h2.svg":fs,"./data/content/assets/svg-t6-c6-b25-h3.svg":ks,"./data/content/assets/svg-t6-c6-b26-h1.svg":ys,"./data/content/assets/svg-t6-c6-b26-h2.svg":Cs,"./data/content/assets/svg-t6-c6-b26-h3.svg":ws,"./data/content/assets/svg-t6-c6-b26-h4.svg":Ts,"./data/content/assets/svg-t6-c6-b27-h1.svg":Is,"./data/content/assets/svg-t6-c6-b27-h2.svg":Ms,"./data/content/assets/svg-t6-c6-b27-h3.svg":Ns,"./data/content/assets/svg-t6-c7-b28-h1.svg":zs,"./data/content/assets/svg-t6-c7-b28-h2.svg":Bs,"./data/content/assets/svg-t6-c7-b28-h3.svg":As,"./data/content/assets/svg-t6-c7-b29-h1.svg":Ds,"./data/content/assets/svg-t6-c7-b29-h2.svg":Hs,"./data/content/assets/svg-t6-c7-b29-h3.svg":js,"./data/content/assets/svg-t6-c7-b29-h4.svg":Ss,"./data/content/assets/svg-t6-c7-b30-h1.svg":Ls,"./data/content/assets/svg-t6-c7-b30-h2.svg":_s,"./data/content/assets/svg-t6-c7-b30-h3.svg":Vs,"./data/content/assets/svg-t6-c7-b31-h1.svg":Ps,"./data/content/assets/svg-t6-c7-b31-h2.svg":Gs,"./data/content/assets/svg-t6-c7-b31-h3.svg":qs,"./data/content/assets/svg-t6-c7-b31-h4.svg":Es,"./data/content/assets/svg-t6-c7-b31-h5.svg":Qs,"./data/content/assets/svg-t6-c7-b31-h6.svg":Os,"./data/content/assets/svg-t6-c8-b32-h1.svg":Ks,"./data/content/assets/svg-t6-c8-b32-h10.svg":Zs,"./data/content/assets/svg-t6-c8-b32-h11.svg":Us,"./data/content/assets/svg-t6-c8-b32-h12.svg":Rs,"./data/content/assets/svg-t6-c8-b32-h2.svg":Xs,"./data/content/assets/svg-t6-c8-b32-h3.svg":Ws,"./data/content/assets/svg-t6-c8-b32-h4.svg":Ys,"./data/content/assets/svg-t6-c8-b32-h5.svg":Js,"./data/content/assets/svg-t6-c8-b32-h6.svg":Fs,"./data/content/assets/svg-t6-c8-b32-h7.svg":to,"./data/content/assets/svg-t6-c8-b32-h8.svg":no,"./data/content/assets/svg-t6-c8-b32-h9.svg":eo,"./data/content/assets/svg-t6-c8-b33-h1.svg":io,"./data/content/assets/svg-t6-c8-b33-h10.svg":co,"./data/content/assets/svg-t6-c8-b33-h11.svg":ho,"./data/content/assets/svg-t6-c8-b33-h12.svg":ao,"./data/content/assets/svg-t6-c8-b33-h2.svg":so,"./data/content/assets/svg-t6-c8-b33-h3.svg":oo,"./data/content/assets/svg-t6-c8-b33-h4.svg":lo,"./data/content/assets/svg-t6-c8-b33-h5.svg":ro,"./data/content/assets/svg-t6-c8-b33-h6.svg":go,"./data/content/assets/svg-t6-c8-b33-h7.svg":uo,"./data/content/assets/svg-t6-c8-b33-h8.svg":$o,"./data/content/assets/svg-t6-c8-b33-h9.svg":xo,"./data/content/assets/svg-t6-c8-b34-h1.svg":mo,"./data/content/assets/svg-t6-c8-b34-h10.svg":bo,"./data/content/assets/svg-t6-c8-b34-h11.svg":po,"./data/content/assets/svg-t6-c8-b34-h12.svg":vo,"./data/content/assets/svg-t6-c8-b34-h2.svg":fo,"./data/content/assets/svg-t6-c8-b34-h3.svg":ko,"./data/content/assets/svg-t6-c8-b34-h4.svg":yo,"./data/content/assets/svg-t6-c8-b34-h5.svg":Co,"./data/content/assets/svg-t6-c8-b34-h6.svg":wo,"./data/content/assets/svg-t6-c8-b34-h7.svg":To,"./data/content/assets/svg-t6-c8-b34-h8.svg":Io,"./data/content/assets/svg-t6-c8-b34-h9.svg":Mo,"./data/content/assets/svg-t6-c8-b35-h1.svg":No,"./data/content/assets/svg-t6-c8-b35-h10.svg":zo,"./data/content/assets/svg-t6-c8-b35-h11.svg":Bo,"./data/content/assets/svg-t6-c8-b35-h12.svg":Ao,"./data/content/assets/svg-t6-c8-b35-h13.svg":Do,"./data/content/assets/svg-t6-c8-b35-h2.svg":Ho,"./data/content/assets/svg-t6-c8-b35-h3.svg":jo,"./data/content/assets/svg-t6-c8-b35-h4.svg":So,"./data/content/assets/svg-t6-c8-b35-h5.svg":Lo,"./data/content/assets/svg-t6-c8-b35-h6.svg":_o,"./data/content/assets/svg-t6-c8-b35-h7.svg":Vo,"./data/content/assets/svg-t6-c8-b35-h8.svg":Po,"./data/content/assets/svg-t6-c8-b35-h9.svg":Go,"./data/content/assets/svg-t6-c8-b36-h1.svg":qo,"./data/content/assets/svg-t6-c8-b36-h10.svg":Eo,"./data/content/assets/svg-t6-c8-b36-h2.svg":Qo,"./data/content/assets/svg-t6-c8-b36-h3.svg":Oo,"./data/content/assets/svg-t6-c8-b36-h4.svg":Ko,"./data/content/assets/svg-t6-c8-b36-h5.svg":Zo,"./data/content/assets/svg-t6-c8-b36-h6.svg":Uo,"./data/content/assets/svg-t6-c8-b36-h7.svg":Ro,"./data/content/assets/svg-t6-c8-b36-h8.svg":Xo,"./data/content/assets/svg-t6-c8-b36-h9.svg":Wo,"./data/content/assets/svg-t6-c8-b37-h1.svg":Yo,"./data/content/assets/svg-t6-c8-b37-h10.svg":Jo,"./data/content/assets/svg-t6-c8-b37-h2.svg":Fo,"./data/content/assets/svg-t6-c8-b37-h3.svg":td,"./data/content/assets/svg-t6-c8-b37-h4.svg":nd,"./data/content/assets/svg-t6-c8-b37-h5.svg":ed,"./data/content/assets/svg-t6-c8-b37-h6.svg":id,"./data/content/assets/svg-t6-c8-b37-h7.svg":cd,"./data/content/assets/svg-t6-c8-b37-h8.svg":hd,"./data/content/assets/svg-t6-c8-b37-h9.svg":ad,"./data/content/assets/thi-thu-hk1-2026-de-01-h1-svg.svg":sd,"./data/content/assets/thi-thu-hk1-2026-de-01-h2-svg.svg":od,"./data/content/assets/thi-thu-hk1-2026-de-01-h3-svg.svg":dd,"./data/content/assets/thi-thu-hk1-2026-de-01-h4-svg.svg":ld,"./data/content/assets/thi-thu-hk1-2026-de-01-h5-svg.svg":rd,"./data/content/assets/thi-thu-hk1-2026-de-02-h1-svg.svg":gd,"./data/content/assets/thi-thu-hk1-2026-de-02-h2-svg.svg":ud,"./data/content/assets/thi-thu-hk1-2026-de-02-h3-svg.svg":$d,"./data/content/assets/thi-thu-hk1-2026-de-02-h4-svg.svg":xd});function B(g,t){var e,n;return(n=(e=zt[`./data/${g}`])==null?void 0:e.data)!=null?n:t}const bd=Object.fromEntries(Object.entries(zt).filter(([g])=>g.startsWith("./data/content/lessons/")).map(([,g])=>[g.data.id,g.data])),pd=B("system/config.json",{assets:{imageUrl:""}}),Bt=B("content/assets.json",[]),At=g=>g.kind==="image"&&ln(pd,g)||md[`./data/content/assets/${g.file}`]||"",H=sn(B("content/curriculum.json",{subject:"Toán",grade:6,book:"",semesters:[],chapters:[],lessons:[]}),bd),mt=on(B("content/questions.json",[]),B("private/answer-keys.json",{})),bt=B("content/quick-quizzes.json",[]),X=B("content/assessments.json",[]),pt=B("content/practice-sets.json",[]),L=B("content/games.json",{keywords:[],sets:[]}),W=dn(L,g=>{const t=Bt.find(e=>e.id===g);return t?At(t):""});var Tt,It,Mt,Nt;const V={pairs:(Tt=L.pairs)!=null?Tt:[],cipherWords:(It=L.cipherWords)!=null?It:[],lessonGames:(Mt=L.lessonGames)!=null?Mt:{},disabledGenerators:(Nt=L.disabledGenerators)!=null?Nt:[]};function vd(){jt(B("content/figures.json",{tikzjax:{libraries:[],preamble:""},items:[]}),Bt,At)}const Y=V.pairs,J=V.cipherWords;function fd(){const g=new Map;return{get:t=>{var e;return(e=g.get(t))!=null?e:null},set:(t,e)=>void g.set(t,e),remove:t=>void g.delete(t)}}function Nd(){try{const g="__tmath_probe__";return window.localStorage.setItem(g,"1"),window.localStorage.removeItem(g),{available:!0,store:{get:t=>{try{return window.localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{window.localStorage.setItem(t,e)}catch{throw new s("Bộ nhớ trình duyệt đã đầy hoặc bị chặn, chưa lưu được dữ liệu.","unavailable")}},remove:t=>{try{window.localStorage.removeItem(t)}catch{}}}}}catch{return{available:!1,store:fd()}}}const K=2,j="tmath.v1.db",E="tmath.v1.session";function ct(){return{schema:K,counters:{studentCode:0,demoCode:0},registrations:[],failures:{},migrations:[],users:[],sessions:[],classes:[],progress:[],attempts:[],goals:[],journals:[],games:[],tutor:[],messages:[],notices:[],audit:[],lessonOverrides:{},customLessons:[],questionEdits:{},questionHistory:[],assessmentEdits:{},keywordEdits:{},gameSets:[],gameDrafts:[],quickQuizEdits:{},gameChecks:[],gameRuns:[],gameMissions:[],lessonGames:{},disabledGenerators:[],pairEdits:{},wordEdits:{}}}const p=()=>new Date().toISOString();async function z(g,t,e="auto"){var c;const n=(c=globalThis.crypto)==null?void 0:c.subtle;if(e==="js"||!n){const a=new TextEncoder;let o=$t(a.encode(t+"\0"+g));for(let l=0;l<5e3;l++){const d=new Uint8Array(o.length+1);d.set(o),d[o.length]=l&255,o=$t(d)}return"js:"+xt(o)}const i=await n.importKey("raw",new TextEncoder().encode(g),"PBKDF2",!1,["deriveBits"]),h=await n.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(t),iterations:12e4},i,256);return xt(new Uint8Array(h))}async function F(g,t){var e;if(t.passwordHash.startsWith("js:"))return await z(g,t.salt,"js")===t.passwordHash;if(!((e=globalThis.crypto)!=null&&e.subtle))throw new s("Tài khoản này được tạo trên trình duyệt khác. Hãy mở bằng Chrome, Edge hoặc Safari bản mới.","unavailable");return await z(g,t.salt)===t.passwordHash}const kd=/^[a-z0-9._-]{3,30}$/;function yd(g,t,e){if(!kd.test(g))throw new s("Tên đăng nhập gồm 3–30 kí tự: chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang.");if(t.length<6)throw new s("Mật khẩu cần ít nhất 6 kí tự.");if(!e.trim()||e.trim().length>40)throw new s("Tên hiển thị cần từ 1 đến 40 kí tự.")}function tt(){const g="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",t=new Uint8Array(6);return globalThis.crypto.getRandomValues(t),[...t].map(e=>g[e%g.length]).join("")}function N(g){const{passwordHash:t,salt:e,recoveryHash:n,recoverySalt:i,...h}=g;return{...h,classHistory:h.classHistory.map(c=>({...c}))}}function nt(){const g="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",t=new Uint8Array(12);globalThis.crypto.getRandomValues(t);const e=[...t].map(n=>g[n%g.length]).join("");return`${e.slice(0,4)}-${e.slice(4,8)}-${e.slice(8)}`}const Q=g=>g.toUpperCase().replace(/[^A-Z0-9]/g,"");function vt(g,t){if(!g||!g.startsWith(t))return 0;const e=Number(g.slice(t.length));return Number.isInteger(e)?e:0}function ft(g){var o,l,d,x;const t={...ct(),...g},e=typeof g.schema=="number"?g.schema:1;let n=e!==K;t.counters={studentCode:0,demoCode:0,...g.counters},(o=t.registrations)!=null||(t.registrations=[]),(l=t.failures)!=null||(t.failures={}),(d=t.migrations)!=null||(t.migrations=[]),t.users=((x=t.users)!=null?x:[]).map(u=>{var b,f,w,k,I,m;const $=u.classId?t.classes.find(T=>T.id===u.classId):null,r={...u,studentCode:(b=u.studentCode)!=null?b:null,grade:(f=u.grade)!=null?f:null,avatar:(w=u.avatar)!=null?w:null,consentAt:(k=u.consentAt)!=null?k:null,classHistory:(m=u.classHistory)!=null?m:u.classId?[{classId:u.classId,className:(I=$==null?void 0:$.name)!=null?I:"Lớp cũ",joinedAt:u.createdAt,leftAt:null}]:[]};return(!u.classHistory||u.studentCode===void 0)&&(n=!0),r});for(const u of t.users)t.counters.studentCode=Math.max(t.counters.studentCode,vt(u.studentCode,an)),t.counters.demoCode=Math.max(t.counters.demoCode,vt(u.studentCode,it));const i=t.users.filter(u=>u.role==="student"&&!u.studentCode).sort((u,$)=>u.createdAt.localeCompare($.createdAt)||u.id.localeCompare($.id));let h=0,c=0;for(const u of i)u.isDemo?(u.studentCode=_(++t.counters.demoCode,it),c++):(u.studentCode=_(++t.counters.studentCode),h++),n=!0;t.schema=K;const a=n?{from:e,to:K,at:new Date().toISOString(),studentsCoded:h,demoCoded:c,note:e<2?"Cấp mã học sinh TM.HS theo thứ tự ngày tạo tài khoản; giữ nguyên lớp, tiến độ, bài làm, nhật ký.":"Bổ sung mã cho tài khoản còn thiếu."}:null;return{db:t,changed:n,record:a}}const kt=new WeakMap;async function Cd(g,t){var h,c;const e=(h=globalThis.navigator)==null?void 0:h.locks;if(e!=null&&e.request)return e.request("tmath-db-write",t);const i=((c=kt.get(g))!=null?c:Promise.resolve()).then(t,t);return kt.set(g,i.catch(()=>{})),i}const yt={count:10,windowMs:10*6e4},Ct={count:5,windowMs:15*6e4};function wt(g){const{answer:t,solution:e,hints:n,rubric:i,finalAnswer:h,...c}=g;return h?{...c,finalLabel:h.label}:c}function wd(g){const{answer:t,accept:e,explanation:n,solution:i,hint:h,reveal:c,...a}=g;return a}function ht(g){const{secret:t,...e}=g;return{...e,items:g.items.map(wd)}}function Z(g){const{secret:t,...e}=g;if(!g.rules.finalWord)return{...e};const n=new Set(g.answers.filter(i=>i.correct).map(i=>i.itemId));return{...e,items:g.items.map(i=>n.has(i.id)?i:{...i,reveal:void 0})}}const O=g=>g.outcome==="dang-choi"?ht(g):Z(g);function Td(g){var t,e;return g.kind==="choice"?(e=(t=g.choices)==null?void 0:t[g.answer])!=null?e:"":g.kind==="cells"?g.explanation:String(g.answer)}function et(g,t,e){return e.trim()?[{title:g,kind:t,blocks:[{t:"rich",source:e}]}]:[]}class zd{constructor(t,e=!0){G(this,"mode","local");G(this,"db");G(this,"guestRuns",new Map);this.store=t,this.storageAvailable=e,this.db=this.load(),vd()}load(){const t=this.store.get(j);if(!t)return ct();let e;try{e=JSON.parse(t)}catch{try{this.store.set(j+".backup-"+Date.now(),t)}catch{}return ct()}const{db:n,changed:i,record:h}=ft(e);if(i&&h){let c=j+`.backup-schema${h.from}-`+Date.now();try{this.store.set(c,t)}catch{c=null}n.migrations.push({...h,backupKey:c});try{this.store.set(j,JSON.stringify(n))}catch{}}return n}reload(){this.db=this.load()}persist(){this.store.set(j,JSON.stringify(this.db))}recentFailures(t){var n;const e=Date.now()-Ct.windowMs;return((n=this.db.failures[t])!=null?n:[]).filter(i=>new Date(i).getTime()>e)}assertNotThrottled(t,e){if(this.recentFailures(t).length>=Ct.count)throw new s(e,"forbidden")}noteFailure(t){this.db.failures[t]=[...this.recentFailures(t),p()],this.persist()}audit(t,e,n){this.db.audit.unshift({id:y("log-"),actorId:t,action:e,target:n,at:p()}),this.db.audit=this.db.audit.slice(0,500)}currentUserSync(){const t=this.store.get(E);if(!t)return null;const e=this.db.sessions.find(i=>i.token===t);if(!e)return null;const n=this.db.users.find(i=>i.id===e.userId);return!n||n.status!=="active"?null:n}requireUser(){const t=this.currentUserSync();if(!t)throw new s("Em cần đăng nhập để dùng chức năng này.","unauthenticated");return t}requireRole(...t){const e=this.requireUser();if(!t.includes(e.role))throw new s("Tài khoản không có quyền thực hiện thao tác này.","forbidden");return e}isStaff(t){return!!t&&(t.role==="teacher"||t.role==="admin")}assertCanView(t,e){if(!(t.id===e||t.role==="admin")){if(t.role==="teacher"){const n=this.db.users.find(h=>h.id===e),i=n!=null&&n.classId?this.db.classes.find(h=>h.id===n.classId):null;if(i&&i.teacherId===t.id)return}throw new s("Không có quyền xem dữ liệu của học sinh này.","forbidden")}}assertOwnsClass(t,e){const n=this.db.classes.find(i=>i.id===e);if(!n)throw new s("Không tìm thấy lớp.","not_found");if(t.role!=="admin"&&n.teacherId!==t.id)throw new s("Lớp này không do thầy/cô phụ trách.","forbidden");return n}startSession(t){const e=y("s-");this.db.sessions=this.db.sessions.filter(n=>n.userId!==t.id).concat({token:e,userId:t.id,createdAt:p()}),this.persist(),this.store.set(E,e)}async getSession(){const t=this.currentUserSync();return t?N(t):null}async needsSetup(){return!this.db.users.some(t=>t.role==="admin")}async createUser(t,e,n,i=!1,h={}){var b,f;const c=t.username.trim().toLowerCase();if(yd(c,t.password,t.displayName),this.db.users.some(w=>w.username===c))throw new s("Tên đăng nhập đã có người dùng. Em chọn tên khác nhé.","conflict");const a=y(),o=await z(t.password,a),l=h.recoveryCode?y():null,d=h.recoveryCode?await z(Q(h.recoveryCode),l):null;if(h.fresh&&this.reload(),this.db.users.some(w=>w.username===c))throw new s("Tên đăng nhập đã có người dùng. Em chọn tên khác nhé.","conflict");const x=n?this.db.classes.find(w=>w.id===n):null;let u=null;if(e==="student"){const w=new Set(this.db.users.map(k=>k.studentCode).filter(Boolean));do u=i?_(++this.db.counters.demoCode,it):_(++this.db.counters.studentCode);while(w.has(u))}const $=p(),r={id:y("u-"),username:c,displayName:t.displayName.trim(),role:e,classId:n,createdAt:$,isDemo:i,status:"active",studentCode:u,grade:(b=h.grade)!=null?b:null,avatar:null,consentAt:(f=h.consentAt)!=null?f:null,classHistory:x?[{classId:x.id,className:x.name,joinedAt:$,leftAt:null}]:[],salt:a,passwordHash:o,recoverySalt:l,recoveryHash:d};return this.db.users.push(r),r}findClassByCode(t){const e=t.trim().toUpperCase(),n=this.db.classes.find(i=>i.joinCode===e);if(!n)throw new s("Mã lớp không đúng. Em kiểm tra lại mã giáo viên đã phát.","not_found");if(new Date(n.joinCodeExpiresAt).getTime()<Date.now())throw new s("Mã lớp đã hết hạn. Em nhờ giáo viên cấp mã mới.","invalid");return n}async setupFirstAdmin(t){if(!await this.needsSetup())throw new s("Hệ thống đã có quản trị viên.","conflict");const e=await this.createUser(t,"admin",null);return this.audit(e.id,"khoi-tao-he-thong",e.username),this.startSession(e),N(e)}async register(t){var n;if(t.website)throw new s("Không tạo được tài khoản. Em thử lại nhé.","invalid");if(!t.guardianConsent)throw new s("Em cần xác nhận bố mẹ hoặc người giám hộ đã biết và đồng ý cho em tạo tài khoản.");const e=(n=t.grade)!=null?n:null;if(e!==null&&!at.includes(e))throw new s("Khối lớp chỉ từ 6 đến 9.");return Cd(this.store,async()=>{var l,d,x;this.reload();const i=Date.now()-yt.windowMs;if(this.db.registrations.filter(u=>new Date(u).getTime()>i).length>=yt.count)throw new s("Thiết bị này vừa tạo nhiều tài khoản. Em đợi ít phút rồi thử lại.","forbidden");const c=(l=t.joinCode)!=null&&l.trim()?this.findClassByCode(t.joinCode):null,a=nt(),o=await this.createUser(t,"student",(d=c==null?void 0:c.id)!=null?d:null,(x=c==null?void 0:c.isDemo)!=null?x:!1,{grade:e,consentAt:p(),recoveryCode:a,fresh:!0});return this.db.registrations=[...this.db.registrations.filter(u=>new Date(u).getTime()>i),p()].slice(-50),this.audit(o.id,"dang-ky",`${o.studentCode}${c?" → "+c.name:""}`),this.startSession(o),{user:N(o),recoveryCode:a}})}async previewClass(t){var c;const e=this.requireRole("student"),n="lop:"+e.id;this.assertNotThrottled(n,"Em đã nhập sai mã lớp nhiều lần. Em đợi 15 phút rồi thử lại.");let i;try{i=this.findClassByCode(t)}catch(a){throw this.noteFailure(n),a}const h=this.db.users.find(a=>a.id===i.teacherId);return{name:i.name,schoolYear:i.schoolYear,teacherName:(c=h==null?void 0:h.displayName)!=null?c:"Giáo viên",isCurrent:e.classId===i.id,hasCurrentClass:!!e.classId}}async joinClass(t){var a;const e=this.requireRole("student"),n="lop:"+e.id;this.assertNotThrottled(n,"Em đã nhập sai mã lớp nhiều lần. Em đợi 15 phút rồi thử lại.");let i;try{i=this.findClassByCode(t)}catch(o){throw this.noteFailure(n),o}if(e.classId===i.id)throw new s("Em đang ở lớp này rồi.","conflict");const h=p(),c=e.classId?(a=this.db.classes.find(o=>o.id===e.classId))==null?void 0:a.name:null;return e.classHistory=e.classHistory.map(o=>o.leftAt?o:{...o,leftAt:h}),e.classHistory.push({classId:i.id,className:i.name,joinedAt:h,leftAt:null}),e.classId=i.id,this.audit(e.id,c?"chuyen-lop":"tham-gia-lop",`${e.studentCode}: ${c?c+" → ":""}${i.name}`),this.persist(),N(e)}async removeStudentFromClass(t){const e=this.requireRole("teacher","admin"),n=this.db.users.find(c=>c.id===t&&c.role==="student");if(!n||!n.classId)throw new s("Học sinh không ở lớp nào.","not_found");const i=this.assertOwnsClass(e,n.classId),h=p();n.classHistory=n.classHistory.map(c=>c.leftAt?c:{...c,leftAt:h}),n.classId=null,this.audit(e.id,"roi-lop",`${n.studentCode} khỏi ${i.name}`),this.persist()}async recoverAccount(t){var a;const e=t.username.trim().toLowerCase(),n="khoi-phuc:"+e;if(this.assertNotThrottled(n,"Đã thử sai quá nhiều lần. Em đợi 15 phút hoặc nhờ giáo viên đặt lại mật khẩu."),t.newPassword.length<6)throw new s("Mật khẩu mới cần ít nhất 6 kí tự.");const i=this.db.users.find(o=>o.username===e),h=!!(i!=null&&i.recoveryHash)&&!!i.recoverySalt&&await z(Q(t.recoveryCode),i.recoverySalt)===i.recoveryHash;if(!i||!h)throw this.noteFailure(n),new s("Tên đăng nhập hoặc mã khôi phục chưa đúng.","unauthenticated");if(i.status!=="active")throw new s("Tài khoản đang bị khóa. Em liên hệ giáo viên.","forbidden");const c=nt();return i.salt=y(),i.passwordHash=await z(t.newPassword,i.salt),i.recoverySalt=y(),i.recoveryHash=await z(Q(c),i.recoverySalt),this.db.sessions=this.db.sessions.filter(o=>o.userId!==i.id),delete this.db.failures[n],this.audit(i.id,"khoi-phuc-tai-khoan",(a=i.studentCode)!=null?a:i.username),this.persist(),{recoveryCode:c}}async regenerateRecoveryCode(t){var i;const e=this.requireUser();if(!await F(t,e))throw new s("Mật khẩu chưa đúng.");const n=nt();return e.recoverySalt=y(),e.recoveryHash=await z(Q(n),e.recoverySalt),this.audit(e.id,"tao-ma-khoi-phuc",(i=e.studentCode)!=null?i:e.username),this.persist(),{recoveryCode:n}}async hasRecoveryCode(){return!!this.requireUser().recoveryHash}async login(t,e){const n=this.db.users.find(i=>i.username===t.trim().toLowerCase());if(!n||!await F(e,n))throw new s("Tên đăng nhập hoặc mật khẩu chưa đúng.","unauthenticated");if(n.status!=="active")throw new s("Tài khoản đang bị khóa. Em liên hệ giáo viên.","forbidden");return this.startSession(n),N(n)}async logout(){const t=this.store.get(E);this.db.sessions=this.db.sessions.filter(e=>e.token!==t),this.persist(),this.store.remove(E)}async changePassword(t,e){const n=this.requireUser();if(!await F(t,n))throw new s("Mật khẩu hiện tại chưa đúng.");if(e.length<6)throw new s("Mật khẩu mới cần ít nhất 6 kí tự.");n.salt=y(),n.passwordHash=await z(e,n.salt),this.persist()}async updateMyProfile(t){const e=this.requireUser(),n=t.displayName.trim();if(!n||n.length>40)throw new s("Tên hiển thị cần từ 1 đến 40 kí tự.");if(t.grade!==void 0&&t.grade!==null&&!at.includes(t.grade))throw new s("Khối lớp chỉ từ 6 đến 9.");if(t.avatar!==void 0&&t.avatar!==null&&!/^[a-z0-9-]{1,30}$/.test(t.avatar))throw new s("Ảnh đại diện không hợp lệ.");return e.displayName=n,t.grade!==void 0&&(e.grade=t.grade),t.avatar!==void 0&&(e.avatar=t.avatar),this.persist(),N(e)}mergedLessons(){return[...H.lessons,...this.db.customLessons].map(e=>{var i,h,c,a,o;const n=this.db.lessonOverrides[e.id];return n?{...e,objectives:(i=n.objectives)!=null?i:e.objectives,expansion:(h=n.expansion)!=null?h:e.expansion,expansionEnabled:(c=n.expansionEnabled)!=null?c:e.expansionEnabled,status:(a=n.status)!=null?a:e.status,title:(o=n.title)!=null?o:e.title,updatedAt:n.updatedAt}:e})}async getCurriculum(){const t=this.currentUserSync(),e=this.isStaff(t),n=this.mergedLessons().filter(c=>e||c.status==="published"),i=new Set(n.map(c=>c.id)),h=H.chapters.map(c=>{const a=this.db.customLessons.filter(l=>l.chapterId===c.id),o=[...c.lessonIds,...a.map(l=>l.id)].filter(l=>i.has(l)).sort((l,d)=>{var x,u,$,r;return((u=(x=n.find(b=>b.id===l))==null?void 0:x.number)!=null?u:99)-((r=($=n.find(b=>b.id===d))==null?void 0:$.number)!=null?r:99)});return{...c,lessonIds:o}});return{...H,chapters:h,lessons:n}}async getLesson(t){var n;return(n=(await this.getCurriculum()).lessons.find(i=>i.id===t))!=null?n:null}allQuestions(){const t=mt.map(n=>{var i;return(i=this.db.questionEdits[n.id])!=null?i:n}),e=Object.values(this.db.questionEdits).filter(n=>!mt.some(i=>i.id===n.id));return[...t,...e]}async listQuestions(t={}){const e=this.currentUserSync(),n=this.isStaff(e);return this.allQuestions().filter(i=>!(!(n&&t.includeUnpublished)&&i.status!=="published"||t.lessonId&&i.lessonId!==t.lessonId||t.chapter&&i.chapter!==t.chapter||t.ids&&!t.ids.includes(i.id)))}async getQuestionVersion(t,e){var i,h;const n=this.allQuestions().find(c=>c.id===t);return n&&n.version===e?n:(h=(i=this.db.questionHistory.find(c=>c.id===t&&c.version===e))!=null?i:n)!=null?h:null}mergedAssessments(){const t=X.map(n=>{var i;return(i=this.db.assessmentEdits[n.id])!=null?i:n}),e=Object.values(this.db.assessmentEdits).filter(n=>!X.some(i=>i.id===n.id));return[...t,...e]}async listAssessments(){var c;const t=this.isStaff(this.currentUserSync()),e=this.mergedAssessments().filter(a=>t||a.status==="published"),n=new Map;for(const a of this.allQuestions())a.lessonId&&a.status==="published"&&a.type!=="essay"&&n.set(a.lessonId,[...(c=n.get(a.lessonId))!=null?c:[],a.id]);const i=this.mergedLessons(),h=this.mergedQuickQuizzes().filter(a=>a.status==="published");for(const a of h){const o=i.find(l=>l.id===a.lessonId);!o||!t&&o.status!=="published"||e.push({id:st(a.lessonId),type:"kiem-tra-ngan",kind:"quick",title:`Kiểm tra nhanh – ${o.title}`,questionIds:a.questionIds,points:Object.fromEntries(a.questionIds.map((l,d)=>[l,a.points[d]])),durationMinutes:null,mode:"tu-luyen",status:"published",lessonId:a.lessonId,shuffle:!1})}for(const[a,o]of n){const l=i.find(d=>d.id===a);h.some(d=>d.lessonId===a)||o.length>=3&&l&&(t||l.status==="published")&&!e.some(d=>d.id===`ktn-${a}`)&&e.push({id:`ktn-${a}`,type:"kiem-tra-ngan",title:`Kiểm tra ngắn – ${l.title}`,questionIds:o.slice(0,10),durationMinutes:10,mode:"tu-luyen",status:"published",lessonId:a,shuffle:!0})}return e}async listPracticeSets(){return pt}async listMyProgress(){const t=this.requireUser();return this.db.progress.filter(e=>e.userId===t.id)}async getMyProgress(t){var n;const e=this.currentUserSync();return e&&(n=this.db.progress.find(i=>i.userId===e.id&&i.lessonId===t))!=null?n:null}async saveMyProgress(t,e){var o,l;const n=this.requireUser();let i=this.db.progress.find(d=>d.userId===n.id&&d.lessonId===t);i||(i={userId:n.id,lessonId:t,status:"in_progress",viewedSections:[],lastSection:"muc-tieu",personalGoal:"",selfRating:null,note:"",reviewCount:0,lastOpenedAt:p(),completedAt:null,updatedAt:p()},this.db.progress.push(i));const h=i.status==="completed",c=[...new Set([...(o=i.studyDates)!=null?o:[],ot(i.lastOpenedAt),ot()])].filter(Boolean).sort();return Object.assign(i,e,{updatedAt:p(),lastOpenedAt:p()}),i.studyDates=c,e.viewedSections&&(i.viewedSections=[...new Set(e.viewedSections)]),["muc-tieu","trong-tam","vi-du","tong-ket"].every(d=>i.viewedSections.includes(d))&&i.selfRating?(h||(i.completedAt=p()),i.status=i.selfRating==="da-hieu"?"completed":"needs_review",i.status==="needs_review"&&(i.completedAt=(l=i.completedAt)!=null?l:p())):h||(i.status="in_progress"),this.persist(),{...i}}async savePracticeAttempt(t){var c,a;const e=this.requireUser(),n=this.allQuestions(),i=t.answers.map(o=>{const l=n.find(u=>u.id===o.questionId);if(!l)throw new s("Câu hỏi không tồn tại: "+o.questionId,"not_found");const d=q(l,o.response,1),x={questionId:l.id,version:l.version,response:o.response,usedHints:o.usedHints,...d};return l.type==="essay"&&o.selfGrade?dt(x,o.selfGrade):x}),h={id:y("at-"),userId:e.id,activityType:"practice",activityId:t.activityId,title:t.title,lessonId:(c=t.lessonId)!=null?c:null,chapterId:(a=t.chapterId)!=null?a:null,mode:"tu-luyen",status:"submitted",questionIds:t.questionIds,questionVersions:Object.fromEntries(i.map(o=>[o.questionId,o.version])),answers:i,startedAt:t.startedAt,submittedAt:p(),deadlineAt:null,...S(i)};return this.db.attempts.push(h),this.persist(),h}async startAssessment(t){var c;const e=this.requireUser(),n=(await this.listAssessments()).find(a=>a.id===t);if(!n)throw new s("Không tìm thấy đề kiểm tra.","not_found");let i=this.db.attempts.find(a=>a.userId===e.id&&a.activityId===t&&a.status==="in_progress");if(i&&i.deadlineAt&&new Date(i.deadlineAt).getTime()<Date.now()&&(await this.finalize(i,Object.fromEntries(i.answers.map(a=>[a.questionId,a.response]))),i=void 0),!i){const a=this.allQuestions(),l=(n.shuffle?St(n.questionIds,e.id+Date.now()):n.questionIds).filter(d=>a.some(x=>x.id===d));i={id:y("at-"),userId:e.id,activityType:"assessment",activityId:n.id,title:n.title,lessonId:(c=n.lessonId)!=null?c:null,chapterId:null,mode:n.mode,status:"in_progress",questionIds:l,questionVersions:Object.fromEntries(l.map(d=>[d,a.find(x=>x.id===d).version])),answers:[],startedAt:p(),submittedAt:null,deadlineAt:n.durationMinutes?new Date(Date.now()+n.durationMinutes*6e4).toISOString():null,score:0,maxScore:0,pendingSelfGrade:0},this.db.attempts.push(i),this.persist()}const h=await Promise.all(i.questionIds.map(a=>this.getQuestionVersion(a,i.questionVersions[a])));return{attempt:{...i},questions:h.filter(a=>!!a).map(a=>{var o,l;return{...wt(a),points:(l=(o=n.points)==null?void 0:o[a.id])!=null?l:a.points}})}}ownAttempt(t){const e=this.requireUser(),n=this.db.attempts.find(i=>i.id===t);if(!n)throw new s("Không tìm thấy lượt làm bài.","not_found");if(n.userId!==e.id)throw new s("Đây không phải bài làm của em.","forbidden");return n}async saveAssessmentDraft(t,e){const n=this.ownAttempt(t);n.status==="in_progress"&&(n.answers=n.questionIds.map(i=>{var h;return{questionId:i,version:n.questionVersions[i],response:lt((h=e[i])!=null?h:null),correct:null,earned:0,max:0,usedHints:0}}),this.persist())}async finalize(t,e){var c,a,o,l;const n=(c=this.mergedAssessments().find(d=>d.id===t.activityId))!=null?c:(await this.listAssessments()).find(d=>d.id===t.activityId),i=!!n&&t.questionIds.some(d=>{var x;return(x=this.allQuestions().find(u=>u.id===d))==null?void 0:x.points}),h=[];for(const d of t.questionIds){const x=await this.getQuestionVersion(d,t.questionVersions[d]);if(!x)continue;const u=(o=(a=n==null?void 0:n.points)==null?void 0:a[d])!=null?o:Lt(x,i),$=lt((l=e[d])!=null?l:null),r={questionId:d,version:x.version,response:$,usedHints:0,...q(x,$,u)};(n==null?void 0:n.kind)==="quick"&&x.type==="essay"&&(Object.assign(r,_t(x,$,u)),Vt(r)==="bo-trong"&&(r.correct=!1)),h.push(r)}return Object.assign(t,{answers:h,status:"submitted",submittedAt:p(),...S(h)}),this.persist(),t}async submitAssessment(t,e){const n=this.ownAttempt(t);return n.status==="submitted"?{...n}:{...await this.finalize(n,e)}}async selfGrade(t,e,n){const i=this.ownAttempt(t);if(i.status!=="submitted")throw new s("Chỉ tự chấm sau khi đã nộp bài.");const h=await this.getQuestionVersion(e,i.questionVersions[e]);if(!h||h.type!=="essay")throw new s("Chỉ câu tự luận mới tự chấm theo lời giải.");return i.answers=i.answers.map(c=>c.questionId===e?dt(c,n):c),Object.assign(i,S(i.answers)),this.persist(),{...i}}mergedQuickQuizzes(){const t=bt.map(n=>{var i;return(i=this.db.quickQuizEdits[n.lessonId])!=null?i:n}),e=Object.values(this.db.quickQuizEdits).filter(n=>!bt.some(i=>i.lessonId===n.lessonId));return[...t,...e]}async listQuickQuizzes(){const t=this.isStaff(this.currentUserSync());return this.mergedQuickQuizzes().filter(e=>t||e.status==="published").map(e=>({...e,questionIds:[...e.questionIds],points:[...e.points]}))}async saveQuickQuiz(t){const e=this.requireRole("teacher","admin");if(!this.mergedLessons().some(c=>c.id===t.lessonId))throw new s("Không tìm thấy bài học.","not_found");const n=this.allQuestions(),i=Pt(t,c=>n.find(a=>a.id===c));if(i.length)throw new s(i.join(" "));if(t.status==="published")for(const c of t.questionIds){const a=this.allQuestions().find(o=>o.id===c);a.status!=="published"&&(this.db.questionHistory.push(a),this.db.questionEdits[a.id]={...a,status:"published",version:a.version+1,updatedAt:p()},this.audit(e.id,"duyet-cau-hoi",a.id))}const h={lessonId:t.lessonId,questionIds:[...t.questionIds],points:[...t.points],status:t.status,updatedAt:p(),updatedBy:e.id};return this.db.quickQuizEdits[t.lessonId]=h,this.audit(e.id,t.status==="published"?"duyet-kiem-tra-nhanh":"luu-kiem-tra-nhanh",t.lessonId),this.persist(),{...h}}async rubricFor(t,e){const n=await this.getQuestionVersion(e,t.questionVersions[e]),i=t.answers.find(h=>h.questionId===e);if(!n||!i||n.type!=="essay")throw new s("Chỉ chấm theo hướng dẫn với câu tự luận.");return{q:n,ans:i,rubric:Gt(n,i.max)}}applyRubric(t,e,n,i,h,c){if(i.length!==n.length)throw new s("Cần chấm đủ từng ý trong hướng dẫn chấm.");i.forEach((o,l)=>{if(!(o>=0)||o>n[l].points+1e-9||Math.round(o*4)!==o*4)throw new s(`Ý ${l+1}: điểm từ 0 đến ${String(n[l].points).replace(".",",")}, bước 0,25.`)});const a=Math.round(i.reduce((o,l)=>o+l,0)*100)/100;t.answers=t.answers.map(o=>o.questionId===e?{...o,rubricScores:[...i],earned:a,correct:a>=o.max,gradedBy:h,gradedAt:p(),...c!==void 0?{feedback:c.trim().slice(0,1e3)}:{}}:o),Object.assign(t,S(t.answers))}async selfGradeRubric(t,e,n){const i=this.ownAttempt(t);if(i.status!=="submitted")throw new s("Chỉ tự chấm sau khi đã nộp bài.");const{ans:h,rubric:c}=await this.rubricFor(i,e);if(h.gradedBy==="giao-vien")throw new s("Giáo viên đã chấm câu này.","conflict");return this.applyRubric(i,e,c,n,"hoc-sinh"),this.persist(),{...i}}async gradeEssay(t,e,n){const i=this.requireRole("teacher","admin"),h=this.db.attempts.find(a=>a.id===t);if(!h)throw new s("Không tìm thấy lượt làm bài.","not_found");if(this.assertCanView(i,h.userId),h.status!=="submitted")throw new s("Bài chưa nộp.");const{rubric:c}=await this.rubricFor(h,e);return this.applyRubric(h,e,c,n.scores,"giao-vien",n.feedback),this.audit(i.id,"cham-tu-luan",`${h.id}/${e}`),this.persist(),{...h}}async listQuickQuizResults(t={}){const e=this.requireRole("teacher","admin");t.classId&&this.assertOwnsClass(e,t.classId);const n=new Set(this.db.classes.filter(d=>e.role==="admin"||d.teacherId===e.id).map(d=>d.id)),i=this.db.users.filter(d=>d.role==="student"&&(t.classId?d.classId===t.classId:e.role==="admin"||d.classId&&n.has(d.classId))),h=new Set(i.map(d=>d.id)),c=new Set(this.mergedQuickQuizzes().map(d=>st(d.lessonId))),a=Object.fromEntries(this.allQuestions().map(d=>[d.id,d.type])),o=this.db.attempts.filter(d=>h.has(d.userId)&&d.status==="submitted"&&c.has(d.activityId)&&(!t.lessonId||d.lessonId===t.lessonId)).sort((d,x)=>{var u,$;return((u=d.submittedAt)!=null?u:"").localeCompare(($=x.submittedAt)!=null?$:"")}),l=new Map;return o.map(d=>{var r,b;const x=i.find(f=>f.id===d.userId),u=d.userId+d.activityId;l.set(u,((r=l.get(u))!=null?r:0)+1);const $=qt(d,a);return{attemptId:d.id,lessonId:(b=d.lessonId)!=null?b:null,title:d.title,submittedAt:d.submittedAt,seconds:$.seconds,attemptNo:l.get(u),student:{id:x.id,displayName:x.displayName,studentCode:x.studentCode,classId:x.classId,isDemo:x.isDemo},mcScore:$.mcScore,mcMax:$.mcMax,essayStates:$.states,pending:$.states.filter(f=>f==="cho-cham"||f==="hoc-sinh").length,total:$.total,official:$.official}}).reverse()}async getAttemptReview(t){const e=this.requireUser(),n=this.db.attempts.find(c=>c.id===t);if(!n)throw new s("Không tìm thấy lượt làm bài.","not_found");if(this.assertCanView(e,n.userId),n.status!=="submitted")throw new s("Bài chưa nộp nên chưa xem được đáp án.","forbidden");const i=(await Promise.all(n.questionIds.map(c=>this.getQuestionVersion(c,n.questionVersions[c])))).filter(c=>!!c),h=this.db.users.find(c=>c.id===n.userId);return{attempt:{...n},questions:i,owner:{id:h.id,displayName:h.displayName}}}async listMyAttempts(){const t=this.requireUser();return this.db.attempts.filter(e=>e.userId===t.id).sort((e,n)=>n.startedAt.localeCompare(e.startedAt))}async listMyGoals(){const t=this.requireUser();return this.db.goals.filter(e=>e.userId===t.id).sort((e,n)=>n.createdAt.localeCompare(e.createdAt))}async saveGoal(t){var i,h,c,a,o;const e=this.requireUser();if(!t.text.trim())throw new s("Em hãy viết mục tiêu cụ thể.");if(t.text.length>300)throw new s("Mục tiêu nên ngắn gọn (tối đa 300 kí tự).");if(t.id){const l=this.db.goals.find(d=>d.id===t.id);if(!l||l.userId!==e.id)throw new s("Không tìm thấy mục tiêu.","not_found");return Object.assign(l,{text:t.text.trim(),dueDate:t.dueDate,lessonIds:(i=t.lessonIds)!=null?i:l.lessonIds,status:(h=t.status)!=null?h:l.status,reflection:(c=t.reflection)!=null?c:l.reflection,updatedAt:p()}),this.persist(),{...l}}const n={id:y("g-"),userId:e.id,weekStart:(a=t.weekStart)!=null?a:Et(),text:t.text.trim(),lessonIds:(o=t.lessonIds)!=null?o:[],dueDate:t.dueDate,status:"dang-thuc-hien",reflection:"",createdAt:p(),updatedAt:p()};return this.db.goals.push(n),this.persist(),{...n}}async deleteGoal(t){const e=this.requireUser();this.db.goals=this.db.goals.filter(n=>!(n.id===t&&n.userId===e.id)),this.persist()}async listMyJournals(){const t=this.requireUser();return this.db.journals.filter(e=>e.userId===t.id).sort((e,n)=>(n.date+n.createdAt).localeCompare(e.date+e.createdAt))}async saveJournal(t){var h,c,a,o;const e=this.requireUser();if(!t.learned.trim())throw new s("Em hãy ghi điều em đã học được.");const n={date:(h=t.date)!=null?h:Qt(),lessonId:(c=t.lessonId)!=null?c:null,learned:t.learned.trim().slice(0,1e3),difficulty:((a=t.difficulty)!=null?a:"").trim().slice(0,1e3),confidence:t.confidence,nextAction:((o=t.nextAction)!=null?o:"").trim().slice(0,500)};if(t.id){const l=this.db.journals.find(d=>d.id===t.id);if(!l||l.userId!==e.id)throw new s("Không tìm thấy nhật ký.","not_found");return Object.assign(l,n,{updatedAt:p()}),this.persist(),{...l}}const i={id:y("j-"),userId:e.id,...n,createdAt:p(),updatedAt:p()};return this.db.journals.push(i),this.persist(),{...i}}async deleteJournal(t){const e=this.requireUser();this.db.journals=this.db.journals.filter(n=>!(n.id===t&&n.userId===e.id)),this.persist()}async saveGameSession(t){const e=this.requireUser(),{guess:n,...i}=t,h=this.allQuestions(),c=new Date(new Date(i.startedAt).getTime()-6e4).toISOString(),a=this.db.gameChecks.filter(u=>u.userId===e.id&&u.at>=c&&u.correct),o=i.answers.slice(0,60).filter(u=>h.some($=>$.id===u.questionId&&$.gameEligible)).map(u=>{if(!u.correct)return u;const $=a.findIndex(r=>r.questionId===u.questionId);return $<0?{...u,correct:!1}:(a.splice($,1),u)}),l=o.filter(u=>u.correct).length;let d=i.details;if(i.gameId==="ruong-bi-mat"&&d){const u=this.allKeywords().find(b=>b.id===d.keywordId&&!b.deleted);if(!u)throw new s("Từ khóa không còn trong ngân hàng.","invalid");const $=d.solved&&!!n&&Ot(u,n),r=Math.max(0,Math.min(d.hiddenWhenSolved,[...u.keyword].length));d={...d,keyword:u.keyword,category:u.category,solved:$,mathCorrect:l,mathWrong:o.length-l,hiddenWhenSolved:$?r:0,hintsUsed:Math.max(0,Math.min(3,d.hintsUsed)),points:Kt({mathCorrect:l,hintsUsed:Math.max(0,Math.min(3,d.hintsUsed)),solved:$,hiddenWhenSolved:$?r:0}),quizCorrect:null,remembered:!1}}const x={...i,answers:o,score:l,maxScore:o.length,details:d,id:y("gs-"),userId:e.id};return this.db.games.push(x),this.persist(),x}async checkGameAnswer(t,e){const n=this.allQuestions().find(c=>c.id===t&&c.status==="published"&&c.gameEligible);if(!n)throw new s("Không tìm thấy câu hỏi.","not_found");const i=q(n,e).correct===!0,h=this.currentUserSync();if(h){this.db.gameChecks.push({userId:h.id,questionId:t,correct:i,at:p()});const c=this.db.gameChecks.filter(a=>a.userId===h.id);if(c.length>300){const a=new Set(c.slice(0,c.length-300));this.db.gameChecks=this.db.gameChecks.filter(o=>!a.has(o))}this.persist()}return{correct:i}}async updateMyGameSession(t,e){const n=this.requireUser(),i=this.db.games.find(h=>h.id===t);if(!i||i.userId!==n.id)throw new s("Không tìm thấy lượt chơi.","not_found");if(!i.details)throw new s("Lượt chơi này không có chi tiết để cập nhật.");return e.quizCorrect!==void 0&&i.details.quizCorrect===null&&(i.details.quizCorrect=e.quizCorrect),e.remembered&&(i.details.remembered=!0),this.persist(),{...i}}async getGameDraft(t){var n,i;const e=this.currentUserSync();return e&&(i=(n=this.db.gameDrafts.find(h=>h.userId===e.id&&h.gameId===t))==null?void 0:n.state)!=null?i:null}async saveGameDraft(t,e){const n=this.currentUserSync();n&&(this.db.gameDrafts=this.db.gameDrafts.filter(i=>!(i.userId===n.id&&i.gameId===t)),this.db.gameDrafts.push({userId:n.id,gameId:t,state:e,updatedAt:p()}),this.persist())}async clearGameDraft(t){const e=this.currentUserSync();e&&(this.db.gameDrafts=this.db.gameDrafts.filter(n=>!(n.userId===e.id&&n.gameId===t)),this.persist())}async logTutorEvent(t){const e=this.currentUserSync();e&&(this.db.tutor.push({...t,id:y("t-"),userId:e.id,at:p()}),this.persist())}async sendTeacherMessage(t){const e=this.requireUser();if(!t.text.trim())throw new s("Em hãy viết nội dung cần hỏi.");if(e.role==="student"&&!e.classId)throw new s("Em chưa tham gia lớp nào nên chưa gửi được cho giáo viên. Vào Hồ sơ → “Tham gia lớp học” để nhập mã lớp.","invalid");const n={...t,text:t.text.trim().slice(0,1e3),id:y("m-"),userId:e.id,classId:e.classId,status:"moi",createdAt:p()};return this.db.messages.push(n),this.persist(),n}async listMyNotices(){const t=this.currentUserSync();return t?this.db.notices.filter(e=>{var n;return t.role==="admin"||(this.isStaff(t)?e.authorId===t.id||this.db.classes.some(i=>i.id===e.classId&&i.teacherId===t.id):(e.classId===null||e.classId===t.classId)&&!((n=e.assignment)!=null&&n.archivedAt))}).sort((e,n)=>n.createdAt.localeCompare(e.createdAt)):[]}async getStudentData(t){const e=this.requireUser(),n=t!=null?t:e.id;this.assertCanView(e,n);const i=this.db.users.find(c=>c.id===n);if(!i)throw new s("Không tìm thấy học sinh.","not_found");const h=c=>c.filter(a=>a.userId===n);return{user:N(i),progress:h(this.db.progress),attempts:h(this.db.attempts),goals:h(this.db.goals),journals:h(this.db.journals),games:h(this.db.games),tutor:h(this.db.tutor),gameRuns:this.db.gameRuns.filter(c=>c.userId===n&&c.outcome!=="dang-choi").map(c=>({...Z(c),items:[]}))}}async listClasses(){const t=this.requireRole("teacher","admin");return this.db.classes.filter(e=>t.role==="admin"||e.teacherId===t.id)}async createClass(t){const e=this.requireRole("teacher","admin");if(!t.name.trim())throw new s("Thầy/cô hãy nhập tên lớp.");const n={id:y("c-"),name:t.name.trim(),schoolYear:t.schoolYear.trim(),teacherId:e.id,joinCode:tt(),joinCodeExpiresAt:new Date(Date.now()+Math.max(1,t.validDays)*864e5).toISOString(),createdAt:p(),isDemo:!1};return this.db.classes.push(n),this.audit(e.id,"tao-lop",n.name),this.persist(),n}async regenerateJoinCode(t,e){const n=this.requireRole("teacher","admin"),i=this.assertOwnsClass(n,t);return i.joinCode=tt(),i.joinCodeExpiresAt=new Date(Date.now()+Math.max(1,e)*864e5).toISOString(),this.audit(n.id,"cap-ma-lop",i.name),this.persist(),{...i}}async listStudents(t){const e=this.requireRole("teacher","admin");return this.assertOwnsClass(e,t),this.db.users.filter(n=>n.classId===t&&n.role==="student").map(N)}async resetStudentPassword(t,e){const n=this.requireRole("teacher","admin"),i=this.db.users.find(h=>h.id===t);if(!i)throw new s("Không tìm thấy tài khoản.","not_found");if(i.role!=="student"&&n.role!=="admin")throw new s("Chỉ quản trị viên được đặt lại mật khẩu giáo viên.","forbidden");if(i.role==="student"&&this.assertCanView(n,t),e.length<6)throw new s("Mật khẩu mới cần ít nhất 6 kí tự.");i.salt=y(),i.passwordHash=await z(e,i.salt),this.db.sessions=this.db.sessions.filter(h=>h.userId!==t),this.audit(n.id,"dat-lai-mat-khau",i.username),this.persist()}async setUserStatus(t,e){const n=this.requireRole("teacher","admin"),i=this.db.users.find(h=>h.id===t);if(!i)throw new s("Không tìm thấy tài khoản.","not_found");if(i.id===n.id)throw new s("Không thể tự khóa tài khoản của mình.");if(i.role!=="student"&&n.role!=="admin")throw new s("Không có quyền.","forbidden");i.role==="student"&&this.assertCanView(n,t),i.status=e,e==="locked"&&(this.db.sessions=this.db.sessions.filter(h=>h.userId!==t)),this.audit(n.id,e==="locked"?"khoa-tai-khoan":"mo-khoa-tai-khoan",i.username),this.persist()}async saveLessonOverride(t){var n;const e=this.requireRole("teacher","admin");if(!this.mergedLessons().some(i=>i.id===t.lessonId))throw new s("Không tìm thấy bài học.","not_found");for(const i of(n=t.expansion)!=null?n:[])if(!i.title.trim()||!i.body.trim())throw new s("Mỗi mục mở rộng cần có tiêu đề và nội dung.");return this.db.lessonOverrides[t.lessonId]={...this.db.lessonOverrides[t.lessonId],...t,updatedAt:p(),updatedBy:e.id},this.audit(e.id,"sua-bai-hoc",t.lessonId),this.persist(),await this.getLesson(t.lessonId)}async createLesson(t){const e=this.requireRole("teacher","admin");if(!H.chapters.some(h=>h.id===t.chapterId))throw new s("Chương không hợp lệ.");if(!t.title.trim())throw new s("Bài học cần có tên.");if(!t.core.trim())throw new s("Bài học cần có Kiến thức trọng tâm.");const n=H.chapters.find(h=>h.id===t.chapterId),i={id:y("bai-"),kind:"lesson",chapterId:t.chapterId,number:t.number,title:t.title.trim(),kicker:`${n.short} · ${n.title}${t.number?" · Bài "+t.number:""}`,chips:[],parts:[...et("Kiến thức trọng tâm","core",t.core),...et("Ví dụ minh họa","example",t.examples),...et("Tổng kết","summary",t.summary)],objectives:"",expansion:[],expansionEnabled:!0,status:"draft",custom:!0,updatedAt:p()};return this.db.customLessons.push(i),this.audit(e.id,"tao-bai-hoc",i.title),this.persist(),i}async saveQuestion(t){var h;const e=this.requireRole("teacher","admin");if(!t.stem.length)throw new s("Câu hỏi cần có đề bài.");if(t.type==="single"){if(!t.options||t.options.length<2||t.options.some(c=>!c.trim()))throw new s("Câu trắc nghiệm cần ít nhất 2 phương án, không để trống.");if(typeof t.answer!="number"||t.answer<0||t.answer>=t.options.length)throw new s("Hãy chọn đáp án đúng.")}if(t.type==="true-false"&&(!t.options||!Array.isArray(t.answer)||t.answer.length!==t.options.length))throw new s("Mỗi phát biểu đúng/sai cần được đánh dấu.");if(t.type==="short"&&!String((h=t.answer)!=null?h:"").trim())throw new s("Câu trả lời ngắn cần có đáp án.");const n=this.allQuestions().find(c=>c.id===t.id);let i;return n?(this.db.questionHistory.push(n),i={...t,version:n.version+1,updatedAt:p()}):i={...t,id:t.id||y("cau-"),version:1,updatedAt:p()},this.db.questionEdits[i.id]=i,this.audit(e.id,n?"sua-cau-hoi":"tao-cau-hoi",i.id),this.persist(),i}async saveAssessment(t){var h;const e=this.requireRole("teacher","admin");if(!t.title.trim())throw new s("Đề cần có tên.");if(!t.questionIds.length)throw new s("Đề cần ít nhất 1 câu hỏi.");if(t.durationMinutes!==null&&(t.durationMinutes<1||t.durationMinutes>180))throw new s("Thời gian làm bài từ 1 đến 180 phút.");const n=t.id||y("de-"),i={...t,id:n,custom:(h=t.custom)!=null?h:!X.some(c=>c.id===n)};return this.db.assessmentEdits[n]=i,this.audit(e.id,"luu-de",i.title),this.persist(),i}async createNotice(t){const e=this.requireRole("teacher","admin");if(t.classId)this.assertOwnsClass(e,t.classId);else if(e.role!=="admin")throw new s("Chỉ quản trị viên gửi thông báo toàn trường.","forbidden");if(!t.title.trim()||!t.body.trim())throw new s("Thông báo cần có tiêu đề và nội dung.");let n;if(t.assignment){if(!t.classId)throw new s("Nhiệm vụ phải được giao cho một lớp cụ thể.");const h=[...new Set(t.assignment.lessonIds)],c=[...new Set(t.assignment.assessmentIds)];if(h.length+c.length===0||h.length+c.length>30)throw new s("Chọn từ 1 đến 30 bài học hoặc đề kiểm tra.");const a=await this.listAssessments();if(h.some(l=>!this.mergedLessons().some(d=>d.id===l&&d.status==="published"))||c.some(l=>!a.some(d=>d.id===l&&d.status==="published")))throw new s("Chỉ giao học liệu đã xuất bản.");const o=t.assignment.dueAt;if(o&&(!Number.isFinite(Date.parse(o))||Date.parse(o)<=Date.now()))throw new s("Hạn hoàn thành phải là thời điểm trong tương lai.");n={lessonIds:h,assessmentIds:c,dueAt:o?new Date(o).toISOString():null,archivedAt:null}}const i={classId:t.classId,title:t.title.trim().slice(0,120),body:t.body.trim().slice(0,2e3),...n?{assignment:n}:{},id:y("n-"),authorId:e.id,createdAt:p()};return this.db.notices.push(i),this.persist(),i}async archiveAssignment(t){const e=this.requireRole("teacher","admin"),n=this.db.notices.find(i=>i.id===t&&i.assignment);if(!(n!=null&&n.classId))throw new s("Không tìm thấy nhiệm vụ.","not_found");this.assertOwnsClass(e,n.classId),n.assignment.archivedAt=p(),this.persist()}async listTeacherMessages(){const t=this.requireRole("teacher","admin"),e=new Set(this.db.classes.filter(n=>t.role==="admin"||n.teacherId===t.id).map(n=>n.id));return this.db.messages.filter(n=>n.classId&&e.has(n.classId)).map(n=>{var i,h;return{...n,studentName:(h=(i=this.db.users.find(c=>c.id===n.userId))==null?void 0:i.displayName)!=null?h:"?"}}).sort((n,i)=>i.createdAt.localeCompare(n.createdAt))}async markMessageRead(t){const e=this.requireRole("teacher","admin"),n=this.db.messages.find(i=>i.id===t);if(!n||!n.classId)throw new s("Không tìm thấy tin nhắn.","not_found");this.assertOwnsClass(e,n.classId),n.status="da-xem",this.persist()}async classReport(t){var u;const e=this.requireRole("teacher","admin"),n=this.assertOwnsClass(e,t),i=this.db.users.filter($=>$.classId===t&&$.role==="student"),h=this.allQuestions(),c=this.mergedLessons(),a=i.map($=>{const r={progress:this.db.progress.filter(v=>v.userId===$.id),attempts:this.db.attempts.filter(v=>v.userId===$.id&&v.status==="submitted"),goals:this.db.goals.filter(v=>v.userId===$.id),journals:this.db.journals.filter(v=>v.userId===$.id),games:this.db.games.filter(v=>v.userId===$.id),tutor:this.db.tutor.filter(v=>v.userId===$.id)},b=r.attempts.flatMap(v=>v.answers).filter(v=>v.correct!==null),f=b.length?b.filter(v=>v.correct).length/b.length:null,w=[...r.progress.map(v=>v.lastOpenedAt),...r.attempts.map(v=>{var A;return(A=v.submittedAt)!=null?A:""}),...r.journals.map(v=>v.createdAt)].filter(Boolean).sort(),k=[],I=r.progress.filter(v=>v.selfRating==="can-ho-tro").map(v=>{var A,C;return(C=(A=c.find(M=>M.id===v.lessonId))==null?void 0:A.title)!=null?C:v.lessonId});I.length&&k.push(`Tự đánh giá “Cần hỗ trợ”: ${I.join(", ")}`),b.length>=6&&f!==null&&f<.5&&k.push(`Tỉ lệ đúng ${Math.round(f*100)}% trên ${b.length} câu`);const m=w.length?w[w.length-1]:null;m&&Date.now()-new Date(m).getTime()>7*864e5&&k.push("Chưa hoạt động trong 7 ngày");const T={"da-hieu":0,"can-luyen":0,"can-ho-tro":0};for(const v of r.progress)v.selfRating&&T[v.selfRating]++;return{student:{id:$.id,displayName:$.displayName,username:$.username,isDemo:$.isDemo,studentCode:$.studentCode},lessonsCompleted:r.progress.filter(v=>v.status==="completed"||v.status==="needs_review").length,lessonsInProgress:r.progress.filter(v=>v.status==="in_progress").length,attempts:r.attempts.length,accuracy:f,goals:r.goals.length,goalsDone:r.goals.filter(v=>v.status==="hoan-thanh").length,journals:r.journals.length,selfRatings:T,fixedMistakes:Zt(r.attempts),tutorUses:r.tutor.length,lastActiveAt:m,needsSupport:k}}),o=new Set(i.map($=>$.id)),l=c.filter($=>$.status==="published").map($=>({lessonId:$.id,title:$.title,completed:this.db.progress.filter(r=>o.has(r.userId)&&r.lessonId===$.id&&(r.status==="completed"||r.status==="needs_review")).length,inProgress:this.db.progress.filter(r=>o.has(r.userId)&&r.lessonId===$.id&&r.status==="in_progress").length})),d=new Map;for(const $ of this.db.attempts.filter(r=>o.has(r.userId)&&r.status==="submitted"))for(const r of $.answers){if(r.correct===null)continue;const b=(u=d.get(r.questionId))!=null?u:{wrong:0,total:0};b.total++,r.correct||b.wrong++,d.set(r.questionId,b)}const x=[...d.entries()].filter(([$,r])=>r.total>=2&&h.some(b=>b.id===$)).map(([$,r])=>({questionId:$,...r})).sort(($,r)=>r.wrong/r.total-$.wrong/$.total||r.total-$.total).slice(0,8);return{classRoom:n,rows:a,lessonCompletion:l,hardestQuestions:x}}async listUsers(){return this.requireRole("admin"),this.db.users.map(N)}async getSystemInfo(){this.requireRole("admin");const t=this.db.users.filter(e=>e.role==="student");return{schema:this.db.schema,storage:"local",students:t.filter(e=>!e.isDemo).length,demoStudents:t.filter(e=>e.isDemo).length,lastStudentCode:this.db.counters.studentCode?_(this.db.counters.studentCode):null,migrations:this.db.migrations.map(e=>({...e}))}}async exportBackup(){const t=this.requireRole("admin");this.audit(t.id,"sao-luu",`${this.db.users.length} tài khoản`),this.persist();const{sessions:e,...n}=this.db;return JSON.stringify({app:"tmath",exportedAt:p(),data:{...n,sessions:[]}})}async restoreBackup(t){const e=this.requireRole("admin");let n;try{n=JSON.parse(t)}catch{throw new s("Tệp sao lưu không đọc được.")}if(n.app!=="tmath"||!n.data||!Array.isArray(n.data.users))throw new s("Đây không phải tệp sao lưu TMath.");const{db:i}=ft(n.data);if(!i.users.some(c=>c.id===e.id&&c.role==="admin"))throw new s("Bản sao lưu không có tài khoản quản trị đang dùng – dừng để tránh mất quyền truy cập.","conflict");const h=j+".backup-truoc-phuc-hoi-"+Date.now();return this.store.set(h,JSON.stringify(this.db)),i.counters.studentCode=Math.max(i.counters.studentCode,this.db.counters.studentCode),i.counters.demoCode=Math.max(i.counters.demoCode,this.db.counters.demoCode),i.sessions=this.db.sessions.filter(c=>c.userId===e.id),this.db=i,this.audit(e.id,"phuc-hoi",`${i.users.length} tài khoản; bản trước khi phục hồi: ${h}`),this.persist(),{users:i.users.length,savedCurrentAs:h}}async createTeacher(t){const e=this.requireRole("admin"),n=await this.createUser(t,"teacher",null);return this.audit(e.id,"tao-giao-vien",n.username),this.persist(),N(n)}async createDemoData(){const t=this.requireRole("teacher","admin");if(this.db.classes.some(i=>i.isDemo&&i.teacherId===t.id))throw new s("Thầy/cô đã có lớp minh họa. Hãy xóa dữ liệu minh họa trước khi tạo lại.","conflict");const e={id:y("c-"),name:"6A (Dữ liệu minh họa)",schoolYear:"2026–2027",teacherId:t.id,joinCode:tt(),joinCodeExpiresAt:new Date(Date.now()+30*864e5).toISOString(),createdAt:p(),isDemo:!0};this.db.classes.push(e);const n=[];for(let i=1;i<=3;i++){const h=`minhhoa.${e.joinCode.toLowerCase()}.${i}`,c="minhhoa"+i+i+i;await this.createUser({username:h,password:c,displayName:`Học sinh minh họa ${i}`},"student",e.id,!0),n.push({username:h,password:c})}return this.audit(t.id,"tao-du-lieu-minh-hoa",e.name),this.persist(),{classRoom:e,students:n}}async clearDemoData(){const t=this.requireRole("teacher","admin"),e=new Set(this.db.users.filter(c=>c.isDemo&&c.classId&&this.db.classes.some(a=>a.id===c.classId&&(t.role==="admin"||a.teacherId===t.id))).map(c=>c.id)),n=c=>c.filter(a=>!e.has(a.userId));this.db.users=this.db.users.filter(c=>!e.has(c.id)),this.db.sessions=n(this.db.sessions),this.db.progress=n(this.db.progress),this.db.attempts=n(this.db.attempts),this.db.goals=n(this.db.goals),this.db.journals=n(this.db.journals),this.db.games=n(this.db.games),this.db.gameDrafts=n(this.db.gameDrafts),this.db.gameRuns=this.db.gameRuns.filter(c=>!c.userId||!e.has(c.userId)),this.db.gameChecks=n(this.db.gameChecks),this.db.tutor=n(this.db.tutor),this.db.messages=n(this.db.messages);const i=new Set(this.db.classes.filter(c=>c.isDemo&&(t.role==="admin"||c.teacherId===t.id)).map(c=>c.id));this.db.classes=this.db.classes.filter(c=>!i.has(c.id));const h=p();for(const c of this.db.users)c.classId&&i.has(c.classId)&&(c.classId=null,c.classHistory=c.classHistory.map(a=>a.leftAt?a:{...a,leftAt:h}));return this.audit(t.id,"xoa-du-lieu-minh-hoa",`${e.size} tài khoản`),this.persist(),e.size}trialQuizQuestions(){const t=pt.find(e=>e.id==="luyen-chuong-2");return this.allQuestions().filter(e=>(t==null?void 0:t.questionIds.includes(e.id))&&e.status==="published"&&e.type!=="essay").slice(0,6)}async getTrialQuiz(){return this.trialQuizQuestions().map(wt)}async gradeTrialQuiz(t){const e=this.trialQuizQuestions(),n=e.map(c=>{var a,o;return{questionId:c.id,version:c.version,response:(a=t[c.id])!=null?a:null,usedHints:0,...q(c,(o=t[c.id])!=null?o:null,1)}}),{score:i,maxScore:h}=S(n);return{questions:e,answers:n,score:i,maxScore:h}}async importTrial(t){var d,x,u,$;const e=this.requireRole("student");if(this.db.progress.some(r=>r.userId===e.id)||this.db.attempts.some(r=>r.userId===e.id)||this.db.games.some(r=>r.userId===e.id))throw new s("Tài khoản đã có dữ liệu học tập nên không ghép kết quả học thử, để tránh làm thay đổi dữ liệu cũ.","conflict");if((t==null?void 0:t.v)!==1)throw new s("Dữ liệu học thử không hợp lệ.");let i=0,h=0,c=0;const a=new Set(this.mergedLessons().filter(r=>r.status==="published").map(r=>r.id)),o=["muc-tieu","trong-tam","vi-du","mo-rong","tong-ket","tu-danh-gia"];if(t.lesson&&a.has(t.lesson.lessonId)){const r=((d=t.lesson.viewed)!=null?d:[]).filter(f=>o.includes(f)),b=["da-hieu","can-luyen","can-ho-tro"].includes((x=t.lesson.selfRating)!=null?x:"")?t.lesson.selfRating:null;await this.saveMyProgress(t.lesson.lessonId,{viewedSections:r,lastSection:"tu-danh-gia",...b?{selfRating:b}:{}}),i=1}const l=this.allQuestions();for(const r of((u=t.attempts)!=null?u:[]).slice(0,20)){const b=r.answers.filter(f=>l.some(w=>w.id===f.questionId&&w.status==="published"));b.length&&(await this.savePracticeAttempt({activityId:String(r.activityId).slice(0,60),title:`${String(r.title).slice(0,80)} (học thử)`,lessonId:r.lessonId,chapterId:r.chapterId,questionIds:b.map(f=>f.questionId),answers:b.map(f=>({...f,version:1,correct:null,earned:0,max:1})),startedAt:r.startedAt}),h++)}for(const r of(($=t.games)!=null?$:[]).slice(0,20)){const b=r.details;!b||!this.allKeywords().some(f=>f.id===b.keywordId)||(this.db.games.push({id:y("gs-"),userId:e.id,gameId:"ruong-bi-mat",scopeLabel:`${String(r.scopeLabel).slice(0,100)} (học thử)`,lessonId:null,chapterId:r.chapterId,score:b.mathCorrect,maxScore:r.answers.length,answers:r.answers.slice(0,50),startedAt:r.startedAt,finishedAt:r.finishedAt,details:{...b,remembered:!!b.remembered}}),c++)}return this.audit(e.id,"ghep-ket-qua-hoc-thu",`${i} bài, ${h} lượt làm, ${c} lượt chơi`),this.persist(),{lessons:i,attempts:h,games:c}}allKeywords(){const t=W.map(n=>{var i;return(i=this.db.keywordEdits[n.id])!=null?i:n}),e=Object.values(this.db.keywordEdits).filter(n=>!W.some(i=>i.id===n.id));return[...t,...e].filter(n=>!n.deleted)}async listKeywords(t={}){const e=this.isStaff(this.currentUserSync());return this.allKeywords().filter(n=>e&&t.includeHidden||n.status==="published")}async saveKeyword(t){var h,c,a;const e=this.requireRole("teacher","admin");if(!t.keyword.trim())throw new s("Từ khóa không được để trống.");if(t.keyword.trim().length>40)throw new s("Từ khóa tối đa 40 kí tự để vừa ô chữ.");if(!t.hint1.trim()||!t.hint2.trim())throw new s("Cần đủ Gợi ý 1 (mô tả) và Gợi ý 2 (dấu mốc).");if(!t.explanation.trim())throw new s("Cần phần giải thích ý nghĩa lịch sử.");if(t.quiz.options.length<2||t.quiz.options.some(o=>!o.trim())||t.quiz.answer<0||t.quiz.answer>=t.quiz.options.length)throw new s("Câu hỏi củng cố cần ít nhất 2 phương án và 1 đáp án đúng.");if((h=t.image)!=null&&h.url&&!/^(https:\/\/|data:image\/(png|jpe?g|webp|gif);base64,)/.test(t.image.url))throw new s("Ảnh phải là đường dẫn https:// hoặc tệp ảnh tải lên.");if((c=t.image)!=null&&c.url.startsWith("data:")&&t.image.url.length>6e5)throw new s("Ảnh quá lớn. Hãy chọn ảnh nhỏ hơn.");const n=t.id||y("tk-"),i={...t,id:n,keyword:t.keyword.trim(),keyFacts:t.keyFacts.map(o=>o.trim()).filter(Boolean),custom:(a=t.custom)!=null?a:!W.some(o=>o.id===n),updatedAt:p()};return this.db.keywordEdits[n]=i,this.audit(e.id,"luu-tu-khoa",i.keyword),this.persist(),i}async deleteKeyword(t){const e=this.requireRole("teacher","admin"),n=this.allKeywords().find(i=>i.id===t);if(!n)throw new s("Không tìm thấy từ khóa.","not_found");this.db.keywordEdits[t]={...n,deleted:!0},this.db.gameSets=this.db.gameSets.map(i=>({...i,keywordIds:i.keywordIds.filter(h=>h!==t)})),this.audit(e.id,"xoa-tu-khoa",n.keyword),this.persist()}async listGameSets(){const t=this.currentUserSync();return t?t.role==="student"?this.db.gameSets.filter(e=>e.status==="published"&&(e.classId===null||e.classId===t.classId)):this.db.gameSets.filter(e=>t.role==="admin"||e.createdBy===t.id):[]}async saveGameSet(t){var h,c;const e=this.requireRole("teacher","admin");if(!t.title.trim())throw new s("Bộ chơi cần có tên.");if(!t.keywordIds.length)throw new s("Chọn ít nhất 1 từ khóa.");t.classId&&this.assertOwnsClass(e,t.classId);const n=this.db.gameSets.find(a=>a.id===t.id);if(n&&e.role!=="admin"&&n.createdBy!==e.id)throw new s("Không có quyền sửa bộ chơi này.","forbidden");const i={...t,id:t.id||y("bo-"),createdBy:(h=n==null?void 0:n.createdBy)!=null?h:e.id,createdAt:(c=n==null?void 0:n.createdAt)!=null?c:p()};return this.db.gameSets=this.db.gameSets.filter(a=>a.id!==i.id).concat(i),this.audit(e.id,"luu-bo-tro-choi",i.title),this.persist(),i}async deleteGameSet(t){const e=this.requireRole("teacher","admin"),n=this.db.gameSets.find(i=>i.id===t);if(n){if(e.role!=="admin"&&n.createdBy!==e.id)throw new s("Không có quyền xóa bộ chơi này.","forbidden");this.db.gameSets=this.db.gameSets.filter(i=>i.id!==t),this.persist()}}async gameReport(t){const e=this.requireRole("teacher","admin");return this.assertOwnsClass(e,t),this.db.users.filter(n=>n.classId===t&&n.role==="student").map(n=>{var a;const i=this.db.games.filter(o=>o.userId===n.id&&o.details),h=i.map(o=>o.details),c=o=>h.reduce((l,d)=>l+o(d),0);return{student:{id:n.id,displayName:n.displayName,isDemo:n.isDemo},plays:i.length,solved:h.filter(o=>o.solved).length,keywords:[...new Set(h.map(o=>o.keyword))],mathCorrect:c(o=>o.mathCorrect),mathWrong:c(o=>o.mathWrong),hintsUsed:c(o=>o.hintsUsed),guesses:c(o=>o.guesses),points:c(o=>o.points),lastPlayedAt:(a=i.map(o=>o.finishedAt).sort().pop())!=null?a:null}})}mergedPairs(){const t=Y.map(n=>{var i;return(i=this.db.pairEdits[n.id])!=null?i:n}),e=Object.values(this.db.pairEdits).filter(n=>!Y.some(i=>i.id===n.id));return[...t,...e]}mergedWords(){const t=J.map(n=>{var i;return(i=this.db.wordEdits[n.id])!=null?i:n}),e=Object.values(this.db.wordEdits).filter(n=>!J.some(i=>i.id===n.id));return[...t,...e]}async getGameSettings(){var n,i;const t=this.mergedLessons().filter(h=>h.kind==="lesson"),e={};for(const h of t)e[h.id]=(i=(n=this.db.lessonGames[h.id])!=null?n:V.lessonGames[h.id])!=null?i:Ut(h.id);return{lessonGames:e,disabledGenerators:[...this.db.disabledGenerators]}}findRun(t){var i;const e=this.currentUserSync(),n=(i=this.db.gameRuns.find(h=>h.id===t))!=null?i:this.guestRuns.get(t);if(!n)throw new s("Không tìm thấy lượt chơi.","not_found");if(n.userId===null?e:n.userId!==(e==null?void 0:e.id))throw new s("Lượt chơi này không phải của em.","forbidden");return n}persistRun(t){t.userId&&this.persist()}closeRun(t,e){const n=D(t.rules,t.items,t.answers,t.guesses);t.outcome=e!=null?e:n.outcome==="dang-choi"?"chua-hoan-thanh":n.outcome,t.finishedAt=p(),t.durationSec=Math.max(0,Math.round((new Date(t.finishedAt).getTime()-new Date(t.startedAt).getTime())/1e3)),t.correct=t.answers.filter(c=>c.correct).length,t.wrong=n.wrong,t.slotsDone=n.slotsDone,t.points=Rt({...n,outcome:t.outcome},t.scope.level),t.mistakes=Xt(t.items,t.answers);const i=new Set(t.answers.map(c=>c.itemId)),h=new Set(t.answers.map(c=>c.slot));if(t.items=t.items.filter(c=>i.has(c.id)||!h.has(c.slot)&&t.items.find(a=>a.slot===c.slot)===c),t.userId){const c=this.db.gameRuns.filter(a=>a.userId===t.userId&&a.id!==t.id&&a.outcome!=="dang-choi").sort((a,o)=>a.startedAt.localeCompare(o.startedAt));t.badges=Wt(t,c)}}checkDeadline(t){t.outcome==="dang-choi"&&t.deadlineAt&&Date.now()>new Date(t.deadlineAt).getTime()+1e4&&(this.closeRun(t,"het-gio"),this.persistRun(t))}async startGameRun(t){var w,k,I;const e=this.currentUserSync();if(!U.some(m=>m.id===t.gameId)||t.gameId==="ruong-bi-mat")throw new s("Trò chơi không hợp lệ.");let{lessonIds:n,level:i}=t,h=[],c=!0,a=null,o=null;if(t.missionId){const m=this.db.gameMissions.find(T=>T.id===t.missionId);if(!m||m.status!=="published"||m.gameId!==t.gameId)throw new s("Nhiệm vụ không còn mở.","not_found");if(!e)throw new s("Em cần đăng nhập để làm nhiệm vụ thầy cô giao.","unauthenticated");if(e.role==="student"&&m.classId&&m.classId!==e.classId)throw new s("Nhiệm vụ này dành cho lớp khác.","forbidden");n=m.lessonIds,i=m.level,h=m.questionIds,c=m.useGenerators,a=m.timeLimitMin?new Date(Date.now()+m.timeLimitMin*6e4).toISOString():null,o=m.id}const l=H;if(t.grade!==l.grade)throw new s(`TMath chưa có học liệu Toán lớp ${t.grade}. Khi giáo viên nhập bài học lớp ${t.grade}, trò chơi sẽ tự dùng câu hỏi của lớp đó.`,"invalid");const d=this.isStaff(e),x=this.mergedLessons().filter(m=>(d||m.status==="published")&&m.kind==="lesson");if(n=[...new Set(n)].filter(m=>x.some(T=>T.id===m)),!n.length)throw new s("Em hãy chọn ít nhất một bài học.");if(!["co-ban","van-dung","thu-thach"].includes(i))throw new s("Mức độ không hợp lệ.");if(e)for(const m of this.db.gameRuns.filter(T=>T.userId===e.id&&T.gameId===t.gameId&&T.outcome==="dang-choi"))this.closeRun(m);const u=this.allQuestions().filter(m=>R(m,n)&&(!h.length||h.includes(m.id))),$=y("seed-");let r;try{r=rt({gameId:t.gameId,level:i,lessonIds:n,seed:$,bank:u,generators:gt(n,[...V.disabledGenerators,...this.db.disabledGenerators]),pairs:this.mergedPairs().filter(m=>!m.deleted&&m.status==="published"&&n.includes(m.lessonId)),words:this.mergedWords().filter(m=>!m.deleted&&m.status==="published"&&n.includes(m.lessonId)),useGenerators:c})}catch(m){throw m instanceof ut?new s(m.message,"invalid"):m}const b=n.map(m=>x.find(T=>T.id===m)).map(m=>m.number?`Bài ${m.number}`:m.title),f={id:y("gr-"),userId:(w=e==null?void 0:e.id)!=null?w:null,gameId:t.gameId,scope:{grade:t.grade,semesterId:(k=t.semesterId)!=null?k:null,chapterId:(I=t.chapterId)!=null?I:null,lessonIds:n,level:i,label:`${b.length>3?`${b.length} bài`:b.join(", ")} · ${Yt[i]}`},missionId:o,seed:$,rules:r.rules,items:r.items,board:r.board,answers:[],...r.secret?{secret:r.secret,guesses:[]}:{},startedAt:p(),finishedAt:null,deadlineAt:a,outcome:"dang-choi",points:0,correct:0,wrong:0,slotsDone:0,durationSec:null,mistakes:[],badges:[]};return e?(this.db.gameRuns.push(f),this.persist()):this.guestRuns.set(f.id,f),ht(f)}async getActiveGameRun(t){const e=this.currentUserSync();if(!e)return null;const n=[...this.db.gameRuns].reverse().find(i=>i.userId===e.id&&i.gameId===t&&i.outcome==="dang-choi");return n?(this.checkDeadline(n),n.outcome==="dang-choi"?ht(n):null):null}async answerGameItem(t,e,n){var b,f,w,k,I,m,T,v,A;const i=this.findRun(t);if(this.checkDeadline(i),i.outcome==="het-gio")throw new s("Đã hết thời gian của nhiệm vụ. Kết quả đến lúc hết giờ đã được lưu.","conflict");if(i.outcome!=="dang-choi")throw new s("Lượt chơi đã kết thúc.","conflict");const h=i.items.find(C=>C.id===e);if(!h)throw new s("Câu hỏi không thuộc lượt chơi này.","invalid");const c=D(i.rules,i.items,i.answers,i.guesses),a=i.answers.filter(C=>C.slot===h.slot);if(["du-hanh-vu-tru","thap-thu-thach","duong-dua","me-cung","kien-truc-su"].includes(i.gameId)&&h.slot!==c.current)throw new s("Hãy trả lời câu hiện tại trước.","invalid");if(i.gameId==="ghep-doi"){const C=i.items.find(M=>M.slot===c.current);if(C&&((b=C.meta)==null?void 0:b.round)!==((f=h.meta)==null?void 0:f.round))throw new s("Hãy ghép xong vòng hiện tại trước.","invalid")}if(i.rules.retry==="none"&&a.length)throw new s("Câu này đã được trả lời.","conflict");if(a.some(C=>C.correct))throw new s("Câu này đã hoàn thành.","conflict");if(i.rules.retry==="spare"){const C=new Set(a.map(P=>P.itemId)),M=i.items.filter(P=>P.slot===h.slot&&!C.has(P.id))[0];if(!M||M.id!==h.id)throw new s("Câu hỏi này không còn dùng được.","conflict")}let l=!1,d=(w=h.hint)!=null?w:null;if(h.kind==="choice"){const C=typeof n=="number"?n:Number(n);if(!Number.isInteger(C)||C<0||C>=((I=(k=h.choices)==null?void 0:k.length)!=null?I:0))throw new s("Em chưa chọn đáp án.","invalid");if(i.rules.retry==="same"&&a.some(M=>M.response===C))throw new s("Em đã thử phương án này rồi.","conflict");l=C===h.answer}else if(h.kind==="number"||h.kind==="text"){const C=String(n!=null?n:"").slice(0,60);if(!C.trim())throw new s("Em chưa nhập câu trả lời.","invalid");l=h.kind==="number"?Jt(String(h.answer),C):[String(h.answer),...(m=h.accept)!=null?m:[]].some(M=>M.trim().toLowerCase()===C.trim().toLowerCase())}else if(h.kind==="cells"){if(!Array.isArray(n)||n.length>48)throw new s("Hình ghép không hợp lệ.","invalid");const C=n.map(Number).filter(M=>Number.isInteger(M));l=Ft(h.cells,C).ok,l||(d=tn(h.cells,nn(h.cells.cols,h.cells.rows,C)))}i.answers.push({itemId:h.id,slot:h.slot,response:Array.isArray(n)?n.slice(0,48):typeof n=="string"?n.slice(0,60):n,correct:l,at:p(),...l&&h.reveal?{reveal:h.reveal}:{}});const x=D(i.rules,i.items,i.answers,i.guesses);x.outcome!=="dang-choi"&&this.closeRun(i,x.outcome),this.persistRun(i);const u=l||i.rules.retry!=="same"||i.outcome!=="dang-choi",$=(T=i.items.find(C=>C.id===h.id))!=null?T:h,r=!!i.rules.finalWord&&!l;return{correct:l,explanation:u&&!r?$.explanation:null,solution:u&&!r&&(v=$.solution)!=null?v:null,hint:l||r?null:d,correctAnswer:!l&&u&&!r?Td($):null,reveal:l&&(A=$.reveal)!=null?A:null,run:O(i)}}async skipGameItem(t,e){const n=this.findRun(t);if(this.checkDeadline(n),n.outcome!=="dang-choi")throw new s("Lượt chơi đã kết thúc.","conflict");if(!n.rules.finalWord)throw new s("Trò chơi này không có chức năng bỏ qua câu hỏi.","invalid");const i=n.items.find(c=>c.id===e);if(!i)throw new s("Câu hỏi không thuộc lượt chơi này.","invalid");if(n.answers.some(c=>c.slot===i.slot))throw new s("Câu này đã kết thúc.","conflict");n.answers.push({itemId:i.id,slot:i.slot,response:"",correct:!1,skipped:!0,at:p()});const h=D(n.rules,n.items,n.answers,n.guesses);return h.outcome!=="dang-choi"&&this.closeRun(n,h.outcome),this.persistRun(n),{correct:!1,explanation:null,solution:null,hint:null,correctAnswer:null,reveal:null,run:O(n)}}async guessGameWord(t,e){var o;const n=this.findRun(t);if(this.checkDeadline(n),n.outcome!=="dang-choi")throw new s("Lượt chơi đã kết thúc.","conflict");if(!n.rules.finalWord||!n.secret)throw new s("Trò chơi này không có mật mã.","invalid");const i=D(n.rules,n.items,n.answers,n.guesses);if(!en(n.rules,i.slotsDone,i.outcome))throw new s("Hãy hoàn thành các câu hỏi để mở khóa phần giải mật mã.","conflict");const h=String(e!=null?e:"").normalize("NFC").trim().slice(0,60);if(!h)throw new s("Em chưa nhập mật mã.","invalid");const c=cn(n.secret.word,h);n.guesses=[...(o=n.guesses)!=null?o:[],{text:h,correct:c,at:p()}],c&&(n.solved={...n.secret});const a=D(n.rules,n.items,n.answers,n.guesses);return a.outcome!=="dang-choi"&&this.closeRun(n,a.outcome),this.persistRun(n),{correct:c,word:c?n.secret.word:null,meaning:c?n.secret.meaning:null,run:O(n)}}async finishGameRun(t,e={}){const n=this.findRun(t);if(this.checkDeadline(n),n.outcome==="dang-choi"){if(!e.abandon)throw new s("Lượt chơi chưa kết thúc.","conflict");this.closeRun(n,"chua-hoan-thanh"),this.persistRun(n)}return Z(n)}async getGameRun(t){var i;const e=this.currentUserSync(),n=(i=this.db.gameRuns.find(h=>h.id===t))!=null?i:this.guestRuns.get(t);if(!n)throw new s("Không tìm thấy lượt chơi.","not_found");if(n.userId){if(!e)throw new s("Em cần đăng nhập.","unauthenticated");this.assertCanView(e,n.userId)}else if(e)throw new s("Không tìm thấy lượt chơi.","not_found");return this.checkDeadline(n),O(n)}async listMyGameRuns(){const t=this.requireUser();return this.db.gameRuns.filter(e=>e.userId===t.id&&e.outcome!=="dang-choi").map(Z).sort((e,n)=>n.startedAt.localeCompare(e.startedAt))}async listGameMissions(){const t=this.currentUserSync();return t?t.role==="student"?this.db.gameMissions.filter(e=>e.status==="published"&&(e.classId===null||e.classId===t.classId)):this.db.gameMissions.filter(e=>t.role==="admin"||e.createdBy===t.id):[]}async saveGameMission(t){var l,d;const e=this.requireRole("teacher","admin");if(!t.title.trim())throw new s("Nhiệm vụ cần có tên.");if(!U.some(x=>x.id===t.gameId)||t.gameId==="ruong-bi-mat")throw new s("Trò chơi không hợp lệ.");t.classId&&this.assertOwnsClass(e,t.classId);const n=this.mergedLessons(),i=t.lessonIds.filter(x=>n.some(u=>u.id===x&&u.kind==="lesson"));if(!i.length)throw new s("Hãy chọn ít nhất một bài học.");if(t.timeLimitMin!==null&&(!Number.isInteger(t.timeLimitMin)||t.timeLimitMin<1||t.timeLimitMin>120))throw new s("Thời gian từ 1 đến 120 phút (hoặc để trống: không giới hạn).");const h=this.allQuestions(),c=t.questionIds.filter(x=>h.some(u=>u.id===x&&R(u,i)));if(!t.useGenerators&&!c.length)throw new s("Khi tắt câu sinh tự động, hãy chọn ít nhất một câu trong ngân hàng.");try{rt({gameId:t.gameId,level:t.level,lessonIds:i,seed:"kiem-tra",bank:h.filter(x=>R(x,i)&&(!c.length||c.includes(x.id))),generators:gt(i,[...V.disabledGenerators,...this.db.disabledGenerators]),pairs:this.mergedPairs().filter(x=>!x.deleted&&x.status==="published"&&i.includes(x.lessonId)),words:this.mergedWords().filter(x=>!x.deleted&&x.status==="published"&&i.includes(x.lessonId)),useGenerators:t.useGenerators})}catch(x){throw x instanceof ut?new s("Chưa tạo được màn chơi với lựa chọn này: "+x.message,"invalid"):x}const a=this.db.gameMissions.find(x=>x.id===t.id);if(a&&e.role!=="admin"&&a.createdBy!==e.id)throw new s("Không có quyền sửa nhiệm vụ này.","forbidden");const o={...t,title:t.title.trim().slice(0,120),note:t.note.trim().slice(0,500),lessonIds:i,questionIds:c,id:t.id||y("nv-"),createdBy:(l=a==null?void 0:a.createdBy)!=null?l:e.id,createdAt:(d=a==null?void 0:a.createdAt)!=null?d:p()};return this.db.gameMissions=this.db.gameMissions.filter(x=>x.id!==o.id).concat(o),this.audit(e.id,a?"sua-nhiem-vu-tro-choi":"tao-nhiem-vu-tro-choi",o.title),this.persist(),o}async deleteGameMission(t){const e=this.requireRole("teacher","admin"),n=this.db.gameMissions.find(i=>i.id===t);if(n){if(e.role!=="admin"&&n.createdBy!==e.id)throw new s("Không có quyền xóa nhiệm vụ này.","forbidden");this.db.gameMissions=this.db.gameMissions.filter(i=>i.id!==t),this.audit(e.id,"xoa-nhiem-vu-tro-choi",n.title),this.persist()}}async saveLessonGames(t,e){const n=this.requireRole("teacher","admin");if(!this.mergedLessons().some(i=>i.id===t))throw new s("Không tìm thấy bài học.","not_found");this.db.lessonGames[t]=[...new Set(e)].filter(i=>U.some(h=>h.id===i)),this.audit(n.id,"chon-tro-choi-cho-bai",t),this.persist()}async setGeneratorEnabled(t,e){const n=this.requireRole("teacher","admin");if(!hn.some(i=>i.id===t))throw new s("Không tìm thấy mẫu câu hỏi.","not_found");this.db.disabledGenerators=e?this.db.disabledGenerators.filter(i=>i!==t):[...new Set([...this.db.disabledGenerators,t])],this.audit(n.id,e?"bat-mau-cau-hoi":"tat-mau-cau-hoi",t),this.persist()}async listGamePairs(t={}){const e=this.isStaff(this.currentUserSync());return this.mergedPairs().filter(n=>!n.deleted&&(n.status==="published"||e&&t.includeAll)).map(({deleted:n,...i})=>i)}async saveGamePair(t){const e=this.requireRole("teacher","admin");if(!t.left.trim()||!t.right.trim())throw new s("Cặp ghép cần có cả thẻ trái và thẻ phải.");if(!this.mergedLessons().some(i=>i.id===t.lessonId))throw new s("Hãy chọn bài học.");const n={...t,id:t.id||y("cap-"),left:t.left.trim().slice(0,200),right:t.right.trim().slice(0,200),explanation:t.explanation.trim().slice(0,500),origin:Y.some(i=>i.id===t.id)?t.origin:"giao-vien",updatedAt:p()};return this.db.pairEdits[n.id]=n,this.audit(e.id,"sua-cap-ghep-doi",`${n.left} ↔ ${n.right} (${n.status})`),this.persist(),n}async deleteGamePair(t){const e=this.requireRole("teacher","admin"),n=this.mergedPairs().find(i=>i.id===t);n&&(this.db.pairEdits[t]={...n,deleted:!0},this.audit(e.id,"xoa-cap-ghep-doi",n.left),this.persist())}async listCipherWords(t={}){const e=this.isStaff(this.currentUserSync());return this.mergedWords().filter(n=>!n.deleted&&(n.status==="published"||e&&t.includeAll)).map(({deleted:n,...i})=>i)}async saveCipherWord(t){const e=this.requireRole("teacher","admin"),n=[...t.word.normalize("NFC").toUpperCase()].filter(h=>new RegExp("\\p{L}","u").test(h));if(n.length<2||n.length>12)throw new s("Từ khóa gồm từ 2 đến 12 chữ cái (không tính dấu cách).");if([...t.word].some(h=>!/[\p{L} ]/u.test(h)))throw new s("Từ khóa chỉ gồm chữ cái và dấu cách.");if(!this.mergedLessons().some(h=>h.id===t.lessonId))throw new s("Hãy chọn bài học.");const i={...t,id:t.id||y("tk-"),word:t.word.trim().toUpperCase(),meaning:t.meaning.trim().slice(0,300),origin:J.some(h=>h.id===t.id)?t.origin:"giao-vien",updatedAt:p()};return this.db.wordEdits[i.id]=i,this.audit(e.id,"sua-tu-khoa-mat-ma",i.word),this.persist(),i}async deleteCipherWord(t){const e=this.requireRole("teacher","admin"),n=this.mergedWords().find(i=>i.id===t);n&&(this.db.wordEdits[t]={...n,deleted:!0},this.audit(e.id,"xoa-tu-khoa-mat-ma",n.word),this.persist())}async gameRunReport(t){var h;const e=this.requireRole("teacher","admin");this.assertOwnsClass(e,t.classId);const n=this.db.users.filter(c=>c.classId===t.classId&&c.role==="student"),i=[];for(const c of n)for(const a of this.db.gameRuns.filter(o=>o.userId===c.id&&o.outcome!=="dang-choi")){if(t.gameId&&a.gameId!==t.gameId||t.missionId&&a.missionId!==t.missionId)continue;const o=a.missionId?this.db.gameMissions.find(l=>l.id===a.missionId):null;i.push({runId:a.id,student:{id:c.id,displayName:c.displayName,isDemo:c.isDemo,studentCode:c.studentCode},gameId:a.gameId,scopeLabel:a.scope.label,level:a.scope.level,missionId:a.missionId,missionTitle:(h=o==null?void 0:o.title)!=null?h:a.missionId?"Nhiệm vụ đã xóa":null,outcome:a.outcome,correct:a.correct,wrong:a.wrong,points:a.points,durationSec:a.durationSec,startedAt:a.startedAt,finishedAt:a.finishedAt,badges:a.badges.map(l=>l.title),skillsToReview:[...new Set(a.mistakes.map(l=>l.skill))]})}return i.sort((c,a)=>a.startedAt.localeCompare(c.startedAt))}async listAudit(){return this.requireRole("admin"),this.db.audit.slice(0,200)}}export{K as DB_SCHEMA,zd as LocalApi,Nd as browserStore,fd as memoryStore,ft as migrateDb,y as newId,wt as toPublicQuestion};
