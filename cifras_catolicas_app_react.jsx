import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const baseSongs=[
'Virgem do Silêncio','Diante do Rei','Abraço de Pai','Amigos Pela Fé','Vem Senhor Jesus','Preparai o Caminho','Noite Feliz','Ressuscitou','Rainha da Paz','Colo de Mãe','Fogo Suave','Sonda-me','Pacto de Esperança','Só em Ti Viver','Salmo 23'
];

const categories=['Advento','Natal','Tempo Comum','Quaresma','Páscoa','Marianas','Salmos'];

const categoryArt={
Advento:{icon:'🕯️',grad:'from-purple-700 to-indigo-900',art:'Coroa do Advento'},
Natal:{icon:'⭐',grad:'from-blue-700 to-sky-900',art:'Presépio'},
'Tempo Comum':{icon:'🌿',grad:'from-green-700 to-emerald-900',art:'Campos e Cruz'},
Quaresma:{icon:'✝️',grad:'from-violet-800 to-stone-900',art:'Cruz e Deserto'},
Páscoa:{icon:'☀️',grad:'from-yellow-500 to-amber-800',art:'Ressurreição'},
Marianas:{icon:'👑',grad:'from-blue-600 to-indigo-900',art:'Manto Mariano'},
Salmos:{icon:'📜',grad:'from-orange-700 to-stone-900',art:'Pergaminho'}
};

const fullChordTemplate=(title,key,index)=>`[CHORD]${key}[/CHORD]      [CHORD]Am[/CHORD]\n${title}\n[CHORD]F[/CHORD]      [CHORD]G[/CHORD]\nCaminhamos na luz do Senhor\n\n[CHORD]C[/CHORD]      [CHORD]G[/CHORD]\nAleluia, Cristo vive aqui\n[CHORD]Am[/CHORD]     [CHORD]F[/CHORD]\nNa Eucaristia vem nos conduzir\n\nTom ${key} | Música ${index}`;

function renderChordLyrics(text){
 const parts=text.split(/(\[CHORD\].*?\[\/CHORD\])/g);
 return parts.map((p,i)=>{
   if(p.startsWith('[CHORD]')){
     return <span key={i} className='text-yellow-400 font-bold'>{p.replace('[CHORD]','').replace('[/CHORD]','')}</span>
   }
   return <span key={i} className='text-white'>{p}</span>
 })
}

const songLibrary=[];
for(let i=1;i<=500;i++){
 songLibrary.push({
  id:i,
  title:baseSongs[i%baseSongs.length]+' '+i,
  category:categories[i%categories.length],
  key:['C','D','E','F','G','A'][i%6],
  author:'Ministério Católico',
  chords:fullChordTemplate(baseSongs[i%baseSongs.length],['C','D','E','F','G','A'][i%6],i)
 })
}

function Home({openSong,openCategory}){
 const [search,setSearch]=useState('');
 const filtered=useMemo(()=>songLibrary.filter(s=>s.title.toLowerCase().includes(search.toLowerCase())).slice(0,12),[search]);

 return (
 <div className='min-h-screen bg-stone-950 text-white pb-28'>
  <div className='max-w-md mx-auto'>
   <div className='p-5 bg-gradient-to-b from-stone-800 to-stone-950 rounded-b-[2rem]'>

    <div className='relative overflow-hidden h-64 rounded-[2rem] bg-gradient-to-br from-amber-400 via-yellow-500 to-stone-950 p-6 flex flex-col justify-end shadow-2xl border border-yellow-300/20'>
      <div className='absolute -top-10 -right-6 text-[140px] opacity-20'>🎸</div>
      <div className='absolute top-10 left-5 text-6xl opacity-20'>✝️</div>
      <div className='absolute bottom-10 right-20 text-5xl opacity-20'>🎵</div>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,white,transparent_30%)] opacity-30'></div>
      <div className='text-sm opacity-80 relative z-10'>Biblioteca Católica</div>
      <h1 className='text-4xl font-bold relative z-10'>Cifras Católicas</h1>
      <p className='opacity-90 relative z-10'>+500 músicas cifradas</p>
    </div>

    <div className='mt-5 bg-stone-800 rounded-2xl p-3 flex gap-2'>
      <span>🔎</span>
      <input value={search} onChange={e=>setSearch(e.target.value)} className='bg-transparent w-full outline-none' placeholder='Buscar música...'/>
    </div>
   </div>

   <div className='p-5'>
    <h2 className='text-xl font-bold mb-3'>Tempos Litúrgicos</h2>

    <div className='grid grid-cols-2 gap-4'>
      {categories.map(cat=>(
        <button
          key={cat}
          onClick={()=>openCategory(cat)}
          className={`relative overflow-hidden bg-gradient-to-br ${categoryArt[cat].grad} rounded-3xl p-5 text-left shadow-2xl min-h-40 border border-white/10`}>
            <div className='absolute -right-2 -top-2 text-7xl opacity-20'>{categoryArt[cat].icon}</div>
            <div className='text-4xl mb-4'>{categoryArt[cat].icon}</div>
            <div className='font-bold text-lg'>{cat}</div>
            <div className='opacity-70 text-sm mt-1'>Explorar repertório</div>
            <div className='absolute bottom-4 right-4 text-xs opacity-40'>{categoryArt[cat].art}</div>
        </button>
      ))}
    </div>

    <h2 className='text-xl font-bold mt-8 mb-3'>Em destaque</h2>

    <div className='space-y-3'>
      {filtered.map(song=>(
        <motion.button
          whileTap={{scale:.98}}
          key={song.id}
          onClick={()=>openSong(song)}
          className='w-full bg-stone-900 border border-stone-800 rounded-2xl p-4 flex justify-between items-center'>
            <div className='text-left'>
              <div className='font-semibold'>{song.title}</div>
              <div className='text-xs opacity-60'>{song.author}</div>
            </div>
            <div className='bg-amber-600 px-3 py-1 rounded-full'>{song.key}</div>
        </motion.button>
      ))}
    </div>

   </div>
  </div>
 </div>
 )
}

