import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs'
const[V,D,R,A,M,H,C]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'].map(e=>({e}))
const j=v=>typeof v=='number',sb=v=>typeof v=='boolean',ss=v=>typeof v=='string'
const I=v=>v?.e
const Y=x=>isFinite(x)?x:M
const X=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function N(v){if(j(v))return v;if(v==null)return 0;if(I(v))return v;if(sb(v))return v?1:0;const m=X.exec(v);return m?+m[1]/(m[2]?100:1):V}
function S(v){if(ss(v))return v;if(v==null)return'';if(I(v))return v;if(sb(v))return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
function T(v){if(sb(v))return v;if(I(v))return v;if(v==null)return false;if(j(v))return v!=0;return{TRUE:1,FALSE:0}[v.toUpperCase()]??V}
const ac=(a,x,y)=>a.length<x|a.length>y
const wn=(a,k)=>(v=>I(v)?v:Math.trunc(v))(N(e(a[k])))
const K=v=>j(v)?0:ss(v)?1:2
function O(a,b){a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const x=K(a),y=K(b);if(x!=y)return x-y;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q)}return(a>b)-(a<b)}
function k(s){const o=[];const T2=[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;let i=0;while(i<s.length){R.lastIndex=i;const m=R.exec(s);if(!m)break;i=R.lastIndex;let g=1;while(!m[g])g++;o.push([g,T2[g-1](m[g])])}if(s.slice(i).trim())throw 0;return o}
const Z=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function p(s){const t=k(s);let i=0;const O=v=>t[i]?.[0]==5&&t[i][1]==v
function q(){const x=t[i++];if(!x)throw 0;if(x[0]<3)return[0,x[1]];if(x[0]==3){const n=x[1].split(':');const u=Z(n[0]),w=Z(n[1]||n[0]);return n.length==1?[1,u[0],u[1]]:[2,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]}if(x[0]==4){if(O('(')){i++;const n=[];while(!O(')')){n.push(h());if(O(','))i++}if(!O(')'))throw 0;i++;return[4,x[1],n]}if(x[1]=='TRUE'|x[1]=='FALSE')return[0,x[1]=='TRUE'];return[3,x[1]]}if(x[0]==5&&x[1]=='('){const n=h();if(!O(')'))throw 0;i++;return n}throw 0}
function u(){if(O('-')|O('+')){const o=t[i++][1];return o=='+'?u():[5,'*',[0,-1],u()]}return q()}
function z(){let a=u();while(O('%')){i++;a=[5,'/',a,[0,100]]}return a}
const b=(n,o)=>()=>{let a=n();while(t[i]?.[0]==5&&o.includes(t[i][1])){const c=t[i++][1];a=[5,c,a,n()]}return a}
const w=b(z,'^'),y=b(w,'*/'),v=b(y,'+-'),g=b(v,'&'),h=b(g,'=<> >=<=')
const f=h();if(i<t.length)throw 0;return f}
let m,n,F
function J(c,r){const x=m[r<<5|c];if(!x)return null;if(n.has(x))return C;return x[5]??(x[5]=(e(x[4])??0))}
function y(o,a,b){if(o=='&'){if(I(a))return a;if(I(b))return b;return S(a)+S(b)}if('=<>'.includes(o[0])){if(I(a))return a;if(I(b))return b;const c=O(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a);if(I(x))return x;const t=N(b);if(I(t))return t;if('+-*'.includes(o))return Y(o=='+'?x+t:o=='-'?x-t:x*t);if(o=='/')return t==0?D:Y(x/t);if(x==0)return t==0?M:t<0?D:0;return Y(x**t)}
function e(n){return!n[0]?n[1]:n[0]==1?J(n[1],n[2]):n[0]==2?V:n[0]==3?H:n[0]==4?(U[n[1]]||(_=>H))(n[2]):y(n[1],e(n[2]),e(n[3]))}
function g(n){return n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null}
function h(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(J(c,r));return o}
function u(a){const o=[];for(const x of a){const q=g(x);for(const v of q?h(q):[N(e(x))]){if(I(v))return v;if(j(v))o.push(v)}}return o}
function L(v,l,t){let f=-1,k=0;for(const x of l){if(x==null||I(x)||K(x)!=K(v)){k++;continue}const o=O(x,v);if(o==0&&!t)return k;if(t==1?o<=0:t==-1&&o>=0)f=k;else if(t)break;k++}return f}
function i(a,l){if(ac(a,1,2))return V;const t=S(e(a[0]));if(I(t))return t;const n=a[1]?wn(a,1):1;if(I(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function q(a,k){if(ac(a,1,1))return V;let n=wn(a,0);if(I(n))return n;if(n<61|n>2958465)return M;const t=new Date((n-25569)*86400000);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const Ag=(a,f,d)=>{const x=u(a);return I(x)?x:x.length?f(x):d}
const U={
SUM:a=>Ag(a,x=>Y(x.reduce((s,v)=>s+v)),0),
AVERAGE:a=>Ag(a,x=>Y(x.reduce((s,v)=>s+v)/x.length),D),
MIN:a=>Ag(a,x=>Math.min(...x),0),
MAX:a=>Ag(a,x=>Math.max(...x),0),
COUNT(a){let n=0;for(const x of a){const q=g(x);for(const v of q?h(q):[e(x)])n+=j(v)||!q&&(sb(v)||ss(v)&&!I(N(v)))}return n},
IF(a){if(ac(a,2,3))return V;const c=T(e(a[0]));if(I(c))return c;return c?e(a[1]):a[2]?e(a[2]):false},
VLOOKUP(a){if(ac(a,3,4))return V;const v=e(a[0]);if(I(v))return v;if(v==null)return A;const q=g(a[1]);if(!q)return V;const c=wn(a,2);if(I(c))return c;const t=a[3]?T(e(a[3])):true;if(I(t))return t;if(c<1)return V;if(c>q[2]-q[0]+1)return R;q[2]=q[0];const k=L(v,h(q),t?1:0);if(k<0)return A;return J(q[0]+c-1,q[1]+k)},
INDEX(a){if(ac(a,2,3))return V;const q=g(a[0]);if(!q)return V;let r=wn(a,1);if(I(r))return r;let c=1;if(a[2]){c=wn(a,2);if(I(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1|c<1)return V;if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return R;return J(q[0]+c-1,q[1]+r-1)},
MATCH(a){if(ac(a,2,3))return V;const v=e(a[0]);if(I(v))return v;if(v==null)return A;const q=g(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a,2);if(I(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&q[0]!=q[2])return A;const k=L(v,h(q),t);return k<0?A:k+1},
CONCAT(a){let s='';for(const x of a){const q=g(x);for(const v of q?h(q):[e(x)]){const t=S(v);if(I(t))return t;s+=t}}return s},
LEFT:a=>i(a,true),
RIGHT:a=>i(a,false),
LEN(a){if(ac(a,1,1))return V;const t=S(e(a[0]));return I(t)?t:t.length},
DATE(a){if(ac(a,3,3))return V;const n=a.map((_,k)=>wn(a,k));if(n.some(I))return n.find(I);if(n[0]<1900|n[0]>9999)return M;const s=Date.UTC(n[0],n[1]-1,n[2])/86400000+25569;return s<61|s>2958465?M:Y(s)},
YEAR:a=>q(a,0),
MONTH:a=>q(a,1),
DAY:a=>q(a,2),
}
function f(s){if(s[0]=="'")return s.slice(1);if(s=='TRUE'|s=='FALSE')return s=='TRUE';if(/^-?\d+(\.\d+)?$/.test(s))return +s;return s}
function x(n,o){const k=n[0];if(k==1){const v=m[n[2]<<5|n[1]];if(v?.[3])o.push(v)}else if(k==2){o.push(...F.filter(w=>w[0]>=n[1]&&w[0]<=n[3]&&w[1]>=n[2]&&w[1]<=n[4]))}else if(k==5){x(n[2],o);x(n[3],o)}else if(k==4)for(const w of n[2])x(w,o)}
function l(v){if(I(v))return v.e;if(sb(v))return v?'TRUE':'FALSE';return JSON.stringify(v)}
function _(t){const o=[];m={};for(const n of t.split('\n')){if(!n)continue;const[G,v]=n.split('\t'),[c,w]=Z(G),y=v[0]=='=';let d=null,u;if(y){try{d=p(v.slice(1))}catch{d=[3,'?']}}else u=f(v);o.push(m[w<<5|c]=[c,w,G,y,d,u])}F=o.filter(k=>k[3]);n=new Set();for(const k of F){const s=new Set(),st=[];x(k[4],st);while(st.length){const w=st.pop();if(w==k){n.add(k);break}if(s.has(w))continue;s.add(w);x(w[4],st)}}return o.map(k=>k[3]?k[2]+'\t'+l(J(k[0],k[1]))+'\n':'').join('')}
const{MAKEFUN_INPUT_DIR:i0='/input',MAKEFUN_OUTPUT_DIR:o0='/output'}=process.env
for(const id of a(i0)){const q=o0+'/'+id;d(q,{recursive:true});c(q+'/values.txt',_(b(i0+'/'+id+'/workbook.txt','utf8')))}
