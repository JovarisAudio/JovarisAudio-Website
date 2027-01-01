import catalog from '../data/playlist-catalog.json' with {type:'json'};
import registry from '../data/music-playlists.json' with {type:'json'};
export function playlistCatalog(entries, lists=registry.playlists) {
 return catalog.map(series=>{
  const list=lists.find(p=>p.music_id===series.music_id);
  const tracks=(list?.items||[]).filter(item=>item.music_id).map(item=>({...item,entry:entries.find(e=>e.id===item.music_id)})).filter(t=>t.entry);
  return {...series,list,tracks,videoCount:list?.items.length||0,trackCount:tracks.length};
 });
}
