import fs from 'node:fs';
import catalog from '../src/data/playlist-catalog.json' with {type:'json'};
const ids=new Set();const pending=[];
for(const row of catalog){
 if(ids.has(row.series_id))throw Error('중복 시리즈 ID');ids.add(row.series_id);
 if(!row.cover||!/^[a-f0-9]{64}$/.test(row.cover_hash||'')){pending.push(row.series_id);continue;}
 for(const width of [480,960,1600])if(!fs.existsSync(`public/${row.cover}-${width}.webp`))throw Error('대표 이미지 변형 누락 '+row.series_id);
 if(!row.alt_ko||!row.alt_en)throw Error('대체 텍스트 누락');
}
if(catalog.length!==8)throw Error('상시 플레이리스트 8종 필요');
if(pending.length){if(process.env.PLAYLIST_PREVIEW!=='1')throw Error('운영 반영 보류: 확정 대표 이미지 누락 '+pending.join(', '));console.log('미완성 비공개 미리보기: 원본 대조 대기 '+pending.join(', '));}else console.log('대표 이미지 8종 경로·원본 해시·한영 대체 텍스트 통과');
