"use client";
import {useEffect, useMemo, useState} from "react";

const STORAGE_KEY = "betterStartInterviewV1";
const chapters = [
  {id:"hello", eyebrow:"First, the easy part", title:"What should we call your edition?", note:"This is yours—not a personality test and definitely not homework."},
  {id:"spark", eyebrow:"Chapter 1 · Your spark", title:"What reliably makes your day better?", note:"Choose as many as feel true. We’ll find the interesting neighborhoods around them."},
  {id:"specifics", eyebrow:"Chapter 2 · Name names", title:"Give us a few things you really love.", note:"Specific beats impressive. A weird little museum is as useful as a famous band."},
  {id:"local", eyebrow:"Chapter 3 · Your orbit", title:"Where does “nearby” begin?", note:"This helps us make most restaurant, event and day-trip discoveries genuinely useful."},
  {id:"texture", eyebrow:"Chapter 4 · Set the table", title:"How should your edition feel?", note:"Same ingredients, very different coffee table."},
  {id:"surprise", eyebrow:"Chapter 5 · A little left turn", title:"How adventurous should we be?", note:"A good surprise feels adjacent to you—not random for random’s sake."},
  {id:"sound", eyebrow:"Chapter 6 · If the page had a soundtrack", title:"What belongs in Better Start Radio?", note:"The radio is coming later. Your answers will help us make it feel personal from day one."},
  {id:"never", eyebrow:"Chapter 7 · Protect the morning", title:"What should never cross this threshold?", note:"These are hard boundaries, not mere ranking preferences."},
  {id:"shelves", eyebrow:"Chapter 8 · Bring your shelves", title:"Where do you already save good things?", note:"All optional. Public links are enough for this prototype; nothing is connected or posted."},
  {id:"finish", eyebrow:"Your portrait is ready", title:"This sounds like a very good morning.", note:"Review the profile below, then open a small preview of the edition it could create."}
];
const sparkOptions = ["Music","Art + design","Science + space","Photography","Books + ideas","Film","Food","Travel","Nature + outdoors","Animals","Sports","Human ingenuity","Local discoveries","Comedy","Architecture","Making things"];
const boundaries = ["Politics","Rage bait","Violence","Gore","Tragedy","Celebrity feuds","Culture wars","Religious content","Conspiracy theories","Gambling","Combat sports","Health misinformation","Apple competitors","Spoilers"];
const initial = {name:"", edition:"", sparks:[], favorites:{music:"",film:"",books:"",food:"",wildcard:""}, zip:"", places:"", radius:100, wildness:72, visual:80, depth:55, surprise:35, mood:"Bright and curious", radio:["Ambient"], vocals:"Mostly instrumental", pulse:"A gentle pulse", daypart:true, never:["Politics","Rage bait","Violence","Tragedy","Culture wars","Conspiracy theories","Health misinformation"], customNever:"", links:{youtube:"",bandcamp:"",instagram:"",other:""}};
const previewSeeds = [
  ["MUSIC","A record you didn’t know you were waiting for","An artist just outside your usual orbit"],
  ["NEARBY","A tiny place worth leaving the house for","A useful discovery within driving distance"],
  ["SCIENCE + WONDER","Someone made a beautiful thing work","Curiosity, without the doom spiral"],
  ["VISUAL PAUSE","Look at this for a minute","Photography, art, nature or excellent design"],
  ["JOY BREAK","Tap here and make a little sound","No score. No streak. Just a nice moment."],
  ["THE WILD CARD","You didn’t ask for this—but…","A carefully chosen left turn"]
];

