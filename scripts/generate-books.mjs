import fs from 'fs'; import path from 'path';
const root=path.join(process.cwd(),'public/books');
const books=fs.readdirSync(root).filter(d=>fs.statSync(path.join(root,d)).isDirectory()).sort().map(folder=>{
  const dir=path.join(root,folder);
  const meta=JSON.parse(fs.readFileSync(path.join(dir,'metadata.json'),'utf8'));
  const story=JSON.parse(fs.readFileSync(path.join(dir,'story.json'),'utf8'));
  const pos=fs.existsSync(path.join(dir,'text_positions.json'))?JSON.parse(fs.readFileSync(path.join(dir,'text_positions.json'),'utf8')):{};
  const pages=fs.readdirSync(dir).filter(f=>/^(page)?\d+\.webp$/.test(f))
    .sort((a,b)=>parseInt(a.match(/\d+/)[0])-parseInt(b.match(/\d+/)[0]))
    .map(f=>`books/${folder}/${f}`);
  return {id:meta.id,folder,title:meta.title,description:meta.description,author:meta.author||'Kids Book Project',
    ageRange:meta.ageRange||'3-8',category:meta.category||'Stories',tags:meta.tags||[],
    coverImage:`books/${folder}/cover.webp`,pages,
    storyPages:story.pages.sort((a,b)=>a.pageNumber-b.pageNumber).map(p=>p.text),textPositions:pos};
});
fs.mkdirSync('app/data',{recursive:true});
fs.writeFileSync('app/data/books.json',JSON.stringify(books,null,2));
console.log('generated',books.length,'books');
