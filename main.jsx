import React,{useState,useEffect,useRef} from 'react';import{createRoot}from'react-dom/client';import './styles.css';
const dogs=[['Bean','#3b2a28','#9c6448'],['Momo','#e98132','#fff4de'],['Mochi','#ed9bc9','#fff0f6'],['Coco','#b65a40','#fff9eb'],['Sunny','#f2c84b','#fff0a6'],['Snow','#f4eee0','#ffffff'],['YY','#858187','#c6bec0']];
const N=8,levels=[[500,90],[1000,80],[1500,70],[2000,60],[2500,60]],rand=()=>Math.floor(Math.random()*7);
function runs(b){let out=[];for(let axis of [0,1])for(let line=0;line<N;line++){let a=Array.from({length:N},(_,j)=>axis?j*N+line:line*N+j);for(let j=0;j<N;){let k=j+1;while(k<N&&b[a[k]]===b[a[j]])k++;if(k-j>=3&&b[a[j]]>=0)out.push({cells:a.slice(j,k),axis});j=k}}return out}
function swap(b,i,j){let a=[...b];[a[i],a[j]]=[a[j],a[i]];return a}
function hint(b){for(let i=0;i<64;i++)for(let j of [i%8<7?i+1:-1,i<56?i+8:-1])if(j>=0&&b[i]!==b[j]&&runs(swap(b,i,j)).length)return[i,j];return null}
function fresh(){let b;do{b=[];for(let i=0;i<64;i++){let v;do{v=rand()}while((i%8>=2&&b[i-1]===v&&b[i-2]===v)||(i>=16&&b[i-8]===v&&b[i-16]===v));b.push(v)}}while(!hint(b));return b}
function distinctPup(ctx,i){
 const p=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 const ink='#493334',shine='#ffffff',eye='#251e22',blush='#e997a4';
 ctx.save();ctx.translate(20,20);
 if(i===1){ // Momo: vivid orange Shiba, narrow pointed ears and fox-like cream cheeks.
  p(-14,-17,9,16,ink);p(5,-17,9,16,ink);p(-12,-14,5,10,'#f19c41');p(7,-14,5,10,'#f19c41');
  p(-14,-10,28,23,ink);p(-12,-8,24,19,'#e98132');p(-9,-11,18,4,'#e98132');
  p(-11,2,9,8,'#fff4de');p(2,2,9,8,'#fff4de');p(-6,5,12,8,'#fff4de');
  p(-8,-4,4,4,eye);p(4,-4,4,4,eye);p(-7,-4,1,1,shine);p(5,-4,1,1,shine);
  p(-3,4,6,3,ink);p(-1,7,2,3,ink);p(-4,10,8,2,'#9f5341');
 }else if(i===2){ // Mochi: pink poodle, symmetrical curls and clear white face.
  p(-10,-17,20,7,ink);p(-13,-14,26,9,ink);p(-16,-8,32,19,ink);p(-12,9,24,5,ink);
  p(-9,-16,18,5,'#ed9bc9');p(-12,-13,24,8,'#ed9bc9');
  p(-15,-7,7,17,'#d982b7');p(8,-7,7,17,'#d982b7');
  p(-9,-6,18,18,'#fff0f6');p(-7,-9,14,6,'#f2aed5');
  p(-12,-10,6,6,'#f2aed5');p(6,-10,6,6,'#f2aed5');
  p(-8,-2,4,5,eye);p(4,-2,4,5,eye);p(-7,-1,1,1,shine);p(5,-1,1,1,shine);
  p(-3,5,6,3,ink);p(-1,8,2,3,ink);p(-5,10,3,2,ink);p(2,10,3,2,ink);
  p(-12,4,3,2,blush);p(9,4,3,2,blush);
 }else if(i===3){ // Coco: wide upright corgi ears, reddish fur, striking white face stripe.
  p(-17,-19,11,20,ink);p(6,-19,11,20,ink);
  p(-15,-17,7,15,'#b85a3f');p(8,-17,7,15,'#b85a3f');
  p(-13,-13,4,9,'#f4b99c');p(9,-13,4,9,'#f4b99c');
  p(-15,-10,30,24,ink);p(-13,-8,26,20,'#b65a40');
  p(-4,-9,8,20,'#fff9eb');p(-12,3,10,8,'#fff9eb');p(2,3,10,8,'#fff9eb');
  p(-7,-3,4,5,eye);p(3,-3,4,5,eye);p(-6,-2,1,1,shine);p(4,-2,1,1,shine);
  p(-3,5,6,3,ink);p(-1,8,2,3,ink);p(-4,10,3,2,ink);p(1,10,3,2,ink);
  p(-12,3,2,2,blush);p(10,3,2,2,blush);
 }
 ctx.restore()
}
function sprite(ctx,i,x,y,r){if(i===1||i===2||i===3){distinctPup(ctx,i);return}const [,fur,cream]=dogs[i];ctx.save();ctx.translate(x,y);ctx.scale(r/16,r/16);const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};const outline='#49352f';rect(-10,-13,20,27,outline);rect(-14,-9,28,18,outline);rect(-8,-15,16,2,outline);rect(-9,-12,18,25,fur);rect(-13,-8,26,16,fur);rect(-8,10,16,3,fur);if([1,3,5].includes(i)){for(const s of [-1,1]){let a=s<0?-13:7;rect(a,-15,6,9,outline);rect(a+1,-14,4,7,fur);rect(a+2,-12,2,4,cream)}}else{for(const a of [-15,9]){rect(a,-9,6,16,outline);rect(a+1,-8,4,14,fur)}}if([2,5,6].includes(i)){rect(-7,-14,14,4,fur);rect(-11,-11,22,4,fur)}rect(-7,2,14,8,cream);rect(-4,0,8,11,cream);rect(-8,-5,4,5,outline);rect(4,-5,4,5,outline);rect(-7,-5,1,1,'#fff');rect(5,-5,1,1,'#fff');rect(-2,2,4,3,outline);rect(-1,5,2,3,outline);rect(-4,8,8,1,outline);
// Tiny breed-specific markings preserve the original silhouette.
if(i===0){rect(-8,-10,4,2,'#a86f52');rect(4,-10,4,2,'#a86f52');}
if(i===1){rect(-10,3,4,4,cream);rect(6,3,4,4,cream);}
if(i===2){rect(-11,-14,7,3,fur);rect(4,-14,7,3,fur);}
if(i===3){rect(-2,-11,4,12,cream);rect(-10,4,5,4,cream);rect(5,4,5,4,cream);}
if(i===4){rect(-5,-13,10,3,'#ffe882');}
if(i===5){rect(-13,0,4,8,cream);rect(9,0,4,8,cream);}
if(i===6){rect(-9,-13,18,3,'#aaa4ae');}
rect(-12,1,3,2,'#e6a2a0');rect(9,1,3,2,'#e6a2a0');ctx.restore()}
function Dog({i}){const ref=useRef(null);useEffect(()=>{const c=ref.current.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,40,40);sprite(c,i,20,20,19)},[i]);return <canvas ref={ref} width="40" height="40" role="img" aria-label={dogs[i][0]}/>} 
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function App(){const [b,B]=useState(fresh),[sel,S]=useState(-1),[score,P]=useState(0),[level,L]=useState(0),[mode,M]=useState('levels'),[time,T]=useState(90),[status,Z]=useState('ready'),[busy,Q]=useState(false),[flash,F]=useState([]),[msg,G]=useState('Ready to rescue the puppies?'),[best,K]=useState(()=>Number(localStorage.getItem('puppy-match-best')||0));const lock=useRef(false),epoch=useRef(0),deadline=useRef(0),pointer=useRef(null);let target=levels[level][0];useEffect(()=>{if(score>best){K(score);localStorage.setItem('puppy-match-best',String(score))}},[score,best]);useEffect(()=>{if(status!=='playing')return;const id=setInterval(()=>{let left=Math.max(0,Math.ceil((deadline.current-Date.now())/1000));T(left);if(!left&&!lock.current)Z('lost')},100);return()=>clearInterval(id)},[status]);function start(l=0,m=mode){epoch.current++;lock.current=false;Q(false);F([]);B(fresh());S(-1);P(0);L(l);M(m);let t=m==='endless'?60:levels[l][1];T(t);deadline.current=Date.now()+t*1000;Z('playing');G('Match three or more puppies!')}
async function play(i,j){if(lock.current||status!=='playing'||Date.now()>=deadline.current)return;if(Math.abs(i%8-j%8)+Math.abs(Math.floor(i/8)-Math.floor(j/8))!==1)return;lock.current=true;Q(true);S(-1);let e=epoch.current,a=swap(b,i,j),r=runs(a);B(a);await wait(130);if(e!==epoch.current)return;if(!r.length){B(b);G('Try another pair!');lock.current=false;Q(false);return}let points=0,combo=0,bonus=0;while(r.length&&combo<25){combo++;let clear=new Set(r.flatMap(x=>x.cells));for(let run of r){if(run.cells.length>=5){let v=a[run.cells[0]];a.forEach((x,k)=>{if(x===v)clear.add(k)});bonus+=5}else if(run.cells.length===4){let k=run.cells[1];for(let n=0;n<8;n++)clear.add(run.axis?n*8+k%8:Math.floor(k/8)*8+n);bonus+=3}}for(let x of r)for(let y of r)if(x.axis!==y.axis){let k=x.cells.find(v=>y.cells.includes(v));if(k!==undefined){for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){let rr=Math.floor(k/8)+dr,cc=k%8+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8)clear.add(rr*8+cc)}}}points+=clear.size*10*combo;F([...clear]);G('Combo ×'+combo+' · +'+points+' points');await wait(220);if(e!==epoch.current)return;let n=[...a];for(let c=0;c<8;c++){let col=[];for(let row=7;row>=0;row--)if(!clear.has(row*8+c))col.push(a[row*8+c]);while(col.length<8)col.push(rand());for(let row=7;row>=0;row--)n[row*8+c]=col[7-row]}a=n;B(a);F([]);await wait(150);if(e!==epoch.current)return;r=runs(a)}if(r.length||!hint(a)){B(fresh());G('Fresh puppies! Board shuffled.')}if(mode==='endless')bonus+=Math.min(combo,4);deadline.current+=Math.min(bonus,15)*1000;T(Math.max(0,Math.ceil((deadline.current-Date.now())/1000)));P(score+points);if(bonus)G('+'+points+' points · +'+Math.min(bonus,15)+' seconds!');lock.current=false;Q(false);if(mode==='levels'&&score+points>=target)Z('won');else if(Date.now()>=deadline.current)Z('lost')}
function click(i){if(busy||status!=='playing')return;if(sel===i){S(-1);return}if(sel>=0&&Math.abs(sel%8-i%8)+Math.abs(Math.floor(sel/8)-Math.floor(i/8))===1)play(sel,i);else S(i)}
return <main className="shell"><header><div><h1>PUPPY MATCH</h1><small>YY's Adventure · Match, rescue, repeat!</small></div><button onClick={()=>start(level,mode)}>↻ Restart</button></header><nav><button className={mode==='levels'?'active':''} onClick={()=>start(0,'levels')}>Adventure</button><button className={mode==='endless'?'active':''} onClick={()=>start(0,'endless')}>Time attack</button></nav><div className="stats"><div>LEVEL<strong>{mode==='levels'?level+1:'∞'}</strong></div><div>SCORE<strong>{score}</strong></div><div>BEST<strong>{best}</strong></div><div className={time<=10?'urgent':''}>TIME<strong>{time}s</strong></div></div><div className="meter"><i style={{width:Math.min(100,time/(mode==='endless'?60:levels[level][1])*100)+'%'}}/></div><div className="goal">{mode==='levels'?'Goal: '+target+' points':'Keep matching to earn extra time!'}</div><div className="board">{b.map((v,i)=><button key={i} className={'tile t'+v+(sel===i?' selected':'')+(flash.includes(i)?' pop':'')} onPointerDown={e=>{pointer.current={i,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{let p=pointer.current;pointer.current=null;if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.max(Math.abs(dx),Math.abs(dy))>18){let j=Math.abs(dx)>Math.abs(dy)?i+Math.sign(dx):i+8*Math.sign(dy);if(j>=0&&j<64)play(i,j)}else click(i)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();click(i)}}} aria-label={dogs[v][0]}><Dog i={v}/></button>)}{status!=='playing'&&<div className="overlay"><Dog i={6}/><h2>{status==='ready'?'Ready, puppy?':status==='won'?'Level complete!':'Time is up!'}</h2><p>{status==='ready'?'Match puppies before time runs out.':'Score: '+score}</p><button onClick={()=>start(status==='won'?(level+1)%levels.length:level,mode)}>{status==='ready'?'Start game':status==='won'?'Next level':'Try again'}</button></div>}</div><div className="message" aria-live="polite">{msg}</div><button disabled={busy||status!=='playing'} onClick={()=>{let h=hint(b);if(h){S(h[0]);G('Try swapping the highlighted puppy with '+dogs[b[h[1]]][0]+' nearby.')}}}>Hint</button><footer>3 match = points · 4 match = line blast +3s · 5 match = color blast +5s</footer></main>}
createRoot(document.getElementById('root')).render(<App/>);