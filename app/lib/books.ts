import data from '../data/books.json';
export interface Book{id:string;folder:string;title:string;description:string;author:string;ageRange:string;category:string;tags:string[];coverImage:string;pages:string[];storyPages:string[];textPositions:Record<string,{x:number;y:number}>}
export const books=data as Book[];
export const asset=(p:string)=>`${process.env.NEXT_PUBLIC_BASE_PATH||''}/${p}`;
