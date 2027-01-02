'use client';
import React,{useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {books,asset} from './lib/books';
import {LogoMark,NewBooksIcon,LibraryIcon} from './components/Icons';

export default function HomePage(){
  const [search,setSearch]=useState(''); const [cat,setCat]=useState('All');
  const [progress,setProgress]=useState<Record<string,number>>({});
  const [favs,setFavs]=useState<string[]>([]);
  useEffect(()=>{try{
    setProgress(JSON.parse(localStorage.getItem('readingProgress')||'{}'));
    setFavs(JSON.parse(localStorage.getItem('favorites')||'[]'));
  }catch{}},[]);
  const cats=['All','Chinese Idiom','Adventure','Favorites'];
  const shown=useMemo(()=>books.filter(b=>
    (cat==='All'||(cat==='Favorites'?favs.includes(b.id):b.category===cat))&&
    (b.title+' '+b.description).toLowerCase().includes(search.toLowerCase())),[search,cat,favs]);
  const featured=books.slice(0,3);
  return <div className="min-h-screen bg-gradient-to-b from-[#FFF8E1] to-[#FFECB3]">
    <header className="bg-[#FF9E80] shadow-md sticky top-0 z-30"><div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <Link href="/" className="flex items-center gap-2"><span className="w-11 h-11 bg-[#FFF7E6] rounded-[14px] flex items-center justify-center shadow ring-2 ring-white/70"><LogoMark size={34}/></span>
      <span className="text-xl sm:text-2xl font-bold text-white" style={{fontFamily:'Bubblegum Sans,cursive'}}>Kids Book</span></Link>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search for stories…"
        className="order-3 sm:order-none w-full sm:w-64 py-2 px-4 rounded-full border-2 border-[#FFB74D] focus:outline-none"/>
      <nav className="flex gap-5 text-white font-semibold">
        <button onClick={()=>window.dispatchEvent(new Event('kidsbook-open-subscribe'))} className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 transition-colors"><NewBooksIcon/>New Books</button><button onClick={()=>setCat('Favorites')} className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 transition-colors"><LibraryIcon/>My Library</button>
      </nav></div></header>
    <main className="max-w-7xl mx-auto px-4 py-5 sm:py-8">
      <section className="mb-8 relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#A5D6A7] to-[#81C784] shadow-lg p-5 sm:p-8 md:p-12 flex flex-col md:flex-row items-center gap-5">
        <div className="md:w-1/2 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 leading-tight" style={{fontFamily:'Bubblegum Sans,cursive'}}>Chinese Idiom Stories for Kids</h1>
          <p className="text-base sm:text-lg mb-5">Classic Chinese idioms retold as gentle English picture books — read together, flip the pages, and discover the wisdom in every story.</p>
          <a href="#all-books" className="inline-block bg-[#FF8A65] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#FF7043]">Start Reading</a>
        </div>
        <div className="md:w-1/2 flex justify-center gap-2 sm:gap-3 w-full">
          {featured.map((b,i)=><Link key={b.id} href={`/book/${b.id}/`} className="w-[30%] max-w-44 shrink-0" style={{transform:`rotate(${(i-1)*6}deg)`}}>
            <img src={asset(b.coverImage)} alt={b.title} className="rounded-xl shadow-2xl aspect-[3/4] object-cover w-full"/></Link>)}
        </div>
      </section>
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">{cats.map(c=>
        <button key={c} onClick={()=>setCat(c)} className={`px-5 py-2 rounded-full font-bold shadow ${cat===c?'bg-[#FF8A65] text-white':'bg-white text-[#5D4037]'}`}>{c}</button>)}
      </div>
      <section id="all-books">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-[#5D4037]" style={{fontFamily:'Bubblegum Sans,cursive'}}>Story Library</h2>
        {shown.length===0?<p className="text-[#5D4037] text-lg">No stories here yet — try another search, or tap Favorite on a book to add it to My Library.</p>:
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {shown.map(b=><Link key={b.id} href={`/book/${b.id}/`} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl group flex flex-col">
            <div className="relative"><img src={asset(b.coverImage)} alt={b.title} loading="lazy" className="aspect-[3/4] w-full object-cover group-hover:scale-105 transition-transform"/>
            <span className="absolute top-2 left-2 bg-[#FF8A65] text-white text-xs font-bold py-1 px-2 rounded-full">{b.category}</span></div>
            <div className="p-3 flex-1 flex flex-col"><h3 className="font-bold text-[#5D4037] text-center leading-tight line-clamp-2 min-h-[2.5em]" style={{fontFamily:'Bubblegum Sans,cursive'}}>{b.title}</h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{b.description}</p>
            <p className="text-xs text-gray-500 mt-2">Ages {b.ageRange} · {b.pages.length} pages</p>
            {(progress[b.id]||0)>0&&<div className="w-full h-3 bg-[#FFECB3] rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#FF8A65]" style={{width:`${progress[b.id]}%`}}/></div>}
            </div></Link>)}
        </div>}
      </section>
    </main>
    <footer className="bg-[#FF9E80] text-white py-8 mt-8"><div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-xl font-bold flex items-center justify-center gap-2" style={{fontFamily:'Bubblegum Sans,cursive'}}><span className="w-9 h-9 bg-[#FFF7E6] rounded-[11px] flex items-center justify-center shadow"><LogoMark size={28}/></span>Kids Book</p>
      <p className="text-sm mt-1">Chinese idiom stories for kids — made for reading together.</p>
      <p className="text-sm mt-4">© 2027 Kids Book. All rights reserved.</p></div></footer>
  </div>;
}
