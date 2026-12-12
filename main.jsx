import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Coffee, Heart, PawPrint, ShoppingBag, Sparkles, Sun, Moon, Volume2, VolumeX, RotateCcw, Lock, Check, Star, Cookie, Gamepad2, Flower2 } from 'lucide-react'
import './styles.css'

const PUPPIES = [
  { id:'coco', name:'Coco', breed:'Corgi', color:'#d9914f', belly:'#fff0d8', personality:'Cheerful & energetic', favorite:'Cappuccino', treat:'Cookie', unlocked:true, note:'A tiny ray of sunshine with very short legs.' },
  { id:'momo', name:'Momo', breed:'Shiba Inu', color:'#d78b43', belly:'#fff1df', personality:'Calm & mischievous', favorite:'Hot Chocolate', treat:'Biscuit', unlocked:true, note:'Independent at first, but secretly loves cuddles.' },
  { id:'mochi', name:'Mochi', breed:'Poodle', color:'#e9d8b8', belly:'#fff8e9', personality:'Sweet & gentle', favorite:'Strawberry Milk', treat:'Cookie', unlocked:true, note:'A soft little cloud who loves sweet things.' },
  { id:'yy', name:'YY', breed:'Gray Toy Poodle', color:'#92969d', belly:'#e7e8ec', personality:'Affectionate & a little spoiled', favorite:'Strawberry Milk', treat:'Cookie', unlocked:true, note:'A fluffy silver-gray teddy bear. YY loves head pats and will do a happy spin for you.' },
  { id:'sunny', name:'Sunny', breed:'Golden Retriever', color:'#e8bd68', belly:'#fff1d4', personality:'Friendly & playful', favorite:'Latte', treat:'Cookie', unlocked:false, price:75, note:'A big-hearted golden friend who greets everyone.' },
  { id:'bean', name:'Bean', breed:'Dachshund', color:'#8d5b42', belly:'#f3d7b9', personality:'Curious & shy', favorite:'Matcha Latte', treat:'Biscuit', unlocked:false, price:65, note:'Small, curious, and always investigating the snack shelf.' },
  { id:'snow', name:'Snow', breed:'Samoyed', color:'#f4eee4', belly:'#fffdf8', personality:'Gentle & affectionate', favorite:'Hot Chocolate', treat:'Cookie', unlocked:false, price:90, note:'A fluffy winter cloud who makes the café feel extra cozy.' }
]
const DRINKS = ['Latte','Cappuccino','Matcha Latte','Strawberry Milk','Hot Chocolate']
const DECOR = [
  {id:'plant',name:'Little Plant',price:25,emoji:'🪴',desc:'A leafy friend for the window.'},
  {id:'flowers',name:'Flower Vase',price:30,emoji:'🌷',desc:'A little color for the counter.'},
  {id:'lamp',name:'Warm Lamp',price:40,emoji:'🏮',desc:'Soft golden light.'},
  {id:'rug',name:'Paw Rug',price:45,emoji:'🧸',desc:'A soft place to sit.'},
  {id:'bed',name:'Puppy Bed',price:55,emoji:'🛏️',desc:'A cozy nap spot.'},
  {id:'art',name:'Puppy Portrait',price:35,emoji:'🖼️',desc:'A tiny piece of café art.'}
]
const DEFAULT = { coins:60, unlocked:['coco','momo','mochi','yy'], friendship:{coco:0,momo:0,mochi:0,yy:0,sunny:0,bean:0,snow:0}, purchased:[], applied:[], day:1, served:0, petted:0, achievements:[] }

