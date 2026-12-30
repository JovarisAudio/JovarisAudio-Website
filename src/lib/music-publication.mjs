import registry from '../data/music-playlists.json' with {type:'json'};
// Latest releases are selected by actual release date, never a pinned slug or featured flag.
export function musicPublication(entries) {
 const releases=entries.filter(e=>e.data.type!=='playlist').sort((a,b)=>+new Date(b.data.date)-+new Date(a.data.date)||b.id.localeCompare(a.id));
 const playlists=entries.filter(e=>e.data.type==='playlist').sort((a,b)=>+new Date(b.data.date)-+new Date(a.data.date)||a.id.localeCompare(b.id));
 return {releases,playlists,latest:releases[0],cards:releases.slice(0,2)};
}
export function validateMusicPublication(originals,index,journalIndex) {
 const playlists=originals.filter(e=>e.data.type==='playlist');
 if(!registry.public_inventory_complete)throw Error('공개 재생목록 전수 조회 미완료');
 const seen=new Set();
 for(const p of registry.playlists){
  if(seen.has(p.id))throw Error('중복 재생목록 '+p.id);seen.add(p.id);
  const entry=playlists.find(e=>e.id===p.music_id);
  if(!entry||!entry.data.streaming.some(s=>s.url===p.url))throw Error('재생목록 누락 또는 URL 불일치 '+p.id);
  if(!index.translations.some(e=>e.data.translation_of===entry.id&&e.data.language==='en'))throw Error('재생목록 영어판 누락 '+p.id);
  for(const item of p.items)if(item.music_id&&!originals.some(e=>e.id===item.music_id))throw Error('수록곡 페이지 누락 '+item.music_id);
 }
 for(const e of originals){
  if(e.data.type==='playlist'&&!registry.playlists.some(p=>p.music_id===e.id))throw Error('검증되지 않은 재생목록 '+e.id);
  if(e.data.related_journal&&!journalIndex.all.some(j=>j.id===e.data.related_journal))throw Error('작업기 연결 누락 '+e.id);
  const series=registry.playlists.find(p=>e.data.tags.includes(p.music_id==='christmas-cafe-jazz-playlist'?'christmas-cafe-jazz':p.music_id));
  if(series&&e.data.type!=='playlist'&&!series.items.some(m=>m.music_id===e.id))throw Error('공식 재생목록 수록 관계 누락 '+e.id);
 }
}
