'use client';
import React,{useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {books,asset} from './lib/books';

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
    <header className="bg-[#FF9E80] shadow-md"><div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
      <Link href="/" className="flex items-center gap-2"><span className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow">📚</span>
      <span className="text-2xl font-bold text-white" style={{fontFamily:'Bubblegum Sans,cursive'}}>Kids Book</span></Link>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search for stories…"
        className="py-2 px-4 rounded-full border-2 border-[#FFB74D] focus:outline-none w-64 max-w-full"/>
      <nav className="flex gap-5 text-white font-semibold">
        <a href="#all-books">Explore</a><button onClick={()=>setCat('Favorites')}>❤️ My Library</button>
      </nav></div></header>
    <main className="max-w-7xl mx-auto px-4 py-8">
      <section className="mb-12 relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#A5D6A7] to-[#81C784] shadow-lg p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{fontFamily:'Bubblegum Sans,cursive'}}>Chinese Idiom Stories for Kids</h1>
          <p className="text-lg mb-6">Classic Chinese idioms retold as gentle English picture books — read together, flip the pages, and discover the wisdom in every story.</p>
          <a href="#all-books" className="inline-block bg-[#FF8A65] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#FF7043]">Start Reading</a>
        </div>
        <div className="md:w-1/2 flex justify-center gap-3">
          {featured.map((b,i)=><Link key={b.id} href={`/book/${b.id}/`} className="w-32 md:w-44 shrink-0" style={{transform:`rotate(${(i-1)*6}deg)`}}>
            <img src={asset(b.coverImage)} alt={b.title} className="rounded-xl shadow-2xl aspect-[3/4] object-cover w-full"/></Link>)}
        </div>
      </section>
      <div className="flex flex-wrap gap-3 mb-8">{cats.map(c=>
        <button key={c} onClick={()=>setCat(c)} className={`px-5 py-2 rounded-full font-bold shadow ${cat===c?'bg-[#FF8A65] text-white':'bg-white text-[#5D4037]'}`}>{c}</button>)}
      </div>
      <section id="all-books">
        <h2 className="text-3xl font-bold mb-6 text-[#5D4037]" style={{fontFamily:'Bubblegum Sans,cursive'}}>Story Library</h2>
        {shown.length===0?<p className="text-[#5D4037] text-lg">No stories here yet — try another search, or tap ❤️ on a book to add it to My Library.</p>:
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {shown.map(b=><Link key={b.id} href={`/book/${b.id}/`} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl group">
            <div className="relative"><img src={asset(b.coverImage)} alt={b.title} loading="lazy" className="h-64 w-full object-cover group-hover:scale-105 transition-transform"/>
            <span className="absolute top-2 left-2 bg-[#FF8A65] text-white text-xs font-bold py-1 px-2 rounded-full">{b.category}</span></div>
            <div className="p-3"><h3 className="font-bold text-[#5D4037] text-center" style={{fontFamily:'Bubblegum Sans,cursive'}}>{b.title}</h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-3">{b.description}</p>
            <p className="text-xs text-gray-500 mt-2">Ages {b.ageRange} · {b.pages.length} pages</p>
            {(progress[b.id]||0)>0&&<div className="w-full h-3 bg-[#FFECB3] rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#FF8A65]" style={{width:`${progress[b.id]}%`}}/></div>}
            </div></Link>)}
        </div>}
      </section>
    </main>
    <footer className="bg-[#FF9E80] text-white py-8 mt-8"><div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-xl font-bold" style={{fontFamily:'Bubblegum Sans,cursive'}}>Kids Book</p>
      <p className="text-sm mt-1">Chinese idiom stories for kids — made for reading together.</p>
      <p className="text-sm mt-4">© 2027 Kids Book. All rights reserved.</p></div></footer>
  </div>;
}
