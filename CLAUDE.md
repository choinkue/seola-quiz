# CLAUDE.md — seola-quiz

> 초등 자녀의 공부 기록·퀴즈·오답 복습 웹앱. **빌드 0 · 순수 HTML/CSS/JS · localStorage 저장** · GitHub Pages 배포. 서버·계정·로그인 없음.

## 주요 디렉터리

| 경로 | 내용 |
|---|---|
| `index.html` · `study.html` + `study-*.js` | 학습 일과 노트 · 문제 풀이(문제 데이터) |
| `winter-vocab.html` + `winter-vocab-data.js` · `winter.html` | 방학 영단어 |
| `review.html` + `review.js` | 오답 노트 자동 복습(틀린 다음날 → 3일 → 7일, 세 번 맞히면 졸업) |
| `arcade-review.html` + `arcade-review.js` | 미니게임 복습 |
| `seolhun/` | 둘째 아이 학습 페이지(`index.html` · `bank.js` · `preview.js` · `*.json`) |
| `q1/` ~ `q11/` | 회차 시험 |
| `dad.html` · `report.js` · `common.js` · `theme.css` | 학부모 현황 · 공통 스크립트 · 테마 |
| `fonts/` | 로컬 글꼴(Jua, SIL OFL) |
| `white-label/` | 템플릿 배포판(`verify.mjs` 포함) |
| `tests/` | `verify_review.mjs` · `verify_arcade.mjs` · `e2e_review.mjs`(Playwright) |
| `.github/` | PR 템플릿(`pull_request_template.md`) · CI 가드 |

## 실행 · 검증

```bash
python3 -m http.server 8000              # 로컬 확인
for f in *.js seolhun/*.js tests/*.mjs; do node --check "$f"; done   # JS 구문
node tests/verify_review.mjs [기준커밋]  # 오답 노트 변경 전용 — 해당 브랜치에서만
node tests/verify_arcade.mjs [기준커밋]  # 미니게임 복습 변경 전용 — 해당 브랜치에서만
node tests/e2e_review.mjs [스크린샷폴더] # 390px 브라우저(playwright 필요)
```

## 작업 규칙

1. **`main` 직접 push 금지** — 새 브랜치 → **Draft PR**. 머지는 사람이 한다.
2. **개인정보·시크릿 0** — 아이 이름·사진·학교·위치·이메일·전화·토큰을 새 파일·테스트·문서에 넣지 않는다. 비밀값은 커밋하지 않는다.
3. **저장은 `localStorage`만** — 새 저장소·계정·로그인을 만들지 않는다. 기존 키(`seola_review` · `wv_wrong_*` · `seolhun_v2.wbox`)와 칸(`n` `at` `st` `due` `sj`)을 보존하고, 깨진 기록은 덮어쓰지 않는다.
4. **새 화면·새 파일은 `border-radius: 0`** — 기존 `theme.css`의 둥근 스타일을 새로 들이지 않는다(새 페이지는 `border-radius:0px!important` 리셋).
5. **외부 CDN·외부 폰트 0** — 글꼴은 `fonts/` 로컬, 외부 전송은 차단. 새 외부 요청을 넣지 않는다.
6. **문제 데이터는 무손실** — `study-data.js` · `study-winter.js` · `study-hackers.js` · `winter-vocab-data.js` · `seolhun/bank.js` · `q*/` 문항을 지우거나 바꾸지 않는다.
7. **390px 우선** — 가로 넘침 0, 터치 타깃 유지, 모바일에서 먼저 확인한다.
8. **검증 결과를 PR 본문에 적는다** — `.github/pull_request_template.md` 체크리스트를 채운다.

## 커밋 · PR

- 커밋: `feat:` · `fix:` · `docs:` · `chore:` · `data:` 접두사 + 한 줄 요약.
- PR은 **Draft**로 열고, 본문에 실행한 검증 명령과 결과를 붙인다.
- 머지·배포·라이브 확인은 사람이 한다.

## 하지 말 것

- 확인하지 않은 URL · 수치 · 이미지 넣기
- `main` 으로 직접 push · 자동 머지 · 외부 게시 · 결제
- 비밀값 · 개인정보를 코드 · 문서 · 커밋 메시지에 남기기