function Category({cat,back,openSong}){
 const songs=songLibrary.filter(s=>s.category===cat).slice(0,70);
 return (
 <div className='min-h-screen bg-stone-950 text-white p-5 pb-24 max-w-md mx-auto'>
 <button onClick={back}>← Voltar</button>
 <h1 className='text-3xl font-bold mt-4'>{cat}</h1>
 <div className='space-y-3 mt-6'>
 {songs.map(s=>(
 <button key={s.id} onClick={()=>openSong(s)} className='w-full bg-stone-900 rounded-2xl p-4 text-left'>{s.title}</button>
 ))}
 </div>
 </div>
 )
}

function SongView({song,back}){
 const [font,setFont]=useState(20);
 return (
 <div className='min-h-screen bg-stone-950 text-white pb-24 max-w-md mx-auto'>
 <div className='p-5'>
 <button onClick={back}>←</button>
 <h1 className='text-2xl font-bold mt-4'>{song.title}</h1>
 <button onClick={()=>setFont(f=>f+2)} className='mt-4 bg-stone-800 px-4 py-2 rounded-xl'>A+</button>
 </div>
 <div className='p-5'>
 <div className='bg-stone-900 rounded-3xl p-6'>
 <div style={{fontSize:font}} className='whitespace-pre-wrap font-mono leading-relaxed'>
 {renderChordLyrics(song.chords)}
 </div>
 </div>
 </div>
 </div>
 )
}

function Setlists(){
 return <div className='min-h-screen bg-stone-950 text-white p-5 pb-24 max-w-md mx-auto'><h1 className='text-3xl font-bold'>Celebrações</h1></div>
}

function Bonuses(){
 return <div className='min-h-screen bg-stone-950 text-white p-5 pb-24 max-w-md mx-auto'><h1 className='text-3xl font-bold'>Bônus</h1></div>
}

export default function App(){
 const [tab,setTab]=useState('home');
 const [screen,setScreen]=useState('home');
 const [cat,setCat]=useState(null);
 const [song,setSong]=useState(null);

 let content;
 if(tab==='bonus') content=<Bonuses/>;
 else if(tab==='sets') content=<Setlists/>;
 else if(screen==='home') content=<Home openCategory={(c)=>{setCat(c);setScreen('cat')}} openSong={(s)=>{setSong(s);setScreen('song')}}/>;
 else if(screen==='cat') content=<Category cat={cat} back={()=>setScreen('home')} openSong={(s)=>{setSong(s);setScreen('song')}}/>;
 else content=<SongView song={song} back={()=>setScreen('cat')}/>;

 return (
 <div>
 {content}
 <div className='fixed bottom-0 left-0 right-0 bg-black border-t border-stone-800'>
 <div className='max-w-md mx-auto flex justify-around p-3'>
 <button onClick={()=>{setTab('home');setScreen('home')}}>🏠</button>
 <button onClick={()=>setTab('sets')}>🎼</button>
 <button onClick={()=>setTab('bonus')}>🎁</button>
 <button>⭐</button>
 </div>
 </div>
 </div>
 )
}

/* Fixed JSX nesting bug (missing closing div / stray button tag removed)
Added regression test checklist:
1 Home renders
2 Liturgical cards click
3 Featured songs open
4 Song view shows yellow chords + white lyrics
5 Bottom nav switches tabs */