function ToggleCards({items, selected, onChange, compact=false}) {
  return <div className={`choiceGrid ${compact ? "compact" : ""}`}>{items.map((item,index) => <button type="button" key={item} className={selected.includes(item) ? "selected" : ""} onClick={() => onChange(selected.includes(item) ? selected.filter(value => value !== item) : [...selected,item])}><span>{String(index+1).padStart(2,"0")}</span>{item}<i>{selected.includes(item) ? "✓" : "+"}</i></button>)}</div>;
}
function Slider({label,value,onChange,left,right}) {
  return <label className="slider"><span><b>{label}</b><em>{value}%</em></span><input type="range" min="0" max="100" value={value} onChange={event => onChange(Number(event.target.value))}/><small><i>{left}</i><i>{right}</i></small></label>;
}
function Field({label,placeholder,value,onChange,wide=false}) {
  return <label className={`field ${wide ? "wide" : ""}`}><span>{label}</span><input value={value} placeholder={placeholder} onChange={event => onChange(event.target.value)}/></label>;
}
const words = value => value.split(/,|\n/).map(item => item.trim()).filter(Boolean);

export default function Interview() {
  const [step,setStep] = useState(0), [answers,setAnswers] = useState(initial), [loaded,setLoaded] = useState(false), [preview,setPreview] = useState(false);
  useEffect(() => { try { const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null"); if(saved?.answers){setAnswers({...initial,...saved.answers,favorites:{...initial.favorites,...saved.answers.favorites},links:{...initial.links,...saved.answers.links}});setStep(Math.min(saved.step||0,chapters.length-1));} } catch {} setLoaded(true); },[]);
  useEffect(() => { if(loaded) localStorage.setItem(STORAGE_KEY,JSON.stringify({answers,step,updatedAt:new Date().toISOString()})); },[answers,step,loaded]);
  const update = (key,value) => setAnswers(current => ({...current,[key]:value}));
  const nested = (group,key,value) => setAnswers(current => ({...current,[group]:{...current[group],[key]:value}}));
  const chapter=chapters[step], progress=Math.round(step/(chapters.length-1)*100);
  const profile = useMemo(() => {
    const named=[...words(answers.favorites.music),...words(answers.favorites.film),...words(answers.favorites.books),...words(answers.favorites.food),...words(answers.favorites.wildcard)];
    return {title:answers.edition.trim() || (answers.name.trim() ? `${answers.name.trim()}’s Edition` : "My Edition"), interests:answers.sparks.slice(0,7), named:named.slice(0,7), places:words(answers.places).slice(0,4), mood:answers.mood, wildness:answers.wildness, surprise:answers.surprise, radio:answers.radio, boundaries:[...answers.never,...words(answers.customNever)].slice(0,9)};
  },[answers]);
  const canNext = step!==0 || !!answers.name.trim();
  const reset = () => {if(confirm("Erase this interview and begin again?")){localStorage.removeItem(STORAGE_KEY);setAnswers(initial);setStep(0);setPreview(false);}};
  const exportProfile = () => {const blob=new Blob([JSON.stringify({...answers,profile},null,2)],{type:"application/json"}),link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download="my-better-start-profile.json";link.click();URL.revokeObjectURL(link.href);};
  return <main className={`interview wild-${answers.wildness>66?"high":answers.wildness>32?"mid":"low"}`}>
    <header><a className="brand" href="#" onClick={event=>{event.preventDefault();setStep(0)}}>Better Start</a><div className="headerMeta"><span>The Interview</span><button onClick={reset}>Start over</button></div></header>
    <div className="progress" aria-label={`${progress}% complete`}><i style={{width:`${progress}%`}}/><span>{progress}%</span></div>
    <section className="stage">
      <aside className="portrait">
        <div className="portraitTop"><span>Your Better Start is becoming…</span><b>{String(step+1).padStart(2,"0")}/{chapters.length}</b></div>
        <h2>{profile.title}</h2>
        <p className="portraitMood">{profile.mood} · {answers.visual}% visual · {answers.surprise}% unexpected</p>
        <div className="cloud">{profile.interests.length ? profile.interests.map((item,index)=><span key={item} className={`word-${index%4}`}>{item}</span>) : <em>Your interests will gather here.</em>}</div>
        {!!profile.named.length && <div className="named"><b>On the table</b><p>{profile.named.join(" · ")}</p></div>}
        {!!profile.places.length && <div className="named"><b>Close to home</b><p>{profile.places.join(" · ")}</p></div>}
        <div className="portraitBars"><i style={{width:`${Math.max(12,answers.wildness)}%`}}/><i style={{width:`${Math.max(12,answers.visual)}%`}}/><i style={{width:`${Math.max(12,answers.surprise)}%`}}/></div>
      </aside>
      <article className="questionPanel">
        <div className="chapterHead"><span>{chapter.eyebrow}</span><h1>{chapter.title}</h1><p>{chapter.note}</p></div>
        <div className="questionBody">
          {step===0 && <div className="opening"><Field label="Your first name" placeholder="Laura" value={answers.name} onChange={value=>update("name",value)}/><Field label="Name your edition (optional)" placeholder="Laura’s Edition" value={answers.edition} onChange={value=>update("edition",value)}/><blockquote>“We’re not asking which newspaper you read. We’re asking what you’d be delighted to find spread across the coffee-shop table.”</blockquote></div>}
          {step===1 && <ToggleCards items={sparkOptions} selected={answers.sparks} onChange={value=>update("sparks",value)}/>} 
          {step===2 && <div className="fieldGrid"><Field label="Five favorite bands or musicians" placeholder="Bill Frisell, Joni Mitchell, Khruangbin…" value={answers.favorites.music} onChange={value=>nested("favorites","music",value)}/><Field label="Movies—including a wonderfully bad one" placeholder="Local Hero, Jaws, Road House…" value={answers.favorites.film} onChange={value=>nested("favorites","film",value)}/><Field label="Writers, books, magazines or blogs" placeholder="Ursula Le Guin, Apartamento…" value={answers.favorites.books} onChange={value=>nested("favorites","books",value)}/><Field label="Food places you’d defend passionately" placeholder="A diner, a bakery, a perfect taco…" value={answers.favorites.food} onChange={value=>nested("favorites","food",value)}/><Field wide label="Three glorious rabbit holes" placeholder="Vintage synthesizers, brutalist libraries, minor-league ballparks…" value={answers.favorites.wildcard} onChange={value=>nested("favorites","wildcard",value)}/></div>}
          {step===3 && <div className="localBody"><div className="fieldGrid"><Field label="Home ZIP or postal code" placeholder="06840" value={answers.zip} onChange={value=>update("zip",value)}/><Field label="Places you actually go" placeholder="New Canaan, New York City, Berkshires…" value={answers.places} onChange={value=>update("places",value)}/></div><Slider label="Useful discovery radius" value={answers.radius} onChange={value=>update("radius",value)} left="Very local" right="A worthy day trip"/><p className="ruleCard"><b>The 80/20 promise</b>Most recommendations will be useful near home. A few can send you dreaming about doughnuts in Paris.</p></div>}
          {step===4 && <div className="sliderStack"><Slider label="Layout energy" value={answers.wildness} onChange={value=>update("wildness",value)} left="Orderly magazine" right="Joyful Tetris wall"/><Slider label="Visual appetite" value={answers.visual} onChange={value=>update("visual",value)} left="More reading" right="More imagery"/><Slider label="Story depth" value={answers.depth} onChange={value=>update("depth",value)} left="Quick delights" right="Long reads"/><div className="moodRow">{["Calm and restorative","Bright and curious","Playful and weird","Cultured and cozy"].map(item=><button className={answers.mood===item?"selected":""} onClick={()=>update("mood",item)} key={item}>{item}</button>)}</div></div>}
          {step===5 && <div className="surpriseBody"><Slider label="Serendipity" value={answers.surprise} onChange={value=>update("surprise",value)} left="I know what I like" right="Delightfully unexpected"/><div className="surpriseExample"><span>At {answers.surprise}% we might add:</span><h3>{answers.surprise<25?"A new release from an artist you already love.":answers.surprise<55?"A photo essay about Japan’s tiny neighborhood cinemas.":"The surprisingly beautiful mathematics of soap bubbles."}</h3><p>Close enough to make sense. Far enough to open a door.</p></div></div>}
          {step===6 && <div><ToggleCards compact items={["Ambient","Quiet piano","Nature sounds","Soft jazz","Gentle electronic","Acoustic","Silence is lovely"]} selected={answers.radio} onChange={value=>update("radio",value)}/><div className="moodRow radioRow">{["Instrumental only","Mostly instrumental","A few vocals","Vocals welcome"].map(item=><button className={answers.vocals===item?"selected":""} onClick={()=>update("vocals",item)} key={item}>{item}</button>)}</div><div className="moodRow radioRow">{["Beatless","A gentle pulse","Some rhythm","Surprise me"].map(item=><button className={answers.pulse===item?"selected":""} onClick={()=>update("pulse",item)} key={item}>{item}</button>)}</div><label className="check"><input type="checkbox" checked={answers.daypart} onChange={event=>update("daypart",event.target.checked)}/> Let the sound change gently with the time of day.</label></div>}
          {step===7 && <div><ToggleCards compact items={boundaries} selected={answers.never} onChange={value=>update("never",value)}/><Field wide label="Anything else that ruins the mood?" placeholder="People, products, topics, teams, or phrases you never want to see…" value={answers.customNever} onChange={value=>update("customNever",value)}/></div>}
          {step===8 && <div className="fieldGrid links"><Field label="YouTube playlists or channel" placeholder="youtube.com/@you/playlists" value={answers.links.youtube} onChange={value=>nested("links","youtube",value)}/><Field label="Bandcamp profile or favorite labels" placeholder="bandcamp.com/you" value={answers.links.bandcamp} onChange={value=>nested("links","bandcamp",value)}/><Field label="Instagram inspiration account" placeholder="instagram.com/you" value={answers.links.instagram} onChange={value=>nested("links","instagram",value)}/><Field label="Any other public shelf" placeholder="Letterboxd, Goodreads, Substack…" value={answers.links.other} onChange={value=>nested("links","other",value)}/><p className="privacy wide"><b>For now:</b> these are saved only in this browser. Better Start does not log in, scrape private feeds, follow anyone, or post anything.</p></div>}
          {step===9 && <div className="finish"><div className="profileCard"><span>BETTER START PORTRAIT No. 001</span><h3>{profile.title}</h3><p>A <b>{profile.mood.toLowerCase()}</b> edition built around <b>{profile.interests.join(", ")||"open curiosity"}</b>{profile.places.length?`, with an eye on ${profile.places.join(" and ")}`:""}. Mostly familiar, {profile.surprise}% sideways, and protected from {profile.boundaries.slice(0,4).join(", ").toLowerCase()}.</p><div>{profile.radio.map(item=><i key={item}>♫ {item}</i>)}</div></div><div className="finishActions"><button className="primary" onClick={()=>setPreview(true)}>Open my sample edition →</button><button onClick={exportProfile}>Download my profile</button></div></div>}
        </div>
        <nav><button disabled={step===0} onClick={()=>setStep(value=>Math.max(0,value-1))}>← Back</button>{step<chapters.length-1?<button className="next" disabled={!canNext} onClick={()=>setStep(value=>value+1)}>Keep going <span>→</span></button>:<button onClick={()=>setStep(0)}>Edit answers</button>}</nav>
      </article>
    </section>
    <footer><span>No outrage before breakfast.</span><span>Prototype 01 · Saved privately in this browser</span></footer>
    {preview && <div className="preview" role="dialog" aria-modal="true"><div className="previewMast"><span>Better Start Reader</span><button onClick={()=>setPreview(false)}>Close preview ×</button></div><div className="previewHello"><span>Good morning, {answers.name||"friend"}.</span><h2>{profile.title}</h2><p>{profile.mood}. Plenty to look at. Nothing designed to ruin your day.</p></div><div className="previewGrid">{previewSeeds.map((item,index)=><article key={item[0]} className={`preview-${index}`}><span>{item[0]}</span><h3>{index===0&&profile.named[0]?`${profile.named[0]}, and somewhere interesting to go next`:index===1&&profile.places[0]?`Something lovely near ${profile.places[0]}`:item[1]}</h3><p>{item[2]}</p></article>)}</div><button className="previewDone" onClick={()=>setPreview(false)}>Back to my portrait</button></div>}
  </main>;
}
