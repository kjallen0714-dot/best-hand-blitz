const E=require('../eval.js');
// independent direct 7-card evaluator
function ev7(cs){
  const bySuit={};cs.forEach(c=>(bySuit[c.s]=bySuit[c.s]||[]).push(c.r));
  const strHigh=ranks=>{const u=new Set(ranks);if(u.has(14))u.add(1);for(let h=14;h>=5;h--){let ok=true;for(let k=0;k<5;k++)if(!u.has(h-k)){ok=false;break}if(ok)return h}return 0};
  for(const s in bySuit)if(bySuit[s].length>=5){const h=strHigh(bySuit[s]);if(h)return[8,h]}
  const cnt=Array(15).fill(0);cs.forEach(c=>cnt[c.r]++);
  const desc=[];for(let r=14;r>=2;r--)desc.push(r);
  const quads=desc.filter(r=>cnt[r]===4),trips=desc.filter(r=>cnt[r]===3),pairs=desc.filter(r=>cnt[r]===2);
  const kick=(ex,n)=>desc.filter(r=>cnt[r]>0&&!ex.includes(r)).slice(0,n);
  if(quads.length)return[7,quads[0],...kick([quads[0]],1)];
  if(trips.length>=2)return[6,trips[0],trips[1]];
  if(trips.length&&pairs.length)return[6,trips[0],pairs[0]];
  for(const s in bySuit)if(bySuit[s].length>=5)return[5,...bySuit[s].sort((a,b)=>b-a).slice(0,5)];
  const h=strHigh(cs.map(c=>c.r));if(h)return[4,h];
  if(trips.length)return[3,trips[0],...kick([trips[0]],2)];
  if(pairs.length>=2)return[2,pairs[0],pairs[1],...kick([pairs[0],pairs[1]],1)];
  if(pairs.length)return[1,pairs[0],...kick([pairs[0]],3)];
  return[0,...kick([],5)];
}
const deck=[];for(const s of 'shdc')for(let r=2;r<=14;r++)deck.push({r,s});
let bad=0,N=+process.argv[2]||300000,cats=Array(9).fill(0),res=[0,0,0];
for(let n=0;n<N;n++){
  const d=deck.slice();for(let i=0;i<9;i++){const j=i+Math.floor(Math.random()*(52-i));[d[i],d[j]]=[d[j],d[i]]}
  const b=d.slice(0,5),h1=d.slice(5,7),h2=d.slice(7,9);
  const a1=E.best7([...b,...h1]).s,i1=ev7([...b,...h1]);
  if(E.cmp(a1,i1)!==0||a1.length!==i1.length){if(bad++<5)console.log('MISMATCH',JSON.stringify(b.concat(h1)),a1,i1)}
  cats[a1[0]]++;
  const j=E.judge(b,h1,h2);const w=Math.sign(E.cmp(ev7([...b,...h1]),ev7([...b,...h2])));res[j.winner]++;
  if((w>0?1:w<0?2:0)!==j.winner)bad++;
}
console.log('deals',N,'mismatches',bad,'categories',cats.join(','),'outcomes split/h1/h2',res.join('/'));
