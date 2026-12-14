import React,{useState,useEffect,useRef} from 'react';import{createRoot}from'react-dom/client';import './styles.css';
const dogs=[['Bean','#30211e','#9d684c'],['Momo','#ef792e','#fff1d2'],['Mochi','#e9a1d6','#fff4f7'],['Coco','#873b2c','#f1cdb2'],['Sunny','#ffe02b','#fff7bb'],['Snow','#f2f0ed','#ffffff'],['YY','#858891','#d6d3d8']];
const sizes=[19,25,32,40,49,59,71];
const W=360,H=480;
function sprite(ctx,i,x,y,r){
 const [,fur,cream]=dogs[i];
 ctx.save();ctx.translate(x,y);ctx.scale(r/19,r/19);
 const p=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(a,b,w,h)};
 const dark='#392d30',eye='#201d24',white='#ffffff',pink='#ef9eaa';
 // Seven different silhouettes: dachshund, shiba, poodle, corgi, retriever, samoyed, gray toy poodle.
 if(i===0){ // Bean: long drooping black-brown ears, tan eyebrows
   p(-17,-9,7,22,dark);p(10,-9,7,22,dark);p(-16,-8,5,18,fur);p(11,-8,5,18,fur);
   p(-12,-14,24,29,dark);p(-10,-12,20,25,fur);p(-7,-8,5,3,cream);p(2,-8,5,3,cream);
 }else if(i===1){ // Momo: sharp triangular shiba ears and white blaze
   p(-16,-18,11,18,dark);p(5,-18,11,18,dark);p(-13,-15,6,12,fur);p(7,-15,6,12,fur);
   p(-15,-11,30,28,dark);p(-13,-9,26,24,fur);p(-4,-10,8,8,cream);
 }else if(i===2){ // Mochi: rounded pink curls and puffy side ears
   for(const [a,b] of [[-14,-17],[-7,-20],[2,-20],[9,-17],[-18,-10],[12,-10]]){p(a,b,8,9,dark);p(a+1,b+1,6,7,fur)}
   p(-15,-13,30,29,dark);p(-13,-11,26,25,fur);
   p(-17,-3,7,15,fur);p(10,-3,7,15,fur);
 }else if(i===3){ // Coco: huge upright corgi ears, red-brown face, cream blaze
   p(-17,-20,12,22,dark);p(5,-20,12,22,dark);p(-14,-17,7,16,fur);p(7,-17,7,16,fur);
   p(-15,-10,30,27,dark);p(-13,-8,26,23,fur);p(-3,-8,6,13,cream);
 }else if(i===4){ // Sunny: golden retriever floppy ears and golden top tuft
   p(-17,-10,9,25,dark);p(8,-10,9,25,dark);p(-15,-8,7,22,'#dfae10');p(8,-8,7,22,'#dfae10');
   p(-12,-15,24,30,dark);p(-10,-13,20,26,fur);p(-4,-18,8,7,fur);
 }else if(i===5){ // Snow: broad white fluffy samoyed with spiky cheeks
   p(-16,-17,10,18,dark);p(6,-17,10,18,dark);p(-14,-14,7,14,cream);p(7,-14,7,14,cream);
   p(-18,-8,36,24,dark);p(-16,-10,32,27,fur);p(-19,-1,5,12,fur);p(14,-1,5,12,fur);
 }else{ // YY: distinct silver-gray rounded teddy haircut, soft curls
   for(const [a,b] of [[-13,-18],[-5,-21],[4,-20],[10,-17],[-18,-10],[12,-10]]){p(a,b,9,10,dark);p(a+1,b+1,7,8,fur)}
   p(-15,-14,30,31,dark);p(-13,-12,26,27,fur);p(-17,-5,6,16,fur);p(11,-5,6,16,fur);
   p(-7,-12,14,4,'#a5a8b1');
 }
 // Different muzzle sizes keep the characters recognizable on small tiles.
 if(i===0){p(-8,2,16,11,cream);p(-4,0,8,6,cream)}
 else if(i===1){p(-10,4,20,9,cream);p(-6,1,12,8,cream)}
 else if(i===2||i===6){p(-8,3,16,11,cream);p(-6,0,12,8,cream)}
 else if(i===3){p(-10,3,20,11,cream);p(-5,0,10,9,cream)}
 else if(i===4){p(-9,3,18,12,cream);p(-6,0,12,9,cream)}
 else {p(-9,4,18,10,cream)}
 // Large high-contrast pixel eyes, soft blush, nose and mouth.
 p(-9,-5,6,6,eye);p(3,-5,6,6,eye);p(-8,-4,2,2,white);p(4,-4,2,2,white);
 p(-12,3,3,3,pink);p(9,3,3,3,pink);
 p(-3,5,6,4,eye);p(-1,9,2,3,eye);
 if(i===5){p(-5,12,10,2,'#db8195')}else{p(-5,12,4,2,eye);p(1,12,4,2,eye)}
 ctx.restore()
}

