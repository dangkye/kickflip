# 실행

    python3 -m http.server 8000

http://localhost:8000 접속 (파일 더블클릭으로 열면 유튜브가 막힐 수 있음).

콘텐츠는 js/data/data.js에서 수정: photos [{src,date,url,source,desc}], 장소의 img/x/y, 지도의 color/playlist. 지도 추가 시 version을 올리면 새 편지를 쓸 수 있음.

# 폴더 구조

    css/        화면 스타일
    js/data/    콘텐츠 데이터
    js/common/  저장소, DOM 도우미, 팝업
    js/map/     지도, 스케이트보드, 장소 그림
    js/note/    종이 쪽지, 슬라이드, 추억과 코멘트
    js/letter/  LETTER BOX
    js/music/   음악 플레이어
    assets/     직접 넣을 그림과 사진
