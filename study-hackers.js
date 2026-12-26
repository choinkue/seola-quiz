/* 📘 해커스 2권 자가 진도 (중학영문법 2학년 Ch.1~18 · Reading Smart Level 2 UNIT 01~10)
   교재 원문을 옮기지 않고 단원 개념으로 새로 만든 문제·지문입니다.
   문제: [질문, 정답, 해설, [오답, 왜 오답인지], [오답, 이유], [오답, 이유]]
   단원 id(g1~g18, r1~r10)는 진도 체크 저장에, 단원 이름은 복습·정복도 저장에 쓰여요. 바꾸지 마세요. */
(function(){
const Q=r=>{const why={};r.slice(3).forEach(w=>why[w[0]]=w[1]);return {q:r[0],c:[r[1],...r.slice(3).map(w=>w[0])],a:0,e:r[2],why}};
const G=(n,name,lines,table,tip,rows)=>({id:"g"+n,name:"Ch."+String(n).padStart(2,"0")+" "+name,note:{title:"📌 문법 핵심 정리",lines,table,tip},qs:rows.map(Q)});
const R=(n,topic,lines,words,tip,rows)=>({id:"r"+n,name:"UNIT "+String(n).padStart(2,"0")+" "+topic,note:{title:"📒 핵심 단어장 & 지문 독해 팁",lines,table:[["단어","뜻"],...words],tip},qs:rows.map(Q)});

const grammar=[
G(1,"문장의 형식",
["2형식: 주어 + 동사(be·become·look·feel·sound·taste·smell) + 보어(명사/형용사)","4형식: 주어 + 수여동사 + ~에게(간접목적어) + ~을(직접목적어)","4→3형식: give류는 to, buy·make·cook류는 for, ask는 of","5형식: 목적어 뒤에 보어(명사·형용사·to부정사·원형)"],
[["동사","목적격보어","예"],["make, call","명사/형용사","make me happy"],["want, ask, tell","to부정사","want you to come"],["make, let, have(사역)","동사원형","let me go"],["see, hear, feel(지각)","원형/-ing","saw him run"]],
"감각동사 뒤에는 부사(-ly)가 아니라 형용사!",[
["빈칸에 알맞은 것은?\n\nThis soup smells ( ).","good","[2형식] 감각동사 smell 뒤의 보어는 형용사예요.",["well","well은 주로 부사(잘)예요. 감각동사 보어 자리에는 형용사가 와야 해요."],["nicely","-ly 부사는 보어가 될 수 없어요. 해석이 '좋게'여도 형용사를 써요."],["like good","look/smell like 뒤에는 명사가 와요. 형용사 good 앞에는 like를 쓰지 않아요."]],
["빈칸에 알맞은 것은?\n\nMom made a cake ( ) me.","for","[4→3형식] make·buy·cook처럼 '누군가를 위해' 하는 동사는 for를 써요.",["to","to는 give·send·show·teach처럼 '전달'하는 동사와 써요."],["of","of는 ask를 3형식으로 바꿀 때 써요."],["at","수여동사의 3형식 전환에는 at을 쓰지 않아요."]],
["빈칸에 알맞은 것은?\n\nDad wants me ( ) breakfast every day.","to eat","[5형식] want는 목적격보어로 to부정사를 가져요.",["eat","동사원형 보어는 사역동사·지각동사에만 써요. want는 아니에요."],["eating","want + 목적어 뒤에는 -ing를 쓰지 않아요."],["ate","보어 자리에는 시제가 있는 동사(과거형)를 둘 수 없어요."]],
["어법상 틀린 부분을 바르게 고친 것은?\n\nThe teacher let us to use our phones.","let us use","[사역동사] let + 목적어 + 동사원형",["let us using","let 뒤 목적격보어는 -ing가 아니라 원형이에요."],["let us used","목적어 us가 직접 '사용하는' 능동 관계라 과거분사는 안 돼요."],["let to us use","let 다음에는 전치사 없이 바로 목적어가 와요."]],
["다음 중 4형식 문장은?","He sent his friend a letter.","[4형식] 동사 + 사람(~에게) + 사물(~을)",["He sent a letter to his friend.","to his friend가 전치사구라서 3형식이에요."],["He looks very happy.","주어 + 동사 + 보어인 2형식이에요."],["They call the dog Max.","Max = the dog인 목적격보어가 있는 5형식이에요."]],
["빈칸에 알맞은 것은?\n\nI saw a boy ( ) across the street.","run","[지각동사] see + 목적어 + 동사원형(또는 -ing)",["to run","지각동사의 목적격보어에는 to부정사를 쓰지 않아요."],["ran","saw가 이미 문장의 동사라 과거형을 또 쓸 수 없어요."],["runs","목적격보어는 주어의 수에 맞춰 -s를 붙이지 않아요."]]
]),
G(2,"다양한 문장의 종류",
["명령문 + and: ~해라, 그러면 / 명령문 + or: ~해라, 그렇지 않으면","감탄문: What + a/an + 형용사 + 명사 + 주어 + 동사!","감탄문: How + 형용사/부사 + 주어 + 동사!","부가의문문: 긍정문 뒤엔 부정, 부정문 뒤엔 긍정 (동사·시제 일치)"],
[["문장","부가의문문"],["You are tired,","aren't you?"],["She can't swim,","can she?"],["He likes pizza,","doesn't he?"],["Let's go,","shall we?"]],
"간접의문문은 '의문사 + 주어 + 동사' 순서!",[
["빈칸에 알맞은 것은?\n\n( ) a beautiful flower it is!","What","[감탄문] 뒤에 a + 형용사 + 명사가 있으면 What",["How","How 감탄문은 'How beautiful the flower is!'처럼 a + 명사가 없을 때 써요."],["Very","Very는 감탄문을 만들 수 없어요."],["Which","Which는 '어느 것'을 묻는 의문사예요."]],
["빈칸에 알맞은 것은?\n\nYour brother likes soccer, ( )?","doesn't he","[부가의문문] 일반동사 현재 3인칭 긍정 → doesn't + 대명사",["isn't he","be동사 문장이 아니라 일반동사 likes예요."],["does he","앞이 긍정문이면 부가의문문은 부정이어야 해요."],["don't he","주어가 3인칭 단수라 doesn't를 써요."]],
["빈칸에 알맞은 것은?\n\nHurry up, ( ) you will miss the bus.","or","[명령문 + or] 서둘러, 그렇지 않으면 ~",["and","and는 '그러면 (좋은 결과)'이라 버스를 놓친다는 말과 안 맞아요."],["but","명령문 뒤 조건의 결과는 but으로 잇지 않아요."],["so","so는 '그래서'라 명령문의 결과 표현이 되지 않아요."]],
["어법에 맞게 고친 것은?\n\nDo you know where does he live?","Do you know where he lives?","[간접의문문] 의문사 + 주어 + 동사, 3인칭 단수 -s",["Do you know where does he lives?","간접의문문에서는 does를 쓰지 않아요."],["Do you know where lives he?","주어와 동사의 순서가 뒤바뀌었어요."],["Do you know where he live?","주어 he에는 동사에 -s가 필요해요(수일치)."]],
["빈칸에 알맞은 것은?\n\nLet's take a walk, ( )?","shall we","[부가의문문] Let's ~ → shall we?",["will you","will you는 일반 명령문의 부가의문문이에요."],["don't we","Let's 문장은 don't로 받지 않아요."],["are we","be동사 문장이 아니에요."]],
["빈칸에 알맞은 것은?\n\n( ) fast the cheetah runs!","How","[감탄문] 부사 fast만 강조 → How + 부사 + 주어 + 동사",["What","What 뒤에는 명사가 있어야 해요. 여기엔 부사뿐이에요."],["Which","선택을 묻는 의문사라 감탄문이 안 돼요."],["So","So는 문장 맨 앞에서 감탄문을 만들지 않아요."]]
]),
G(3,"시제",
["현재완료: have/has + p.p. (과거부터 지금까지 이어지는 일)","쓰임: 경험(ever, never) · 완료(just, already, yet) · 계속(for, since) · 결과","yesterday, ago, last ~, When ~? 는 과거시제와!","시간·조건 부사절(when, if)에서는 현재형이 미래를 대신해요."],
[["표현","뜻","예"],["for","~동안 (기간)","for three years"],["since","~부터 (시작점)","since 2020"],["have been to","가 본 적 있다","경험"],["have gone to","가 버렸다","지금 여기 없음"]],
"'과거 시점이 딱 찍혀 있으면' 현재완료 금지!",[
["빈칸에 알맞은 것은?\n\nI ( ) my homework an hour ago.","finished","[시제] ago는 명백한 과거 → 과거시제",["have finished","현재완료는 ago 같은 과거 시점 표현과 함께 쓸 수 없어요."],["finish","현재형은 반복되는 일·사실에 써요."],["will finish","ago는 지난 일인데 미래시제를 썼어요."]],
["빈칸에 알맞은 것은?\n\nShe has lived in Daegu ( ) 2021.","since","[현재완료 계속] since + 시작 시점",["for","for 뒤에는 '3년'처럼 기간의 길이가 와요."],["during","during은 'during the vacation'처럼 특정 기간 명사와, 보통 과거와 써요."],["from","'2021년부터 지금까지'는 현재완료에서 since를 써요."]],
["빈칸에 알맞은 것은?\n\nIf it ( ) tomorrow, we will stay home.","rains","[시간·조건 부사절] 미래의 일도 현재형 (주어 it → -s)",["will rain","if 조건절 안에서는 will을 쓰지 않아요."],["rain","주어 it은 3인칭 단수라 -s가 필요해요(수일치)."],["rained","tomorrow와 과거형은 맞지 않아요."]],
["빈칸에 알맞은 것은?\n\nHave you ever ( ) a whale?","seen","[현재완료 경험] have + 과거분사",["saw","saw는 과거형이에요. have 뒤에는 과거분사(seen)가 와요."],["see","have 뒤에 동사원형은 올 수 없어요."],["seeing","have + -ing는 현재완료 형태가 아니에요."]],
["빈칸에 알맞은 것은?\n\nMinji isn't here. She has ( ) to Japan.","gone","[현재완료 결과] have gone to: 가서 지금 여기 없음",["been","have been to는 '다녀온 적 있다'라 지금 없다는 말과 안 맞아요."],["went","has 뒤에는 과거형이 아니라 과거분사가 와요."],["go","has 뒤에 동사원형은 올 수 없어요."]],
["어법상 틀린 부분을 바르게 고친 것은?\n\nWhen have you bought the bag?","When did you buy","[시제] 특정 시점을 묻는 When은 과거시제",["When have you buy","have 뒤 원형도 틀렸고, When은 현재완료와 쓰지 않아요."],["When did you bought","did 뒤에는 동사원형이 와요."],["When you have bought","의문문 어순도 아니고 시제도 그대로 틀려요."]]
]),
G(4,"조동사",
["조동사 + 동사원형 (주어가 3인칭이어도 -s 없음)","can = be able to / must = have to (의무)","must not: ~하면 안 된다(금지) / don't have to: ~할 필요 없다","should: ~하는 게 좋다 / may: ~해도 된다, ~일지도 / used to: ~하곤 했다"],
[["표현","뜻"],["had better","~하는 편이 낫다 (부정: had better not)"],["would like to","~하고 싶다"],["must be","~임에 틀림없다"],["can't be","~일 리가 없다"]],
"have to와 don't have to는 뜻이 '금지'가 아니에요!",[
["빈칸에 알맞은 것은?\n\nTomorrow is Sunday. You ( ) get up early.","don't have to","[조동사] 일요일이니 '일찍 일어날 필요 없다'",["must not","must not은 '일어나면 안 된다'는 금지예요."],["can't","'일어날 수 없다'라는 뜻이라 어색해요."],["doesn't have to","주어가 You라 don't를 써요(수일치)."]],
["빈칸에 알맞은 것은?\n\nShe ( ) speak three languages.","can","[조동사] 조동사 + 원형, 능력",["cans","조동사에는 -s를 붙이지 않아요."],["is able","be able to에서 to가 빠졌어요."],["has","has 뒤에 바로 동사원형은 올 수 없어요(has to)."]],
["빈칸에 알맞은 것은?\n\nHe studied all night. He ( ) be tired.","must","[강한 추측] must be: ~임에 틀림없다",["can't","can't be는 '피곤할 리 없다'라 앞 문장과 반대예요."],["has","has be는 성립하지 않아요(has to be)."],["used","used to be는 '예전에 ~였다'이고 to도 빠졌어요."]],
["빈칸에 알맞은 것은?\n\nYou had better ( ) late again.","not be","[조동사] had better의 부정은 had better not + 원형",["don't be","had better 뒤에 don't를 함께 쓰지 않아요."],["not to be","had better 뒤에는 to 없이 원형이 와요."],["not are","조동사 뒤에는 원형 be를 써요."]],
["빈칸에 알맞은 것은?\n\nThere ( ) be a big tree here, but it is gone now.","used to","[used to] 지금은 없는 과거의 상태",["use to","긍정문에서는 used to(과거형)를 써요."],["would like to","'~하고 싶다'라는 뜻이에요."],["has to","'~해야 한다'라 지금은 없다는 말과 안 맞아요."]],
["어법에 맞는 문장은?","Students must wear uniforms.","[조동사] 조동사 + 동사원형",["Students must to wear uniforms.","must 뒤에는 to를 쓰지 않아요."],["Students must wearing uniforms.","조동사 뒤에는 -ing가 아니라 원형이에요."],["Students musts wear uniforms.","조동사는 형태가 변하지 않아요."]]
]),
G(5,"수동태",
["수동태: 주어 + be동사 + p.p. + by 행위자","시제는 be동사로: is made / was made / will be made","조동사 수동태: 조동사 + be + p.p.","행위자가 뻔하거나 모르면 by ~ 생략. happen·appear 같은 자동사는 수동태 불가"],
[["by가 아닌 전치사","뜻"],["be interested in","~에 관심 있다"],["be covered with","~로 덮여 있다"],["be filled with","~로 가득 차다"],["be known for","~로 유명하다"],["be made of / from","~로 만들어지다(성질 그대로/변함)"]],
"주어가 동작을 '당하면' 수동태!",[
["빈칸에 알맞은 것은?\n\nHangeul ( ) by King Sejong.","was created","[수동태·시제] 과거에 '만들어졌다' → was + p.p.",["created","한글이 스스로 만든 게 아니라 만들어진 것이라 be동사가 필요해요."],["is created","세종대왕 때는 과거라 was를 써요."],["was creating","be + -ing는 '만들고 있었다'라는 능동 진행형이에요."]],
["빈칸에 알맞은 것은?\n\nThese rooms ( ) every day.","are cleaned","[수동태·수일치] 복수 주어 + every day → are + p.p.",["is cleaned","주어 These rooms는 복수라 are를 써요."],["clean","방이 스스로 청소하지 않아요. 수동태가 필요해요."],["were cleaning","능동 진행형이고 every day와도 안 맞아요."]],
["빈칸에 알맞은 것은?\n\nThe work must ( ) by Friday.","be finished","[조동사 수동태] must + be + p.p.",["finished","일은 '끝내지는' 것이라 be가 필요해요."],["is finished","조동사 뒤에는 원형 be를 써요."],["be finish","be 뒤에는 과거분사 finished가 와요."]],
["빈칸에 알맞은 것은?\n\nThe mountain is covered ( ) snow.","with","[수동태] be covered with: ~로 덮여 있다",["by","covered는 덮은 재료를 말할 때 with를 써요."],["in of","전치사 두 개를 겹쳐 쓰지 않아요."],["for","be known for처럼 '이유'를 나타낼 때 써요."]],
["다음 문장을 수동태로 바르게 바꾼 것은?\n\nTom broke the window.","The window was broken by Tom.","[태 전환] 목적어 → 주어, 과거 → was + p.p.",["The window is broken by Tom.","원래 문장이 과거(broke)라 was여야 해요."],["The window was broke by Tom.","과거분사는 broken이에요."],["Tom was broken by the window.","행위자와 대상이 뒤바뀌었어요."]],
["어법상 올바른 문장은?","An accident happened last night.","[자동사] happen은 목적어가 없어 수동태가 안 돼요.",["An accident was happened last night.","happen은 자동사라 be + p.p.를 쓸 수 없어요."],["An accident has happened last night.","last night는 과거 표현이라 현재완료를 못 써요."],["An accident happening last night.","문장의 동사가 없어요."]]
]),
G(6,"부정사",
["명사적 용법: ~하는 것 (주어·목적어·보어)","형용사적 용법: ~할, ~하는 (명사 뒤에서 꾸밈)","부사적 용법: ~하기 위해(목적), ~해서(감정의 원인)","가주어 It ~ to / 의문사 + to / too ~ to / enough to"],
[["구문","뜻"],["too + 형 + to","너무 ~해서 …할 수 없다"],["형 + enough to","…할 만큼 충분히 ~한"],["what to do","무엇을 할지"],["It is ~ for 사람 to","(사람이) …하는 것은 ~하다"]],
"사람의 성격(kind, nice)은 It is ~ of 사람 to!",[
["빈칸에 알맞은 것은?\n\nI have many things ( ) today.","to do","[형용사적 용법] 명사 things를 꾸며 '해야 할 일'",["do","동사원형은 명사를 뒤에서 꾸밀 수 없어요."],["did","have가 동사라 과거형을 또 쓸 수 없어요."],["for do","for 뒤에 동사원형은 올 수 없어요."]],
["빈칸에 알맞은 것은?\n\n( ) is fun to learn new things.","It","[가주어] It ~ to부정사",["That","가주어 자리에는 It을 써요."],["This","This는 가주어 역할을 하지 않아요."],["There","There is 뒤에는 명사가 주어로 와야 해요."]],
["빈칸에 알맞은 것은?\n\nIt was kind ( ) you to help me.","of","[의미상 주어] 성격 형용사(kind) + of + 사람",["for","for는 easy, important처럼 일의 성질을 말할 때 써요."],["to","의미상 주어에는 to를 쓰지 않아요."],["with","의미상 주어에는 with를 쓰지 않아요."]],
["빈칸에 알맞은 것은?\n\nThe box is ( ) heavy to carry.","too","[too ~ to] 너무 무거워서 들 수 없다",["so","so는 'so ~ that' 구문에 써요. to부정사와는 짝이 아니에요."],["very","very ~ to에는 '…할 수 없다'는 뜻이 없어요."],["enough","enough는 형용사 뒤에 써요(heavy enough)."]],
["빈칸에 알맞은 것은?\n\nI don't know what ( ) for the party.","to wear","[의문사 + to] 무엇을 입을지",["wear","의문사 뒤에 주어 없이 원형만 올 수 없어요."],["wearing","의문사 + -ing는 이 구문이 아니에요."],["to wearing","to부정사의 to 뒤에는 원형이 와요."]],
["to부정사가 '~하기 위해'라는 뜻으로 쓰인 문장은?","He ran to catch the bus.","[부사적 용법] 달린 '목적'",["His dream is to fly.","be동사의 보어(~하는 것)인 명사적 용법이에요."],["I want to sleep.","want의 목적어인 명사적 용법이에요."],["She needs a chair to sit on.","명사 chair를 꾸미는 형용사적 용법이에요."]]
]),
G(7,"동명사",
["동명사(-ing): ~하는 것. 주어·목적어·보어·전치사의 목적어","동명사 주어는 단수 취급","동명사를 목적어로: enjoy, finish, mind, keep, avoid, give up, practice","to부정사를 목적어로: want, hope, decide, plan, promise, wish"],
[["동사","-ing일 때","to V일 때"],["remember","(했던 것) 기억","(해야 할 것) 기억"],["forget","했던 것을 잊다","할 것을 잊다"],["stop","~하기를 멈추다","~하려고 멈추다"],["try","시험 삼아 해 보다","~하려고 애쓰다"]],
"전치사 뒤 동사는 무조건 -ing!",[
["빈칸에 알맞은 것은?\n\nWe enjoyed ( ) board games.","playing","[동명사] enjoy + -ing",["to play","enjoy는 to부정사를 목적어로 쓰지 않아요."],["play","동사 뒤에 원형을 바로 붙일 수 없어요."],["played","과거형은 목적어가 될 수 없어요."]],
["빈칸에 알맞은 것은?\n\nShe decided ( ) the guitar.","to learn","[to부정사 목적어] decide + to V",["learning","decide는 동명사를 목적어로 쓰지 않아요."],["learn","decide 뒤에는 to가 필요해요."],["learned","시제 동사를 하나 더 쓸 수 없어요."]],
["빈칸에 알맞은 것은?\n\nReading books ( ) my hobby.","is","[수일치] 동명사 주어는 단수",["are","books가 아니라 'Reading books(읽는 것)' 전체가 주어라 단수예요."],["be","문장의 동사 자리에 원형은 올 수 없어요."],["being","being만으로는 문장의 동사가 될 수 없어요."]],
["빈칸에 알맞은 것은?\n\nThank you for ( ) me.","inviting","[전치사의 목적어] for + -ing",["invite","전치사 뒤에는 동사원형이 올 수 없어요."],["to invite","전치사 뒤에는 to부정사를 쓰지 않아요."],["invited","전치사 뒤에 과거형은 올 수 없어요."]],
["빈칸에 알맞은 것은?\n\nDon't forget ( ) the door when you leave.","to lock","[forget + to V] (앞으로) 잠글 것을 잊지 마",["locking","forget -ing는 '잠갔던 일을 잊다'라 당부와 안 맞아요."],["lock","forget 뒤에 원형을 바로 쓸 수 없어요."],["locked","과거형은 목적어가 될 수 없어요."]],
["빈칸에 알맞은 것은?\n\nIt started to rain, so they stopped ( ) soccer.","playing","[stop -ing] 비가 와서 축구하기를 멈춤",["to play","stop to play는 '축구하려고 멈추다'라 흐름과 반대예요."],["play","stop 뒤에 원형은 올 수 없어요."],["played","stopped 뒤에 과거형을 이어 쓸 수 없어요."]]
]),
G(8,"분사",
["현재분사(-ing): 능동·진행 (~하는)","과거분사(p.p.): 수동·완료 (~된)","분사가 혼자면 명사 앞, 다른 말이 딸리면 명사 뒤","감정: 감정을 일으키면 -ing, 감정을 느끼면 -ed"],
[["일으키는(-ing)","느끼는(-ed)"],["exciting","excited"],["boring","bored"],["surprising","surprised"],["interesting","interested"]],
"사람이 주어라고 무조건 -ed는 아니에요. 그 사람이 지루하게 '만들면' boring!",[
["빈칸에 알맞은 것은?\n\nThe movie was so ( ) that I fell asleep.","boring","[감정 분사] 영화가 지루함을 '일으킴' → -ing",["bored","bored는 '지루함을 느끼는'이라 사람에게 써요."],["bore","동사원형은 보어가 될 수 없어요."],["boredom","boredom은 명사라 so 뒤 보어로 어색해요."]],
["빈칸에 알맞은 것은?\n\nLook at the ( ) baby.","sleeping","[현재분사] 자고 있는 아기 (진행)",["slept","sleep은 자동사라 '잠 당한' 아기는 없어요."],["sleep","동사원형은 명사를 꾸밀 수 없어요."],["to sleeping","명사 앞에는 to를 붙이지 않아요."]],
["빈칸에 알맞은 것은?\n\nI found a ( ) window.","broken","[과거분사] 깨진 창문 (수동·완료)",["breaking","'깨고 있는 창문'이 되어 어색해요."],["broke","broke는 과거형이라 명사를 꾸밀 수 없어요."],["break","동사원형은 명사를 꾸밀 수 없어요."]],
["빈칸에 알맞은 것은?\n\nThe girl ( ) the piano is my sister.","playing","[분사의 후치 수식] 피아노를 치는(능동) 소녀",["plays","문장의 동사는 이미 is라 동사를 또 넣을 수 없어요."],["played","소녀가 '연주되는' 것이 아니에요."],["is playing","관계대명사 없이 is를 넣으면 동사가 두 개가 돼요."]],
["빈칸에 알맞은 것은?\n\nThis is a picture ( ) by my grandfather.","painted","[과거분사] 그려진 그림",["painting","그림은 그리는 게 아니라 그려지는 대상이에요."],["paints","동사 is가 있는데 동사를 또 쓸 수 없어요."],["was painted","앞에 which 없이 be동사를 쓰면 동사가 두 개예요."]],
["-ing가 '분사'로 쓰인 문장은?","The man standing there is our coach.","[분사 vs 동명사] 명사를 꾸미면 분사",["Standing is good for health.","주어로 쓰인 동명사예요."],["I enjoy swimming.","enjoy의 목적어인 동명사예요."],["My job is teaching.","'가르치는 일'(= 직업)을 뜻하는 동명사예요."]]
]),
G(9,"명사와 관사",
["셀 수 없는 명사(water, money, information, advice)는 a/an·-s 불가","수량은 단위로: a glass of water, two pieces of paper","a/an은 발음 기준: an hour, a university","the: 서로 아는 것, 하나뿐인 것, 악기 앞 / 식사·운동·과목 앞에는 관사 X"],
[["단위","예"],["a cup of","coffee, tea"],["a slice of","pizza, bread"],["a bottle of","water, juice"],["a pair of","shoes, glasses"]],
"복수는 단위명사에 -s: two cups of tea",[
["빈칸에 알맞은 것은?\n\nI need two ( ).","pieces of paper","[셀 수 없는 명사] 단위명사를 복수로",["papers","'종이'의 뜻인 paper는 셀 수 없어요. papers는 서류·신문이에요."],["piece of papers","-s는 paper가 아니라 piece에 붙여요."],["pieces of papers","paper는 복수형으로 만들지 않아요."]],
["빈칸에 알맞은 것은?\n\nWe waited for ( ) hour.","an","[관사] hour는 h가 묵음 → 모음 발음",["a","철자는 h지만 발음이 모음으로 시작해요."],["the one","'한 시간'은 an hour예요."],["any","긍정문에서 '한 시간'의 뜻으로 any를 쓰지 않아요."]],
["빈칸에 알맞은 것은?\n\nShe can play ( ) violin.","the","[관사] play + the + 악기",["a","악기 연주에는 the를 써요."],["an","violin은 자음 발음이고, 악기 앞에는 the예요."],["to","play는 to 없이 바로 목적어를 가져요."]],
["빈칸에 알맞은 것은?\n\nLet's play ( ) after school.","soccer","[무관사] 운동 경기 앞에는 관사를 쓰지 않아요.",["the soccer","the는 악기에 붙이고 운동에는 붙이지 않아요."],["a soccer","운동 이름은 a를 붙이지 않아요."],["soccers","운동 이름은 복수형이 없어요."]],
["어법상 올바른 문장은?","He gave me some good advice.","[셀 수 없는 명사] advice는 a·-s 불가",["He gave me a good advice.","advice 앞에는 a를 붙일 수 없어요."],["He gave me good advices.","advice는 복수형이 없어요."],["He gave me many good advice.","셀 수 없는 명사에는 many 대신 much를 써요."]],
["빈칸에 알맞은 것은?\n\n( ) sun rises in the east.","The","[관사] 세상에 하나뿐인 것은 the",["A","해는 여러 개 중 하나가 아니에요."],["An","sun은 자음으로 시작하고, 유일한 것이라 the예요."],["Some","'어떤 해'라는 뜻이 되어 어색해요."]]
]),
G(10,"대명사",
["one: 앞에 나온 '같은 종류' 하나 / it: 바로 그것","하나·다른 하나: one ~ the other / 셋: one, another, the other","some ~ others: 일부는 ~, 다른 일부는 ~","재귀대명사: 주어=목적어일 때, 또는 '직접' 강조"],
[["표현","수일치"],["each + 단수명사","단수 동사"],["every + 단수명사","단수 동사"],["all + 복수명사","복수 동사"],["both A and B","복수 동사"]],
"each, every 뒤에는 단수명사 + 단수동사!",[
["빈칸에 알맞은 것은?\n\nI lost my umbrella. I need to buy ( ).","one","[대명사] 같은 종류의 아무 것 하나",["it","it은 잃어버린 '바로 그 우산'이라 새로 살 수 없어요."],["them","우산은 하나라 복수 대명사를 쓰지 않아요."],["that","that은 '아무 우산 하나'를 뜻하지 못해요."]],
["빈칸에 알맞은 것은?\n\nI have two pets. One is a dog, and ( ) is a cat.","the other","[부정대명사] 둘 중 나머지 하나",["another","another는 남은 것이 더 있을 때 '또 하나'예요."],["other","other는 혼자 주어로 쓰지 못해요."],["others","뒤 동사가 is라 복수형은 안 돼요(수일치)."]],
["빈칸에 알맞은 것은?\n\nEvery student ( ) a locker.","has","[수일치] every + 단수명사 → 단수 동사",["have","every는 '모두'라는 뜻이어도 단수 취급해요."],["are having","단수 취급이고, 소유의 have는 진행형을 쓰지 않아요."],["having","문장의 동사가 될 수 없어요."]],
["빈칸에 알맞은 것은?\n\nHe cut ( ) while cooking.","himself","[재귀대명사] 주어 He = 목적어",["him","him은 '다른 남자'를 가리키게 돼요."],["his","소유격 뒤에는 명사가 필요해요."],["hisself","hisself라는 단어는 없어요."]],
["빈칸에 알맞은 것은?\n\nSome like summer, and ( ) like winter.","others","[some ~ others] 다른 일부 사람들",["other","other 뒤에는 명사가 있어야 해요."],["another","another는 단수라 like(복수 동사)와 안 맞아요."],["the other","'남은 한 명'이라는 단수 뜻이 돼요."]],
["빈칸에 알맞은 것은?\n\nBoth of them ( ) happy.","are","[수일치] both는 복수",["is","both는 '둘 다'라 복수 동사를 써요."],["be","문장의 동사 자리에 원형은 올 수 없어요."],["was","주어가 복수라 과거여도 were여야 해요."]]
]),
G(11,"형용사",
["명사 수식 또는 보어로 쓰여요.","-thing/-one/-body로 끝나면 형용사가 뒤에: something cold","many/a few/few + 셀 수 있는 명사, much/a little/little + 셀 수 없는 명사","the + 형용사 = ~한 사람들 (the young)"],
[["","셀 수 있음","셀 수 없음"],["많은","many","much"],["조금 있는","a few","a little"],["거의 없는","few","little"]],
"a가 붙으면 '조금 있다', 없으면 '거의 없다'",[
["빈칸에 알맞은 것은?\n\nI want to drink ( ).","something cold","[어순] -thing + 형용사",["cold something","something은 형용사가 뒤에서 꾸며요."],["something coldly","coldly는 부사라 명사를 꾸밀 수 없어요."],["anything colds","긍정 소망문이고 형용사에는 -s를 붙이지 않아요."]],
["빈칸에 알맞은 것은?\n\nThere is ( ) milk in the bottle. Let's share it.","a little","[수량] milk는 셀 수 없고, 나눌 만큼 '조금 있음'",["a few","a few는 셀 수 있는 복수명사에 써요."],["little","'거의 없다'라 나눠 마시자는 말과 안 맞아요."],["many","many는 셀 수 없는 명사에 못 써요."]],
["빈칸에 알맞은 것은?\n\nShe has ( ) friends, so she often feels lonely.","few","[수량] 친구가 '거의 없어서' 외로움",["a few","'몇 명 있다'라 외롭다는 결과와 어색해요."],["little","friends는 셀 수 있어서 little을 못 써요."],["much","much는 셀 수 없는 명사에 써요."]],
["빈칸에 알맞은 것은?\n\nHow ( ) money do you have?","much","[수량] money는 셀 수 없는 명사",["many","돈(money)은 셀 수 없는 명사예요."],["few","How few는 금액을 묻는 표현이 아니에요."],["lot","How lot이라는 표현은 없어요."]],
["빈칸에 알맞은 것은?\n\nThe rich ( ) not always happy.","are","[the + 형용사] '부자들' → 복수",["is","the rich = rich people이라 복수 동사예요."],["be","동사 자리에 원형은 올 수 없어요."],["being","문장의 동사가 될 수 없어요."]],
["형용사가 '보어'로 쓰인 문장은?","The sky is blue.","[형용사의 쓰임] be동사 뒤에서 주어를 설명",["I like the blue sky.","명사 sky를 앞에서 꾸미는 수식어예요."],["He has a new bike.","명사 bike를 꾸며요."],["I need something warm.","something을 뒤에서 꾸며요."]]
]),
G(12,"부사",
["동사·형용사·부사·문장 전체를 꾸며요. 보통 형용사 + ly","hard(열심히) ≠ hardly(거의 ~않다), late(늦게) ≠ lately(최근에), near ≠ nearly, high ≠ highly","빈도부사 위치: be동사·조동사 뒤, 일반동사 앞","타동사 + 부사: 목적어가 대명사면 가운데 (turn it on)"],
[["빈도부사","정도"],["always","100%"],["usually","보통"],["often","자주"],["sometimes","가끔"],["never","전혀"]],
"fast, early는 형용사와 부사 모양이 같아요.",[
["빈칸에 알맞은 것은?\n\nShe ( ) for school.","is never late","[빈도부사 위치] be동사 뒤",["never is late","빈도부사는 be동사 뒤에 와요."],["is late never","빈도부사를 문장 끝에 두지 않아요."],["is never lately","lately는 '최근에'라는 뜻이에요."]],
["빈칸에 알맞은 것은?\n\nHe studied ( ) and passed the test.","hard","[부사 뜻] hard = 열심히",["hardly","hardly는 '거의 ~않다'라 합격했다는 말과 반대예요."],["hardness","명사라 동사를 꾸밀 수 없어요."],["harden","'굳게 하다'라는 동사예요."]],
["빈칸에 알맞은 것은?\n\nThe radio is loud. Please ( ).","turn it down","[이어동사] 대명사 목적어는 동사와 부사 사이",["turn down it","대명사는 부사 뒤에 둘 수 없어요."],["it turn down","명령문은 동사로 시작해요."],["turn it up","'소리를 키우다'라 상황과 반대예요."]],
["빈칸에 알맞은 것은?\n\nI ( ) breakfast at seven.","usually eat","[빈도부사 위치] 일반동사 앞",["eat usually","일반동사는 빈도부사가 앞에 와요."],["usual eat","usual은 형용사라 동사를 꾸밀 수 없어요."],["usually eats","주어 I에는 -s를 붙이지 않아요(수일치)."]],
["빈칸에 알맞은 것은?\n\nThe baby is sleeping. Speak ( ).","quietly","[부사] 동사 speak를 꾸밈",["quiet","형용사는 동사를 꾸밀 수 없어요."],["quietness","명사예요."],["quite","quite는 '꽤'라는 다른 단어예요."]],
["early가 '부사'로 쓰인 문장은?","The bus arrived early.","[형용사 vs 부사] 동사 arrived를 꾸밈",["I had an early lunch.","명사 lunch를 꾸미는 형용사예요."],["He is an early bird.","명사 bird를 꾸미는 형용사예요."],["It was in the early morning.","명사 morning을 꾸며요."]]
]),
G(13,"비교구문",
["원급: as + 원급 + as (~만큼 …한) / not as[so] ~ as","비교급 + than, 강조는 much·even·far·a lot (very X)","최상급: the + 최상급 + in 장소 / of 기간·복수","the 비교급, the 비교급: ~할수록 더 …하다"],
[["원급","비교급","최상급"],["big","bigger","biggest"],["happy","happier","happiest"],["famous","more famous","most famous"],["good/well","better","best"],["bad","worse","worst"]],
"one of the + 최상급 + 복수명사!",[
["빈칸에 알맞은 것은?\n\nMinho is as ( ) as his father.","tall","[원급 비교] as + 원급 + as",["taller","as ~ as 사이에는 비교급이 못 들어가요."],["tallest","최상급은 the와 함께 써요."],["more tall","as ~ as 사이에는 원급만 써요."]],
["빈칸에 알맞은 것은?\n\nThis bag is ( ) heavier than that one.","much","[비교급 강조] much, even, far, a lot",["very","very는 비교급을 꾸밀 수 없어요."],["more","heavier가 이미 비교급이라 more를 겹쳐 쓰지 않아요."],["many","many는 셀 수 있는 명사를 꾸며요."]],
["빈칸에 알맞은 것은?\n\nHe is one of the best ( ) in Korea.","players","[one of the 최상급 + 복수명사]",["player","'~ 중 하나'라 뒤 명사는 복수여야 해요."],["playing","사람을 뜻하는 명사가 필요해요."],["player's","소유격 뒤에는 명사가 더 필요해요."]],
["빈칸에 알맞은 것은?\n\nThe more you practice, ( ) you become.","the better","[the 비교급, the 비교급]",["better","뒤에도 the를 붙여야 해요."],["the best","최상급이 아니라 비교급 자리예요."],["the more good","good의 비교급은 better예요."]],
["빈칸에 알맞은 것은?\n\nAugust is the ( ) month of the year.","hottest","[최상급] 단모음+단자음은 자음을 겹쳐 -est",["hotter","the ~ of the year는 최상급 자리예요."],["hotest","t를 한 번 더 써야 해요."],["most hot","짧은 형용사는 -est를 붙여요."]],
["다음 문장과 뜻이 같은 것은?\n\nA bike is not as fast as a car.","A car is faster than a bike.","[원급 ↔ 비교급] A는 B만큼 빠르지 않다 = B가 더 빠르다",["A bike is faster than a car.","비교 대상이 거꾸로예요."],["A bike is as fast as a car.","'똑같이 빠르다'라 not이 사라졌어요."],["A car is not faster than a bike.","원문과 반대 뜻이에요."]]
]),
G(14,"전치사",
["시간: at(시각) · on(날짜·요일) · in(월·계절·연도)","장소: at(지점) · on(표면) · in(안)","by(~까지 완료) vs until(~까지 계속)","for + 숫자 기간 / during + 특정 기간 명사"],
[["전치사","예"],["at","at 7:30, at noon"],["on","on Monday, on May 5"],["in","in July, in 2027, in winter"],["between","between A and B"],["among","셋 이상 사이"]],
"this, next, last 앞에는 전치사를 안 써요.",[
["빈칸에 알맞은 것은?\n\nMy birthday is ( ) May 3rd.","on","[시간 전치사] 날짜 앞 on",["in","in은 월만 있을 때(in May) 써요."],["at","at은 정확한 시각에 써요."],["to","to는 '~로'라는 방향이에요."]],
["빈칸에 알맞은 것은?\n\nYou should return the book ( ) Friday.","by","[by] 그때까지 '한 번 끝내는' 일",["until","until은 그때까지 '계속하는' 일에 써요. 반납은 한 번이에요."],["during","during 뒤에는 기간 명사가 와요."],["since","since는 '~부터'예요."]],
["빈칸에 알맞은 것은?\n\nI slept ( ) the movie.","during","[during] + 특정 기간 명사",["for","for 뒤에는 two hours처럼 숫자 기간이 와요."],["while","while은 접속사라 뒤에 주어 + 동사가 필요해요."],["between","between은 두 가지가 필요해요."]],
["빈칸에 알맞은 것은?\n\nThere is a picture ( ) the wall.","on","[장소] 벽 '표면'에 붙어 있음",["in","벽 속에 있다는 뜻이 돼요."],["at","at은 한 지점을 말해요. 표면에 붙은 것은 on이에요."],["between","between은 둘 사이라 and가 필요해요."]],
["빈칸에 알맞은 것은?\n\nThe bank is ( ) the library and the park.","between","[장소] between A and B",["among","among은 셋 이상 무리 사이에 써요."],["beside","beside는 '~ 옆'이라 and로 둘을 잇지 않아요."],["during","during은 시간 전치사예요."]],
["빈칸에 전치사가 필요 없는 문장은?","I will see you ( ) next week.","[전치사 생략] next/last/this + 시간",["The class starts ( ) 9 o'clock.","시각 앞에는 at이 필요해요."],["We ski ( ) winter.","계절 앞에는 in이 필요해요."],["They met ( ) Sunday.","요일 앞에는 on이 필요해요."]]
]),
G(15,"접속사",
["and/but/or/so: 대등하게 연결 (앞뒤 모양 같게)","when·before·after·while·until / because·though·if·unless","that: ~라는 것 (명사절)","both A and B · either A or B · neither A nor B · not only A but also B"],
[["접속사","전치사(+명사)"],["because","because of"],["though","despite"],["while","during"]],
"unless = if ~ not (안에 not을 또 쓰지 않아요)",[
["빈칸에 알맞은 것은?\n\n( ) it was cold, he didn't wear a coat.","Though","[양보] 추웠지만 ~",["Because","'추워서 코트를 안 입었다'는 앞뒤가 안 맞아요."],["Despite","despite는 전치사라 뒤에 주어 + 동사를 못 써요."],["Unless","'춥지 않다면'이 되어 뜻이 안 통해요."]],
["빈칸에 알맞은 것은?\n\nWe stayed home ( ) the heavy snow.","because of","[접속사 vs 전치사] 뒤가 명사구",["because","because 뒤에는 주어 + 동사가 와야 해요."],["so","so는 결과를 잇는 접속사예요."],["though","뒤에 주어 + 동사가 필요하고 뜻도 반대예요."]],
["빈칸에 알맞은 것은?\n\nYou can't enter ( ) you have a ticket.","unless","[unless] 표가 없으면 (= if you don't have)",["if","'표가 있으면 못 들어간다'가 되어 버려요."],["because","'표가 있어서 못 들어간다'는 말이 안 돼요."],["that","that은 조건의 뜻이 없어요."]],
["빈칸에 알맞은 것은?\n\nNeither Tom nor his friends ( ) there.","were","[수일치] neither A nor B는 B에 맞춰요.",["was","동사는 가까운 his friends(복수)에 맞춰요."],["is","friends가 복수라 is는 안 돼요."],["being","문장의 동사가 될 수 없어요."]],
["빈칸에 알맞은 것은?\n\nI think ( ) she is right.","that","[명사절 접속사] think의 목적어",["what","뒤 문장이 완전해서 what은 못 써요."],["which","선행사가 없어 which를 쓸 수 없어요."],["and","think의 목적어를 만들 수 없어요."]],
["빈칸에 알맞은 것은?\n\nHe is not only kind ( ) smart.","but also","[상관접속사] not only A but also B",["and also","not only의 짝은 but also예요."],["or also","not only A or B는 없는 표현이에요."],["nor","nor의 짝은 neither예요."]]
]),
G(16,"관계사",
["주격: who(사람)·which(사물) + 동사","목적격: who(m)·which + 주어 + 동사 (생략 가능)","소유격: whose + 명사","that은 who/which 대신 가능(단, 콤마·전치사 뒤 X) / what = the thing which (선행사 없음)"],
[["선행사","주격","목적격","소유격"],["사람","who, that","who(m), that","whose"],["사물·동물","which, that","which, that","whose"],["없음","what","what","-"]],
"주격 관계대명사 뒤 동사는 선행사에 수일치!",[
["빈칸에 알맞은 것은?\n\nI know a girl ( ) can speak French.","who","[관계사 격] 선행사 사람 + 뒤에 동사 → 주격 who",["which","which는 사물·동물 선행사에 써요."],["whose","whose 뒤에는 명사가 와야 해요."],["whom","whom은 목적격이에요. 뒤에 주어가 없으니 주격이 필요해요."]],
["빈칸에 알맞은 것은?\n\nThis is the boy ( ) bike was stolen.","whose","[관계사 격] 소유격: 그 소년'의' 자전거",["who","뒤에 bike was stolen처럼 완전한 문장이 와서 소유격이 필요해요."],["whom","목적격이라 뒤에 목적어가 비어 있어야 해요."],["which","선행사가 사람이고 소유 관계예요."]],
["빈칸에 알맞은 것은?\n\nThe cap ( ) I bought yesterday is too big.","which","[관계사 격] 사물 + 목적격 (bought의 목적어)",["who","선행사가 사물(cap)이에요."],["what","what 앞에는 선행사가 올 수 없어요."],["whose","뒤에 명사가 아니라 주어 I가 와요."]],
["빈칸에 알맞은 것은?\n\n( ) I want is a new phone.","What","[what] 선행사 없이 '~하는 것'",["That","선행사 없는 that은 '내가 원하는 것'을 만들 수 없어요."],["Which","선행사가 있어야 하는 관계대명사예요."],["Who","'내가 원하는 사람'이 되어 phone과 안 맞아요."]],
["빈칸에 알맞은 것은?\n\nI have a friend who ( ) in Busan.","lives","[수일치] 선행사 a friend(단수)",["live","선행사가 단수라 -s가 필요해요."],["living","관계절 안에는 동사가 있어야 해요."],["are living","단수 선행사에는 are를 쓸 수 없어요."]],
["관계대명사를 생략할 수 있는 문장은?","The song that I like is popular.","[생략] 목적격 관계대명사는 생략 가능",["The man that lives here is a chef.","주격이라 생략하면 동사가 두 개가 돼요."],["I have a dog which runs fast.","뒤에 바로 동사가 오는 주격이에요."],["She met a boy whose name is Jun.","소유격 whose는 생략할 수 없어요."]]
]),
G(17,"가정법",
["가정법 과거(현재 사실의 반대): If + 주어 + 과거형, 주어 + would/could + 원형","be동사는 주어에 상관없이 were","I wish + 주어 + 과거형: ~라면 좋을 텐데","as if + 과거형: 마치 ~인 것처럼"],
[["","if절","주절"],["단순 조건(가능)","현재","will + 원형"],["가정법 과거","과거(were)","would/could + 원형"]],
"모양은 과거, 뜻은 '지금 사실이 아님'",[
["빈칸에 알맞은 것은?\n\nIf I ( ) a bird, I could fly to you.","were","[가정법 과거] be동사는 were",["am","현재 사실의 반대를 가정할 때는 과거형을 써요."],["will be","if절에 will을 쓰지 않아요."],["have been","가정법 과거의 if절은 현재완료를 쓰지 않아요."]],
["빈칸에 알맞은 것은?\n\nIf I had more time, I ( ) the guitar.","would learn","[가정법 과거] 주절: would + 원형",["will learn","if절이 과거(had)라 will이 아니라 would예요."],["learned","주절에는 조동사 would/could가 필요해요."],["would learned","조동사 뒤에는 원형이 와요."]],
["빈칸에 알맞은 것은?\n\nI don't have a dog. I wish I ( ) a dog.","had","[I wish] 현재의 아쉬움 → 과거형",["have","지금 이룰 수 없는 소망은 과거형으로 써요."],["will have","I wish 뒤에 will을 쓰지 않아요."],["having","주어 뒤에는 동사가 필요해요."]],
["빈칸에 알맞은 것은?\n\nIf it is sunny tomorrow, we ( ) a picnic.","will have","[단순 조건] 가능한 일 → if 현재, 주절 will",["would have","if절이 현재(is)라 가정법이 아니에요."],["had","내일 일이라 과거형은 안 돼요."],["have had","현재완료는 미래 일을 말할 수 없어요."]],
["다음 문장의 뜻을 바르게 나타낸 것은?\n\nIf I knew his number, I would call him.","I don't know his number, so I won't call him.","[가정법 → 직설법] 현재 사실의 반대",["I knew his number, so I called him.","가정법 과거는 과거에 있었던 일이 아니에요."],["I know his number, so I will call him.","사실은 번호를 모른다는 뜻이에요."],["I didn't know his number then.","과거가 아니라 '지금' 모르는 상황이에요."]],
["빈칸에 알맞은 것은?\n\nHe talks as if he ( ) everything.","knew","[as if 가정법] 실제로는 모르면서 아는 것처럼",["know","주어 he에 원형은 안 되고, 가정의 뜻은 과거형이에요."],["knowing","주어 뒤에는 동사가 필요해요."],["to know","as if 절 안에는 to부정사가 동사가 될 수 없어요."]]
]),
G(18,"일치·화법·도치",
["수일치: 거리·시간·금액 덩어리, 과목명(math)은 단수 / the number of + 복수 → 단수, a number of + 복수 → 복수","시제일치: 주절이 과거면 종속절도 과거 (불변의 진리는 현재)","간접화법: say to → tell, I → he/she, now → then, today → that day","도치: So + 동사 + 주어(긍정 동의), Neither + 동사 + 주어(부정 동의), There/Here + 동사 + 주어"],
[["직접화법","간접화법"],["said to","told"],["this","that"],["yesterday","the day before"],["tomorrow","the next day"],["\"Do you ~?\"","asked if ~"]],
"So do I / Neither do I: 앞 문장의 동사와 시제를 따라가요.",[
["빈칸에 알맞은 것은?\n\nTen kilometers ( ) a long distance to walk.","is","[수일치] 거리를 한 덩어리로 보면 단수",["are","kilometers가 복수형이어도 '10km라는 거리' 하나예요."],["be","동사 자리에 원형은 올 수 없어요."],["were","일반적인 사실이라 현재 단수 is예요."]],
["빈칸에 알맞은 것은?\n\nThe teacher said that the earth ( ) around the sun.","goes","[시제일치 예외] 불변의 진리는 현재",["went","진리는 주절이 과거여도 현재로 써요."],["go","the earth는 단수라 goes예요."],["would go","추측이 아니라 사실이에요."]],
["간접화법으로 바르게 바꾼 것은?\n\nShe said, \"I am busy today.\"","She said that she was busy that day.","[화법] I→she, am→was, today→that day",["She said that I am busy today.","인칭·시제·시간 표현을 바꾸지 않았어요."],["She said that she is busy that day.","주절이 과거라 was로 맞춰요(시제일치)."],["She told that she was busy that day.","told 뒤에는 듣는 사람이 와야 해요."]],
["빈칸에 알맞은 것은?\n\nA: I like pizza.\nB: So ( ).","do I","[도치] So + do동사 + 주어 (나도 그래)",["I do","'So I do'는 '정말 그래'라는 다른 뜻이에요."],["am I","앞이 일반동사(like)라 do를 써요."],["did I","앞 문장이 현재라 do예요(시제)."]],
["빈칸에 알맞은 것은?\n\nA: I can't swim.\nB: ( ) can I.","Neither","[도치] 부정 동의는 Neither + 동사 + 주어",["So","So는 긍정문에 동의할 때 써요."],["Either","either는 문장 끝에 'I can't, either.'처럼 써요."],["Also","Also는 도치 동의 표현이 아니에요."]],
["빈칸에 알맞은 것은?\n\nThe number of students in our school ( ) 500.","is","[수일치] the number of ~ (~의 수) → 단수",["are","주어는 students가 아니라 the number(수)예요."],["have","'수가 500을 가지다'가 되고 단수·복수도 틀려요."],["being","문장의 동사가 될 수 없어요."]]
])
];

const reading=[
R(1,"패션",
["지문의 첫 문장과 마지막 문장에서 주제를 먼저 잡아요.","However, So, For example 뒤가 중요해요."],
[["fabric","천, 옷감"],["recycle","재활용하다"],["comfortable","편안한"],["durable","오래가는, 튼튼한"],["protect","보호하다"],["express","표현하다"],["trend","유행"],["waste","쓰레기, 낭비"]],
"주제는 '지문 전체'를 덮는 말! 한 문장에만 나오는 내용은 오답이에요.",[
["다음 글의 주제로 알맞은 것은?\n\nJeans were first popular with workers. The fabric was strong and did not tear easily. Small metal pieces made the pockets even stronger. Today, people all over the world wear jeans as everyday fashion.","how jeans changed from work clothes to everyday fashion","[주제] 작업복 → 일상 패션의 흐름",["how to wash jeans at home","세탁 방법은 지문에 없어요."],["why metal is expensive","metal은 주머니를 튼튼하게 했다는 세부 내용뿐이에요."],["the best color for workers","색깔 이야기는 나오지 않아요."]],
["다음 글의 요지로 알맞은 것은?\n\nMany cheap clothes are worn only a few times. Then they are thrown away and become waste. Before you buy a new shirt, ask yourself if you will really wear it often.","옷을 사기 전에 정말 자주 입을지 생각하자","[요지] 마지막 문장의 당부",["싼 옷일수록 품질이 좋다","지문은 싼 옷이 금방 버려진다고 해요."],["헌 옷은 모두 버려야 한다","버려진 옷이 쓰레기가 되는 것을 문제로 봐요."],["유행에 맞춰 자주 사자","지문의 당부와 정반대예요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nSchool uniforms have good points. Students do not need to choose clothes every morning, so they can ( ) time.","save","[문맥 추론] 고를 필요가 없으니 시간을 아껴요.",["waste","고민이 줄면 시간이 낭비되지 않아요."],["spend","spend time은 '시간을 쓰다'라 좋은 점이 되지 않아요."],["kill","'시간을 때우다'라는 뜻이라 맥락과 달라요."]],
["다음 글에서 추론할 수 있는 것은?\n\nSome companies now make shoes from old plastic bottles. The bottles are cleaned, cut into small pieces, and made into thread.","버려진 병도 새 물건의 재료가 될 수 있다","[추론] 병 → 실 → 신발",["플라스틱 병은 씻을 수 없다","글에서 씻는다고 했어요."],["신발은 모두 병으로 만든다","Some companies라서 '모두'가 아니에요."],["실은 신발에서만 뽑는다","실은 병 조각으로 만들어요."]],
["단어의 뜻이 바르게 짝지어진 것은?","durable - 오래가는","[어휘] durable = 튼튼해서 오래가는",["fabric - 유행","fabric은 '천, 옷감'이에요. 유행은 trend."],["protect - 표현하다","protect는 '보호하다', 표현하다는 express예요."],["comfortable - 비싼","comfortable은 '편안한'이에요."]],
["빈칸에 알맞은 단어는?\n\nA hat can ( ) your head from the sun.","protect","[어휘] protect A from B: B로부터 A를 보호하다",["express","'머리를 표현하다'는 from the sun과 안 맞아요."],["recycle","'재활용하다'는 뜻이에요."],["waste","'낭비하다'는 뜻이에요."]]
]),
R(2,"동물",
["대명사(they, it)가 무엇을 가리키는지 표시해요.","because, so 로 이유와 결과를 구분해요."],
[["survive","살아남다"],["predator","포식자"],["communicate","의사소통하다"],["habitat","서식지"],["shelter","피난처"],["hunt","사냥하다"],["temperature","온도, 체온"],["species","(생물의) 종"]],
"'추론' 문제는 지문에 근거가 있는 것만 골라요. 상식만으로 고르지 않기!",[
["다음 글의 주제로 알맞은 것은?\n\nElephants use their trunks in many ways. They smell and breathe with them. They also pick up food, spray water, and even greet other elephants.","the many uses of an elephant's trunk","[주제] 코의 다양한 쓰임",["why elephants live in zoos","동물원 이야기는 없어요."],["how elephants sleep","잠에 대한 내용은 없어요."],["food that elephants dislike","싫어하는 먹이는 나오지 않아요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nHoneybees can tell other bees where flowers are. They do a special dance. In this way, they ( ) without words.","communicate","[문맥 추론] 말 없이 위치를 알림 = 의사소통",["hunt","꽃 위치를 알리는 것은 사냥이 아니에요."],["hide","숨는 것과 알려 주는 것은 반대예요."],["sleep","춤을 추는 상황과 맞지 않아요."]],
["다음 글의 내용과 일치하는 것은?\n\nPenguins are birds, but they cannot fly. Instead, they are great swimmers. In very cold places, they stand close together to keep warm.","펭귄은 추울 때 서로 붙어 서서 체온을 지킨다","[내용 일치] 마지막 문장",["펭귄은 새가 아니다","첫 문장에 birds라고 했어요."],["펭귄은 잘 날지만 헤엄은 못 친다","반대예요. 날지 못하고 헤엄을 잘 쳐요."],["펭귄은 혼자 있어야 따뜻하다","함께 붙어 선다고 했어요."]],
["다음 글의 제목으로 알맞은 것은?\n\nA chameleon changes its color. Many people think it does this only to hide. However, color can also show its feelings or help control its body temperature.","More Than Hiding: Why Chameleons Change Color","[제목] However 뒤: 숨기 말고 다른 이유도 있다",["How to Keep a Chameleon at Home","키우는 방법은 없어요."],["Chameleons Never Change","색을 바꾼다는 글과 반대예요."],["Hiding Is the Only Reason","However 앞의 잘못된 생각만 담았어요."]],
["단어의 뜻이 바르게 짝지어진 것은?","habitat - 서식지","[어휘] habitat = 동식물이 사는 곳",["predator - 먹이","predator는 '포식자(잡아먹는 쪽)'예요."],["survive - 사냥하다","survive는 '살아남다', 사냥은 hunt예요."],["species - 온도","species는 '종', 온도는 temperature예요."]],
["빈칸에 알맞은 단어는?\n\nDesert animals need water and shade to ( ).","survive","[어휘] 살아남기 위해",["greet","'인사하다'는 물·그늘과 관계가 약해요."],["spray","'뿌리다'라는 뜻이에요."],["invent","'발명하다'라는 뜻이에요."]]
]),
R(3,"기술",
["문제 → 해결 구조를 찾아요.","also, moreover 는 장점을 더하고 but, however 는 뒤집어요."],
[["device","장치, 기기"],["invent","발명하다"],["convenient","편리한"],["artificial intelligence","인공지능"],["deliver","배달하다"],["private","사적인, 개인의"],["develop","개발하다"],["instead","대신에"]],
"however가 나오면 글쓴이의 진짜 생각은 대개 그 뒤에 있어요.",[
["다음 글의 요지로 알맞은 것은?\n\nSmartphones are very convenient. However, using them late at night can keep you awake. It is a good idea to put your phone away before going to bed.","잠자기 전에는 휴대전화를 치워 두는 것이 좋다","[요지] 마지막 문장의 조언",["휴대전화는 전혀 편리하지 않다","첫 문장에서 편리하다고 해요."],["밤에 휴대전화를 보면 잠이 잘 온다","깨어 있게 만든다고 했어요."],["침대를 새로 사야 한다","침대 이야기가 아니에요."]],
["다음 글의 주제로 알맞은 것은?\n\nSmall robots are starting to deliver food in some cities. They move slowly along sidewalks and stop when something is in the way. When they arrive, customers open them with their phones.","how delivery robots work","[주제] 배달 로봇의 작동 방식",["why people should not use phones","전화는 여는 도구로 나와요."],["how to cook food in a city","요리 방법은 없어요."],["the history of sidewalks","인도의 역사는 없어요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nBefore GPS, drivers often used paper maps. Now a phone can show the way ( ), so they do not need to unfold a big map.","instead","[문맥 추론] 종이 지도 '대신에' 전화가 알려 줌",["never","'길을 절대 안 알려 준다'가 돼요."],["ago","과거 시점 표현이라 Now와 안 맞아요."],["badly","지도를 안 펴도 된다는 장점과 반대예요."]],
["다음 글에서 추론할 수 있는 것은?\n\nSome apps ask for your location even when they do not need it. Check the settings and allow only what is necessary.","개인 정보를 지키려면 앱 권한을 확인해야 한다","[추론] 필요한 것만 허용하라는 조언",["모든 앱은 위치가 꼭 필요하다","필요 없는데도 요청하는 앱이 있다고 했어요."],["설정은 바꿀 수 없다","설정을 확인해 허용하라고 해요."],["앱은 모두 지워야 한다","지우라는 말은 없어요."]],
["단어의 뜻이 바르게 짝지어진 것은?","convenient - 편리한","[어휘] convenient = 쓰기 편한",["device - 배달","device는 '장치', 배달하다는 deliver예요."],["private - 공공의","private은 '사적인'이고 공공의는 public이에요."],["develop - 망가뜨리다","develop은 '개발하다'예요."]],
["빈칸에 알맞은 단어는?\n\nScientists ( ) new medicines with the help of AI.","develop","[어휘] 새 약을 '개발하다'",["deliver","AI의 도움으로 '배달'한다는 것보다 만든다는 맥락이에요."],["unfold","'펼치다'라는 뜻이에요."],["breathe","'숨 쉬다'라는 뜻이에요."]]
]),
R(4,"환경",
["원인(cause)과 결과(result)를 화살표로 정리해요.","마지막의 '우리가 할 일' 문장이 요지인 경우가 많아요."],
[["environment","환경"],["pollution","오염"],["reduce","줄이다"],["reuse","다시 쓰다"],["disposable","일회용의"],["energy","에너지"],["coral","산호"],["solution","해결책"]],
"reduce(줄이기)·reuse(다시 쓰기)·recycle(재활용)을 구분해요.",[
["다음 글의 주제로 알맞은 것은?\n\nOne plastic straw seems small. But millions of them are used every day, and many end up in the sea. Sea animals can be hurt by them. Using your own cup without a straw is a simple solution.","the problem of plastic straws and a simple solution","[주제] 빨대 문제 + 해결책",["how to make a straw","만드는 방법은 없어요."],["the kinds of sea animals","동물 종류 설명이 아니에요."],["why cups are expensive","컵 가격 이야기는 없어요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nTurn off the lights when you leave a room. This small habit can ( ) the amount of energy we use.","reduce","[문맥 추론] 불 끄기 → 에너지 사용량 감소",["increase","불을 끄면 사용량이 늘지 않아요."],["pollute","'오염시키다'는 양을 목적어로 쓰기 어색해요."],["waste","'낭비하다'는 흐름과 반대예요."]],
["다음 글의 내용과 일치하지 않는 것은?\n\nTrees give us clean air. Their roots hold the soil, so floods and landslides happen less often. Birds and insects also make their homes in trees.","나무뿌리 때문에 홍수가 더 자주 난다","[내용 불일치] happen less often = 덜 일어남",["나무는 깨끗한 공기를 준다","첫 문장과 일치해요."],["나무뿌리는 흙을 붙잡는다","roots hold the soil과 일치해요."],["새와 곤충이 나무에 산다","마지막 문장과 일치해요."]],
["다음 글의 요지로 알맞은 것은?\n\nRecycling is helpful, but it also uses energy. The better way is to buy less and use things for a long time. Think about reducing first.","재활용보다 먼저 덜 쓰고 오래 쓰자","[요지] but 뒤와 마지막 문장",["재활용은 아무 도움이 안 된다","helpful이라고 분명히 말해요."],["물건은 자주 바꾸는 게 좋다","오래 쓰라고 해요."],["에너지를 더 많이 쓰자","주장과 반대예요."]],
["단어의 뜻이 바르게 짝지어진 것은?","disposable - 일회용의","[어휘] disposable = 한 번 쓰고 버리는",["pollution - 해결책","pollution은 '오염', 해결책은 solution이에요."],["reuse - 버리다","reuse는 '다시 쓰다'예요."],["environment - 에너지","environment는 '환경'이에요."]],
["빈칸에 알맞은 단어는?\n\nAir ( ) from cars can make people sick.","pollution","[어휘] air pollution: 대기 오염",["solution","'해결책'은 사람을 아프게 하지 않아요."],["coral","'산호'라는 뜻이에요."],["habit","'습관'이라 air와 어울리지 않아요."]]
]),
R(5,"엔터테인먼트",
["for example 뒤는 주제를 뒷받침하는 예시예요.","감정 단어(excited, nervous)로 분위기를 잡아요."],
[["audience","관객, 청중"],["performance","공연"],["animation","만화 영화"],["character","등장인물"],["popular","인기 있는"],["rehearse","리허설하다"],["voice actor","성우"],["subtitle","자막"]],
"예시 문장만 보고 주제를 고르면 너무 좁아져요.",[
["다음 글의 주제로 알맞은 것은?\n\nMaking an animation takes many people. Writers make the story, artists draw the characters, and voice actors give them voices. Music teams add sound at the end.","the many people who make an animation","[주제] 여러 역할이 함께 만든다",["how to become a singer","가수 이야기는 없어요."],["why stories are boring","지루하다는 말은 없어요."],["the price of movie tickets","표 값은 나오지 않아요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nBefore a concert, singers ( ) many times. This helps them make fewer mistakes on stage.","rehearse","[문맥 추론] 실수를 줄이려 연습(리허설)",["forget","잊으면 실수가 늘어요."],["cancel","취소하면 무대에 설 수 없어요."],["complain","불평은 실수를 줄여 주지 않아요."]],
["다음 글에서 추론할 수 있는 것은?\n\nMany people enjoy foreign dramas with subtitles. While watching, some of them pick up new words and expressions.","드라마를 보며 외국어를 배울 수도 있다","[추론] 새 단어와 표현을 익힘",["자막이 있으면 드라마를 볼 수 없다","자막과 함께 즐긴다고 했어요."],["모든 사람이 외국어를 잘하게 된다","some of them이라 '모두'가 아니에요."],["외국 드라마는 인기가 없다","많은 사람이 즐긴다고 해요."]],
["다음 글의 요지로 알맞은 것은?\n\nA good audience helps a performance. Turn off your phone, stay in your seat, and clap at the end. Your manners matter.","관람할 때 예절을 지키는 것이 중요하다","[요지] Your manners matter.",["공연 중에 사진을 많이 찍자","전화를 끄라고 했어요."],["박수는 치지 않는 것이 좋다","끝에 박수를 치라고 해요."],["공연자는 전화를 켜야 한다","관객의 예절 이야기예요."]],
["단어의 뜻이 바르게 짝지어진 것은?","audience - 관객","[어휘] audience = 보거나 듣는 사람들",["performance - 자막","performance는 '공연', 자막은 subtitle이에요."],["character - 공연장","character는 '등장인물'이에요."],["popular - 시끄러운","popular는 '인기 있는'이에요."]],
["빈칸에 알맞은 단어는?\n\nThe main ( ) in the story is a brave girl.","character","[어휘] main character: 주인공",["audience","관객은 이야기 속 인물이 아니에요."],["subtitle","'자막'이라는 뜻이에요."],["performance","'공연'이라 a brave girl이 될 수 없어요."]]
]),
R(6,"스포츠",
["규칙 설명 글은 순서와 조건(if, when)에 표시해요.","요지 문제는 should, important 문장을 찾아요."],
[["athlete","운동선수"],["teamwork","협동"],["stretch","스트레칭하다"],["injury","부상"],["compete","경쟁하다"],["opponent","상대"],["respect","존중하다"],["prevent","예방하다"]],
"제목은 주제를 짧게 압축한 것! 너무 넓거나 좁으면 오답.",[
["다음 글의 요지로 알맞은 것은?\n\nMany athletes stretch before they exercise. Warming up gets the body ready and can help prevent injuries. Do not skip it, even when you are in a hurry.","운동 전 준비 운동을 빠뜨리지 말자","[요지] Do not skip it.",["바쁘면 준비 운동은 건너뛰자","마지막 문장과 반대예요."],["운동은 다치기 쉬우니 하지 말자","부상을 예방하는 방법을 말해요."],["선수만 스트레칭하면 된다","'바빠도 빠뜨리지 말라'는 우리에게 하는 말이에요."]],
["다음 글의 주제로 알맞은 것은?\n\nIn curling, players slide a heavy stone on ice. Teammates brush the ice in front of it. The brushing helps the stone travel farther and control its path.","the role of brushing in curling","[주제] 빗질(스위핑)의 역할",["how to make ice","얼음 만드는 법은 없어요."],["the history of winter clothes","옷 이야기가 아니에요."],["why stones are beautiful","돌의 아름다움은 나오지 않아요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nWhen the game is over, good players shake hands with the other team. They ( ) their opponents, even if they lose.","respect","[문맥 추론] 악수 = 상대 존중",["ignore","무시하면 악수하지 않아요."],["blame","탓하는 것은 좋은 선수의 행동이 아니에요."],["hurt","'다치게 하다'는 흐름과 반대예요."]],
["다음 글에서 추론할 수 있는 것은?\n\nIn a relay race, the fastest team does not always win. If the runners drop the baton, they lose precious seconds.","이어달리기는 호흡을 맞추는 것도 중요하다","[추론] 바통 실수 → 빠른 팀도 질 수 있음",["빠른 팀이 항상 이긴다","does not always win이라고 했어요."],["바통은 떨어뜨리는 것이 유리하다","시간을 잃는다고 해요."],["이어달리기는 혼자 하는 경기다","runners, team이 나와요."]],
["단어의 뜻이 바르게 짝지어진 것은?","injury - 부상","[어휘] injury = 다친 것",["opponent - 협동","opponent는 '상대', 협동은 teamwork예요."],["compete - 예방하다","compete는 '경쟁하다', 예방은 prevent예요."],["athlete - 관중","athlete는 '운동선수'예요."]],
["빈칸에 알맞은 단어는?\n\nSoccer teaches us ( ) because we must pass and help each other.","teamwork","[어휘] 서로 패스하고 도움 → 협동",["injury","'부상'을 가르친다는 말은 이유와 안 맞아요."],["pollution","'오염'이라는 뜻이에요."],["opponent","'상대'라 help each other와 안 맞아요."]]
]),
R(7,"과학",
["실험 글은 '무엇을 했다 → 무엇을 알았다' 순서예요.","this, that이 가리키는 현상을 확인해요."],
[["experiment","실험"],["observe","관찰하다"],["evaporate","증발하다"],["freeze","얼다"],["float","뜨다"],["gravity","중력"],["vibration","진동"],["result","결과"]],
"과학 지문은 이미 아는 지식보다 '지문의 말'을 근거로!",[
["다음 글의 주제로 알맞은 것은?\n\nSweating helps you cool down. When sweat on your skin evaporates, it takes heat away from your body. That is why you feel cooler when a fan blows on wet skin.","how sweating cools the body","[주제] 땀 증발 → 체온 내림",["how to make a fan","fan은 예시로만 나와요."],["why people dislike summer","싫어한다는 내용은 없어요."],["the color of our skin","피부색 이야기가 아니에요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nWater becomes bigger when it turns into ice. So a full bottle of water may break if you ( ) it.","freeze","[문맥 추론] 얼면 부피가 커져 병이 깨질 수 있음",["drink","마시면 병이 깨질 이유가 없어요."],["wash","씻는 것은 부피와 관계없어요."],["open","뚜껑을 여는 것으로는 부피가 커지지 않아요."]],
["다음 글의 내용과 일치하는 것은?\n\nSound is made by vibration. It can travel through air, water, and solid things. But it cannot travel through empty space.","소리는 진공 상태의 우주 공간에서는 전달되지 않는다","[내용 일치] cannot travel through empty space",["소리는 물속에서 전달되지 않는다","water를 통해 간다고 했어요."],["소리는 진동 없이 생긴다","진동으로 생긴다고 했어요."],["소리는 공기로만 전달된다","물과 고체도 통해요."]],
["다음 글에서 추론할 수 있는 것은?\n\nA student put one plant near a window and another in a dark box. She gave them the same amount of water. After two weeks, only the plant near the window looked healthy.","식물이 자라는 데 빛이 중요하다","[추론] 다른 조건은 같고 빛만 다름",["식물은 물이 필요 없다","두 식물 모두 물을 받았고, 물 비교 실험이 아니에요."],["상자 속 식물이 더 잘 자랐다","창가 식물만 건강했어요."],["물의 양이 달라 결과가 달라졌다","same amount of water라고 했어요."]],
["단어의 뜻이 바르게 짝지어진 것은?","observe - 관찰하다","[어휘] observe = 자세히 살펴보다",["evaporate - 얼다","evaporate는 '증발하다', 얼다는 freeze예요."],["gravity - 진동","gravity는 '중력', 진동은 vibration이에요."],["float - 가라앉다","float는 '뜨다'예요. 가라앉다는 sink."]],
["빈칸에 알맞은 단어는?\n\nThe ball falls down because of ( ).","gravity","[어휘] 물체를 아래로 당기는 힘",["vibration","'진동'은 공을 떨어뜨리는 원인이 아니에요."],["experiment","'실험'이라는 뜻이에요."],["result","'결과'라는 뜻이에요."]]
]),
R(8,"문화",
["나라별 비교 글은 '어디에서 무엇을'을 표로 정리해요.","different, similar 를 확인해요."],
[["culture","문화"],["tradition","전통"],["custom","관습"],["celebrate","기념하다"],["greet","인사하다"],["polite","예의 바른"],["festival","축제"],["ancestor","조상"]],
"'일치하지 않는 것'은 보기를 하나씩 지문에 대조해요.",[
["다음 글의 주제로 알맞은 것은?\n\nPeople greet each other in different ways. In Korea, many people bow. In France, friends may kiss on the cheek. In Thailand, people often put their hands together.","different ways of greeting around the world","[주제] 나라마다 다른 인사법",["how to travel to France","여행 방법은 없어요."],["why Koreans like to bow","한국은 예시 중 하나라 너무 좁아요."],["food from Thailand","음식 이야기가 아니에요."]],
["다음 글의 요지로 알맞은 것은?\n\nA gesture can mean different things in different countries. A sign that is friendly in one place may be rude in another. Learn about local customs before you travel.","여행 전에 현지의 관습을 알아 두자","[요지] 마지막 문장",["몸짓은 어디서나 뜻이 같다","나라마다 다르다고 했어요."],["여행할 때는 몸짓만 쓰자","그런 말은 없어요."],["무례한 몸짓을 연습하자","주장과 반대예요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nOn Chuseok, many Korean families gather and share food. It is a time to thank their ( ) for a good harvest.","ancestors","[문맥 추론] 추석 = 조상께 감사",["opponents","'상대 선수'는 추석과 관계없어요."],["devices","'기기'에게 감사하는 명절이 아니에요."],["predators","'포식자'라 맥락과 달라요."]],
["다음 글에서 추론할 수 있는 것은?\n\nIn some countries, people take off their shoes before entering a house. Visitors who do not know this may surprise their hosts.","방문하는 곳의 생활 관습을 알면 실수를 줄일 수 있다","[추론] 모르면 주인을 놀라게 함",["모든 나라에서 신발을 신고 들어간다","벗는 나라가 있다고 했어요."],["손님은 집에 들어갈 수 없다","들어가는 방식 이야기예요."],["주인은 손님을 싫어한다","그런 내용은 없어요."]],
["단어의 뜻이 바르게 짝지어진 것은?","polite - 예의 바른","[어휘] polite ↔ rude",["custom - 손님","custom은 '관습', 손님은 customer/guest예요."],["ancestor - 축제","ancestor는 '조상', 축제는 festival이에요."],["celebrate - 인사하다","celebrate는 '기념하다', 인사는 greet예요."]],
["빈칸에 알맞은 단어는?\n\nWe ( ) New Year's Day with a special soup.","celebrate","[어휘] 명절을 '기념하다'",["greet","greet는 사람에게 인사할 때 써요."],["compete","'경쟁하다'라는 뜻이에요."],["invent","'발명하다'라는 뜻이에요."]]
]),
R(9,"우주",
["숫자(거리·시간)는 동그라미 치고 비교해요.","unlike, however 뒤의 차이점이 문제로 자주 나와요."],
[["planet","행성"],["astronaut","우주비행사"],["space station","우주 정거장"],["orbit","궤도, (궤도를) 돌다"],["surface","표면"],["float","떠다니다"],["explore","탐험하다"],["solar system","태양계"]],
"첫 문장이 질문이면 뒤의 대답이 주제예요.",[
["다음 글의 주제로 알맞은 것은?\n\nHow do astronauts sleep in space? They cannot just lie on a bed because they float. So they use sleeping bags that are tied to the wall.","how astronauts sleep in space","[주제] 질문 → 대답 구조",["how to build a rocket","로켓 제작 이야기는 없어요."],["why beds are soft","침대의 촉감 이야기가 아니에요."],["what astronauts eat","음식은 나오지 않아요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nMars is called the Red Planet. Its ( ) is covered with reddish dust and rocks.","surface","[문맥 추론] 먼지와 바위가 덮은 곳 = 표면",["orbit","궤도는 먼지로 덮이지 않아요."],["astronaut","우주비행사는 화성의 일부가 아니에요."],["festival","'축제'라 맥락과 달라요."]],
["다음 글의 내용과 일치하는 것은?\n\nThe Moon does not make its own light. It shines because it reflects light from the Sun. We see different shapes as the Moon goes around the Earth.","달은 햇빛을 반사해서 빛나 보인다","[내용 일치] reflects light from the Sun",["달은 스스로 빛을 낸다","does not make its own light예요."],["태양이 달 주위를 돈다","달이 지구를 돈다고 했어요."],["달의 보이는 모양은 늘 같다","different shapes가 보인다고 해요."]],
["다음 글에서 추론할 수 있는 것은?\n\nMessages between Earth and Mars take several minutes to arrive. So a robot on Mars must be able to make some decisions by itself.","화성 로봇을 지구에서 실시간으로 조종하기는 어렵다","[추론] 신호가 몇 분 걸림",["화성에는 로봇을 보낼 수 없다","화성의 로봇을 말하고 있어요."],["메시지는 즉시 도착한다","several minutes가 걸려요."],["로봇은 아무 결정도 못 한다","스스로 결정할 수 있어야 한다고 해요."]],
["단어의 뜻이 바르게 짝지어진 것은?","explore - 탐험하다","[어휘] explore = 모르는 곳을 살피다",["planet - 별똥별","planet은 '행성'이에요."],["orbit - 표면","orbit은 '궤도', 표면은 surface예요."],["astronaut - 천문대","astronaut은 '우주비행사'예요."]],
["빈칸에 알맞은 단어는?\n\nEarth is the third ( ) from the Sun.","planet","[어휘] 태양에서 세 번째 행성",["astronaut","지구는 사람이 아니에요."],["surface","'세 번째 표면'은 말이 안 돼요."],["station","'정거장'이라는 뜻이에요."]]
]),
R(10,"건강",
["조언 글은 should, try to 문장이 핵심이에요.","too much, too little 처럼 정도를 나타내는 말에 주의해요."],
[["healthy","건강한"],["habit","습관"],["balanced","균형 잡힌"],["exercise","운동(하다)"],["stress","스트레스"],["posture","자세"],["vegetable","채소"],["regularly","규칙적으로"]],
"'항상·절대·모두' 같은 극단적인 말이 든 보기는 한 번 더 의심해요.",[
["다음 글의 요지로 알맞은 것은?\n\nBreakfast gives your brain energy for the morning. Students who skip it may find it hard to pay attention. Even a simple meal is better than nothing.","간단하게라도 아침을 먹는 것이 좋다","[요지] 마지막 문장",["아침은 많이 먹을수록 좋다","양이 많아야 한다는 말은 없어요."],["아침을 거르면 집중이 잘된다","집중하기 어려울 수 있다고 해요."],["학생은 점심만 먹으면 된다","아침의 중요성을 말해요."]],
["다음 글의 주제로 알맞은 것은?\n\nLooking at a screen for a long time can make your eyes tired. Try to look at something far away every 20 minutes. Blinking often also helps.","ways to rest your eyes","[주제] 눈을 쉬게 하는 방법",["how to buy a new screen","화면 구매 이야기는 없어요."],["why books are heavy","책 무게는 나오지 않아요."],["the fastest way to type","타자 이야기가 아니에요."]],
["빈칸에 들어갈 말로 알맞은 것은?\n\nWashing your hands with soap is a simple ( ) that helps stop germs from spreading.","habit","[문맥 추론] 손 씻기 = 좋은 습관",["injury","'부상'은 세균 확산을 막지 않아요."],["stress","'스트레스'는 도움이 되는 행동이 아니에요."],["disease","'질병'은 막아야 할 대상이에요."]],
["다음 글에서 추론할 수 있는 것은?\n\nWhen you carry a heavy bag on one shoulder every day, your body leans to one side. Using both straps spreads the weight.","가방은 양쪽 어깨로 메는 것이 자세에 좋다","[추론] 무게를 나눠 줌",["가방은 한쪽으로 메야 가볍다","몸이 한쪽으로 기운다고 했어요."],["가방은 무거울수록 좋다","그런 말은 없어요."],["끈은 하나만 있으면 된다","both straps를 쓰라고 해요."]],
["단어의 뜻이 바르게 짝지어진 것은?","posture - 자세","[어휘] posture = 몸의 자세",["balanced - 무거운","balanced는 '균형 잡힌'이에요."],["regularly - 가끔","regularly는 '규칙적으로'예요."],["vegetable - 과일","vegetable은 '채소', 과일은 fruit예요."]],
["빈칸에 알맞은 단어는?\n\nA ( ) diet includes rice, meat, fruit, and vegetables.","balanced","[어휘] balanced diet: 균형 잡힌 식단",["private","'개인의 식단'은 여러 음식을 고루 담는다는 뜻이 아니에요."],["disposable","'일회용의'라는 뜻이에요."],["boring","골고루 먹는 식단의 설명으로 어울리지 않아요."]]
])
];

STUDY.hackers={title:"📘 해커스 진도 체크",hint:"배운 단원만 콕콕 체크하고, 체크한 범위에서 문제를 풀어요",subjects:[
  {name:"문법 2학년",book:"기출로 적중 해커스 중학영문법 2학년",units:grammar},
  {name:"Reading Smart 2",book:"Hackers Reading Smart Level 2",units:reading}
]};
})();
