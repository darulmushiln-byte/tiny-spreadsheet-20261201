import fs from'node:fs'
const V='\0#VALUE!',D='\0#DIV/0!',X='\0#REF!',Y='\0#NAME?',A='\0#N/A',U='\0#NUM!',H='\0#CIRC!',E=25569
const Z=v=>typeof v=='string'&&v[0]<' '
const G=x=>Number.isFinite(x)?x:U
const W=v=>Z(v)?v:Math.trunc(v)
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2
const d=v=>typeof v=='number'?0:typeof v=='string'?'':!1
const R=/^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?\s*%?\s*$/
const N=v=>typeof v=='number'?v:v==null?0:Z(v)?v:typeof v=='boolean'?(v?1:0):R.test(v)?+v.replace('%','')/(v.includes('%')?100:1):V
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):!v?'0':''+Number(v.toPrecision(15))
const O=v=>typeof v=='boolean'?v:Z(v)?v:v==null?!1:typeof v=='number'?!!v:({TRUE:!0,FALSE:!1}[v.toUpperCase()]??V)
const C=(a,b)=>{if(a==null)a=d(b);if(b==null)b=d(a);const x=K(a)-K(b);if(x)return x<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Z(x)||K(x)!==K(v))continue;const o=C(x,v);if(!t&&!o)return k;if(t&&(t<0?o>=0:o<=0))f=k;else if(t)break}return f}
const M=new Map(),u={}
function get(c,r){const k=r*32+c,x=M.get(k);if(!x)return null;if(!x[0])return x[1];if(x[1]!==undefined)return x[1]===u?H:x[1];x[1]=u;return x[1]=ev(x[0])??0}
const S=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o}
const J=a=>{const o=[];for(const n of a){const q=n[0]==='g'&&n[1];if(q)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(M.get(r*32+c)?.[1]===u)return H;for(const v of q?S(q):[N(ev(n))]){if(Z(v))return v;if(typeof v=='number')o.push(v)}}return o}
const h=(a,l)=>{const t=T(ev(a[0]));if(Z(t))return t;const n=a[1]?W(N(ev(a[1]))):1;if(Z(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
const j=(a,k)=>{let n=N(ev(a[0]));if(Z(n))return n;const w=new Date((Math.floor(n)-E)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k]}
const F={
SUM:a=>{const x=J(a);return Z(x)?x:G(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=J(a);return Z(x)?x:x.length?G(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:a=>{const x=J(a);return Z(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=J(a);return Z(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of S(x[1]))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!Z(N(v)))n++}}return n},
IF:a=>{const c=O(ev(a[0]));if(Z(c))return c;return c?ev(a[1]):ev(a[2])},
VLOOKUP:a=>{const v=ev(a[0]);if(Z(v))return v;if(v==null)return A;if(a[1]?.[0]!=='g')return V;const q=a[1][1],c=W(N(ev(a[2])));if(Z(c))return c;const p=a[3]?O(ev(a[3])):true;if(Z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return X;const k=L(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a[0]?.[0]!=='g')return V;const q=a[0][1];let r=W(N(ev(a[1])));if(Z(r))return r;let c=1;if(a[2]){c=W(N(ev(a[2])));if(Z(c))return c}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(Z(v))return v;if(v==null)return A;if(a[1]?.[0]!=='g')return V;const q=a[1][1];let t=1;if(a[2]){t=W(N(ev(a[2])));if(Z(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=L(v,S(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]==='g'?S(x[1]):[ev(x)]){const t=T(v);if(Z(t))return t;s+=t}return s},
LEFT:a=>h(a,1),RIGHT:a=>h(a,0),
LEN:a=>{const t=T(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{const y=W(N(ev(a[0])));if(Z(y))return y;const m=W(N(ev(a[1])));if(Z(m))return m;const d=W(N(ev(a[2])));if(Z(d))return d;if(y<1900||y>9999)return U;return Date.UTC(y,m-1,d)/864e5+E},
YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)}
const B=(o,a,b)=>{
if(o==='&'){a=T(a);if(Z(a))return a;b=T(b);return Z(b)?b:a+b}
if('=<>'.includes(o[0])){if(Z(a))return a;if(Z(b))return b;const c=C(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
a=N(a);if(Z(a))return a;b=N(b);if(Z(b))return b
if(o==='/')return b===0?D:G(a/b);if(o==='^')return b===0&&a===0?U:a===0&&b<0?D:(a=Math.pow(a,b),a!==a?U:G(a));return G({'+':a+b,'-':a-b,'*':a*b}[o])}
function ev(n){if(!n)return V;const k=n[0];if(k==='l')return n[1];if(k==='g')return get(n[1][0],n[1][1]);if(k==='n'){const x=N(ev(n[2]));return Z(x)?x:x?-x:0}if(k==='p'){const x=N(ev(n[1]));return Z(x)?x:x/100}if(k==='f'){const f=F[n[1]];return f?f(n[2]):Y}return B(n[1],ev(n[2]),ev(n[3]))}
const TK=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function parse(src){const ts=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(m)
const op=v=>ts[i]?.[5]===v
const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a}
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1)];if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(s=>[s.charCodeAt(0)&31,+s.slice(1)]);return['g',[p[0],p[1],q[0],q[1]]]}if(t[4]){const w=t[4].toUpperCase();if(!op('('))return['l',({TRUE:!0,FALSE:!1})[w]??Y];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}const e=cmp();i++;return e}
const un=()=>op('-')?['n',ts[i++][5],un()]:op('+')?(i++,un()):prim()
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a}
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> <=> >=')
return cmp()}
const fmt=v=>typeof v=='number'?String(v||0):typeof v=='string'?Z(v)?v.slice(1):JSON.stringify(v):v?'TRUE':'FALSE'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',Q=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(const id of fs.readdirSync(I).sort()){
const ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'),ord=[]
M.clear()
for(const l of ls){if(!l)continue;const t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),c=ref.charCodeAt(0)&31,r=+ref.slice(1),k=r*32+c;if(s[0]==='='){M.set(k,[parse(s.slice(1))]);ord.push([ref,c,r])}else M.set(k,[null,s[0]==="'"?s.slice(1):R.test(s)?+s:({TRUE:!0,FALSE:!1})[s]??s])}
fs.mkdirSync(Q+'/'+id,{recursive:true})
fs.writeFileSync(Q+'/'+id+'/values.txt',ord.map(([a,b,c])=>a+'\t'+fmt(get(b,c))+'\n').join(''))}
