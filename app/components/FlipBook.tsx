'use client';
import React,{useCallback,useEffect,useMemo,useRef,useState} from 'react';
import HTMLFlipBook from 'react-pageflip';
import Link from 'next/link';
import {Book,books,asset} from '../lib/books';

const Page=React.forwardRef<HTMLDivElement,{children:React.ReactNode}>(({children},ref)=>
  <div className="page" ref={ref}><div className="page-content">{children}</div></div>);
Page.displayName='Page';

export default function FlipBook({book}:{book:Book}){
  const ref=useRef<any>(null);
  const [mode,setMode]=useState<'full-spread'|'text-and-image'>('full-spread');
  const [page,setPage]=useState(0);
  const [fav,setFav]=useState(false);
  const [speaking,setSpeaking]=useState(false);
  useEffect(()=>{try{
    const m=localStorage.getItem(`book-layout-${book.id}`); if(m==='text-and-image'||m==='full-spread')setMode(m);
    setFav((JSON.parse(localStorage.getItem('favorites')||'[]') as string[]).includes(book.id));
  }catch{}},[book.id]);
  useEffect(()=>()=>{try{speechSynthesis.cancel()}catch{}},[]);

  const total=mode==='full-spread'?book.pages.length+2:book.pages.length*2+1;
  const onFlip=useCallback((e:{data:number})=>{
    setPage(e.data);
    try{const a=new Audio(asset('sound/page-flip.mp3'));a.volume=.4;a.play().catch(()=>{})}catch{}
    try{const p=JSON.parse(localStorage.getItem('readingProgress')||'{}');
      p[book.id]=Math.min(100,Math.round(e.data/Math.max(1,total-1)*100));
      localStorage.setItem('readingProgress',JSON.stringify(p));}catch{}
  },[book.id,total]);

  const flip=(dir:1|-1)=>{try{const pf=ref.current?.pageFlip();if(!pf)return;
    const cur=pf.getCurrentPageIndex();const step=mode==='text-and-image'?2:1;
    pf.flip(Math.max(0,Math.min(total-1,cur+dir*step)));}catch{}};
  const toggleMode=()=>{const m=mode==='full-spread'?'text-and-image':'full-spread';setMode(m);setPage(0);
    try{localStorage.setItem(`book-layout-${book.id}`,m)}catch{}};
  const toggleFav=()=>{try{let f=JSON.parse(localStorage.getItem('favorites')||'[]') as string[];
    f=fav?f.filter(x=>x!==book.id):[...f,book.id];localStorage.setItem('favorites',JSON.stringify(f));setFav(!fav);}catch{}};
  const toggleSpeak=()=>{
    if(speaking){speechSynthesis.cancel();setSpeaking(false);return;}
    const idx=mode==='full-spread'?page-2:Math.floor((page-1)/2)-1;
    const text=book.storyPages[Math.max(0,Math.min(book.storyPages.length-1,idx))]||book.description;
    const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.92;
    u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);
    speechSynthesis.cancel();speechSynthesis.speak(u);setSpeaking(true);
  };

  const pages=useMemo(()=>{
    const out:React.ReactNode[]=[];
    out.push(<Page key="info"><div className="info-page"><h1>{book.title}</h1>
      <p className="subtitle">{book.description}</p><div className="divider"/>
      <p className="age-range">Perfect for ages {book.ageRange}</p>
      <p className="subtitle">{book.author}</p></div></Page>);
    out.push(<Page key="cover"><div className="h-full flex items-center justify-center bg-[#fdfaf7]">
      <img src={asset(book.coverImage)} alt={`${book.title} cover`} className="max-h-full max-w-full object-contain p-4"/></div></Page>);
    book.pages.forEach((src,i)=>{
      const text=book.storyPages[i]||'';
      const pos=book.textPositions[String(i+1)]||{x:0,y:0};
      if(mode==='text-and-image'){
        out.push(<Page key={`t${i}`}><div className="text-page"><div className="story-text">
          {text.split('\n').map((l,j)=><p key={j} className="mb-4 text-2xl leading-relaxed">{l}</p>)}</div></div></Page>);
        out.push(<Page key={`i${i}`}><div className="h-full flex items-center justify-center bg-white">
          <img src={asset(src)} alt={`Page ${i+1}`} loading="lazy" className="max-h-full max-w-full object-contain"/></div></Page>);
      }else{
        out.push(<Page key={`p${i}`}><div className="relative h-full bg-white overflow-hidden">
          <img src={asset(src)} alt={`Page ${i+1}`} loading="lazy" className="h-full w-full object-contain"/>
          {text&&<div className="absolute left-1/2 max-w-[85%] bg-white/90 rounded-lg shadow px-4 py-2 text-center text-lg leading-snug"
            style={{bottom:64,transform:`translate(calc(-50% + ${pos.x}px),${pos.y}px)`}}>
            {text.split('\n').map((l,j)=><React.Fragment key={j}>{l}{j<text.split('\n').length-1&&<br/>}</React.Fragment>)}
          </div>}
          <div className="absolute bottom-3 right-5 font-bold text-[#785e3a]">{i+1}</div>
        </div></Page>);
      }
    });
    const recs=books.filter(b=>b.id!==book.id).slice(0,3);
    out.push(<Page key="end"><div className="h-full flex flex-col items-center justify-center bg-[#fdfaf7] p-6 text-center">
      <h2 className="text-4xl font-bold text-[#785e3a] mb-4" style={{fontFamily:'Bubblegum Sans,cursive'}}>The End</h2>
      <p className="text-[#a68c69] text-xl mb-6">Thanks for reading! ✨</p>
      <h3 className="font-bold text-[#785e3a] mb-3">You might also enjoy:</h3>
      <div className="flex gap-3 justify-center">{recs.map(b=>
        <Link key={b.id} href={`/book/${b.id}/`} className="w-24"><img src={asset(b.coverImage)} alt={b.title} className="rounded-lg shadow aspect-[3/4] object-cover w-full"/>
        <span className="text-xs text-[#785e3a]">{b.title}</span></Link>)}
      </div>
      <Link href="/" className="mt-6 bg-[#FF8A65] text-white px-6 py-2 rounded-full font-semibold">🏠 Back to Library</Link>
    </div></Page>);
    return out;
  },[book,mode]);

  return <div className="flipbook-wrapper">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <Link href="/" className="font-semibold text-[#5D4037]">← Back to Library</Link>
      <div className="flex gap-2">
        <button onClick={toggleSpeak} className="bg-white border-2 border-[#FF9E80] rounded-full px-4 py-2 font-semibold" title="Read this page aloud">{speaking?'⏸ Stop':'🔊 Read to Me'}</button>
        <button onClick={toggleFav} className="bg-white border-2 border-[#FF9E80] rounded-full px-4 py-2 font-semibold">{fav?'❤️ Saved':'🤍 Favorite'}</button>
        <button onClick={toggleMode} className="bg-white border-2 border-[#81C784] rounded-full px-4 py-2 font-semibold">{mode==='full-spread'?'📖 Text + Image':'🖼 Full Spread'}</button>
      </div>
    </div>
    <div key={mode} className="flipbook-container">
      {/* @ts-ignore react-pageflip types */}
      <HTMLFlipBook width={600} height={800} size="stretch" minWidth={300} maxWidth={900}
        minHeight={400} maxHeight={1200} maxShadowOpacity={0.5} showCover={false}
        mobileScrollSupport onFlip={onFlip} className="demo-book" ref={ref}
        style={{margin:'0 auto'}} startPage={0} drawShadow flippingTime={400}
        usePortrait startZIndex={0} autoSize clickEventForward useMouseEvents
        swipeDistance={35} showPageCorners={false} disableFlipByClick={false}>
        {pages}
      </HTMLFlipBook>
    </div>
    <div className="flex items-center justify-center gap-4 mt-4">
      <button onClick={()=>flip(-1)} disabled={page<=0} className="bg-[#FF8A65] disabled:opacity-40 text-white px-5 py-2 rounded-full font-semibold">‹ Previous</button>
      <span className="text-[#5D4037] font-semibold">{page===0?'Info':page>=total-1?'The End':`Page ${page} of ${total-1}`}</span>
      <button onClick={()=>flip(1)} disabled={page>=total-1} className="bg-[#FF8A65] disabled:opacity-40 text-white px-5 py-2 rounded-full font-semibold">Next ›</button>
    </div>
  </div>;
}
