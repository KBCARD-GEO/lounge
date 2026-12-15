# KB국민카드 카드라운지 PRD 

> 문서 상태: 초안 · 검토자: -
> 참조 문서: [1-domain-definition.md](./1-domain-definition.md) (이하 "도메인 정의서")

## 문서 변경 이력

> 문서를 변경할 때마다 표 맨 아래에 행을 추가해 이력을 누적한다.

| 버전 | 변경 일자 | 작성자 | 변경 내용 |
|------|-----------|--------|-----------|
| v0.1 | 2026-11-23 | 김성재 | PRD 초안 작성 |

## 1. 카드 라운지 페이지 개요

| No | 구분 | 콘텐츠 | 최종 운영 URL | 브레드크럼 | 상태 | 심의 현황 | 심의필 유효기간 | 비고 |
|---:|---|---|---|---|---|---|---|---|
| 1 | 허브 메인| 카드 라운지 메인 | `/CMN/lounge/main.html` | 카드라운지 | 확정 | 현업 협의 중 | 없음 | 신규 생성 |
| 1 | 상품 허브 | 카드 상품(상황별 카드 추천 목록) | `/CMN/lounge/cards.html` | 카드라운지 > 카드 상품 | 확정 | 현업 협의 중 | 없음 | 기존 상품 허브에서 전환 |
| 2 | 카드 상품 | 2026 해외여행 카드 추천, 나에게 맞는 KB국민카드는? | `/CMN/lounge/cards/travel-card.html` | 카드라운지 > 카드 상품 > 여행 | 확정 | 여신금융협회 심의필 제2026-C1h-16956호 | 2026-11-10~2027-11-09 | 심의 완료 정보 임의 변경 금지 |
| 3 | 카드 상품 | 2026 사회초년생 첫 카드 추천, 나에게 맞는 KB국민카드는? | `/CMN/lounge/cards/first-card.html` | 카드라운지 > 카드 상품 > 사회초년생 | 확정 | 여신금융협회 심의필 제2026-C1h-17238호 | 2026-11-13~2027-11-12 | 심의 완료 정보 임의 변경 금지 |
| 4 | 카드 활용법 | 모두의카드(K-패스) 환급, 내 교통비로 얼마까지 돌려받을까? | `/CMN/lounge/guide/kpass-modu-card.html` | 카드라운지 > 카드 활용법 > 모두의카드(K-패스) | 확정 | 여신금융협회 심의필 제2026-C1h-17223호 | 2026-11-13~2027-11-12 | 심의 완료 정보 임의 변경 금지 |
| 5 | 카드 활용법 | 쿠팡 와우카드, 쿠팡 밖에서 쓰면 얼마나 더 쌓일까? | `/CMN/lounge/guide/coupang-wow-card.html` | 카드라운지 > 카드 활용법 > 쿠팡 와우카드 | 확정 | 준법·여신금융협회 심의 요청 전 | 없음 | 프로모션 종료일 2027-04-30 이후에도 URL 유지 |


## 2. /CMN/lounge/cards/travel-card.html

### 2.1 Description

KB국민카드 해외여행 카드 4종 비교. 해외 가맹점 3.5% 할인 NEED Global, 해외 1,000원당 2마일 스카이패스 티타늄, 해외 결제 수수료 면제 트래블러스 체크&middot;WE:SH Travel을 여행 스타일별로 골라 보세요.

### 2.2 Card URL

| 카드 | 상세 및 발급 URL | 이미지 URL
|---|---|---|
| NEED Global 카드 | /cards/products/credit-cards/kb-need-global-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-need-global-navy-front.png |
| 스카이패스 티타늄카드 | /cards/products/credit-cards/kb-skypass-titanium-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-skypass-titanium-blue-front.png |
| 트래블러스 체크카드 | /cards/products/check-cards/kb-travelers-check-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-check-travelers-basic-purple-front.png |
| WE:SH Travel 카드 | /cards/products/credit-cards/kb-wesh-travel-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-wesh-travel-basic-purple-blue-front.png |

