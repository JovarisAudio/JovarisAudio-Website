export function assertMusicSurfaces({latest,cards,playlists,home,music,details,sitemap,base}) {
 const check=(ok,label)=>{if(!ok)throw Error(label);};
 check(home.includes('data-latest-music="'+latest+'"'),'메인 대표 음악 누락');
 for(const id of cards)check(home.includes('data-music-id="'+id+'"'),'메인 Music 카드 누락 '+id);
 check(music.includes('data-featured-music="'+latest+'"'),'Featured Music 최신곡 누락');
 check(music.includes('data-music-id="'+latest+'"'),'Music Archive 최신곡 누락');
 for(const p of playlists){
  check(music.includes(p.url),'Playlists 목록 누락 '+p.id);
  const page=details[p.music_id];check(page&&page.includes(p.url),'재생목록 상세 누락 '+p.id);
  check(sitemap.includes(base+'music/'+p.music_id+'/'),'재생목록 사이트맵 누락 '+p.id);
  for(const v of p.items)check(page.includes('https://youtu.be/'+v.video_id),'재생목록 수록 영상 누락 '+v.video_id);
 }
}
