# seola-quiz
## 📒 오답 노트 자동 복습

- 화면: `review.html`(펭귄 공부방 전용) · `seolhun/review.html`(수달 공부방 전용) · `arcade-review.html`(펭귄 공부방 미니게임 복습, 중학 영단어만). 각 공부방 하단 탭의 '오답'으로 들어가요.
- 분리: 두 오답 노트와 미니게임은 서로 섞이지 않아요. 펭귄 공부방 화면에는 설훈 기록이, 수달 공부방 화면에는 설아 기록이 나오지 않아요.
- 저장: 새 저장소 없이 `seola_review` · `wv_wrong_*` · `seolhun_v2.wbox` 에 칸(`n` `at` `st` `due` `sj`)만 덧붙여요. 미니게임 최고 기록은 `arcade_best_v1`.
- 일정: 틀린 다음날 → 3일 → 7일. 세 번 맞히면 졸업, 틀리면 처음 단계.
- 범위: 공부 문제(study.html), 방학 영단어, seolhun/ 오답 상자. q1~q11 회차 시험·받아쓰기·읽기 연습은 아직 모으지 않아요.

```bash
node tests/verify_review.mjs
node tests/e2e_review.mjs
```

첫 줄은 문항 수·구문·링크·모서리·복습 일정 검사, 둘째 줄은 390px 브라우저 확인(playwright 필요)이에요.
