// ---- evaluator (shared with page) ----
const RN={2:'2',3:'3',4:'4',5:'5',6:'6',7:'7',8:'8',9:'9',10:'10',11:'J',12:'Q',13:'K',14:'A'};
const ONE={2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',11:'jack',12:'queen',13:'king',14:'ace'};
const MANY={2:'twos',3:'threes',4:'fours',5:'fives',6:'sixes',7:'sevens',8:'eights',9:'nines',10:'tens',11:'jacks',12:'queens',13:'kings',14:'aces'};
function score5(cs){
  const r=cs.map(c=>c.r).sort((a,b)=>b-a);
  const fl=cs.every(c=>c.s===cs[0].s);
  const cnt={};r.forEach(x=>cnt[x]=(cnt[x]||0)+1);
  const g=Object.keys(cnt).map(Number).sort((a,b)=>cnt[b]-cnt[a]||b-a);
  const sh=g.map(x=>cnt[x]).join('');
  let st=0;
  if(g.length===5){ if(r[0]-r[4]===4) st=r[0]; else if(r.join()==='14,5,4,3,2') st=5; }
  if(st&&fl) return [8,st];
  if(sh==='41') return [7,...g];
  if(sh==='32') return [6,...g];
  if(fl) return [5,...r];
  if(st) return [4,st];
  if(sh==='311') return [3,...g];
  if(sh==='221') return [2,...g];
  if(sh==='2111') return [1,...g];
  return [0,...r];
}
function cmp(a,b){for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1}return 0}
function best7(cs){
  let best=null,bc=null;
  for(let a=0;a<7;a++)for(let b=a+1;b<7;b++){
    const five=cs.filter((_,i)=>i!==a&&i!==b);const s=score5(five);
    if(!best||cmp(s,best)>0){best=s;bc=five}
  }
  return {s:best,cards:bc};
}
function cap(t){return t[0].toUpperCase()+t.slice(1)}
function nameOf(s){
  const [c,a,b]=s;
  switch(c){
    case 8:return a===14?'a royal flush':`a straight flush, ${ONE[a]} high`;
    case 7:return `four ${MANY[a]}`;
    case 6:return `a full house, ${MANY[a]} full of ${MANY[b]}`;
    case 5:return `a flush, ${ONE[a]} high`;
    case 4:return `a straight, ${ONE[a]} high`;
    case 3:return `three ${MANY[a]}`;
    case 2:return `two pair, ${MANY[a]} and ${MANY[b]}`;
    case 1:return `a pair of ${MANY[a]}`;
    default:return `${ONE[a]} high`;
  }
}
const KSTART={7:2,3:2,2:3,1:2}; // index where kickers begin
function explain(s1,s2){
  const n1=nameOf(s1),n2=nameOf(s2),c=cmp(s1,s2);
  if(c===0){
    let k='';
    if(s1[0]===5||s1[0]===0) k=` (${s1.slice(1).map(x=>RN[x]).join('-')})`;
    else if(KSTART[s1[0]]) k=` with ${s1.slice(KSTART[s1[0]]).map(x=>RN[x]).join('-')} kicker${s1.length-KSTART[s1[0]]>1?'s':''}`;
    return `Split pot: both play ${n1}${k}.`;
  }
  const [w,l,wn,ln]=c>0?[s1,s2,n1,n2]:[s2,s1,n2,n1];
  if(wn!==ln) return `${cap(wn)} beats ${ln}.`;
  if(w[0]===5||w[0]===0) return `Both have ${wn}, but ${w.slice(1).map(x=>RN[x]).join('-')} beats ${l.slice(1).map(x=>RN[x]).join('-')}.`;
  let i=1;while(w[i]===l[i])i++;
  return `Both have ${wn}; the ${ONE[w[i]]} kicker beats the ${ONE[l[i]]}.`;
}
function judge(board,h1,h2){
  const a=best7([...board,...h1]),b=best7([...board,...h2]);
  const c=cmp(a.s,b.s);
  return {winner:c>0?1:c<0?2:0,a,b,text:explain(a.s,b.s)};
}
// true when the winner is clear without kickers: no split pot, different hand names,
// and never flush vs flush or high card vs high card (those are decided card by card)
function clean(j){
  const A=j.a.s,B=j.b.s;
  if(j.winner===0)return false;
  if(nameOf(A)===nameOf(B))return false;
  if(A[0]===B[0]&&(A[0]===5||A[0]===0))return false;
  return true;
}
// ---- end evaluator ----
if(typeof module!=='undefined')module.exports={score5,best7,cmp,nameOf,explain,judge,clean};
