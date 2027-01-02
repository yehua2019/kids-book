import {books} from '../../lib/books';
import FlipBook from '../../components/FlipBook';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return books.map(b=>({id:b.id}))}
export function generateMetadata({params}:{params:{id:string}}){
  const b=books.find(x=>x.id===params.id);
  const title=b?`${b.title} | Kids Book`:'Kids Book';
  const image=b?`https://yehua2019.github.io/kids-book/${b.coverImage}`:undefined;
  return {title,description:b?.description,
    openGraph:{title,description:b?.description,type:'book',images:image?[{url:image,alt:b?.title}]:undefined},
    twitter:{card:'summary_large_image',title,description:b?.description,images:image?[image]:undefined}};
}
export default function BookPage({params}:{params:{id:string}}){
  const book=books.find(b=>b.id===params.id); if(!book)notFound();
  return <div className="h-[100dvh] flex flex-col bg-[#FFF8E1] overflow-hidden">
    <nav className="shrink-0 bg-white shadow-sm py-2.5 px-4 z-20" style={{paddingTop:'max(0.625rem, env(safe-area-inset-top))'}}>
      <h1 className="text-base sm:text-xl font-bold text-[#5D4037] text-center leading-tight" style={{fontFamily:'Bubblegum Sans,cursive'}}>{book.title}</h1>
    </nav>
    <main className="flex-1 min-h-0 w-full max-w-5xl mx-auto px-2 sm:px-4 py-2">
      <FlipBook book={book}/>
    </main></div>;
}
