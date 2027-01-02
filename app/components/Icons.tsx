import React from 'react';

// Cohesive storybook icon set: warm coral / gold / jade, rounded hand-drawn
// feel, Chinese cloud-scroll + open-book motif. Inline SVG, currentColor
// where a single tint is wanted; LogoMark carries its own palette.

export function LogoMark({size=30}:{size?:number}){
  return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    {/* rising sun behind the book */}
    <circle cx="24" cy="17" r="8.5" fill="#FFC94D"/>
    <g stroke="#FFB74D" strokeWidth="2.4" strokeLinecap="round">
      <path d="M24 3.5v3M10.5 8l2 2.2M37.5 8l-2 2.2"/>
    </g>
    {/* open book */}
    <path d="M24 18c-3.2-2.6-7.4-3.8-12-3.6v21.2c4.6-.2 8.8 1 12 3.6 3.2-2.6 7.4-3.8 12-3.6V14.4c-4.6-.2-8.8 1-12 3.6Z" fill="#FFF7E6" stroke="#E4653F" strokeWidth="2.6" strokeLinejoin="round"/>
    <path d="M24 18v21.2" stroke="#E4653F" strokeWidth="2.6" strokeLinecap="round"/>
    {/* story lines */}
    <g stroke="#7FB069" strokeWidth="2.2" strokeLinecap="round">
      <path d="M16.5 21.5c2-.1 3.8.3 5.3 1.2M16.5 26.5c2-.1 3.8.3 5.3 1.2"/>
      <path d="M26.2 22.7c1.5-.9 3.3-1.3 5.3-1.2M26.2 27.7c1.5-.9 3.3-1.3 5.3-1.2"/>
    </g>
    {/* red seal dot, like a chop stamp */}
    <rect x="34.5" y="34" width="8" height="8" rx="2" fill="#D64541"/>
    <path d="M36.7 36.2h3.6M38.5 36.2v3.6" stroke="#FFF7E6" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}

const base={width:19,height:19,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':true};

export function NewBooksIcon(){
  return <svg {...base}>
    <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z"/>
    <path d="m3.5 7 8.5 6 8.5-6"/>
    <path d="M18.6 2.6l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7Z" fill="currentColor" stroke="none"/>
  </svg>;
}

export function LibraryIcon(){
  return <svg {...base}>
    <path d="M5 3.5h13.5A1.5 1.5 0 0 1 20 5v15.5H6.8A1.8 1.8 0 0 1 5 18.7Z"/>
    <path d="M5 18.7A1.8 1.8 0 0 1 6.8 17H20"/>
    <path d="M12.5 7.2c.6-1 2.3-1.1 3 .1.6 1-.1 2.2-3 4-2.9-1.8-3.6-3-3-4 .7-1.2 2.4-1.1 3-.1Z" fill="currentColor" stroke="none"/>
  </svg>;
}

export function HeartIcon({filled=false}:{filled?:boolean}){
  return <svg {...base}>
    <path d="M12 20.3S3.8 15.4 3.8 9.9C3.8 6.9 6 4.8 8.6 4.8c1.5 0 2.7.8 3.4 2 .7-1.2 1.9-2 3.4-2 2.6 0 4.8 2.1 4.8 5.1 0 5.5-8.2 10.4-8.2 10.4Z"
      fill={filled?'#E4653F':'none'} stroke={filled?'#E4653F':'currentColor'}/>
  </svg>;
}

export function SpeakerIcon(){
  return <svg {...base}>
    <path d="M4 9.5v5h3.5L12 18.8V5.2L7.5 9.5Z" fill="currentColor" stroke="none"/>
    <path d="M15 9.2a4 4 0 0 1 0 5.6M17.6 6.8a7.4 7.4 0 0 1 0 10.4"/>
  </svg>;
}

export function PauseIcon(){
  return <svg {...base}>
    <rect x="6" y="5" width="4" height="14" rx="1.6" fill="currentColor" stroke="none"/>
    <rect x="14" y="5" width="4" height="14" rx="1.6" fill="currentColor" stroke="none"/>
  </svg>;
}

export function SpreadIcon(){
  return <svg {...base}>
    <path d="M12 6.2C10.3 4.8 8 4.2 4.5 4.4v13.8c3.5-.2 5.8.4 7.5 1.8 1.7-1.4 4-2 7.5-1.8V4.4c-3.5-.2-5.8.4-7.5 1.8Z"/>
    <path d="M12 6.2V20"/>
  </svg>;
}

export function PictureIcon(){
  return <svg {...base}>
    <rect x="3.5" y="5" width="17" height="14" rx="2.5"/>
    <circle cx="9" cy="10" r="1.8" fill="currentColor" stroke="none"/>
    <path d="m5 17.5 4.8-4.6 3.4 3.2 2.6-2.4 3.2 3.8"/>
  </svg>;
}

export function BackIcon(){
  return <svg {...base} width={17} height={17}>
    <path d="M14.5 5 8 12l6.5 7"/>
  </svg>;
}

export function HomeIcon(){
  return <svg {...base}>
    <path d="m4 11 8-7 8 7"/>
    <path d="M6.5 9.5V20h11V9.5"/>
    <path d="M10 20v-5h4v5"/>
  </svg>;
}

export function SparkleIcon(){
  return <svg {...base} width={17} height={17}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z" fill="#FFC94D" stroke="#E8A33D"/>
    <path d="M18.8 15.6l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8Z" fill="#FFC94D" stroke="none"/>
  </svg>;
}
