
const WORDS = (function () {
  const T = (keys, text) => text.trim().split('\n').map((l) => { const c = l.trim().split('|'); const o = {}; keys.split(' ').forEach((k, i) => { o[k] = c[i] || ''; }); return o; });
  const nums = (s) => s.split(',').map(Number);
  const names = '지훈 민서 현우 수빈 서연 도윤 하은 준서 지우 예린 시우 채원 건우 다은 유준 소율 태민 나연 재윤 가온 은호 아린 성현 보람 동하 윤아 정우 세아 민재 혜원 승민 지아 우진 서진 하람 연우 주원 다온 태윤 규리'.split(' ');
  const hasBatchim = (w) => { const k = w.charCodeAt(w.length - 1); return k >= 0xac00 && k <= 0xd7a3 && (k - 0xac00) % 28 !== 0; };
  const name = (n, pair) => { const b = hasBatchim(n) ? n + '이' : n; return b + (pair ? H.josa(b, pair) : ''); };
  const sign = T('id pos neg range rule', `
profit|장사를 하여 {n}원의 이익을 얻었다|장사를 하여 {n}원의 손해를 보았다|1000,50000,1000
shop|문구점이 이번 달에 {n}원의 이익을 냈다|문구점이 지난달에 {n}원의 손해를 냈다|10000,300000,10000
bank|통장에 {n}원을 입금하였다|통장에서 {n}원을 출금하였다|1000,50000,1000
allow|{P은는} 용돈 {n}원을 받았다|{P은는} 간식비로 {n}원을 썼다|500,20000,500
income|이번 주 수입이 {n}원이다|이번 주 지출이 {n}원이다|1000,60000,1000
club|동아리 회비 {n}원이 들어왔다|동아리 회비 {n}원이 나갔다|2000,40000,2000
errand|심부름을 하고 {n}원을 벌었다|준비물을 사는 데 {n}원을 지출하였다|500,10000,500
point|가게에서 포인트 {n}점을 적립하였다|가게에서 포인트 {n}점을 사용하였다|100,3000,100
card|교통 카드에 {n}원을 충전하였다|교통 카드에서 {n}원이 차감되었다|500,20000,50
temp|기온이 영상 {n} ℃이다|기온이 영하 {n} ℃이다|1,25,1
city|서울의 최고 기온은 영상 {n} ℃이다|서울의 최저 기온은 영하 {n} ℃이다|1,15,1
fridge|냉장실의 온도는 영상 {n} ℃이다|냉동실의 온도는 영하 {n} ℃이다|1,20,1
temprise|한낮에는 기온이 {n} ℃ 올랐다|밤에는 기온이 {n} ℃ 내려갔다|1,12,1
water|물의 온도가 {n} ℃ 상승하였다|물의 온도가 {n} ℃ 하강하였다|2,40,1
body|체온이 어제보다 {n} ℃ 높아졌다|체온이 어제보다 {n} ℃ 낮아졌다|0.1,1.5,0.1
mountain|산꼭대기의 높이는 해발 {n} m이다|바닷속 동굴의 깊이는 해저 {n} m이다|50,1900,10
sea|등대의 꼭대기는 해수면 위 {n} m에 있다|잠수함은 해수면 아래 {n} m에 있다|10,300,5
diver|갈매기가 해수면 위 {n} m에서 날고 있다|돌고래가 해수면 아래 {n} m에서 헤엄치고 있다|2,60,1
building|백화점의 식당가는 지상 {n}층에 있다|백화점의 주차장은 지하 {n}층에 있다|2,9,1
station|역의 출입구는 지상 {n} m 높이에 있다|역의 승강장은 지하 {n} m 깊이에 있다|3,45,1
pipe|전깃줄이 지상 {n} m에 걸려 있다|수도관이 지하 {n} m에 묻혀 있다|2,12,1
elevup|승강기를 타고 {n}개 층을 올라갔다|승강기를 타고 {n}개 층을 내려갔다|2,15,1
stairs|{P은는} 계단을 {n}칸 올라갔다|{P은는} 계단을 {n}칸 내려갔다|2,30,1
drone|드론이 {n} m 상승하였다|드론이 {n} m 하강하였다|3,80,1
balloon|열기구가 {n} m 떠올랐다|열기구가 {n} m 내려앉았다|10,200,5
timeafter|지금부터 {n}시간 후|지금부터 {n}시간 전|1,12,1
daysafter|오늘부터 {n}일 후|오늘부터 {n}일 전|2,30,1
minutes|영화 시작 {n}분 후|영화 시작 {n}분 전|5,55,5
exam|시험이 끝난 지 {n}일 후|시험이 시작되기 {n}일 전|1,14,1
years|올해로부터 {n}년 후|올해로부터 {n}년 전|2,30,1
rocket|로켓을 발사하고 {n}초 후|로켓을 발사하기 {n}초 전|3,60,1
pop|마을의 인구가 {n}명 증가하였다|마을의 인구가 {n}명 감소하였다|5,500,5
member|합창단의 단원이 {n}명 늘었다|합창단의 단원이 {n}명 줄었다|2,25,1
visitor|박물관의 관람객이 어제보다 {n}명 늘었다|박물관의 관람객이 어제보다 {n}명 줄었다|10,400,10
export|올해 수출량이 작년보다 {n} % 증가하였다|올해 수입량이 작년보다 {n} % 감소하였다|1,30,1
harvest|올해 사과 수확량이 {n}상자 증가하였다|올해 배 수확량이 {n}상자 감소하였다|5,200,5
weight|강아지의 몸무게가 {n} kg 늘었다|고양이의 몸무게가 {n} kg 줄었다|0.1,2.5,0.1
height|화분의 식물이 {n} cm 자랐다|양초의 길이가 {n} cm 줄었다|1,15,1
reservoir|저수지의 수위가 {n} cm 높아졌다|저수지의 수위가 {n} cm 낮아졌다|3,90,1
river|강물의 높이가 {n} m 상승하였다|강물의 높이가 {n} m 하강하였다|0.2,3,0.1
price|버스 요금이 {n}원 인상되었다|도서 대여료가 {n}원 인하되었다|50,800,50
fruit|수박 한 통의 값이 {n}원 올랐다|참외 한 봉지의 값이 {n}원 내렸다|100,3000,100
stock|라면의 가격이 {n} % 올랐다|과자의 가격이 {n} % 내렸다|1,40,1
discount|입장료가 {n}원 비싸졌다|입장료가 {n}원 싸졌다|500,5000,500
soccer|축구 대회에서 {n}골을 득점하였다|축구 대회에서 {n}골을 실점하였다|1,9,1
basket|농구 경기에서 {n}점을 득점하였다|농구 경기에서 {n}점을 실점하였다|2,60,1
handball|핸드볼 경기에서 우리 팀이 {n}골을 얻었다|핸드볼 경기에서 우리 팀이 {n}골을 잃었다|2,25,1
quiz|퀴즈 대회에서 {n}점을 얻었다|퀴즈 대회에서 {n}점이 깎였다|5,100,5
game|{P은는} 게임에서 {n}점을 땄다|{P은는} 게임에서 {n}점을 잃었다|10,500,10
rank|팀의 순위가 {n}계단 상승하였다|팀의 순위가 {n}계단 하락하였다|1,9,1
avg|{P}의 수학 점수는 평균보다 {n}점 높다|{P}의 영어 점수는 평균보다 {n}점 낮다|1,25,1
tall|{P}의 키는 반 평균보다 {n} cm 크다|{P}의 앉은키는 반 평균보다 {n} cm 작다|1,15,1
record|멀리뛰기 기록이 기준보다 {n} cm 길다|던지기 기록이 기준보다 {n} cm 짧다|2,50,1
over|과자 한 상자의 무게가 표시된 양보다 {n} g 많다|음료수 한 병의 양이 표시된 양보다 {n} g 적다|1,20,1
goal|책 읽기 목표보다 {n}쪽을 더 읽었다|걷기 목표보다 {n}걸음이 모자랐다|5,300,5
surplus|준비한 의자가 {n}개 남았다|준비한 책상이 {n}개 부족하였다|1,30,1
budget|학급의 살림이 {n}원 흑자이다|가게의 살림이 {n}원 적자이다|5000,200000,5000
library|도서관에 새 책 {n}권이 들어왔다|도서관에서 낡은 책 {n}권이 빠져나갔다|5,150,5
warehouse|창고에 상자 {n}개가 입고되었다|창고에서 상자 {n}개가 출고되었다|10,300,10
busride|버스에 {n}명이 탔다|버스에서 {n}명이 내렸다|2,25,1
parking|주차장에 자동차 {n}대가 들어왔다|주차장에서 자동차 {n}대가 나갔다|2,40,1
follower|동영상 채널의 구독자가 {n}명 늘었다|동영상 채널의 구독자가 {n}명 줄었다|10,900,10
battery|휴대 전화의 배터리가 {n} % 충전되었다|휴대 전화의 배터리가 {n} % 소모되었다|5,80,1
tank|물탱크에 물 {n} L를 채워 넣었다|물탱크에서 물 {n} L를 빼냈다|5,200,5
life|저금통에 동전 {n}개를 넣었다|저금통에서 동전 {n}개를 꺼냈다|2,40,1
longitude|{P은는} 동쪽으로 {n} km를 갔다|{P은는} 서쪽으로 {n} km를 갔다|1,20,1|동쪽으로 가는 것을
north|탐험대가 북쪽으로 {n} km 이동하였다|탐험대가 남쪽으로 {n} km 이동하였다|2,60,1|북쪽으로 이동하는 것을
rightleft|로봇이 오른쪽으로 {n} m 움직였다|로봇이 왼쪽으로 {n} m 움직였다|1,30,1|오른쪽으로 움직이는 것을
forward|장난감 자동차가 앞으로 {n} m 갔다|장난감 자동차가 뒤로 {n} m 갔다|1,25,1|앞으로 가는 것을
clock|바퀴를 시계 반대 방향으로 {n}바퀴 돌렸다|바퀴를 시계 방향으로 {n}바퀴 돌렸다|2,15,1|시계 반대 방향으로 돌리는 것을
upstream|배가 하류 쪽으로 {n} km 이동하였다|배가 상류 쪽으로 {n} km 이동하였다|2,40,1|하류 쪽으로 이동하는 것을
`).map((o) => Object.assign(o, { range: nums(o.range) }));
  const goods = T('id item unit unitO price', `
note|공책|권|권을|500,2500,100
pen|볼펜|자루|자루를|500,2000,100
pencil|연필|자루|자루를|200,900,100
eraser|지우개|개|개를|300,1500,100
ruler|자|개|개를|500,2000,100
glue|풀|개|개를|500,1800,100
marker|형광펜|자루|자루를|700,2000,100
paper|색종이|묶음|묶음을|500,2500,100
file|파일|개|개를|300,1500,100
sticker|붙임딱지|장|장을|300,2000,100
card|편지지|장|장을|100,600,100
snack|과자|봉지|봉지를|800,3000,100
icecream|아이스크림|개|개를|500,2500,100
candy|사탕|개|개를|100,500,100
choco|초콜릿|개|개를|700,3000,100
bread|빵|개|개를|900,3500,100
gimbap|김밥|줄|줄을|2000,4500,500
dumpling|만두|접시|접시를|3000,6000,500
tteok|떡|팩|팩을|2000,6000,500
donut|도넛|개|개를|1000,3000,100
sandwich|샌드위치|개|개를|2500,6000,100
milk|우유|갑|갑을|700,1800,100
juice|주스|병|병을|1000,3500,100
water|생수|병|병을|500,1500,100
yogurt|요구르트|병|병을|200,900,100
apple|사과|개|개를|700,2500,100
pear|배|개|개를|1500,4500,100
orange|귤|개|개를|200,800,100
tomato|토마토|개|개를|300,1200,100
egg|삶은 달걀|개|개를|400,900,100
rose|장미|송이|송이를|1000,3500,100
tulip|튤립|송이|송이를|1500,4000,100
pot|화분|개|개를|3000,9000,500
balloon|풍선|개|개를|200,1000,100
ticket|영화표|장|장을|7000,15000,1000
zoo|동물원 입장권|장|장을|3000,9000,500
stamp|우표|장|장을|300,900,100
battery|건전지|개|개를|500,2000,100
socks|양말|켤레|켤레를|1000,4000,500
cup|컵|개|개를|2000,8000,500
comic|만화책|권|권을|4000,9000,500
ball|탁구공|개|개를|500,1500,100
`).map((o) => Object.assign(o, { price: nums(o.price) }));
  const sale = T('id place item price', `
case|문구점|필통|2000,9000,500
bag|가방 가게|책가방|20000,70000,1000
cap|옷 가게|모자|8000,30000,1000
tee|옷 가게|티셔츠|9000,30000,1000
jeans|옷 가게|청바지|20000,60000,1000
jacket|옷 가게|점퍼|30000,90000,5000
shoes|신발 가게|운동화|30000,90000,1000
slipper|신발 가게|실내화|3000,9000,500
book|서점|소설책|8000,20000,500
dict|서점|영어 사전|15000,40000,1000
atlas|서점|지도책|9000,25000,500
ball|운동용품점|축구공|15000,45000,1000
racket|운동용품점|배드민턴 채|10000,50000,1000
rope|운동용품점|줄넘기|3000,9000,500
bike|자전거 가게|자전거|80000,200000,10000
helmet|자전거 가게|안전모|15000,40000,1000
umbrella|잡화점|우산|5000,20000,500
bottle|잡화점|물병|5000,18000,500
lunchbox|잡화점|도시락 통|8000,25000,500
lamp|가구점|책상 전등|15000,50000,1000
chair|가구점|의자|30000,90000,5000
earphone|전자 제품 가게|이어폰|10000,50000,1000
watch|전자 제품 가게|손목시계|20000,90000,5000
mouse|전자 제품 가게|마우스|8000,30000,1000
calc|전자 제품 가게|계산기|5000,20000,500
puzzle|장난감 가게|퍼즐|5000,25000,500
robot|장난감 가게|조립 로봇|10000,50000,1000
board|장난감 가게|보드게임|15000,45000,1000
paint|화방|물감 세트|8000,30000,1000
brush|화방|붓 세트|5000,20000,500
sketch|화방|스케치북|2000,6000,500
recorder|악기점|리코더|5000,20000,500
cake|빵집|케이크|15000,40000,1000
cookie|빵집|쿠키 한 상자|6000,18000,500
pizza|음식점|피자 한 판|12000,30000,1000
pot|꽃집|꽃바구니|20000,60000,1000
`).map((o) => Object.assign(o, { price: nums(o.price) }));
  ;
  ;
  const movers = T('id who go went kmh km m', `
walk|{P이가}|걸어간|걸었을|3,4,5|2,3,4,6,8|
jog|{P이가}|조깅한|조깅했을|6,7,8,9|3,4,5,6,10|600,800,1000,1200
bike|{P이가}|자전거를 타고 간|자전거로 갔을|10,12,15,18|6,12,15,20,24|1000,1500,2000,3000
kick|{P이가}|킥보드를 타고 간|킥보드로 갔을|8,10,12|3,4,5,6|500,800,1000,1200
hike|등산객이|산길을 걸어 올라간|올라갔을|2,3,4|3,4,6,8|
swim|수영 선수가|헤엄친|헤엄쳤을|3,4,5|2,3,5|100,200,400,800
skate|빙상 선수가|스케이트를 타고 달린|달렸을||5,10|500,1000,1500,3000
runner|마라톤 선수가|달린|달렸을|12,15,16,18|10,21,30,42|1500,3000,5000
horse|말이|달린|달렸을|30,40,50|10,15,20,30|1000,2000,3000
dog|강아지가|달린|달렸을|||200,300,500,600
turtle|거북이가|기어간|기어갔을|||10,20,30,50
ostrich|타조가|달린|달렸을|50,60|10,15,30|1000,2000,3000
dolphin|돌고래가|헤엄친|헤엄쳤을|30,40|10,20,30|
bird|철새가|날아간|날아갔을|40,50,60|60,120,180,240|
bus|버스가|달린|달렸을|40,50,60|10,20,30,45|
taxi|택시가|달린|달렸을|40,60,70|12,15,24,35|
car|승용차가|달린|달렸을|60,70,80,90|60,120,150,200|
truck|화물차가|달린|달렸을|50,60,70|80,120,180,210|
moto|오토바이가|달린|달렸을|40,50,60|10,20,30|
subway|지하철이|달린|달렸을|30,40,50|12,18,24,30|
train|기차가|달린|달렸을|90,100,120|150,200,300,360|
ktx|고속 열차가|달린|달렸을|200,240,300|200,300,400,480|
tram|노면 전차가|달린|달렸을|20,30|5,10,12,15|
cable|케이블카가|이동한|이동했을|||150,200,300,400
shuttle|순환 버스가|운행한|운행했을|20,30,40|6,12,15|300,400,500
ship|여객선이|항해한|항해했을|20,30,40|60,90,120,150|
yacht|요트가|항해한|항해했을|10,15,20|20,30,45|
boat|모터보트가|달린|달렸을|30,40,50|15,20,30|
canoe|카누가|나아간|나아갔을|6,8,10|3,4,6|100,150,200
plane|비행기가|날아간|날아갔을|600,700,800|900,1200,1500,2000|
heli|헬리콥터가|날아간|날아갔을|150,200,250|100,300,450|
drone|드론이|날아간|날아갔을|20,30,40|6,12,15|300,500,600
robot|배달 로봇이|이동한|이동했을|4,5,6|2,3,4|60,80,100
firetruck|소방차가|달린|달렸을|50,60,70|5,10,15|
`).map((o) => Object.assign(o, { kmh: o.kmh ? nums(o.kmh) : [], km: o.km ? nums(o.km) : [], m: o.m ? nums(o.m) : [] }));
  const solutions = [];
  [['salt', '소금', '소금물'], ['sugar', '설탕', '설탕물']].forEach(([i, s, w]) => {
    ['', '비커에 담긴 ', '컵에 담긴 ', '유리병에 든 ', '실험실에서 만든 ', '냄비에 담긴 ', '물통에 든 ', '과학 시간에 만든 ', '수조에 담긴 ', '플라스크에 든 ', '그릇에 담긴 ', '주전자에 든 ', '페트병에 든 ', '보온병에 든 '].forEach((v, k) => solutions.push({ id: i + k, solute: s, liquid: w, vessel: v }));
  });
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  const fill = (tpl, vars, person) => tpl.replace(/\{P(은는|이가|을를)?\}/g, (a, p) => name(person, p)).replace(/\{(\w+)\}/g, (a, k) => (k in vars ? vars[k] : a));
  const runs = T('id name step', `
nat|자연수|1
even|짝수|2
odd|홀수|2
int|정수|1
mul3|3의 배수|3
mul4|4의 배수|4
mul5|5의 배수|5
mul6|6의 배수|6
mul7|7의 배수|7
mul8|8의 배수|8
mul9|9의 배수|9`).map((o) => Object.assign(o, { step: +o.step }));
  ;
  const family = T('id old new young gap max', `
f1|아버지|아들|8,17,1|25,40,1|60
f2|아버지|딸|8,17,1|25,40,1|60
f3|어머니|아들|8,17,1|24,38,1|58
f4|어머니|딸|8,17,1|24,38,1|58
f5|할아버지|손자|7,16,1|48,65,1|82
f6|할아버지|손녀|7,16,1|48,65,1|82
f7|할머니|손자|7,16,1|46,62,1|80
f8|할머니|손녀|7,16,1|46,62,1|80
f9|삼촌|조카|5,15,1|14,30,1|50
f10|고모|조카|5,15,1|14,30,1|50
f11|이모|조카|5,15,1|14,30,1|50
f12|외삼촌|조카|5,15,1|14,30,1|50
f13|큰아버지|조카|7,16,1|25,40,1|60
f14|선생님|학생|12,16,1|12,30,1|55
f15|형|동생|3,12,1|3,12,1|30
f16|언니|동생|3,12,1|3,12,1|30
f17|누나|남동생|3,12,1|3,12,1|30
f18|오빠|여동생|3,12,1|3,12,1|30
f19|코치|선수|11,17,1|12,25,1|50
f20|아버지|막내|3,10,1|27,42,1|55
f21|어머니|막내|3,10,1|25,40,1|52`).map((o) => Object.assign(o, { young: nums(o.young), gap: nums(o.gap), max: +o.max }));
  const deals = T('id who item unit to', `
d1|선생님|공책|권|학생
d2|선생님|연필|자루|학생
d3|선생님|지우개|개|학생
d4|반장|사탕|개|학생
d5|선생님|초콜릿|개|학생
d6|봉사 단체|귤|개|어린이
d7|봉사 단체|빵|개|어린이
d8|도서부|책갈피|장|회원
d9|미술 선생님|색종이|장|학생
d10|코치|음료수|병|선수
d11|동아리 회장|붙임딱지|장|회원
d12|캠프 선생님|손수건|장|참가자
d13|급식 도우미|딸기|개|학생
d14|선생님|풍선|개|어린이
d15|담임 선생님|볼펜|자루|학생
d16|조리사|만두|개|손님
d17|마을 이장|모종|포기|주민
d18|사서 선생님|엽서|장|학생
d19|진행 요원|생수|병|참가자
d20|봉사자|마스크|장|주민
d21|선생님|구슬|개|어린이
d22|과학 선생님|건전지|개|학생`);
  ;
  ;
  ;
  return {names,name,fill,sign,goods,sale,movers,runs,family,deals};
})();
if (typeof module !== 'undefined') module.exports = WORDS;


