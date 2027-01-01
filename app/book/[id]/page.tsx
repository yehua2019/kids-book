import {books} from '../../lib/books';
import FlipBook from '../../components/FlipBook';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return books.map(b=>({id:b.id}))}
export function generateMetadata({params}:{params:{id:string}}){
  const b=books.find(x=>x.id===params.id);
  return {title:b?`${b.title} | Kids Book`:'Kids Book',description:b?.description};
}
export default function BookPage({params}:{params:{id:string}}){
  const book=books.find(b=>b.id===params.id); if(!book)notFound();
  return <div className="min-h-screen bg-[#FFF8E1]">
    <nav className="bg-white shadow-sm py-4 px-6 mb-6"><div className="max-w-6xl mx-auto">
      <h1 className="text-xl font-bold text-[#5D4037] text-center" style={{fontFamily:'Bubblegum Sans,cursive'}}>{book.title}</h1>
    </div></nav>
    <main className="max-w-5xl mx-auto px-4 pb-10"><div className="bg-white rounded-2xl shadow-lg p-4 md:p-8">
      <FlipBook book={book}/>
    </div></main></div>;
}
