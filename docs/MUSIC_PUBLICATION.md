# 음악·재생목록 발행 완료 기준

기존 작품별 통합 승인에 아래 검사를 포함한다. 별도 승인 단계는 추가하지 않는다.

## 데이터와 표시

- 공개 음악 원문: `content/music/*.md`. 기존 URL과 검수한 한영 원문을 유지한다.
- `src/lib/music-publication.mjs`: 메인 대표·메인 Music 카드·Featured Music·Music Archive의 단일 선택 기준. 실제 공개 시각 내림차순이며, featured나 특정 slug를 앞세우지 않는다. 같은 날짜에 여러 곡을 발행하면 공식 API의 시각까지 기록한다.
- `LatestHomePage.astro` 및 `MusicIndex.astro`를 현재 Home/Music 진입점에서 사용한다. 보존 중인 예전 HomePage와 동적 Music 분기는 현재 진입점이 아니다.
- `type: playlist`: 실제 YouTube 재생목록만 사용한다. Vol.1–8 및 9곡 합본은 `album`이다. 전체 합본 영상과 재생목록을 같은 것으로 취급하지 않는다.
- `src/data/music-playlists.json`: 공식 채널의 공개 재생목록 전수 대조 결과. 실제 ID·URL·순서대로 수록 영상·홈페이지 대응 ID·대표 이미지 출처를 보관한다. 수록 영상 수는 Shorts·합본을 포함하므로 고유 곡 수로 표기하지 않는다.
- 새로운 시리즈는 같은 형식의 공개 재생목록 원문과 검수한 영어판을 추가한다. 새 재생목록을 임의로 생성하지 않는다.
- 비공개·발행 보류 합본은 공개 링크로 연결하지 않는다. 기존 미반영 원고를 자동으로 가져오지 않는다.

## 발행 자동화 인계 계약

기존 읽기 전용 YouTube API 연결로 `playlists` 전체 페이지와 각 `playlistItems` 전체 페이지를 조회한다. 공개 항목만 수집한다. 인증정보는 홈페이지 저장소로 전달하지 않는다.

`MUSIC_PUBLIC_INVENTORY`로 전달할 JSON 형식:

```json
{"channel":"UCWXbVrw1ESgiotwmO4zOlnA","pagination_complete":true,"playlists":[{"id":"실제 ID","members":[{"contentDetails":{"videoId":"실제 영상 ID"}}]}]}
```

작품 공개 후의 최신 응답으로 대조한다. 과거 파일을 새 조회로 간주하지 않는다. 재생목록 목록 또는 수록 영상 순서가 다르면 완료하지 않는다.

1. `pnpm build`: 기존 빌드와 Music 공개 영역 검사.
2. `pnpm test`: 정렬·누락 차단 및 기존 시험.
3. `pnpm qa`: 전체 내부 링크·에셋·공개 제외 검사.
4. `MUSIC_PUBLIC_INVENTORY=/실제/조회.json pnpm music:release:qa`: 공식 전수 목록·수록 관계와 사이트 결과 일치.
5. 한영 상세, 메인 대표와 최신 카드, Music 목록·Featured·Archive, 해당 시리즈 재생목록·수록곡, 공개 합본, Journal 연결, 사이트맵, 모바일·태블릿·데스크톱을 확인한다.
6. 기존 서명된 동일 산출물 경로로 배포한 뒤 실제 공개 URL의 응답·산출물 해시와 같은 항목을 다시 확인한다.

상세 페이지만 생성된 경우, API 대조가 미완료인 경우, 재생목록·메인·한영 링크가 누락된 경우는 홈페이지 발행 완료가 아니다. 재생목록이 없는 것이 확인된 독립 작품은 적용 제외 사유를 명시한다.

음악 원고·자산은 기존 제작/원고 저장소가 기준이다. 여기에 인증정보·미공개 원고나 원본 음원을 복제하지 않는다. GA4·개인정보 동의와 기존 배포 권한은 변경하지 않는다.