const WORDS_GEN = (function () {
  const W = WORDS;
  const j = (w, p) => w + H.josa(w, p);
  const ASK = ' 문자를 사용한 식으로 바르게 나타낸 것을 고르세요.';
  const out = (R, id, scene, frame, question, cor, wrongs, solution) => Object.assign({ question }, H.choices(R, cor, wrongs), { solution, scene: [].concat(scene, id + '.' + frame) });
  const gap = (u) => (/^[가-힣]/.test(u) ? '' : ' ');
  const G = {};
  G.int02 = (R) => {
    const s = R.pick(W.sign), person = R.pick(W.names);
    const [lo, hi, st] = s.range, dec = st < 1 ? 1 : 0;
    const k0 = Math.round(lo / st), k1 = Math.round(hi / st);
    const a = R.int(k0, k1); let b = R.int(k0, k1 - 1); if (b >= a) b++;
    const items = [['+', (a * st).toFixed(dec), s.pos], ['-', (b * st).toFixed(dec), s.neg]];
    if (R.int(0, 1)) items.reverse();
    const line = (x, i) => { const t = W.fill(x[2], { n: '$' + x[1] + '$' }, person); return '㉠㉡'[i] + ' ' + t + (/다$/.test(t) ? '.' : ''); };
    const [[p, u], [q, v]] = items;
    const opt = (s1, x, s2, y) => '$' + s1 + x + '$, $' + s2 + y + '$';
    const cor = opt(p, u, q, v);
    const heads = ['다음 ㉠, ㉡의 수를 부호 $+$ 또는 $-$를 사용하여 차례대로 바르게 나타낸 것을 고르세요.',
      '다음 ㉠, ㉡을 부호 $+$ 또는 $-$가 붙은 수로 순서대로 바르게 나타낸 것을 고르세요.',
      '다음 ㉠, ㉡에 있는 수에 알맞은 부호를 붙여 순서대로 바르게 짝지은 것을 고르세요.',
      '㉠, ㉡을 각각 부호 $+$ 또는 $-$를 사용한 수로 차례대로 바르게 나타낸 것을 고르세요.',
      '부호 $+$, $-$를 사용하여 다음 ㉠, ㉡의 수를 순서대로 바르게 나타낸 것을 고르세요.',
      '다음 두 상황의 수를 부호 $+$ 또는 $-$를 붙여 ㉠, ㉡의 순서로 바르게 나타낸 것을 고르세요.'];
    const f = R.int(0, 5);
    const rule = s.rule ? ' (단, ' + s.rule + ' $+$로 나타냅니다.)' : '';
    return out(R, 'int02', 'sign:' + s.id, 'h' + f, heads[f] + rule + '\n' + items.map(line).join('\n'),
      cor, [opt(p, u, p, v), opt(q, u, p, v), opt(q, u, q, v), opt(p, v, q, u), opt(q, v, p, u)],
      (s.rule ? s.rule + ' $+$로 정하였으므로 그 반대는 $-$로 나타낸다. ' : '서로 반대되는 두 양 중 늘어남·이익·위·이후를 뜻하는 쪽은 $+$, 줄어듦·손해·아래·이전을 뜻하는 쪽은 $-$로 나타낸다. ') + '따라서 ' + cor + '이다.');
  };
  ;
  ;
  ;
  ;
  const PAYS = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  const won = (e) => '$' + e + '$원';
  G.expr06 = (R) => {
    const mode = R.int(0, 3);
    if (mode <= 1) {
      const g = R.pick(W.goods), person = R.pick(W.names);
      const [lo, hi, st] = g.price, v = R.pick(['x', 'a', 'y']);
      let cnt = R.int(2, 9); while (cnt > 2 && cnt * hi > 100000) cnt--;
      const unknownPrice = mode === 0, price = R.int(lo / st, hi / st) * st;
      const pay = R.pick(PAYS.filter((p) => p >= cnt * hi).slice(0, 2));
      const each = '$1$' + g.unit + '에 ' + won(unknownPrice ? v : price) + '인 ' + g.item + ' $' + (unknownPrice ? cnt : v) + '$' + g.unitO;
      const f = R.int(0, 3), S = W.name(person, '이가');
      const q = [each + ' 사고 ' + won(pay) + '을 냈을 때의 거스름돈을',
        S + ' ' + each + ' 사고 ' + won(pay) + '을 냈다. ' + S + ' 받아야 하는 거스름돈을',
        won(pay) + '을 내고 ' + each + ' 샀을 때, 거스름돈을',
        W.name(person, '은는') + ' ' + won(pay) + '을 가지고 있었는데 ' + each + ' 샀다. 남은 돈을'][f] + ASK;
      const prod = unknownPrice ? cnt + v : price + v, other = unknownPrice ? v : String(price);
      return out(R, 'expr06', 'goods:' + g.id, 'c' + f, q, won('\\left(' + pay + '-' + prod + '\\right)'), [won('\\left(' + prod + '-' + pay + '\\right)'), won(prod), won('\\left(' + pay + '-' + other + '\\right)'), won('\\frac{' + pay + '}{' + prod + '}')],
        '(거스름돈)$=$(낸 금액)$-$(물건값)이므로 $' + pay + '-' + prod + '$(원)이다.');
    }
    if (mode === 2) {
      const [g, k] = R.sample(W.goods, 2), person = R.pick(W.names);
      const n = R.int(2, 9); let m = R.int(2, 8); if (m >= n) m++;
      const A = '$1$' + g.unit + '에 $x$원인 ' + g.item + ' $' + n + '$' + g.unit, B = '$1$' + k.unit + '에 $y$원인 ' + k.item + ' $' + m + '$' + k.unitO;
      const f = R.int(0, 2), and = A + H.josa(g.unit, '과와') + ' ' + B, S = W.name(person, '이가');
      const q = [and + ' 샀을 때, 내야 하는 금액을', S + ' ' + and + ' 샀다. ' + S + ' 내야 하는 금액을', and + ' 함께 사려고 한다. 필요한 금액을'][f] + ASK;
      const cor = '\\left(' + n + 'x+' + m + 'y\\right)';
      return out(R, 'expr06', ['goods:' + g.id, 'goods:' + k.id], 't' + f, q, won(cor), [won('\\left(x+y\\right)'), won('\\left(' + m + 'x+' + n + 'y\\right)'), won((n + m) + 'xy'), won(n * m + 'xy'), won((n + m) + '\\left(x+y\\right)')],
        '(' + g.item + ' 값)$+$(' + k.item + ' 값)이므로 $' + n + 'x+' + m + 'y$(원)이다.');
    }
    const s = R.pick(W.sale), person = R.pick(W.names), [lo, hi, st] = s.price;
    const price = R.int(lo / st, hi / st) * st, k = price / 100, f = R.int(0, 2);
    const base = '정가가 ' + won(price) + '인 ' + j(s.item, '을를');
    const q = [s.place + '에서 ' + base + ' $a\\%$ 할인하여 샀을 때, 지불한 금액을',
      W.name(person, '은는') + ' ' + s.place + '에서 ' + base + ' $a\\%$ 할인받아 샀다. ' + W.name(person, '이가') + ' 지불한 금액을',
      s.place + '에서 ' + base + ' $a\\%$ 할인하여 판다. 할인한 판매 가격을'][f] + ASK;
    const cor = '\\left(' + price + '-' + k + 'a\\right)';
    return out(R, 'expr06', 'sale:' + s.id, 's' + f, q, won(cor), [won(k + 'a'), won('\\left(' + price + '-a\\right)'), won('\\left(' + price + '+' + k + 'a\\right)'), won(price + 'a')],
      '할인 금액이 $' + price + '\\times\\frac{a}{100}=' + k + 'a$(원)이므로 구하는 금액은 $' + cor + '$원이다.');
  };
  G.expr07 = (R) => {
    const mode = R.int(0, 2), person = R.pick(W.names);
    const pool = W.movers.filter((m) => (mode === 1 ? m.m.length || m.km.length : mode === 0 ? m.kmh.length : m.km.length && m.kmh.length));
    const s = R.pick(pool), who = W.fill(s.who, {}, person), f = R.int(0, 2), scene = 'mover:' + s.id;
    if (mode === 0) {
      const sp = R.pick(s.kmh), v = R.pick(['a', 't', 'x']);
      const q = [who + ' 시속 $' + sp + '$ km로 $' + v + '$시간 동안 ' + s.go + ' 거리를',
        who + ' 시속 $' + sp + '$ km의 일정한 속력으로 $' + v + '$시간 동안 ' + s.went + ' 때, 이동한 거리를',
        who + ' $' + v + '$시간 동안 시속 $' + sp + '$ km로 ' + s.go + ' 거리를'][f] + ASK;
      const c = (e) => '$' + e + '$ km';
      return out(R, 'expr07', scene, 'dist' + f, q, c(sp + v), [c('\\frac{' + sp + '}{' + v + '}'), c('\\frac{' + v + '}{' + sp + '}'), c('\\left(' + sp + '+' + v + '\\right)'), c('\\left(' + sp + '-' + v + '\\right)')],
        '(거리)$=$(속력)$\\times$(시간)이므로 $' + sp + v + '$ (km)이다.');
    }
    if (mode === 1) {
      const min = s.m.length > 0 && (!s.km.length || R.int(0, 1) === 1), d = R.pick(min ? s.m : s.km), unit = min ? 'm' : 'km', time = min ? '분' : '시간', pre = min ? '분속' : '시속';
      const q = [who + ' $' + d + '$ ' + unit + '를 가는 데 $x$' + time + '이 걸렸을 때, 이때의 ' + pre + '을',
        who + ' $x$' + time + ' 동안 $' + d + '$ ' + unit + '를 ' + s.went + ' 때의 ' + pre + '을',
        who + ' 일정한 속력으로 $' + d + '$ ' + unit + '를 가는 데 $x$' + time + '이 걸렸다. 이때의 ' + pre + '을'][f] + ASK;
      const c = (e) => pre + ' $' + e + '$ ' + unit;
      return out(R, 'expr07', scene, 'speed' + f, q, c('\\frac{' + d + '}{x}'), [c(d + 'x'), c('\\frac{x}{' + d + '}'), c('\\left(' + d + '-x\\right)'), c('\\left(' + d + '+x\\right)')],
        '(속력)$=$(거리)$\\div$(시간)이므로 ' + pre + ' $\\frac{' + d + '}{x}$ ' + unit + '이다.');
    }
    const d = R.pick(s.km), v = R.pick(['x', 'y', 'v', 'a']);
    const q = [who + ' $' + d + '$ km의 거리를 시속 $' + v + '$ km로 ' + s.went + ' 때 걸린 시간을',
      who + ' 시속 $' + v + '$ km의 속력으로 $' + d + '$ km를 가는 데 걸리는 시간을',
      who + ' $' + d + '$ km 떨어진 곳까지 시속 $' + v + '$ km로 갈 때, 걸리는 시간을'][f] + ASK;
    const c = (e) => '$' + e + '$시간';
    return out(R, 'expr07', scene, 'time' + f, q, c('\\frac{' + d + '}{' + v + '}'), [c(d + v), c('\\frac{' + v + '}{' + d + '}'), c('\\left(' + d + '+' + v + '\\right)'), c('\\left(' + d + '-' + v + '\\right)')],
      '(시간)$=$(거리)$\\div$(속력)이므로 $\\frac{' + d + '}{' + v + '}$(시간)이다.');
  };
  ;
  ;
  const T$ = (x) => '$' + x + '$';
  const eqQ = (R, id, scene, f, question, cor, wrongs, solution) => out(R, id, scene, f, question, T$(cor), wrongs.map(T$), solution);
  const num = (id, scene, f, question, answer, solution) => ({ question, answer, solution, scene: [].concat(scene, id + '.' + f) });
  const lin = (a, b) => H.poly([[a, 'x'], [b, '']]);
  const par = (s) => '\\left(' + s + '\\right)';
  ;
  ;
  ;
  G.eqapp03 = (R) => {
    const kind = R.pick(W.runs), cnt = R.pick([3, 3, 3, 5]), step = kind.step, f = R.int(0, 2);
    let s = R.int(2, 60); if (kind.id === 'even') s = 2 * R.int(2, 35); if (kind.id === 'odd') s = 2 * R.int(2, 35) + 1;
    if (kind.id.startsWith('mul')) s = step * R.int(2, 20);
    const L = [...Array(cnt).keys()].map((i) => s + i * step), sum = L.reduce((a, b) => a + b, 0), mid = L[(cnt - 1) / 2];
    const ask = R.pick(['가장 작은 수', '가운데 수', '가장 큰 수']), cn = cnt === 3 ? '세' : '다섯', nm = kind.name;
    const head = ['연속하는 ' + cn + ' ' + nm + '의 합이 $' + sum + '$입니다.', '합이 $' + sum + '$인 연속하는 ' + cn + ' ' + j(nm, '이가') + ' 있습니다.', '연속하는 ' + cn + ' ' + j(nm, '을를') + ' 모두 더하였더니 $' + sum + '$' + H.josa(sum, '이가') + ' 되었습니다.'][f];
    const sol = '가운데 수를 $x$라 하면 $' + cnt + 'x=' + sum + '$이므로 $x=' + mid + '$이다.';
    if (cnt === 3 && R.int(0, 3) === 0) {
      const t = (o) => (o ? par(lin(1, o)) : 'x'), e = (o) => t(o[0]) + '+' + t(o[1]) + '+' + t(o[2]) + '=' + sum;
      return eqQ(R, 'eqapp03', 'run:' + kind.id, 'e' + f, head + ' 가운데 수를 $x$라 할 때, 세운 방정식으로 옳은 것을 고르세요.', e([-step, 0, step]),
        [e([0, step, 2 * step]), e([-2 * step, -step, 0]), '3x+' + step + '=' + sum, e([-step, 0, 2 * step]), e([-3 * step, 0, step])], sol);
    }
    const v = ask === '가장 작은 수' ? L[0] : ask === '가운데 수' ? mid : L[cnt - 1];
    return num('eqapp03', 'run:' + kind.id, 'v' + f, head + ' 이 중 ' + j(ask, '을를') + ' 구하세요.', v, sol + (v === mid ? '' : ' 따라서 ' + ask + '는 $' + v + '$' + H.josa(v, '이다') + '.'));
  };
  ;
  G.eqapp05 = (R) => {
    const p = R.pick(W.family), k = R.pick([2, 3, 4]), f = R.int(0, 2);
    const y = R.int(p.young[0], p.young[1]), x = R.int(1, 20), a = k * (y + x) - x, gap = a - y;
    if (gap < p.gap[0] || gap > p.gap[1] || a > p.max) throw new Error('다시');
    const A = p.old, B = p.new, sol = '$' + a + '+x=' + k + par(y + '+x') + '$에서 $x=' + x + '$이다.';
    const head = ['현재 ' + A + '의 나이는 $' + a + '$세, ' + B + '의 나이는 $' + y + '$세입니다.', '올해 ' + j(A, '은는') + ' $' + a + '$세이고 ' + j(B, '은는') + ' $' + y + '$세입니다.', '올해 나이가 $' + a + '$세인 ' + j(A, '과와') + ' $' + y + '$세인 ' + j(B, '이가') + ' 있습니다.'][f];
    if (R.int(0, 2) === 0) return eqQ(R, 'eqapp05', 'family:' + p.id, 'e' + f, head + ' $x$년 후에 ' + A + '의 나이가 ' + B + '의 나이의 $' + k + '$배가 된다고 할 때, 방정식으로 옳은 것을 고르세요.',
      a + '+x=' + k + par(y + '+x'), [a + '+x=' + k + '\\times ' + y + '+x', a + '-x=' + k + par(y + '-x'), k + par(a + '+x') + '=' + y + '+x', a + '=' + k + par(y + '+x'), a + '+x=' + k + '\\times ' + y], sol);
    return num('eqapp05', 'family:' + p.id, 'v' + f, head + ' ' + A + '의 나이가 ' + B + '의 나이의 $' + k + '$배가 되는 것은 몇 년 후인지 구하세요.', x, sol);
  };
  ;
  ;
  G.eqapp08 = (R) => {
    const s = R.pick(W.deals), f = R.int(0, 2), n = R.int(5, 40), a = R.int(2, 7), b = a + R.int(1, 3);
    const rem = R.int(1, Math.min(15, (b - a) * n - 1)), lack = (b - a) * n - rem, total = a * n + rem;
    if (lack < 1 || lack >= b * 3) throw new Error('다시');
    const it = s.item, c = s.unit, to = s.to;
    const A = '$' + a + '$' + c, B = '$' + b + '$' + c, Rm = '$' + rem + '$' + j(c, '이가'), Lk = '$' + lack + '$' + j(c, '이가');
    const head = [to + '들에게 ' + j(it, '을를') + ' 나누어 주려고 합니다. 한 명에게 ' + A + '씩 주면 ' + Rm + ' 남고, ' + B + '씩 주면 ' + Lk + ' 모자랍니다.',
      j(it, '을를') + ' ' + to + ' 한 명에게 ' + A + '씩 나누어 주면 ' + Rm + ' 남고, ' + B + '씩 나누어 주면 ' + Lk + ' 부족합니다.',
      j(s.who, '이가') + ' 준비한 ' + j(it, '을를') + ' ' + to + '들에게 똑같이 나누어 주려고 합니다. 한 명에게 ' + A + '씩 주면 ' + Rm + ' 남고, ' + B + '씩 주려면 ' + Lk + ' 모자랍니다.'][f];
    const sol = '$' + lin(a, rem) + '=' + lin(b, -lack) + '$에서 $x=' + n + '$' + H.josa(n, '이다') + '.';
    if (R.int(0, 3) === 0) return eqQ(R, 'eqapp08', 'deal:' + s.id, 'e' + f, head + ' ' + to + ' 수를 $x$명이라 할 때, 방정식으로 옳은 것을 고르세요.', lin(a, rem) + '=' + lin(b, -lack),
      [lin(a, -rem) + '=' + lin(b, lack), lin(a, rem) + '=' + lin(b, lack), lin(a, -rem) + '=' + lin(b, -lack), a + par(lin(1, rem)) + '=' + b + par(lin(1, -lack)), lin(b, rem) + '=' + lin(a, -lack)], sol);
    if (R.int(0, 1)) return num('eqapp08', 'deal:' + s.id, 'n' + f, head + ' ' + j(to, '은는') + ' 모두 몇 명인지 구하세요.', n, sol);
    return num('eqapp08', 'deal:' + s.id, 't' + f, head + ' ' + j(it, '은는') + ' 모두 몇 ' + c + '인지 구하세요.', total, sol + ' 따라서 ' + it + '의 수는 $' + total + '$' + H.josa(total, '이다') + '.');
  };
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  const made = {};
  for (const id of Object.keys(G)) made[id] = H.guard({ make: (t, seed) => G[t](H.rng(seed)) });
  function apply(group) {
    if (!group.types.some((t) => made[t.id])) return;
    const orig = group.make;
    group.make = function (t, seed) { return made[t] ? made[t].make(t, seed) : orig.call(this, t, seed); };
  }
  return { apply, ids: Object.keys(G) };
})();

