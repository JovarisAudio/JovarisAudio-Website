import {test} from 'node:test';import assert from 'node:assert/strict';import {musicPublication} from '../src/lib/music-publication.mjs';import {assertMusicSurfaces} from '../src/lib/music-surfaces.mjs';
const e=(id,date,type='single',featured=false)=>({id,data:{date,type,featured}});
test('최신 음악은 고정 slug·featured보다 실제 발행시각 우선',()=>{const p=musicPublication([e('i-almost-called-you','2026-12-28','single',true),e('newest','2026-12-31'),e('list','2027-01-01','playlist')]);assert.equal(p.latest.id,'newest');assert.equal(p.playlists.length,1)});
const fixture=()=>({latest:'new',cards:['new'],playlists:[{id:'PLx',music_id:'series',url:'https://www.youtube.com/playlist?list=PLx',items:[{video_id:'video'}]}],home:'data-latest-music="new" data-music-id="new"',music:'data-featured-music="new" data-music-id="new" https://www.youtube.com/playlist?list=PLx',details:{series:'https://www.youtube.com/playlist?list=PLx https://youtu.be/video'},sitemap:'/base/music/series/',base:'/base/'});
test('상세만 존재하고 메인 누락이면 실패',()=>{const f=fixture();f.home='';assert.throws(()=>assertMusicSurfaces(f),/메인/)});
test('재생목록 누락·수록 영상 누락·사이트맵 누락이면 실패',()=>{for(const key of ['music','details','sitemap']){const f=fixture();f[key]=key==='details'?{series:f.playlists[0].url}:'';assert.throws(()=>assertMusicSurfaces(f));}});
test('모든 공개 영역이 일치하면 통과',()=>assert.doesNotThrow(()=>assertMusicSurfaces(fixture())));