function loadSave(){
  try { return {...DEFAULT, ...JSON.parse(localStorage.getItem('puppy-cafe-save') || '{}')} }
  catch { return DEFAULT }
}
function PuppyArt({ puppy, small=false, mood='happy' }) {
  const p = puppy || PUPPIES[0]
  return <div className={`puppy-art ${small?'small':''} ${mood}`} style={{'--fur':p.color,'--belly':p.belly}}>
    <div className="ear ear-left"/><div className="ear ear-right"/>
    <div className="body"><div className="paw paw-left"/><div className="paw paw-right"/></div>
    <div className="head">
      <div className="fluff fluff-one"/><div className="fluff fluff-two"/><div className="fluff fluff-three"/>
      <div className="eye eye-left"/><div className="eye eye-right"/>
      <div className="cheek cheek-left"/><div className="cheek cheek-right"/>
      <div className="muzzle"/><div className="nose"/><div className="mouth"/>
    </div>
    <div className="tail"/>
    {p.id==='yy' && <span className="yy-sparkle">✦</span>}
  </div>
}
function App(){
  const [save,setSave] = useState(loadSave)
  const [page,setPage] = useState('cafe')
  const [order,setOrder] = useState(null)
  const [selectedDrink,setSelectedDrink] = useState('')
  const [prepared,setPrepared] = useState(false)
  const [notice,setNotice] = useState('Welcome in! The puppies are happy to see you.')
  const [sound,setSound] = useState(false)
  const [night,setNight] = useState(false)
  const [selectedPup,setSelectedPup] = useState('yy')
  const [showSettings,setShowSettings] = useState(false)
  const [customerIndex,setCustomerIndex] = useState(0)
  const [showTreats,setShowTreats] = useState(false)
  const [showDecorShop,setShowDecorShop] = useState(false)
  const [mood,setMood] = useState('happy')

  useEffect(()=>{ localStorage.setItem('puppy-cafe-save',JSON.stringify(save)) },[save])
  const unlocked = PUPPIES.filter(p=>save.unlocked.includes(p.id))
  const currentPup = PUPPIES.find(p=>p.id===selectedPup) || PUPPIES[3]
  const customer = order ? PUPPIES.find(p=>p.id===order.puppy) : PUPPIES[(customerIndex % unlocked.length)] || PUPPIES[0]
  const update = (fn)=>setSave(s=>fn({...s}))
  const addFriendship = (id,amount=1)=>update(s=>({...s,friendship:{...s.friendship,[id]:Math.min(100,(s.friendship[id]||0)+amount)}}))
  const announce = (msg)=>{setNotice(msg); window.clearTimeout(window.__noticeTimer); window.__noticeTimer=window.setTimeout(()=>setNotice('Take your time. Enjoy your coffee. ☕'),2800)}
  const beginOrder = ()=>{
    const pup=unlocked[customerIndex%unlocked.length]
    const drink=pup.favorite
    setOrder({puppy:pup.id,drink})
    setSelectedDrink('')
    setPrepared(false)
    setSelectedPup(pup.id)
    announce(`${pup.name} would love a ${drink.toLowerCase()}!`)
  }
  const prepare = ()=>{
    if(!selectedDrink){announce('Choose a drink first!');return}
    setPrepared(true); announce(`A lovely ${selectedDrink} is ready!`)
  }
  const serve = ()=>{
    if(!order || !prepared) return
    const correct=selectedDrink===order.drink
    const reward=correct?18:8
    update(s=>({...s,coins:s.coins+reward,served:s.served+1,friendship:{...s.friendship,[order.puppy]:Math.min(100,(s.friendship[order.puppy]||0)+(correct?12:5))}}))
    announce(correct?`Perfect! ${customer.name} is so happy. +${reward} coins!`:`Thanks for the drink! +${reward} coins.`)
    setOrder(null);setPrepared(false);setSelectedDrink('');setCustomerIndex(i=>i+1)
  }
  const interact=(type)=>{
    const messages={pet:`${currentPup.name} closes their eyes and wags their tail. So sweet! ♡`,play:`${currentPup.name} zooms after the little ball!`,treat:`${currentPup.name} happily munches a treat!`}
    addFriendship(currentPup.id,type==='pet'?4:3)
    update(s=>({...s,coins:s.coins+(type==='pet'?1:0),petted:s.petted+(type==='pet'?1:0)}))
    setMood(type==='play'?'excited':'happy'); announce(messages[type])
  }
  const unlock=(p)=>{
    if(save.unlocked.includes(p.id))return
    if(save.coins<p.price){announce(`You need ${p.price-save.coins} more coins to welcome ${p.name}.`);return}
    update(s=>({...s,coins:s.coins-p.price,unlocked:[...s.unlocked,p.id]}))
    announce(`${p.name} has joined your café! Welcome! 🐾`)
  }
  const buyDecor=(d)=>{
    if(save.purchased.includes(d.id)){announce('You already own this decoration!');return}
    if(save.coins<d.price){announce('Not quite enough coins yet. Keep serving those puppy customers!');return}
    update(s=>({...s,coins:s.coins-d.price,purchased:[...s.purchased,d.id],applied:[...s.applied,d.id]}))
    announce(`${d.name} added to your café!`)
  }
  const applyDecor=(id)=>{
    update(s=>({...s,applied:s.applied.includes(id)?s.applied.filter(x=>x!==id):[...s.applied,id]}))
  }
  const reset=()=>{if(window.confirm('Reset all Puppy Café progress?')){setSave(DEFAULT);setOrder(null);announce('A fresh new day at Puppy Café!')}}
  const achievements=[
    {id:'first',name:'First Cup of Coffee',desc:'Serve your first puppy.',ok:save.served>=1},
    {id:'pet5',name:'Puppy Love',desc:'Pet puppies five times.',ok:save.petted>=5},
    {id:'friends',name:'Making Friends',desc:'Reach 25 friendship with any puppy.',ok:Object.values(save.friendship).some(v=>v>=25)},
    {id:'yy',name:'YY’s Best Friend',desc:'Reach 30 friendship with YY.',ok:(save.friendship.yy||0)>=30}
  ]
  useEffect(()=>{
    const newly=achievements.filter(a=>a.ok&&!save.achievements.includes(a.id))
    if(newly.length){setSave(s=>({...s,achievements:[...s.achievements,...newly.map(a=>a.id)]}));setNotice(`Achievement unlocked: ${newly[0].name}! ✨`)}
  },[save.served,save.petted,save.friendship])
  return <div className={`app ${night?'night':''}`}>
    <header className="topbar">
      <button className="brand" onClick={()=>setPage('cafe')}><span className="brand-icon">🐾</span><span>PUPPY <b>CAFÉ</b><small>COFFEE, PUPPIES & HAPPINESS</small></span></button>
      <nav>
        <button className={page==='cafe'?'active':''} onClick={()=>setPage('cafe')}><Coffee size={16}/> Café</button>
        <button className={page==='collection'?'active':''} onClick={()=>setPage('collection')}><PawPrint size={16}/> Puppies</button>
        <button className={page==='decorate'?'active':''} onClick={()=>setPage('decorate')}><Flower2 size={16}/> Decorate</button>
        <button className={page==='achievements'?'active':''} onClick={()=>setPage('achievements')}><Star size={16}/> Memories</button>
      </nav>
      <div className="wallet"><span>🪙</span><b>{save.coins}</b><span className="coin-label">COINS</span></div>
      <button className="icon-btn" aria-label="Settings" onClick={()=>setShowSettings(v=>!v)}>⚙</button>
    </header>
    {showSettings&&<div className="settings pop-panel"><h3>Little Settings</h3><button onClick={()=>setSound(v=>!v)}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>} Sound {sound?'On':'Off'}</button><button onClick={()=>setNight(v=>!v)}>{night?<Sun size={17}/>:<Moon size={17}/>} {night?'Day':'Night'} mode</button><button onClick={reset}><RotateCcw size={17}/> Reset progress</button><p>Your progress is saved automatically on this device.</p></div>}
    <main>
      <section className="welcome-row"><div><p className="eyebrow">DAY {save.day} · A LITTLE MOMENT OF JOY</p><h1>{page==='cafe'?'A cozy day at the café':page==='collection'?'Your puppy friends':page==='decorate'?'Make it feel like home':'Little happy moments'}</h1><p className="subheading">{page==='cafe'?'The coffee is warm and the puppies are waiting.':page==='collection'?'Every puppy has a story. Get to know them all.':page==='decorate'?'Add little touches to make your café special.':'Celebrate the lovely things you have done.'}</p></div><div className="welcome-stats"><div><strong>{save.unlocked.length}/7</strong><span>PUPPY FRIENDS</span></div><div><strong>{save.served}</strong><span>DRINKS SERVED</span></div></div></section>
      {page==='cafe'&&<div className="game-layout">
        <section className="cafe-scene">
          <div className="scene-sun">☀</div><div className="window"><div className="window-sky"><span>☁</span><span>☁</span></div><div className="window-sill"/></div>
          <div className="scene-sign">✿ puppy café ✿</div>
          <div className="shelf"><span>☕</span><span>🪴</span><span>🍪</span></div>
          <div className="counter"><div className="coffee-machine"><div className="machine-top"/><div className="machine-screen">♡</div><div className="machine-cup">☕</div></div><div className="counter-jar">🍪</div><div className="counter-flower">🌼</div></div>
          <div className="table table-one"><div className="tabletop"/><div className="table-leg"/></div>
          <div className="table table-two"><div className="tabletop"/><div className="table-leg"/></div>
          <div className="plant plant-left">🪴</div><div className="plant plant-right">🌿</div>
          {save.applied.includes('flowers')&&<div className="added-decor decor-flowers">🌷</div>}
          {save.applied.includes('lamp')&&<div className="added-decor decor-lamp">🏮</div>}
          {save.applied.includes('rug')&&<div className="added-decor decor-rug">🧸</div>}
          {save.applied.includes('bed')&&<div className="added-decor decor-bed">🛏️</div>}
          {save.applied.includes('art')&&<div className="added-decor decor-art">🖼️</div>}
          {save.applied.includes('plant')&&<div className="added-decor decor-plant">🪴</div>}
          <div className="floor-line"/>
          <div className="visitor-area">
            <div className="customer-wrap" onClick={()=>{setSelectedPup(customer.id);interact('pet')}} title="Click to pet">
              <PuppyArt puppy={customer} mood={mood}/>
              <span className="customer-name">{customer.name}</span>
              {order&&<span className="order-bubble">💭 {order.drink}</span>}
              {!order&&<span className="hello-bubble">Hi, friend!</span>}
            </div>
            <div className="visitor-hint">CLICK A PUPPY TO GIVE A HEAD PAT</div>
          </div>
          <div className="scene-bottom"><span>♡ A place to slow down ♡</span><span>OPEN DAILY · 8AM–LATE</span></div>
        </section>
        <aside className="side-panel">
          <div className="panel-heading"><div><p className="eyebrow">TODAY'S LITTLE JOY</p><h2>Meet a puppy</h2></div><span className="paw-stamp">🐾</span></div>
          <div className="featured-puppy"><PuppyArt puppy={currentPup}/><div><b>{currentPup.name}</b><span>{currentPup.breed}</span><small>{currentPup.personality}</small></div></div>
          <div className="friendship"><div className="row-between"><span>Friendship</span><b>{save.friendship[currentPup.id]||0}%</b></div><div className="progress"><i style={{width:`${save.friendship[currentPup.id]||0}%`}}/></div></div>
          <div className="interaction-buttons"><button onClick={()=>interact('pet')}><Heart size={16}/> Pet</button><button onClick={()=>setShowTreats(v=>!v)}><Cookie size={16}/> Treat</button><button onClick={()=>interact('play')}><Gamepad2 size={16}/> Play</button></div>
          {showTreats&&<div className="treat-options"><button onClick={()=>{interact('treat');setShowTreats(false)}}>🍪 Cookie</button><button onClick={()=>{interact('treat');setShowTreats(false)}}>🦴 Biscuit</button></div>}
          <div className="panel-divider"/>
          <div className="order-title"><div><p className="eyebrow">CAFÉ COUNTER</p><h2>Make a little drink</h2></div><span>☕</span></div>
          {!order?<><p className="muted">A puppy customer is ready for a treat. Welcome them in!</p><button className="primary full" onClick={beginOrder}>Welcome a puppy <span>→</span></button></>:<>
            <div className="order-card"><span className="order-icon">🐶</span><div><b>{customer.name}'s order</b><small>Would love a <strong>{order.drink}</strong></small></div><span className="order-heart">♡</span></div>
            <p className="tiny-label">CHOOSE A DRINK</p><div className="drink-grid">{DRINKS.map(d=><button key={d} className={selectedDrink===d?'chosen':''} onClick={()=>{setSelectedDrink(d);setPrepared(false)}}>{d==='Latte'?'☕':d==='Cappuccino'?'🥛':d==='Matcha Latte'?'🍵':d==='Strawberry Milk'?'🍓':'🍫'}<span>{d}</span></button>)}</div>
            <button className="secondary full" onClick={prepare} disabled={!selectedDrink||prepared}>{prepared?'✓ Drink is ready':'Prepare drink'}</button>
            <button className="primary full serve-btn" onClick={serve} disabled={!prepared}>Serve {customer.name} · +{selectedDrink===order.drink?18:8} coins</button>
          </>}
          <div className="kind-note">“{currentPup.id==='yy'?'YY is happy just to spend time with you.':'You make this little café a happier place.'}”</div>
        </aside>
      </div>}
      {page==='collection'&&<section className="content-card"><div className="section-title"><div><p className="eyebrow">THE PUPPY CLUB</p><h2>Meet all your little friends</h2></div><span className="collection-count">{save.unlocked.length} / 7 unlocked</span></div><div className="puppy-grid">{PUPPIES.map(p=>{const isOpen=save.unlocked.includes(p.id);return <article className={`puppy-card ${!isOpen?'locked':''}`} key={p.id}><div className="puppy-card-art">{isOpen?<PuppyArt puppy={p}/>:<div className="silhouette"><PawPrint size={48}/><Lock size={18}/></div>}</div><div className="puppy-card-info"><div className="row-between"><h3>{isOpen?p.name:'???'}</h3>{isOpen?<span className="tiny-heart">♡</span>:<span className="lock-label"><Lock size={12}/> LOCKED</span>}</div><p>{isOpen?p.breed:'A new friend awaits'}</p>{isOpen?<><small>{p.personality}</small><div className="mini-progress"><i style={{width:`${save.friendship[p.id]||0}%`}}/></div><small className="favorite">♡ Loves {p.favorite}</small></>:<button className="unlock-btn" onClick={()=>unlock(p)}>Unlock · {p.price} 🪙</button>}</div></article>})}</div></section>}
      {page==='decorate'&&<section className="content-card"><div className="section-title"><div><p className="eyebrow">A LITTLE MAKEOVER</p><h2>Decorate your café</h2></div><button className="secondary" onClick={()=>setShowDecorShop(v=>!v)}><ShoppingBag size={16}/> {showDecorShop?'My decorations':'Decoration shop'}</button></div><p className="muted">Choose a little something to make your café feel more like home.</p><div className="decor-grid">{DECOR.filter(d=>showDecorShop||save.purchased.includes(d.id)).map(d=>{const owned=save.purchased.includes(d.id);const active=save.applied.includes(d.id);return <article className="decor-card" key={d.id}><div className="decor-emoji">{d.emoji}</div><h3>{d.name}</h3><p>{d.desc}</p>{owned?<button className={active?'secondary':'primary'} onClick={()=>applyDecor(d.id)}>{active?'✓ In café':'Add to café'}</button>:<button className="unlock-btn" onClick={()=>buyDecor(d)}>Buy · {d.price} 🪙</button>}</article>})}{!showDecorShop&&!save.purchased.length&&<div className="empty-state"><span>🪴</span><b>Your café is waiting for a little magic.</b><button className="primary" onClick={()=>setShowDecorShop(true)}>Visit decoration shop</button></div>}</div></section>}
      {page==='achievements'&&<section className="content-card"><div className="section-title"><div><p className="eyebrow">SWEET LITTLE MILESTONES</p><h2>Your happy memories</h2></div><span className="collection-count">{achievements.filter(a=>a.ok).length} / {achievements.length} earned</span></div><div className="achievement-list">{achievements.map(a=><div className={`achievement ${a.ok?'earned':''}`} key={a.id}><span>{a.ok?'🏅':'🔒'}</span><div><b>{a.name}</b><small>{a.desc}</small></div>{a.ok&&<Check size={18}/>}</div>)}</div></section>}
      <section className="bottom-note"><span>☁</span><div><b>A gentle reminder</b><p>You don't have to rush. The puppies will be here whenever you need a little break.</p></div><span>♡</span></section>
    </main>
    <footer><span>🐾 PUPPY CAFÉ</span><span>Made with a little love · Take a paws</span><span>DAY {save.day}</span></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
