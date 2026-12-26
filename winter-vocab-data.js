/* ⛄ 방학기간 영어단어 — 단어 데이터 파일
 * 책: 『중학영단어 총정리 한권으로 끝내기』 (홍석현 · 쏠티북스 · ISBN 979-11-88005-16-1)
 *
 * ▶ 책 사진을 보고 단어를 채우는 방법
 *   [1단계 elem400] · [2단계 mid1]  →  words 배열에 아래 형식으로 이어서 넣으세요.
 *        { en: "apple", ko: "사과", pos: "n.", ex: "" },
 *      · en : 영어 단어(숙어도 가능) — 꼭 있어야 해요
 *      · ko : 한국어 뜻 — 꼭 있어야 해요 (뜻이 여러 개면 "사과, 풋사과" 처럼 쉼표로)
 *      · pos: 품사 — 모르면 "" (화면에 [n.] 처럼 작게 보여요)
 *      · ex : 예문 — 없으면 "" (정답 확인한 뒤에 보여요)
 *      · alt: (선택) 뜻이 같은 다른 영어 단어 — 철자 시험에서 써도 정답으로 봐 줘요.
 *             예) { en: "near", ko: "가까운", pos: "형", ex: "", alt: ["close"] }
 *             여러 개면 alt: ["close", "nearby"] 처럼. 필요 없으면 빼도 돼요.
 *
 *   [3단계 mid2]  →  days 안에 Day별로 넣으세요. key는 "Day 01" ~ "Day 20" 형식(또는 "1").
 *        days: {
 *          "Day 01": [ { en: "apple", ko: "사과", pos: "n.", ex: "" } ],
 *          "Day 02": [ { en: "book",  ko: "책",   pos: "n.", ex: "" } ]
 *        }
 *
 *   ※ 같은 곳에 같은 영어 단어가 두 번 들어가면 하나만 씁니다.
 *   ※ 저장하고 GitHub에 올리면(푸시) 페이지에 반영돼요 (보통 몇 분 안).
 *   ※ 지금은 빈 칸만 잡아 둔 상태예요 — 책 사진을 보고 여기만 채우면 돼요.
 */
window.WINTER_VOCAB = {
  elem400: {
    title: "1단계 · 초등 필수 400",
    short: "1단계 · 초등 400",
    desc: "철자 100% · 하루 랜덤 30문제",
    mode: "random",
    dailyCount: 30,
    spellingRatio: 1.0,
    words: []
  },
  mid1: {
    title: "2단계 · 중학 1 (Day 01~15)",
    short: "2단계 · 중학 1",
    desc: "철자 70% · 뜻 30% · 하루 랜덤 30문제",
    mode: "random",
    dailyCount: 30,
    spellingRatio: 0.7,
    words: []
  },
  mid2: {
    title: "3단계 · 중학 2 (Day 01~20)",
    short: "3단계 · 중학 2",
    desc: "철자 50% · 뜻 50% · 공부한 Day 체크 → 랜덤 30문제",
    mode: "day",
    dailyCount: 30,
    spellingRatio: 0.5,
    totalDays: 20,
    days: {}
  }
};
