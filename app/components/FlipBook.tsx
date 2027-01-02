'use client';
import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import HTMLFlipBook from 'react-pageflip';
import Link from 'next/link';
import {Book,books,asset} from '../lib/books';
import {HeartIcon,SpeakerIcon,PauseIcon,SpreadIcon,PictureIcon,BackIcon,HomeIcon,SparkleIcon} from './Icons';

const Page=React.forwardRef<HTMLDivElement,{children:React.ReactNode}>(({children},ref)=>
  <div className="page" ref={ref}><div className="page-content">{children}</div></div>);
Page.displayName='Page';


// Long page text: split into breathing paragraphs (existing line breaks first,
// otherwise ~2 sentences per paragraph) so long copy never reads as one block.
function paragraphs(text:string):string[]{
  const lines=text.split(/\n+/).map(l=>l.trim()).filter(Boolean);
  if(lines.length>1)return lines;
  const sentences=(text.match(/[^.!?…]+[.!?…]+["”']?\s*/g)||[text]).map(x=>x.trim()).filter(Boolean);
  if(sentences.length<=2)return [text.trim()];
  const out:string[]=[];
  for(let i=0;i<sentences.length;i+=2)out.push(sentences.slice(i,i+2).join(' '));
  return out;
}
type Tier='short'|'medium'|'long';
const tierOf=(text:string):Tier=>text.length>260?'long':text.length>130?'medium':'short';

export default function FlipBook({book}:{book:Book}){
  const ref=useRef<any>(null);
  const boxRef=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState({w:340,h:425});
  useEffect(()=>{const el=boxRef.current;if(!el)return;const fit=()=>{const r=el.getBoundingClientRect();const ar=r.width>700?0.85:0.64;const w=Math.max(280,Math.min(r.width,880));const h=Math.max(340,Math.min(r.height,w/ar));setSize({w:Math.round(Math.min(w,h*ar)),h:Math.round(h)});};fit();const ro=new ResizeObserver(fit);ro.observe(el);return()=>ro.disconnect();},[]);
  const [mode,setMode]=useState<'full-spread'|'text-and-image'>('full-spread');
  const [page,setPage]=useState(0);
  const [fav,setFav]=useState(false);
  const [speaking,setSpeaking]=useState(false);
  useEffect(()=>{try{
    const m=localStorage.getItem(`book-layout-${book.id}`); if(m==='text-and-image'||m==='full-spread')setMode(m);
    setFav((JSON.parse(localStorage.getItem('favorites')||'[]') as string[]).includes(book.id));
  }catch{}},[book.id]);
  const audioRef=useRef<HTMLAudioElement|null>(null);
  const stopSpeak=useCallback(()=>{try{audioRef.current?.pause();audioRef.current=null;}catch{} try{speechSynthesis.cancel()}catch{} setSpeaking(false);},[]);
  useEffect(()=>()=>{try{audioRef.current?.pause()}catch{} try{speechSynthesis.cancel()}catch{}},[]);

  // info + cover + story pages + The End recommendation page
  const total=mode==='full-spread'?book.pages.length+3:book.pages.length*2+3;
  const onFlip=useCallback((e:{data:number})=>{
    stopSpeak();
    setPage(e.data);
    try{const a=new Audio(asset('sound/page-flip.mp3'));a.volume=.4;a.play().catch(()=>{})}catch{}
    try{const p=JSON.parse(localStorage.getItem('readingProgress')||'{}');
      p[book.id]=Math.min(100,Math.round(e.data/Math.max(1,total-1)*100));
      localStorage.setItem('readingProgress',JSON.stringify(p));}catch{}
  },[book.id,total,stopSpeak]);

  const flip=(dir:1|-1)=>{try{const pf=ref.current?.pageFlip();if(!pf)return;
    const cur=pf.getCurrentPageIndex();const step=mode==='text-and-image'?2:1;
    pf.flip(Math.max(0,Math.min(total-1,cur+dir*step)));}catch{}};
  const toggleMode=()=>{const m=mode==='full-spread'?'text-and-image':'full-spread';setMode(m);setPage(0);
    try{localStorage.setItem(`book-layout-${book.id}`,m)}catch{}};
  const toggleFav=()=>{try{let f=JSON.parse(localStorage.getItem('favorites')||'[]') as string[];
    f=fav?f.filter(x=>x!==book.id):[...f,book.id];localStorage.setItem('favorites',JSON.stringify(f));setFav(!fav);}catch{}};
  const toggleSpeak=()=>{
    if(speaking){stopSpeak();return;}
    const rawIdx=mode==='full-spread'?page-2:Math.floor((page-2)/2);
    const idx=Math.max(0,Math.min(book.storyPages.length-1,rawIdx));
    const text=book.storyPages[idx]||book.description;
    const fallback=()=>{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.92;
      u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);
      speechSynthesis.cancel();speechSynthesis.speak(u);setSpeaking(true);};
    try{
      const a=new Audio(asset(`audio/${book.id}/${idx+1}.mp3`));
      audioRef.current=a;
      a.onended=()=>setSpeaking(false);
      a.onerror=()=>{audioRef.current=null;fallback();};
      setSpeaking(true);
      a.play().catch(()=>{audioRef.current=null;fallback();});
    }catch{fallback();}
  };

  const pages=useMemo(()=>{
    const out:React.ReactNode[]=[];
    out.push(<Page key="info"><div className="info-page"><h1>{book.title}</h1>
      <p className="subtitle">{book.description}</p><div className="divider"/>
      <p className="age-range">Perfect for ages {book.ageRange}</p>
      <p className="subtitle">{book.author}</p></div></Page>);
    out.push(<Page key="cover"><div className="h-full flex items-center justify-center bg-[#fdfaf7]">
      <img src={asset(book.coverImage)} alt={`${book.title} cover`} className="h-full w-full object-contain p-2"/></div></Page>);
    book.pages.forEach((src,i)=>{
      const text=book.storyPages[i]||'';
      const pos=book.textPositions[String(i+1)]||{x:0,y:0};
      if(mode==='text-and-image'){
        const tier=tierOf(text);
        out.push(<Page key={`t${i}`}><div className="text-page" style={{justifyContent:tier==='long'?'flex-start':'center',overflowY:'auto'}}><div className="story-text" style={{maxWidth:'34em',textAlign:tier==='short'?'center':'left',letterSpacing:'0.01em'}}>
          {paragraphs(text).map((l,j)=><p key={j} style={{marginBottom:'0.85em',lineHeight:tier==='short'?1.65:1.8,fontSize:tier==='long'?'clamp(18px,4.8vw,24px)':tier==='medium'?'clamp(19px,5.1vw,26px)':'clamp(20px,5.4vw,28px)'}}>{l}</p>)}</div></div></Page>);
        out.push(<Page key={`i${i}`}><div className="h-full flex items-center justify-center bg-white">
          <img src={asset(src)} alt={`Page ${i+1}`} loading="lazy" className="h-full w-full" style={{objectFit:'cover',objectPosition:'center 30%'}}/></div></Page>);
      }else{
        const tier=tierOf(text);
        out.push(<Page key={`p${i}`}><div className="relative h-full bg-[#fdfaf7] overflow-hidden flex flex-col">
          <div className="min-h-0" style={{flex:tier==='long'?1.5:tier==='medium'?1.9:2.3}}><img src={asset(src)} alt={`Page ${i+1}`} loading="lazy" className="h-full w-full" style={{objectFit:'cover',objectPosition:'center 30%'}}/></div>
          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 sm:px-6 flex justify-center" style={{alignItems:tier==='short'?'center':'flex-start'}}>
            <div className="text-[#5D4037]" style={{maxWidth:'34em',textAlign:tier==='short'?'center':'left',letterSpacing:'0.01em'}}>
              {paragraphs(text).map((l,j)=><p key={j} style={{marginBottom:j<paragraphs(text).length-1?'0.7em':0,lineHeight:tier==='short'?1.55:1.72,fontSize:tier==='long'?'clamp(16px,4.4vw,21px)':tier==='medium'?'clamp(17px,4.7vw,23px)':'clamp(18.5px,5vw,25px)'}}>{l}</p>)}
            </div>
          </div>
          <div className="absolute top-2 right-3 bg-white/85 rounded-full px-2 py-0.5 text-sm font-bold text-[#785e3a]">{i+1}</div>
        </div></Page>);
      }
    });
    // Related recommendations: same category + shared tags first, with a
    // stable per-book tie-break so every book gets its own varied trio.
    const generic=new Set(['Chinese idiom','moral story','moral lesson','folk tale','idiom']);
    const hash=(s:string)=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
    const recs=books.filter(b=>b.id!==book.id).map(b=>{
      const shared=b.tags.filter(t=>book.tags.includes(t));
      const score=(b.category===book.category?3:0)+shared.reduce((n,t)=>n+(generic.has(t)?0.5:2),0);
      return {b,score,tie:hash(`${book.id}:${b.id}`)};
    }).sort((a,b)=>b.score-a.score||a.tie-b.tie).slice(0,3).map(x=>x.b);
    out.push(<Page key="end"><div className="h-full overflow-y-auto bg-[#fdfaf7] px-4 py-4 text-center">
      <div className="m-auto flex min-h-full w-full flex-col items-center justify-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-[#785e3a] mb-2" style={{fontFamily:'Bubblegum Sans,cursive'}}>The End</h2>
      <p className="text-[#a68c69] text-lg sm:text-xl mb-4 flex items-center gap-1.5">Thanks for reading! <SparkleIcon/></p>
      <h3 className="font-bold text-[#785e3a] mb-3">You might also enjoy:</h3>
      <div className="grid w-full max-w-sm grid-cols-3 items-start gap-2 sm:gap-3">{recs.map(b=>
        <Link key={b.id} href={`/book/${b.id}/`} className="flex min-w-0 flex-col items-center">
          <img src={asset(b.coverImage)} alt={b.title} className="rounded-lg shadow aspect-[3/4] object-cover w-full"/>
          <span className="mt-1.5 block min-h-[2.4em] w-full overflow-hidden text-[11px] leading-tight text-[#785e3a] sm:text-xs"
            style={{display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical'}}>{b.title}</span>
        </Link>)}
      </div>
      <Link href="/" className="relative z-10 mt-3 shrink-0 bg-[#FF8A65] text-white px-6 py-2 rounded-full font-semibold"><span className="flex items-center gap-1.5"><HomeIcon/>Back to Library</span></Link>
      </div>
    </div></Page>);
    return out;
  },[book,mode]);

  return <div className="h-full flex flex-col">
    <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pb-2">
      <Link href="/" className="font-semibold text-[#5D4037] text-sm sm:text-base bg-white border-2 border-[#FF9E80] rounded-full px-3 py-1.5"><span className="flex items-center gap-1"><BackIcon/>Library</span></Link>
      <div className="flex gap-2">
        <button onClick={toggleSpeak} className="bg-white border-2 border-[#FF9E80] rounded-full px-3 py-1.5 text-sm sm:text-base font-semibold" title="Read this page aloud"><span className="flex items-center gap-1.5">{speaking?<><PauseIcon/>Stop</>:<><SpeakerIcon/>Read to Me</>}</span></button>
        <button onClick={toggleFav} className="bg-white border-2 border-[#FF9E80] rounded-full px-3 py-1.5 text-sm sm:text-base font-semibold"><span className="flex items-center gap-1.5"><HeartIcon filled={fav}/>{fav?'Saved':'Favorite'}</span></button>
        <button onClick={toggleMode} className="bg-white border-2 border-[#81C784] rounded-full px-3 py-1.5 text-sm sm:text-base font-semibold"><span className="flex items-center gap-1.5">{mode==='full-spread'?<><SpreadIcon/>Text + Image</>:<><PictureIcon/>Full Spread</>}</span></button>
      </div>
    </div>
    <div ref={boxRef} className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden">
      {/* @ts-ignore react-pageflip types */}
      <HTMLFlipBook key={`${mode}-${size.w}x${size.h}`} width={size.w} height={size.h} size="fixed" minWidth={280} maxWidth={880}
        minHeight={340} maxHeight={900} maxShadowOpacity={0.5} showCover={false}
        mobileScrollSupport onFlip={onFlip} className="demo-book" ref={ref}
        style={{margin:'0 auto'}} startPage={0} drawShadow flippingTime={400}
        usePortrait startZIndex={0} autoSize clickEventForward useMouseEvents
        swipeDistance={35} showPageCorners={false} disableFlipByClick={false}>
        {pages}
      </HTMLFlipBook>
    </div>
    <div className="shrink-0 flex items-center justify-center gap-3 pt-2" style={{paddingBottom:'max(0.25rem, env(safe-area-inset-bottom))'} }>
      <button onClick={()=>flip(-1)} disabled={page<=0} className="bg-[#FF8A65] disabled:opacity-40 text-white px-5 py-2 rounded-full font-semibold">‹ Previous</button>
      <span className="text-[#5D4037] font-semibold">{page===0?'Info':page===1?'Cover':page>=total-1?'The End':`Page ${mode==='full-spread'?page-1:Math.ceil((page-1)/2)} of ${book.pages.length}`}</span>
      <button onClick={()=>flip(1)} disabled={page>=total-1} className="bg-[#FF8A65] disabled:opacity-40 text-white px-5 py-2 rounded-full font-semibold">Next ›</button>
    </div>
  </div>;
}