### 2.3 Card Image

| 카드 | 대표카드 | name | description |
|---|---|---|---|
| NEED Global 카드 | true | KB국민카드 NEED Global 카드 기본 디자인 | KB국민카드 NEED Global 카드 네이비 디자인 전면 이미지로, 전월 이용실적 및 할인한도 없이 해외 가맹점 3.5%와 국내 가맹점 0.5% 청구할인을 제공하는 상품 비주얼 |
| 스카이패스 티타늄카드 | false | KB국민카드 스카이패스 티타늄카드 기본 디자인 | KB국민카드 스카이패스 티타늄카드 블루 디자인 전면 이미지로, 국내외 가맹점 1,000원당 대한항공 1마일리지 기본 적립과 해외·면세점 추가 적립, 공항 라운지·발레파킹 Titanium 서비스를 제공하는 신용카드 상품 비주얼 |
| 트래블러스 체크카드 | false | KB국민카드 트래블러스 체크카드 기본 디자인 | KB국민카드 트래블러스 체크카드 기본 플레이트 퍼플 색상 전면 이미지로, 해외 가맹점 및 해외 ATM 이용 수수료 면제, 해외 가맹점 할인 및 카페·맛집·교통 등 국내 할인 혜택을 제공하는 여행 특화 체크카드 상품 비주얼 |
| WE:SH Travel 카드 | false | KB국민카드 WE:SH Travel 카드 기본 디자인 | KB국민카드 WE:SH Travel 기본형 플레이트 퍼플·블루 색상 전면 이미지로, 해외 이용 수수료 1.25% 면제와 환율우대 100%, 공항 라운지 및 국내 일상·여행 할인 혜택을 제공하는 여행 특화 신용카드 상품 비주얼 |


## 3. /CMN/lounge/cards/first-card.html

### 3.1 Description

KB국민카드 사회초년생 첫 카드 4종 비교. 연회비 없는 KB Youth Club 체크카드, 실적 조건 없는 KB ALL point 카드, 고정 지출 할인 KB YOU Wish 카드, 간편결제 할인 KB NEED Pay 카드를 소득&middot;지출 패턴별로 골라 보세요.

### 3.2 Card URL

| 카드 | 상세 및 발급 URL | 이미지 URL
|---|---|---|
| KB Youth Club 체크카드 | /check-cards/kb-youth-club-check-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-check-youth-club-silver-green-front.png |
| KB ALL point 카드 | /cards/products/credit-cards/kb-all-point-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-all-point-pink-gray-front.png |
| KB YOU Wish 카드 | /cards/products/check-cards/kb-you-wish-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-you-wish-basic-blue-lime-front.png |
| KB NEED Pay 카드 | /cards/products/credit-cards/kb-need-pay-card | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/kb-kookmin-card-credit-need-pay-simple-gold-front.png |

### 3.3 Card Image

| 카드 | 대표카드 | name | description |
|---|---|---|---|
| KB Youth Club 체크카드 | true |  Youth Club 체크카드 실버·그린 디자인 | KB국민카드 Youth Club 체크카드 실버·그린 플레이트 전면 이미지로, OTT·앱스토어·영화관 중심 A팩과 쇼핑멤버십·통신·배달 중심 B팩 중 하나를 선택해 최대 50% 환급할인을 받을 수 있는 청년 전용 체크카드 상품 비주얼 |
| KB ALL point 카드 | false |  ALL point 카드 기본 디자인 | KB국민카드 ALL point 카드 기본 디자인 핑크·그레이 색상 전면 이미지로, 국내 0.7% 기본 적립과 주말·공휴일, 생활 영역 0.5% 추가 적립 혜택을 제공하는 상품 비주얼 |
| KB YOU Wish 카드 | false | YOU Wish 카드 베이직 디자인 | KB국민카드 YOU Wish 카드 베이직(기본) 플레이트 블루·라임 색상 전면 이미지로, KB Pay·음식점·OTT 할인과 배달·커피·영화 등 선택 할인 혜택을 제공하는 상품 비주얼 |
| KB NEED Pay 카드 | false | NEED Pay 카드 심플 디자인 | KB국민카드 NEED Pay 카드 심플 플레이트 골드 색상 전면 이미지로, KB Pay 15%, 네이버페이·카카오페이·토스페이 10%, 디지털 콘텐츠·멤버십 30%, 온라인 패션몰 5%(KB Pay 결제) 할인 혜택을 제공하는 상품 비주얼 |