const N=8,levels=[[500,90],[1000,80],[1500,70],[2000,60],[2500,60]],rand=()=>Math.floor(Math.random()*7);
function runs(b){let out=[];for(let axis of [0,1])for(let line=0;line<N;line++){let a=Array.from({length:N},(_,j)=>axis?j*N+line:line*N+j);for(let j=0;j<N;){let k=j+1;while(k<N&&b[a[k]]===b[a[j]])k++;if(k-j>=3&&b[a[j]]>=0)out.push({cells:a.slice(j,k),axis});j=k}}return out}
function swap(b,i,j){let a=[...b];[a[i],a[j]]=[a[j],a[i]];return a}
function hint(b){for(let i=0;i<64;i++)for(let j of [i%8<7?i+1:-1,i<56?i+8:-1])if(j>=0&&b[i]!==b[j]&&runs(swap(b,i,j)).length)return[i,j];return null}
function fresh(){let b;do{b=[];for(let i=0;i<64;i++){let v;do{v=rand()}while((i%8>=2&&b[i-1]===v&&b[i-2]===v)||(i>=16&&b[i-8]===v&&b[i-16]===v));b.push(v)}}while(!hint(b));return b}
function Dog({i}){let ref=useRef();useEffect(()=>{let c=ref.current.getContext('2d');c.clearRect(0,0,40,40);sprite(c,i,20,20,19)},[i]);return <canvas ref={ref} width="40" height="40"/>}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function App(){const [b,B]=useState(fresh),[sel,S]=useState(-1),[score,P]=useState(0),[level,L]=useState(0),[mode,M]=useState('levels'),[time,T]=useState(90),[status,Z]=useState('ready'),[busy,Q]=useState(false),[flash,F]=useState([]),[msg,G]=useState('Ready to rescue the puppies?'),[best,K]=useState(()=>Number(localStorage.getItem('puppy-match-best')||0));const lock=useRef(false),epoch=useRef(0),deadline=useRef(0),pointer=useRef(null);let target=levels[level][0];useEffect(()=>{if(score>best){K(score);localStorage.setItem('puppy-match-best',String(score))}},[score,best]);useEffect(()=>{if(status!=='playing')return;const id=setInterval(()=>{let left=Math.max(0,Math.ceil((deadline.current-Date.now())/1000));T(left);if(!left&&!lock.current)Z('lost')},100);return()=>clearInterval(id)},[status]);function start(l=0,m=mode){epoch.current++;lock.current=false;Q(false);F([]);B(fresh());S(-1);P(0);L(l);M(m);let t=m==='endless'?60:levels[l][1];T(t);deadline.current=Date.now()+t*1000;Z('playing');G('Match three or more puppies!')}
async function play(i,j){if(lock.current||status!=='playing'||Date.now()>=deadline.current)return;if(Math.abs(i%8-j%8)+Math.abs(Math.floor(i/8)-Math.floor(j/8))!==1)return;lock.current=true;Q(true);S(-1);let e=epoch.current,a=swap(b,i,j),r=runs(a);B(a);await wait(130);if(e!==epoch.current)return;if(!r.length){B(b);G('Try another pair!');lock.current=false;Q(false);return}let points=0,combo=0,bonus=0;while(r.length&&combo<25){combo++;let clear=new Set(r.flatMap(x=>x.cells));for(let run of r){if(run.cells.length>=5){let v=a[run.cells[0]];a.forEach((x,k)=>{if(x===v)clear.add(k)});bonus+=5}else if(run.cells.length===4){let k=run.cells[1];for(let n=0;n<8;n++)clear.add(run.axis?n*8+k%8:Math.floor(k/8)*8+n);bonus+=3}}for(let x of r)for(let y of r)if(x.axis!==y.axis){let k=x.cells.find(v=>y.cells.includes(v));if(k!==undefined){for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){let rr=Math.floor(k/8)+dr,cc=k%8+dc;if(rr>=0&&rr<8&&cc>=0&&cc<8)clear.add(rr*8+cc)}}}points+=clear.size*10*combo;F([...clear]);G('Combo ×'+combo+' · +'+points+' points');await wait(220);if(e!==epoch.current)return;let n=[...a];for(let c=0;c<8;c++){let col=[];for(let row=7;row>=0;row--)if(!clear.has(row*8+c))col.push(a[row*8+c]);while(col.length<8)col.push(rand());for(let row=7;row>=0;row--)n[row*8+c]=col[7-row]}a=n;B(a);F([]);await wait(150);if(e!==epoch.current)return;r=runs(a)}if(r.length||!hint(a)){B(fresh());G('Fresh puppies! Board shuffled.')}if(mode==='endless')bonus+=Math.min(combo,4);deadline.current+=Math.min(bonus,15)*1000;T(Math.max(0,Math.ceil((deadline.current-Date.now())/1000)));P(score+points);if(bonus)G('+'+points+' points · +'+Math.min(bonus,15)+' seconds!');lock.current=false;Q(false);if(mode==='levels'&&score+points>=target)Z('won');else if(Date.now()>=deadline.current)Z('lost')}
function click(i){if(busy||status!=='playing')return;if(sel===i){S(-1);return}if(sel>=0&&Math.abs(sel%8-i%8)+Math.abs(Math.floor(sel/8)-Math.floor(i/8))===1)play(sel,i);else S(i)}
return <main className="shell"><header><div><h1>PUPPY MATCH</h1><small>YY's Adventure · Match, rescue, repeat!</small></div><button onClick={()=>start(level,mode)}>↻ Restart</button></header><nav><button className={mode==='levels'?'active':''} onClick={()=>start(0,'levels')}>Adventure</button><button className={mode==='endless'?'active':''} onClick={()=>start(0,'endless')}>Time attack</button></nav><div className="stats"><div>LEVEL<strong>{mode==='levels'?level+1:'∞'}</strong></div><div>SCORE<strong>{score}</strong></div><div>BEST<strong>{best}</strong></div><div className={time<=10?'urgent':''}>TIME<strong>{time}s</strong></div></div><div className="meter"><i style={{width:Math.min(100,time/(mode==='endless'?60:levels[level][1])*100)+'%'}}/></div><div className="goal">{mode==='levels'?'Goal: '+target+' points':'Keep matching to earn extra time!'}</div><div className="board">{b.map((v,i)=><button key={i} className={'tile t'+v+(sel===i?' selected':'')+(flash.includes(i)?' pop':'')} onPointerDown={e=>{pointer.current={i,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{let p=pointer.current;pointer.current=null;if(!p)return;let dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.max(Math.abs(dx),Math.abs(dy))>18){let j=Math.abs(dx)>Math.abs(dy)?i+Math.sign(dx):i+8*Math.sign(dy);if(j>=0&&j<64)play(i,j)}else click(i)}} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();click(i)}}} aria-label={dogs[v][0]}><Dog i={v}/></button>)}{status!=='playing'&&<div className="overlay"><Dog i={6}/><h2>{status==='ready'?'Ready, puppy?':status==='won'?'Level complete!':'Time is up!'}</h2><p>{status==='ready'?'Match puppies before time runs out.':'Score: '+score}</p><button onClick={()=>start(status==='won'?(level+1)%levels.length:level,mode)}>{status==='ready'?'Start game':status==='won'?'Next level':'Try again'}</button></div>}</div><div className="message" aria-live="polite">{msg}</div><button disabled={busy||status!=='playing'} onClick={()=>{let h=hint(b);if(h){S(h[0]);G('Try swapping the highlighted puppy with '+dogs[b[h[1]]][0]+' nearby.')}}}>Hint</button><footer>3 match = points · 4 match = line blast +3s · 5 match = color blast +5s</footer></main>}
createRoot(document.getElementById('root')).render(<App/>);