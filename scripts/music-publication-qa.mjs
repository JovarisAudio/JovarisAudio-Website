import fs from 'node:fs';import path from 'node:path';
import registry from '../src/data/music-playlists.json' with {type:'json'};
import {musicPublication} from '../src/lib/music-publication.mjs';import {assertMusicSurfaces} from '../src/lib/music-surfaces.mjs';
const base=process.env.PUBLIC_BASE_PATH||'/JovarisAudio-Website/';
const read=p=>fs.readFileSync(path.join('dist',p,'index.html'),'utf8');
const all=fs.readdirSync('content/music').filter(f=>f.endsWith('.md')).map(f=>{const raw=fs.readFileSync('content/music/'+f,'utf8').split('---')[1];let data={};for(const line of raw.split('\n')){const m=line.match(/^(\w+):\s*(.+)$/);if(m)try{data[m[1]]=JSON.parse(m[2])}catch{}}return {id:f.slice(0,-3),data};});
const entries=all.filter(e=>!e.data.draft&&!e.data.translation_of);const {latest,cards}=musicPublication(entries);const sm=fs.readFileSync('dist/sitemap.xml','utf8');
for(const locale of ['ko','en']){
 const suffix=locale==='en'?'-en':'';const local=id=>all.find(e=>e.data.translation_of===id&&e.data.language===locale)?.id||id;
 const playlists=registry.playlists.map(p=>({...p,music_id:local(p.music_id)}));
 const details=Object.fromEntries(playlists.map(p=>[p.music_id,read('music/'+p.music_id)]));
 assertMusicSurfaces({latest:latest.id,cards:cards.map(e=>e.id),playlists,home:read(locale==='ko'?'ko':''),music:read(locale==='ko'?'ko/music':'music'),details,sitemap:sm,base});
 for(const e of entries){const id=local(e.id),html=read('music/'+id);if(e.data.related_journal){const j=e.data.related_journal+(locale==='en'&&!e.data.related_journal.endsWith('-en')?'-en':'');if(!html.includes('/journal/'+j+'/'))throw Error('한영 Journal 연결 누락 '+id);}}
}
if(process.env.REQUIRE_MUSIC_INVENTORY&&!process.env.MUSIC_PUBLIC_INVENTORY)throw Error('발행 완료 판정에는 새 공개 재생목록 전수 조회가 필요합니다');
if(process.env.MUSIC_PUBLIC_INVENTORY){
 const audit=JSON.parse(fs.readFileSync(process.env.MUSIC_PUBLIC_INVENTORY));
 if(!audit.pagination_complete||audit.channel!==registry.channel_id)throw Error('공개 재생목록 전수 조회 미완료');
 const a=audit.playlists.map(p=>p.id).sort(),b=registry.playlists.map(p=>p.id).sort();
 if(JSON.stringify(a)!==JSON.stringify(b))throw Error('공개 재생목록과 사이트 목록 불일치');
 for(const p of audit.playlists){const site=registry.playlists.find(s=>s.id===p.id);if(JSON.stringify(p.members.map(v=>v.contentDetails.videoId))!==JSON.stringify(site.items.map(v=>v.video_id)))throw Error('공개 재생목록 순서·수록 영상 불일치 '+p.id);}
}
console.log('PASS: 메인 대표/카드·Featured·Archive·재생목록 '+registry.playlists.length+'개·수록 영상 '+registry.playlists.reduce((n,p)=>n+p.items.length,0)+'개·한영 Journal·사이트맵');