## 4. /CMN/lounge/guide/kpass-modu-card.html

### 4.1 Description

K-패스가 2026년 1월 「모두의카드」로 바뀌었어요. 월 15회 이상 이용하면 교통비의 20~53.3% 또는 기준금액을 넘는 금액 전부 중 더 큰 금액을 자동으로 돌려받아요. 기준금액과 신청 방법을 확인하세요.

### 4.2 Card URL

| 카드 | 상세 및 발급 URL | 이미지 URL
|---|---|---|
| KB국민 K-패스체크카드 | /CRD/DVIEW/HCAMCXPRICAC0076?mainCC=a&cooperationcode=09322 | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/09322_img.png |
| KB국민 K-패스카드     | /CRD/DVIEW/HCAMCXPRICAC0076?mainCC=a&cooperationcode=09321 | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/09321_img.png |

### 4.3 Card Image

| 카드 | 대표카드 | name | description |
|---|---|---|---|
| KB국민 K-패스체크카드 | true  | KB국민 K-패스체크카드 기본 디자인 | KB국민 K-패스체크카드 기본 디자인 전면 이미지로, 대중교통 10% 적립·생활서비스 1% 적립·KB Pay 이용 시 생활서비스 1% 추가 적립을 받을 수 있는 체크카드 상품 비주얼 |
| KB국민 K-패스카드     | false | KB국민 K-패스카드 기본 디자인     | KB국민 K-패스카드 기본 디자인 전면 이미지로, 대중교통 10% 할인·생활 서비스5% 할인·KB Pay 이용 시 생활서비스 5% 추가 할인 혜택을 제공하는 상품 비주얼 |

## 5. /CMN/lounge/guide/coupang-wow-card.html

### 5.1 Description

쿠팡 와우카드, 쿠팡에서만 쓰고 계신가요? 26년 11월부터는 카페·편의점·해외 결제에 추가 적립이 생겨, 쿠팡 밖에서도 최대 2%(상품 서비스 0.2% + 프로모션 최대 1.8%)를 쿠팡캐시로 받을 수 있어요(27년 4월까지 프로모션). 쿠팡에서는 3.5%(상품 서비스 2% + 프로모션 1.5%)가 적립되고, 쿠팡 밖 결제를 더하면 한 달 적립액이 더 커지는데요. 어디서 얼마나 쌓이는지, 적립을 빠짐없이 받는 방법까지 정리해 볼게요.

### 5.2 Card URL

| 카드 | 상세 및 발급 URL | 이미지 URL
|---|---|---|
| KB국민 쿠팡 와우카드 | /CRD/DVIEW/HCAMCXPRICAC0076?mainCC=a&cooperationcode=09293 | https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/09293_img.png |

### 5.3 Card Image

| 카드 | 대표카드 | name | description |
|---|---|---|---|
| KB국민 쿠팡 와우카드 | true  | KB국민 쿠팡 와우카드 기본 디자인 | KB국민 쿠팡 와우카드 기본 디자인 전면 이미지로, 쿠팡·쿠팡이츠·쿠팡플레이 2% 쿠팡캐시 적립과 국내·외 가맹점 0.2% 쿠팡캐시 적립을 받을 수 있는 카드 상품 비주얼 |






 

