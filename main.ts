import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
 const ts=[];let m,i=0;
 while(m=TOK.exec(src))ts.push(m);
 const op=v=>ts[i]?.[5]==v;
 const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
 const prim=()=>{const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[p[0],p[1],q[0],q[1]],p===q]}
  if(t[4]){const w=t[4].toUpperCase(),a=[];
   if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['n',w];
   for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
  const e=cmp();i++;return e};
 const un=()=>(op('-')||op('+')?['u',ts[i++][5],un()]:prim());
 const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
 const cmp=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(bin,pct);
 return cmp();
}
function workbook(text){
 const M=new Map(),L=[],H=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
  if(s[0]=='='){x.a=parse(s.slice(1));L.push([ref,c,r]);H.push(x)}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s?+s:s;
  M.set(r*32+c,x);
 }
 function nbrs(f){const o=[];const walk=n=>{const k=n[0];
  if(k=='g'){const u=n[1];if(n[2]){const g=M.get(u[1]*32+u[0]);if(g?.a)o.push(g)}else for(const g of H)if(!(g.c<u[0]||g.c>u[2]||g.r<u[1]||g.r>u[3]))o.push(g)}
  else if(k!='l'&&k!='n')for(const a of k=='b'?[n[2],n[3]]:k=='f'?n[2]:k=='u'?[n[2]]:[n[1]])walk(a)};walk(f.a);return o}
 for(const f of H){const s=new Set(),t=nbrs(f);while(t.length){const w=t.pop();if(w==f){f.y=1;break}if(s.has(w))continue;s.add(w);t.push(...nbrs(w))}}
 const[V,U,D,J,R,W,C]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}));
 const e=v=>v&&v.e;
 const K=x=>Number.isFinite(x)?x:U;
 const w=v=>e(v)?v:Math.trunc(v);
 const Hn=a=>w(N(ev(a)));
 const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>typeof v=='number'||typeof v=='boolean'?+v:v==null?0:e(v)?v:(m=>m?m[4]?+m[1]/100:+m[1]:V)(NT.exec(v));
 const T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
 const B=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
 const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 function d(a,b){
  a=a??[0,'',false][k(b)];
  b=b??[0,'',false][k(a)];
  const x=k(a)-k(b);if(x)return x<0?-1:1;
  if(k(a)==1)return a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0;
  return a<b?-1:a>b?1:0;
 }
 const q=n=>n[0]=='g'?n[1]:null;
 function G(c,r){const x=M.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(x.y)return C;return x.v??(x.v=ev(x.a)??0)}
 function A(u){const o=[];for(let r=u[1],c;r<=u[3];r++)for(c=u[0];c<=u[2];c++)o.push(G(c,r));return o}
 function l(v,s,t){let f=-1;for(let h=0;h<s.length;h++){const x=s[h];if(x==null||v==null||e(x)||e(v)||k(x)!=k(v))continue;const o=d(x,v);if(t==0){if(o==0)return h}else if(t>0?o<=0:o>=0)f=h;else break}return f}
 function i(a,z){const t=T(ev(a[0]));if(e(t))return t;const n=Hn(a[1]||['l',1]);if(e(n))return n;if(n<0)return V;return z?t.slice(0,n):t.slice(-n||9e9)}
 function p(a,h){let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const z=new Date((n-25569)*864e5);return z['getUTC'+['FullYear','Month','Date'][h]]()+(h==1)}
 const Ag=f=>a=>{const o=[];for(const n of a){const u=q(n);if(u){for(const v of A(u)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(e(v))return v;o.push(v)}}return f(o)};
 const Mm=h=>x=>{let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
 const F={
  SUM:Ag(x=>K(x.reduce((s,v)=>s+v,0))),
  AVERAGE:Ag(x=>x.length?K(x.reduce((s,v)=>s+v,0)/x.length):D),
  MIN:Ag(Mm(0)),
  MAX:Ag(Mm(1)),
  COUNT:a=>{let n=0;for(const x of a){const u=q(x);if(u){for(const v of A(u))if(typeof v=='number')n++;continue}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v))?1:0}return n},
  IF:[2,3,a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):ev(a[2]||['l',false])}],
  VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return J;const u=q(a[1]);if(!u)return V;const n=Hn(a[2]);if(e(n))return n;const s=B(ev(a[3]||['l',true]));if(e(s))return s;if(n<1)return V;if(n>u[2]-u[0]+1)return R;const h=l(v,A([u[0],u[1],u[0],u[3]]),s?1:0);if(h<0)return J;return G(u[0]+n-1,u[1]+h)}],
  INDEX:[2,3,a=>{const u=q(a[0]);if(!u)return V;let r=Hn(a[1]);if(e(r))return r;let c=a.length==3?Hn(a[2]):u[1]==u[3]&&u[2]>u[0]?r:1;if(e(c))return c;if(a.length!=3&&u[1]==u[3]&&u[2]>u[0])r=1;if(r<1||c<1)return V;if(r>u[3]-u[1]+1||c>u[2]-u[0]+1)return R;return G(u[0]+c-1,u[1]+r-1)}],
  MATCH:[2,3,a=>{const v=ev(a[0]);if(e(v))return v;if(v==null)return J;const u=q(a[1]);if(!u)return V;let t=a.length==3?Hn(a[2]):1;if(e(t))return t;t=Math.sign(t);if(u[1]!=u[3]&&u[0]!=u[2])return J;const h=l(v,A(u),t);return h<0?J:h+1}],
  CONCAT:a=>{let s='';for(const x of a){const u=q(x);for(const v of u?A(u):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
  LEFT:[1,2,a=>i(a,1)],
  RIGHT:[1,2,a=>i(a,0)],
  LEN:[1,1,a=>{const t=T(ev(a[0]));return e(t)?t:t.length}],
  DATE:[3,3,a=>{const p=a.map(Hn);const v=p.find(e);if(v)return v;const y=p[0],n=p[1],g=p[2];if(y<1900||y>9999)return U;const s=Date.UTC(y,n-1,g)/864e5+25569;if(s<61||s>2958465)return U;return s}],
  YEAR:[1,1,a=>p(a,0)],
  MONTH:[1,1,a=>p(a,1)],
  DAY:[1,1,a=>p(a,2)],
 };
 function bin(o,a,b){
  if(o=='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
  if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=d(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
  const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
  if(o=='+')return K(x+y);if(o=='-')return K(x-y);if(o=='*')return K(x*y);
  if(o=='/')return y==0?D:K(x/y);
  if(x==0&&y==0)return U;if(x==0&&y<0)return D;
  const z=Math.pow(x,y);return z!=z?U:K(z);
 }
 function ev(n){switch(n[0]){
  case'l':return n[1];
  case'g':return n[2]?G(n[1][0],n[1][1]):V;
  case'n':return W;
  case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}
  case'p':{const x=N(ev(n[1]));return e(x)?x:x/100}
  case'f':{const f=F[n[1]];if(!f)return W;if(f.length==3){if(n[2].length<f[0]||n[2].length>f[1])return V;return f[2](n[2])}return f(n[2])}
  default:return bin(n[1],ev(n[2]),ev(n[3]));
 }}
 return L.map(([f,c,r])=>{const v=G(c,r);return f+'\t'+(e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v||0))+'\n'}).join('');
}
for(const id of fs.readdirSync(I).sort()){
 fs.mkdirSync(O+'/'+id,{recursive:true});
 fs.writeFileSync(O+'/'+id+'/values.txt',workbook(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
