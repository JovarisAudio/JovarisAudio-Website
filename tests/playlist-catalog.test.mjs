import {test} from 'node:test';
import assert from 'node:assert/strict';
import {playlistCatalog} from '../src/lib/playlist-catalog.mjs';
test('미공개 링크를 만들지 않고 실제 등록곡만 집계한다',()=>{
 const tracks=[{id:'one'},{id:'two'}];
 const rows=playlistCatalog(tracks,[{music_id:'room-to-play',url:'https://example.invalid/list',items:[{music_id:'one'},{music_id:'two'},{video_id:'short'},{music_id:'not-published'}]}]);
 assert.equal(rows.length,8);assert.equal(rows[0].trackCount,2);assert.equal(rows[0].videoCount,4);
 for(const row of rows.filter(r=>r.music_id===null)){assert.equal(row.list,undefined);assert.equal(row.trackCount,0);}
 assert.deepEqual(rows.map(r=>r.series_id),['room_to_play','quiet_hustle','neon_drive','sunroof_drive','you_home','open_air','life_apparently','orange_crush']);
});
