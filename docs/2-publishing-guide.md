# KB국민카드 카드라운지 퍼블리싱 가이드

> 문서 상태: 초안 · 검토자: -

## 문서 변경 이력

> 문서를 변경할 때마다 표 맨 아래에 행을 추가해 이력을 누적한다.

| 버전 | 변경 일자  | 작성자 | 변경 내용 |
|------|------------|--------|-----------|
| v0.1 | 2026-11-20 | 김성재 | 퍼블리싱 가이드 초안 작성 |
| v0.2 | 2026-11-23 | 김성재 | 문서 목적, 이벤트 경로(`events`), `lounge.css` 단일 구조, 카드 이미지 회전(`--rotate`), 웹폰트 굵기·절대 경로, JSON-LD HTML entity(`&middot;`) 기준 통일 |
| v0.3 | 2026-11-23 | 김성재 | `coupang-wow-card.html` 신규 컴포넌트·수식어(`lng-tiles`, `lng-pending`, 히어로 제휴 로고, 표 프로모션·트리·우측 정렬, 팁 아이콘, 인라인 배지)를 6.2 클래스 사전에 추가 |
| v0.3 | 2026-11-23 | 김성재 | ItemList 상세화 |
| v0.4 | 2026-12-15 | Claude | `coupang-wow-card.html` v2 반영: 본문 이미지 블록(`lng-figure`) 추가, `lng-tiles` 목록 기본 여백 초기화, `lng-link` 긴 URL 줄바꿈(`overflow-wrap`) |
| v0.5 | 2026-12-15 | Claude | `kpass-modu-card.html` 시안 v2(A안) 반영: 아티클 읽기 레이아웃(`lng-article`, 오른쪽 목차 `lng-rail`, 태블릿 현재 단원 상자 `lng-chapter`), 3줄 요약 카드형, 단원 제목 노랑 막대형(`lng-section--stack`), 카드 상세 상자, 괄호 조건 작은 글자(`lng-cond`), 모바일 표 맞춤형·카드형·목록형과 이용자 유형 이모지 추가 |
| v0.6 | 2026-12-15 | Claude | 시안 v2 아티클 본문 서체 Pretendard 허용(8.3, 체크리스트), 토큰 `--lng-font-article` 추가 |
| v0.7 | 2026-12-15 | Claude | 도입 문단 첫 질문 강조(`lng-intro__question`, `__br`, `--article`) 추가 |
| v0.8 | 2026-12-15 | Claude | 공통 스크립트 `CMN/lounge/js/lounge.js` 추가: 아티클 목차(`lng-rail`)·현재 단원 상자(`lng-chapter`)에 읽는 단원 표시(본문은 정적 HTML 유지, 스크립트 없이도 목차 링크 동작) |
| v0.9 | 2026-12-16 | Claude | `lng-hero--article` 시안 v2 히어로 가독성 반영(601px 이상: 제목 줄간격 1.45, 리드·날짜 간격 확대, 일러스트 위치 보정·오른쪽 정렬) |
| v0.10 | 2026-12-16 | Claude | 시안 v2(12.16) 표 세로 가운데 정렬 반영, `lng-table__pick--hang`(체크 아이콘을 금액 왼쪽 밖에 두어 금액 가운데 정렬, 601px 이상) 추가, 아티클 본문 서체 규칙에서 제목 안 `span` 제외 |
| v0.11 | 2026-12-16 | 김성재 | 4.1 구조화 데이터(JSON-LD)에서 BreadcrumbList 표기 방식 수정 및 클로드 디자인 시스템의 수정사항을 css에 반영할 수 있도록 변경|

## 1. 개요

### 1.1 목적

디자인 산출물을 바탕으로 최초 생성한 카드라운지 웹 페이지 HTML을 운영 기준에 맞게 변환할 때 적용하는 **퍼블리싱 변환 규칙**을 정의한다.

### 1.2 범위

"KB국민카드 HTML/CSS 코딩 컨벤션(Ver.1, 2023.09.25)"를 참조하여 정의한 본 지침을 활용하여
HTML, CSS, URL 배포 형식, JSON-LD, 접근성 구현 등의 퍼블리싱 요소에 반영한다.

## 1.3 핵심 원칙

1. **문구·정보 구성 유지**: 여신금융협회 심의가 완료된 콘텐츠의 문구, 수치, 조건, 유의사항, 섹션 및 순서를 변경하지 않는다. 시각 스타일만 디자인 시스템 기준에 따라 변경할 수 있다.
2. **콘텐츠와 표현 분리**: HTML은 의미 구조만 담당하고 스타일은 공통 CSS 클래스와 토큰으로 처리한다.
3. **컴포넌트 조립**: 신규 산출물은 이 지침의 클래스 사전 안에서 조립한다. 없는 패턴은 기존 블록 수식어 적용 가능성을 먼저 검토하고 필요할 때만 신규 블록을 추가한다.
4. **기계 판독성 유지**: 본문, 표, FAQ는 정적 HTML로 제공한다. 핵심 정보를 JavaScript 실행에 의존해 로드하지 않는다.
5. **추측 금지**: 경로, 심의필, 유효기간, 게시 상태가 비어 있거나 협의 중이면 값을 생성하지 않고 `확인 필요`로 표시한다.

## 2. URL·파일·폴더 규칙

### 2.1 URL

콘텐츠 URL은 `https://card.kbcard.com/CMN/lounge/{메뉴}/{영문-주제어}.html` 형식으로 한다.

- `CMN`은 시스템 필수 경로이므로 대문자를 유지한다.
- 주제어는 영문 소문자와 하이픈만 사용한다.
- 연도, 날짜, 게시물 ID, 프로모션명, `kb-` 접두어를 넣지 않는다.
- URL은 `.html` 파일명 형식으로 통일한다.
- 게시 후 URL은 바꾸지 않는다. 불가피한 변경은 301 리다이렉트로 처리한다.
- 화면 브레드크럼은 `카드라운지 > 메뉴 > 하위 분류` 3단계, JSON-LD `BreadcrumbList`는 콘텐츠 제목을 더한 4단계로 작성한다.

메뉴별 대표 URL 및 상세 페이지 예시는 아래와 같다

| 메뉴 | URL | 예시 |
| --- | --- | --- |
| 허브 메인 | `/CMN/lounge/main.html` | — |
| 카드 상품 | `/CMN/lounge/cards.html` | `/CMN/lounge/cards/travel-card.html`, `/CMN/lounge/cards/first-card.html` |
| 카드 활용법 | `/CMN/lounge/guide.html` | `/CMN/lounge/guide/kpass-modu-card.html` |
| 이벤트 | `/CMN/lounge/events.html` | `/CMN/lounge/events/need-global-overseas.html` |
| 새 소식 | `/CMN/lounge/news.html` | — |

### 2.2 파일·폴더 구조

프로젝트 폴더내 파일과 웹서버 파일 위치를 일치시키기 위해  `/CMN/lounge` 경로를 포함하여 아래처럼 생성한다.

```text
/
    CMN/lounge/main.html
	CMN/lounge/cards.html
    CMN/lounge/guide.html
	CMN/lounge/events.html
	CMN/lounge/news.html
	CMN/lounge/cards/
        {주제어}.html
    CMN/lounge/guide/
        {주제어}.html
    CMN/lounge/css/
        lounge.css
    img1.kbcard.com/
        home_re/
            lounge/
                common/
                cards/
                guide/
```

- 메인은 `/CMN/lounge/main.html`, 허브는 `/CMN/lounge/{메뉴}.html`을 사용한다.
- 최종 배포 형식은 `/CMN/lounge/{메뉴}/{영문-주제어}.html`이다.
- 파일명은 URL 주제어와 일치시킨다.
- 페이지별 CSS는 원칙적으로 만들지 않는다. 필요한 변형은 `lounge.css` 해당 컴포넌트 modifier로 추가한다.
- 이미지는 웹서버가 아닌 https://img1.kbcard.com 도메인에 존재하므로 img1.kbcard.com/ 폴더 아래 동일한 폴더 구조로 배치한다


### 2.3 링크 규칙

- `canonical`, `og:url`, JSON-LD `@id`, `url`, BreadcrumbList `item`은 `CMN`이 포함된 절대 URL을 사용한다.
- 본문 `<a>`의 `https://card.kbcard.com` 동일 도메인 링크는 도메인을 제거하고 경로만 사용한다.
- 상품·약관 링크(`/CRD/DVIEW/...`, `/SVC/DVIEW/...`, `/cards/products/...`, `/cards/products/credit-cards/...`, `/cards/products/check-cards/...`, `/CRD/DVIEW/HCAMCXPRICAC0076?mainCC=a&cooperationcode={제휴코드}`), `/home`, `img1.kbcard.com` 이미지, `og:image` 처럼 PRD.md 에서 설정한 URL은 그대로 사용한다.
- 모바일웹 사이트 도메인 `m.kbcard.com` 상품 링크는 사용하지 않아야 한다.
- 해당 상세 페이지를 개발하지 않은 메인·카테고리 링크는 `<a>`의 `href` 속성을 삭제한다. `href=""`와 `href="#"`로 대체하지 않는다.
- BreadcrumbList의 미오픈 단계도 `item`을 삭제하고 `name`만 둔다.
- 외부 URL은 보이는 원문 문구를 유지하고 `target="_blank" rel="noopener" title="새창열기"`를 적용한다.
- 새 경로는 게시 전 실제 접속 가능 여부를 확인한다.

## 3. 문서 기본 구조

모든 페이지는 동일한 `<head>` 항목 순서와 `#wrap` 골격을 따르며, 본문은 콘텐츠 유형별 표준 섹션 순서로 구성함.

### 3.1 `<head>` 항목과 순서

아래 예시를 반드시 준수한다.

```html
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<title>2026 해외여행 카드 추천, 나에게 맞는 KB국민카드는? | 카드라운지 | KB국민카드</title>

<meta name="description" content="KB국민카드 해외여행 카드 4종 비교. 해외 가맹점 3.5% 할인 NEED Global, 해외 1,000원당 2마일 스카이패스 티타늄, 해외 결제 수수료 면제 트래블러스 체크&middot;WE:SH Travel을 여행 스타일별로 골라 보세요.">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="KB국민카드">

<meta property="og:type" content="article">
<meta property="og:site_name" content="KB국민카드">
<meta property="og:title" content="2026 해외여행 카드 추천, 나에게 맞는 KB국민카드는? | 카드라운지 | KB국민카드">
<meta property="og:description" content="KB국민카드 해외여행 카드 4종 비교. 해외 가맹점 3.5% 할인 NEED Global, 해외 1,000원당 2마일 스카이패스 티타늄, 해외 결제 수수료 면제 트래블러스 체크&middot;WE:SH Travel을 여행 스타일별로 골라 보세요.">
<meta property="og:url" content="https://card.kbcard.com/CMN/lounge/cards/travel-card.html">
<meta property="og:image" content="https://img1.kbcard.com/home_re/lounge/cards/travel-card-og.jpg">
<meta property="article:published_time" content="2026-11-13T00:00:00+09:00">

<link rel="canonical" href="https://card.kbcard.com/CMN/lounge/cards/travel-card.html">
<link rel="stylesheet" href="/CMN/lounge/css/lounge.css">

<script type="application/ld+json">
:
:
</script>
```

- `<title>` 와 `<meta property="og:title" ...` 는 `{콘텐츠 제목} | 카드라운지 | KB국민카드` 형식으로 동일하게 한다.
- `<meta name="title">`은 표준 메타가 아니므로 사용하지 않는다.
- `<meta name="description">` 와 `<meta property="og:description" ...` 는 전체 콘텐츠의 핵심을 1~2문장으로 70~155자 이내로 정리하여 동일하게 사용한다.
- `<meta property="og:url" ...` 와 `<link rel="canonical ...`는 현재 페이지의 전체 경로를 사용한다
- `<meta property="og:image" ...` 는 `"https://img1.kbcard.com/home_re/lounge/`를 기본 경로에 `{현재 페이지의 lounge이후 경로}/{주제어}-og.jpg`를 추가한다.
- `<meta property="article:published_time" ...` 발행 정보는 한국시간 기준 현재 날짜를 설정한다.
- `<link rel="stylesheet" ...`는 최종 웹서버 배포시 값이지만 산출물 단계에서는 웹서버 없이 로컬에서 파일로 확인할 수 있도록 상대 경로를 사용한다. 
- `lounge.css` 내에서 폰트 경로는 `https://card.kbcard.com/CMN/common/fonts/KBFGDisplayM_subset.woff2` 처럼 절대경로를 사용한다.
- `<script type="application/ld+json">` 상세 내용은 4장을 참조한다.


### 3.2 문서 골격

```html
<!DOCTYPE html>
<html lang="ko">
<head>…</head>
<body>
    <!-- wrap : s -->
    <div id="wrap" class="lng">
        <!-- 헤더 : s -->
        <header id="header" class="lng-header">…</header>
        <!-- 헤더 : e -->

        <!-- 본문 : s -->
        <main id="container" class="lng-container">
            <!-- 히어로 : s -->
            <section class="lng-hero lng-hero--guide">…</section>
            <!-- 히어로 : e -->
            …
        </main>
        <!-- 본문 : e -->

        <!-- 푸터 : s -->
        <footer id="footer" class="lng-footer">…</footer>
        <!-- 푸터 : e -->
    </div>
    <!-- wrap : e -->
</body>
</html>
```

- 레이아웃 id(`#wrap`, `#header`, `#container`, `#footer`)는 컨벤션 약속어를 따른다.
- `.lng`는 카드라운지 루트 클래스로 기본 서체·글자색·배경·`word-break: keep-all`을 선언한다.
- `<style>` 블록은 사용하지 않으며, 모든 스타일은 `lounge.css`로 제공하여야 한다.
- 상품 유의사항(심의 요구 문구)은 `#container`와 `#footer` 사이에 `<section class="lng-notice">`로 둔다.

### 3.3 콘텐츠 유형별 섹션 순서

| 순서 | 상황별 카드 추천(cards) | 카드 활용법(guide) |
| --- | --- | --- |
| 1 | 히어로 | 히어로 |
| 2 | 목차·핵심 요약 | 목차·3줄 요약 |
| 3 | 도입 | 도입 |
| 4 | 한눈에 고르기 | 정의 박스 |
| 5 | 번호 섹션(01~06) | 01 제도 설명 |
| 6 | FAQ | 한눈에 고르기(발급형) |
| 7 | 신뢰 표기 | 번호 섹션(02~04) |
| 8 | 카드별 상품 서비스 안내 | FAQ |
| 9 | 유의사항 | 신뢰 표기 |
| 10 | 공통 푸터 | 유의사항 → 공통 푸터 |

- 이벤트·새 소식 유형은 해당 산출물 확정 시 본 표에 추가함.


## 4. GEO 마크업 규칙

`<head>` 마지막에 `<script type="application/ld+json">` 1개에 `@graph`로 묶는다. 

### 4.1 구조화 데이터(JSON-LD)

`{URL}`은 CMN 포함 canonical URL이다.
노드 순서와 ID를 아래처럼 하여 작성한다.

1. `WebPage` → `{URL}#webpage`
   - `isPartOf` → `https://card.kbcard.com/#website`
   - `publisher` → `https://card.kbcard.com/#organization`
   - `breadcrumb`, `primaryImageOfPage`, `mainEntity` 연결
2. `BreadcrumbList` → `{URL}#breadcrumb`
   - 3단계: 카드라운지 > 메뉴 > 콘텐츠 제목
   - name과 item 키를 별도로 설정하는 대신 "item": {"@id": "https://card.kbcard.com/...", "name": "각 단계별 메뉴명 또는 콘텐츠 제목"} 형식을 사용한다.
   - 미오픈 메뉴(카드라운지, 카드 상품, 카드 활용법, 여행 등)는 url에 해당하는 html 파일이 없어도 2.1에서 정의한 URL을 아래처럼 @id로 사용한다.
     - "item": {"@id": "https://card.kbcard.com/CMN/lounge/main.html", "name": "카드라운지"}   
     - "item": {"@id": "https://card.kbcard.com/CMN/lounge/guide.html", "name": "카드 활용법"}   
3. `Article` → `{URL}#article`
   - `image`는 추천 카드 `ImageObject` 전체
   - `author`, `publisher`는 `#organization` 참조
   - `datePublished`, 수정 시 `dateModified`
4. `ImageObject` → `{URL}#{이미지 파일명}`
   - 추천 카드마다 1개
   - 첫 번째 카드만 `representativeOfPage: true`
5. `ItemList` → `{URL}#recommended-for` (선택)
   - `isPartOf`는 `FAQPage`와 동일하게 `WebPage` ID를 사용한다.
   - `name`은 "카드별 추천 대상"처럼 문맥에 맞게 적용한다.
   - 화면의 추천 대상 문구를 그대로 `itemListElement`에 적용한다.   
6. `FAQPage` → `{URL}#faq`
   - 본문 FAQ와 문항 수·문구 일치

규칙:

- `WebSite`, `Organization` 노드를 새로 만들지 않고 홈페이지의 `@id`만 참조한다.
- `@id`는 URL 뒤에 `/` 없이 바로 `#`을 붙인다.
- `ImageObject.contentUrl`은 본문 카드 이미지와 같은 경로를 쓴다.
- GEO 스키마가 있으면 `name`, `description`은 해당 스키마 문구를 사용한다. 없으면 `name`은 이미지 `alt`, `description`은 생략한다.
- 추천 소제목이 없는 콘텐츠에서는 ItemList를 생략한다.
- ItemList의 화면 문구를 변형하지 않고 ListItem `name`은 소제목, `description`은 추천 대상 목록을 ' / '로 연결한다. 
- JSON-LD에는 HTML entity를 변환하여 적용한다(예: `·`는 `&middot;`로 변환).
- `headline`, `name`은 h1과 동일, `description`은 meta description과 동일하게 한다.

### 4.2 FAQ

- 본문 질문·답변과 JSON-LD `Question`, `acceptedAnswer`는 1:1로 일치한다.
- 본문 답변에 표·목록이 있으면 JSON-LD에서는 같은 수치·조건을 유지한 문장형으로 변환한다.
- FAQ 본문은 `<details>` 안에 정적 HTML로 둔다.

### 4.3 헤딩 계층

| 요소 | 용도 | 규칙 |
| --- | --- | --- |
| h1 | 콘텐츠 제목 | 페이지당 1개, 핵심 키워드를 앞에 둔 고객 질문형 |
| h2 | 목차, 핵심 요약, 번호 섹션, 한눈에 고르기, 정의 박스, 묶음 제목(카드별 혜택과 조건), FAQ, 발급 바로가기 | 질문형 권장, 단독으로 읽어도 주제가 드러나게 작성한다. |
| h3 | 섹션 내 소주제, 카드별 상세 제목, 활용 팁 항목, FAQ 질문 | 카드별 상세 제목은 '분류 + 상품명', FAQ 질문은 'Q.'로 시작 |
| h4 | 카드별 상세 안의 소제목(혜택과 조건, 활용 팁, 추천 대상 등) | 상품명을 포함해 단독으로 이해되게 한다. |

- 카드별 상품 서비스 안내 제목, 유의사항 제목, 신뢰 표기는 `p`로 두어 헤딩 구조에서 제외한다.
- 헤딩 단계를 건너뛰지 않는다.
- 시각 크기는 헤딩 등급이 아니라 클래스로 제어한다.
- `01`, `02` 같은 번호 칩은 h2 밖의 별도 요소로 두어 헤딩 텍스트에 섞이지 않게 한다.

작성 예시:

```
H1 2026 해외여행 카드 추천, 나에게 맞는 KB국민카드는?
H2 목차
H2 핵심 4줄 요약
H2 해외여행 카드, 어떤 기준으로 고를까요?
H2 KB국민카드 해외여행 카드 4종 한눈에 비교
H2 카드별 혜택과 조건
    H3 해외 결제 할인카드 KB NEED Global 카드
        H4 KB NEED Global 카드 혜택과 조건
        H4 KB NEED Global 카드 활용 팁
        H4 KB NEED Global 카드, 이런 분께 추천해요
    H3 (카드 2~4 동일 구조)
H2 해외여행 카드, 이렇게 쓰면 더 유리해요
    H3 신용카드와 체크카드를 용도별로 나눠 쓰세요
H2 해외여행 카드 발급 방법은?
H2 해외여행 카드 자주 묻는 질문
    H3 Q. 해외여행에는 신용카드와 체크카드 중 무엇이 유리한가요?
H2 KB국민카드 해외여행 카드 발급 바로가기
```


### 4.4 본문 구성

- **답변 선제시(answer-first)**: 각 h2 직후 첫 문단(`lng-section__lead`)에 해당 질문의 결론을 한두 문장으로 제시함.
- **요약**: 목차 옆 핵심 요약은 3~5개 항목, 각 항목은 독립 문장으로 인용 가능하게 작성함.
- **정의 박스**: 제도·용어 콘텐츠는 `{용어}란?` h2와 정의문 1문단을 둠.
- **텍스트 우선**: 정보는 이미지가 아닌 HTML 텍스트로 제공하며, 수치·조건을 이미지 안에 넣지 않음.
- **표**: `<caption>` 필수(화면 변경 방지를 위해 `lng-blind`로 숨김 처리 가능), `<thead>`·`<tbody>`, 열 제목 `scope="col"`, 행 제목 `scope="row"`.
- **발행일**: `<time datetime="YYYY-MM-DD">YYYY.MM.DD</time>`, 수정 시 동일 형식의 수정일 추가.
- **출처**: 외부 기관 수치는 표 바로 아래 출처 한 줄과 원문 링크(`target="_blank" rel="noopener" title="새창열기"`). 링크 색은 본문 링크와 같은 `blue-600`을 씀.
- **강조**: 핵심 수치·조건은 `<mark class="lng-mark">`로 표시하며, 의미 없는 `<span>` 강조는 쓰지 않음.
- **버튼 문구**: 목적지가 다른 버튼은 같은 문구를 쓰지 않음. 같은 페이지 안 이동(한눈에 고르기 → 카드별 상세)은 '자세히 보기', 상품 페이지 이동(카드별 상세)은 '카드 상세정보', 발급 이동은 '{카드 종류} 발급받기'로 함. 버튼 문구는 줄바꿈하지 않으며, 두 버튼이 한 줄에 들어가지 않으면 위아래로 배치함.


## 5. 디자인 토큰

색·타이포·여백 등 디자인 값은 [디자인 시스템 '카드라운지'](https://claude.ai/artifact/WRQiRVB6m1SHLmvFcCnmjK)를 단일 기준으로 하며, `lounge.css`의 `:root` 토큰은 그 값을 구현하였다.
본 장은 퍼블리싱에 필요한 요약이며, 값이 다르면 디자인 시스템을 따른다.
클로드 디자인 시스템에서 토큰, 색, 타이포 위계, 폰트 등이 변경되면 그에 맞게 CSS를 수정한다.

```css
:root {
    /* 1층: 코딩 컨벤션 팔레트 */
    --kb-ui-02: #26282c;
    --kb-ui-03: #484b51;

    /* 2층: 의미 토큰 - 컴포넌트는 2층만 참조 */
    --lng-ink: var(--kb-ui-02);
    --lng-text-body: var(--kb-ui-03);
    --lng-text-muted: #5a5e66;
    --lng-fs-title: 1.5rem;
    --lng-fw-bold: 700;
}
```

### 5.1 색

| 구분 | 토큰 | 값 | 용도 |
| --- | --- | --- | --- |
| 글자 | `--lng-ink` | #26282c | 제목, 기본 글자 |
| 글자 | `--lng-text-body` | #484b51 | 표·목록 등 보조 본문, 유의사항 |
| 글자 | `--lng-text-muted` | #5a5e66 | 분류·위치 경로·메타·각주·푸터 |
| 글자 | `--lng-blue-600` / `--lng-blue-700` | #2d5bd0 / #2148b0 | 링크·한눈에 고르기 / 파랑 바탕 위 단계 번호 |
| 비텍스트 | `--lng-text-subtle` | #8c949e | 점·선 등 장식만(글자 사용 금지) |
| 선 | `--lng-line` / `--lng-line-soft` / `--lng-line-input` / `--lng-line-dashed` | #dde1e4 / #eceef1 / #c6cbd0 / #9aa0a8 | 테두리 / 내부 구분선 / 보조 버튼·펼침 / 비교표 강조 상자 |
| 바탕 | `--lng-bg-page` / `--lng-bg-section` / `--lng-bg-surface` / `--lng-bg-fill` | #f9fafc / #eff2f7 / #fff / #f1f3f6 | 페이지 / 표 제목 행·교차 섹션 / 카드 / 선택 메뉴 |
| 바탕 | `--lng-bg-table-tint` / `--lng-bg-table-head-tint` / `--lng-bg-compare` | #f4f6f9 / #e4e9f1 / #f0f3f7 | 표 열 강조 / 강조 열 제목 / 비교표 강조 상자 |
| 노랑 | `--lng-yellow-500` | #fc0 | KB 브랜드 컬러. 주요 버튼(CTA) 바탕, '핵심' 칩, 번호 칩 |
| 노랑 | `--lng-yellow-250` / `200` / `150` / `100` | #ffe27a / #fff1bd / #fff6d6 / #fff8e1 | 제목 형광펜 / 본문 형광펜·단계 번호 / 선택 탭 / 요약 박스 |
| 노랑 | `--lng-yellow-ink` | #6b5b1e | 노랑 바탕 위 보조 글자, 목차 번호 |
| 파랑 | `--lng-blue-50`~`--lng-blue-400` | #f2f7ff~#9dbbf2 (7단계) | 한눈에 고르기 전용 바탕·테두리 |
| 히어로 | `--lng-hero-recommend` / `-guide` / `-event` | #eff2f7 / #e6f5ef / #fff1e6 | 카테고리별 히어로 바탕 |

- 글자색은 `ink`·`text-body`·`text-muted`와 파랑(링크·한눈에 고르기) 4종만 사용한다. 
- 모든 글자는 바탕 대비 4.5:1(큰 글자 3:1) 이상(9.3).
- 주요 버튼은 `yellow-500` 바탕 + `ink` 글자(대비 9.77:1). 
- 버튼 외 넓은 면적에는 `yellow-500`을 쓰지 않고 연노랑을 사용한다.

### 5.2 타이포 위계

| 단계 | 토큰 | 크기 / 굵기 | 쓰는 곳 |
| --- | --- | --- | --- |
| Display | `--lng-fs-display` | 42px(모바일 30px) / 700 | 히어로 h1 |
| Headline | `--lng-fs-headline` | 28px / 700 | 허브 메인 섹션 h2 |
| Title | `--lng-fs-title` | 24px / 700 | 콘텐츠 섹션 h2, 한눈에 고르기·정의 박스·카드별 상세 제목 |
| Subtitle | `--lng-fs-subtitle` | 18px / 700 | h3·h4, 목차·요약 제목, FAQ 질문 |
| Lead | `--lng-fs-lead` | 18px / 400 | 히어로 부제, 섹션 리드, 도입문 |
| Body | `--lng-fs-body` | 16px / 400·700 | 본문 |
| Body-S | `--lng-fs-body-s` | 15px / 400·700 | 표, 목록 항목 |
| Caption | `--lng-fs-caption` | 14px / 400·700 | 분류 줄, 위치 경로, 메타, 각주, 유의사항, 푸터 |
| Label | `--lng-fs-label` | 12px / 700 | 칩·배지 |

- 굵기는 원칙적으로 `--lng-fw-regular`(400) 와 `--lng-fw-bold`(700) 두 가지만 사용한다.
- 위계에 없는 크기(13·17·20·22px 등)는 사용하지 않는다.
- 서체: 제목 `--lng-font-display`(KB금융 제목체), 본문 `--lng-font-text`(KB금융 본문체). 
- 행간 `--lng-lh-tight`(1.35)·`normal`(1.6)·`relaxed`(1.7), 
- 자간 `--lng-ls-title`(-.02em)·`display`(-.03em).

### 5.3 여백·모서리·그림자·레이아웃

| 구분 | 토큰 | 값(px) |
| --- | --- | --- |
| 여백 | `--lng-space-{n}` | 2~32(2px 단위), 36, 40, 44, 48, 56, 64, 72 |
| 모서리 | `--lng-radius-xs` / `sm` / `md` / `lg` / `xl` / `2xl` / `3xl` / `pill` / `circle` | 6 / 8 / 10 / 12 / 16 / 20 / 24 / 999 / 50% |
| 그림자 | `--lng-shadow-sm` / `md` / `lg` / `float` | 한눈에 고르기 아이콘 / 카드 썸네일 / 호버 / TOP 버튼 |
| 레이아웃 | `--lng-content-max` / `--lng-header-height` | 1040 / 72 |

- 여백은 32px 이하 2px 단위, 그 이상은 위 값만 씀. 3px·9px 등 텍스트 정렬용 미세 값과 카드 썸네일 높이(112px) 같은 컴포넌트 고유 치수는 컴포넌트 CSS에 직접 기재함.
- 헤더의 반투명 흰 바탕(`rgba(255, 255, 255, .9/.94)`)은 토큰화 대상에서 제외함.

## 6. 컴포넌트·클래스 사전

6.2의 블록 안에서 페이지를 조립한다..

### 6.1 명명 규칙

- 모든 클래스는 `lng-` 접두어와 BEM `block__element--modifier`를 따른다.
- 블록 이름은 형태가 아니라 목적을 나타낸다. 예: `lng-pick` 사용, `lng-blue-box` 금지.
- 요소는 한 단계만 사용한다. `lng-pick__item__name` 금지, `lng-pick__name` 사용.
- modifier는 `lng-btn--size-lg`처럼 키-값을 하이픈으로 연결한다. modifier 단독 사용 금지.
- 상태 클래스 `on`, `disabled`는 접두어 없는 예외다.
- 선택자는 클래스 1개를 기본으로 최대 3단계까지만 허용한다.
- 태그, id, `[style*=...]`, `:nth-of-type` 셀렉터를 사용하지 않는다.
- 기본 규칙 태그 선택자는 `:where()`로 specificity를 0으로 낮추는 경우만 허용한다.
- `<details>` 펼침 상태의 `[open]`은 허용한다.
- 블록 자체에는 외부 margin이나 위치를 지정하지 않는다.

### 6.2 컴포넌트 목록

| 분류 | 블록 | 주요 요소 | 수식어 |
| --- | --- | --- | --- |
| 레이아웃 | `lng-header` | `__inner`, `__logo`, `__wordmark`, `__home`, `__menu` | — |
| 레이아웃 | `lng-gnb` | `__list`, `__link` | (메인 전용) |
| 레이아웃 | `lng-inner` | — | 콘텐츠 최대 폭 1040px 래퍼 |
| 레이아웃 | `lng-footer` | `__logo`, `__nav`, `__link`, `__info`, `__top` | — |
| 레이아웃 | `lng-brand` | `__logo`, `__divider`, `__wordmark`, `__dot` | 헤더·푸터 공용 로고·워드마크 |
| 히어로 | `lng-hero` | `__text`, `__category`, `__title`, `__keyword`, `__lead`, `__date`, `__visual`, `__partner`, `__partner-logo`, `__partner-x` | `--recommend`, `--guide`, `--event`, `--article`(시안 v2: 초록 그라데이션, 작은 제목, 모바일 이미지 숨김), `__partner-logo--kb`, `__date-sep`, `__date-label--text`(배지 없는 읽는시간) |
| 히어로 | `lng-breadcrumb` | `__item`, `__current` | — |
| 도입 | `lng-toc` | `__title`, `__list`, `__num`, `__link` | `__link--sub`(하위 항목) |
| 도입 | `lng-summary` | `__badge`, `__title`, `__list`, `__icon`, `__item`, `__check` | `--card`(흰 카드), `__list--check`(체크 아이콘 목록) |
| 도입 | `lng-intro` | `__question`(첫 질문을 제목처럼 크게), `__br`(모바일에서만 줄바꿈) | 도입 문단. `--article`(위 여백 48px) |
| 도입 | `lng-define` | `__head`, `__icon`, `__title`, `__text` | — |
| 도입 | `lng-overview` | — | 목차·핵심 요약 묶음. `--stack`(세로 배치) |
| 본문 | `lng-section` | `__head`, `__num`, `__title`, `__body`, `__lead`, `__subtitle` | `--last`(하단 구분선 없음), `--stack`(번호 칩 없이 노랑 막대 + 제목, 1단) |
| 본문 | `lng-pick` | `__badge`, `__title`, `__desc`, `__grid`, `__item`, `__label`, `__visual`, `__type`, `__thumb`, `__name`, `__benefit`, `__cond`, `__spec`, `__actions`, `__note` | `--col-2`, `--col-4` |
| 본문 | `lng-figure` | `__img` | 본문 이미지(모바일 이미지는 `<picture>`의 `<source media="(max-width: 600px)">`로 교체) |
| 본문 | `lng-tiles` | `__item`, `__icon`, `__title`, `__desc` | 3열 아이콘 타일(모바일 1열) |
| 본문 | `lng-table` | `__caption`, `__group`, `__cell--num`, `__cell--right`, `__cell--tint`, `__cell--pick`, `__cell--sticky`(모바일 첫 열 고정), `__cell--promo-head`/`--promo`/`--promo-end`(프로모션 열 강조), `__row--parent`/`--child`/`--child-first`/`--child-last`, `__cell--tree`, `__node`, `__node-icon`, `__child-name`, `__child-sub`, `__tag-new`, `__sub-block`, `__note-title` | `--fixed`, `--compare`, `--fit`(모바일 가로 스크롤 없이 맞춤), `--fit-s`(5열 이상 작은 글자), `--card`(모바일에서 행을 카드로, `td`에 `data-label`), `--list`(모바일 2열 목록, `td`에 `data-label`, `__cell--even`), `__type`·`__emoji`(이용자 유형 장식 이모지), `__cell--middle`, `__pick--hang`(체크 아이콘이 자리를 차지하지 않음) |
| 본문 | `lng-table-wrap` | `__note`, `__source` | 가로 스크롤 래퍼. `--scroll`(모바일에서 4열 이상 표의 첫 열 고정 + 가로 스크롤) |
| 본문 | `lng-more` | `__summary`, `__label-open`, `__label-closed`, `__icon`, `__body` | 펼침 영역 |
| 본문 | `lng-steps` | `__item`, `__num`, `__title`, `__desc` | — |
| 본문 | `lng-tips` | `__item`, `__title`, `__icon`, `__icon-svg` | `__item--first`, `__item--last`, `__item--icon`(아이콘 포함 가로 배치) |
| 본문 | `lng-spec` | `__term`, `__desc` | `--box`, `--compact`, `--line`(구분선 행, `__term--line`·`__desc--line`) |
| 본문 | `lng-note` | `--faq`, `--sub`, `--source` | 표 각주·출처 |
| 상품 | `lng-card-detail` | `__head`, `__category`, `__name`, `__visual`, `__circle`, `__more`, `__body`, `__lead`, `__cta` (`__circle`: 카드 이미지 뒤 지름 150px 원, 추천형 `--lng-hero-recommend`, `__circle--guide`는 `--lng-hero-guide`. `__visual`은 높이 190px), `__box`(시안 v2: 왼쪽 카드 이미지·오른쪽 핵심 정보 상자) | — |
| 상품 | `lng-quick` | `__title`, `__list`, `__item`, `__visual`, `__img`, `__link` |발급 바로가기 | 
| 상품 | `lng-service` | `__title`, `__desc`, `__item`, `__name`, `__list` | 카드별 상품 서비스 안내 |
| FAQ  | `lng-faq` | `__item`, `__question`, `__icon`, `__answer` | — (`__icon`은 홈페이지 공통 아이콘 `/home_re/common/icons/arr-up.svg` 14×9px, 접힘 아래·펼침 위) |
| 하단 | `lng-trust` | `__box`, `__text` | 신뢰 표기. `--article`(본문 열 폭에 맞춤) |
| 하단 | `lng-notice` | `__title`, `__group`, `__list`, `__item` | `__item--strong`(굵게), `--article`(본문 열 폭에 맞춤) |
| 레이아웃 | `lng-article` | `__main`(본문 최대 720px), `__aside`(1025px 이상에서만 보임) | 카드 활용법 시안 v2 읽기 레이아웃. `lng-container--article`(본문 배경 그라데이션)과 함께 사용 |
| 도입 | `lng-rail` | `__title`, `__list`, `__link` | 1025px 이상 오른쪽 고정 목차. 상태 `on`(현재 단원, 개발에서 스크롤 위치에 맞춰 이동) |
| 도입 | `lng-chapter` | `__summary`, `__num`, `__text`, `__icon`, `__list`, `__link` | 601~1024px에서만 보이는 현재 단원 상자(`<details>`, 화면 위 고정) |
| 본문 | `lng-cond` | — | 괄호 안 조건을 작은 글자로. `--block`(다음 줄에 표시) |
| 공통 | `lng-btn` | `__arrow` | `--primary`, `--secondary`, `--dark`, `--size-lg`, `--block` |
| 공통 | `lng-badge` | — | `--base`(기존·회색), `--add`(추가·노랑), `--white`, `--num`, `--inline`(인라인 좌측 여백) |
| 공통 | `lng-mark`, `lng-link`, `lng-blind`, `lng-pending` | — | 형광펜, 본문 링크, 스크린리더 전용, 미확정 항목 표시 |


### 6.3 마크업 예시: 번호 섹션

```html
<!-- 01 제도 설명 : s -->
<section id="what" class="lng-section">
    <div class="lng-section__head">
        <span class="lng-section__num">01</span>
        <h2 class="lng-section__title">K-패스에서 무엇이 바뀌었나요?</h2>
    </div>
    <div class="lng-section__body">
        <p class="lng-section__lead">모두의카드는 기존 K-패스의 <mark class="lng-mark">비율 환급</mark>에 …</p>
        <div class="lng-table-wrap">
            <table class="lng-table">
                <caption class="lng-blind">기존 K-패스 방식과 모두의카드 방식 비교</caption>
                …
            </table>
            <p class="lng-note">이용 조건은 …</p>
        </div>
    </div>
</section>
<!-- 01 제도 설명 : e -->
```

### 6.4 마크업 예시: 한눈에 고르기 항목

```html
<li class="lng-pick__item">
    <p class="lng-pick__label"><span class="lng-pick__icon">…</span>연회비 없이</p>
    <div class="lng-pick__visual">
        <span class="lng-pick__type">체크</span>
        <span class="lng-pick__circle" aria-hidden="true"></span>
        <div class="lng-pick__thumb" role="img" aria-label="KB국민 K-패스체크카드 이미지"><img class="lng-pick__thumb-img lng-pick__thumb-img--rotate" src="https://img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/09322_img.png" alt="" width="112" height="71"></div>
    </div>
    <p class="lng-pick__name">KB국민 K-패스체크카드</p>
    <p class="lng-pick__benefit">버스&middot;지하철 10% 적립</p>
    <p class="lng-pick__cond">전월 20만원만 채우면 …</p>
    <dl class="lng-pick__spec">…</dl>
    <div class="lng-pick__actions">
        <a class="lng-pick__btn" href="#kpass-check">자세히 보기<span class="lng-pick__arrow" aria-hidden="true">&rarr;</span></a>
        <a class="lng-pick__apply" href="…">체크카드 발급받기</a>
    </div>
</li>
```

### 6.5 신규 컴포넌트 추가

1. 기존 블록 modifier로 해결 가능한지 먼저 검토한다.
2. 신규 블록이 필요하면 이름·요소·사용 예시를 클래스 사전에 추가하고 개정 이력에 기록한다.
3. `lounge.css`의 해당 컴포넌트 구간에만 스타일을 추가하며, 페이지 단위 override는 금지한다.


## 7. 반응형 기준

브레이크포인트는 1024px과 600px 2단계만 사용한다.

| 구간 | 조건 | 그리드 | 좌우 여백 | 주요 변형 |
| --- | --- | --- | --- | --- |
| PC | 1025px 이상 | 최대 4열 | 24px | 기본 레이아웃 |
| 태블릿 | 601~1024px | 2열 | 24px | 한눈에 고르기 2열(4열 그리드는 2열로 줄임, 2열 그리드는 카드 이미지 높이 168px) |
| 모바일 | 600px 이하 | 1열 | 16px | GNB·'KB국민카드 홈' 링크 숨김, 한눈에 고르기 가로형 항목, 제목 축소, 카드별 상세·발급 바로가기의 카드 이미지와 버튼 가운데 정렬, 표는 3열 이하 화면 폭에 맞춤·4열 이상 첫 열 고정+가로 스크롤(오른쪽 그림자로 더 있음 표시, \`lng-table-wrap--scroll\`·\`lng-table\_\_cell--sticky\`) |

```css
/* 태블릿 */
@media (max-width: 1024px) { ... }

/* 모바일 */
@media (max-width: 600px) { ... }
```

- CSS 변수는 미디어 쿼리 안에서 동작하지 않으므로 `lounge.css`에서 브레이크포인트는 `1024px`과 `600px` 고정값만 사용한다.
- 미디어 쿼리는 `lounge.css`의 해당 컴포넌트 구간(`/* 이름 : s */` ~ `/* 이름 : e */`) 안에서 블록 아래에 작성한다.
- `!important`를 사용하지 않는다.
- 컴포넌트 구간(`/* 이름 : s */` ~ `/* 이름 : e */`) 안의 규칙은 블록(`.lng-toc`) → 요소(`.lng-toc__link`) → 수식어(`.lng-toc__link--sub`) → 상태·조합(`:hover` 등) → 미디어쿼리 순서로 작성한다.
- 수식어 없는 블록 규칙을 구간 맨 위에 둔다.
- 모바일에서 3열 이하 표는 최소 폭을 해제해 화면 폭에 맞춘다
- 모바일에서 4열 이상 표는 `lng-table-wrap--scroll`과 `lng-table__cell--sticky`를 사용해 첫 열 고정 + 가로 스크롤을 제공한다.
- 넓은 표는 `lng-table-wrap`으로 감싸 최소 폭이 PC·태블릿 640px, 서비스 표 760px. 모바일 4열 이상은 600px, 서비스 표 640px로 한다.
- 스크롤 안내 문구는 넣지 않고 오른쪽 그림자로만 표시한다
- 모션 효과는 `@media (prefers-reduced-motion: reduce)`에서 해제하고, 스크롤 등장 효과(`animation-timeline`)는 `@supports`로 감싸 미지원 브라우저에서는 정적 표시한다.


## 8. 이미지·리소스

- Base64 이미지를 사용하지 않는다.
- 이미지 서버(폴더명)는 `img1.kbcard.com` 이다.
- 이미지 경로는 `/home_re/lounge/{폴더}/`로 통일한다.
- 공용 파일(로고, 임시 카드 이미지)은 `common`, 콘텐츠별 이미지(히어로 일러스트·OG)는 URL의 `/CMN/lounge/{메뉴}/`와 같은 메뉴 폴더(`cards`·`guide`·`events` 등)에 둔다.
- `img`, `logo`, `og`, `card` 같은 종류별 하위 폴더는 만들지 않는다.
- 운영 HTML에는 `https://img1.kbcard.com/home_re/lounge/{폴더}/{파일명}`으로 작성한다. 
- 개발 단계에서 이미지 서버에 없는 신규 이미지는 브라우저로 바로 확인할 수 있도록 `<img>`를 패키지 상대 경로로 작성하고, 서버 업로드 시 절대 경로로 변경한다. 
- `og:image`·JSON-LD는 처음부터 절대 URL을 사용한다.

### 8.1 경로와 파일명

| 구분 | 경로 | 파일명 규칙 | 예시 |
| --- | --- | --- | --- |
| 히어로 일러스트 | `/home_re/lounge/{메뉴}/` | `img-hero-{주제어}.png` | `/home_re/lounge/guide/img-hero-kpass-modu-card.png` |
| OG 이미지 | `/home_re/lounge/{메뉴}/` | `{주제어}-og.jpg` | `/home_re/lounge/guide/kpass-modu-card-og.jpg` |
| 로고 | `/home_re/lounge/common/` | `logo-{의미}.png` | `/home_re/lounge/common/logo-kbcard.png` |
| 카드 이미지 | `/ST/img/cxc/kbcard/upload/img/product/` | GEO 등록 이미지(full name) 우선, 없으면 기존 상품 이미지 `{제휴코드}_img.png` | `kb-kookmin-card-credit-need-global-navy-front.png`, `09321_img.png` |
| 아이콘 | 인라인 SVG | — | 전체 메뉴, 화살표, 외부 링크 |

- 라운지용으로 새로 만드는 파일(일러스트·로고)은 컨벤션의 `형태-의미` 순서를 따른다.
- 본문(한눈에 고르기·카드별 상세·발급 바로가기)과 JSON-LD ImageObject는 같은 카드 이미지 경로를 사용한다.
- 제휴코드와 GEO 등록 이미지가 모두 확인되지 않은 카드는 임시로 `/home_re/lounge/common/card-{상품 경로 주제어}.png`에 두고 개발 주석으로 확인을 요청함.
- OG 이미지는 `og:image`에만 지정하고 JSON-LD ImageObject에는 사용하지 않는다.

### 8.2 이미지 규격

- 히어로 일러스트: 투명 PNG 480×400, 표시 최대 폭 340px
- OG: JPG 1200×630
- 카드 이미지는 원본 비율·방향을 유지한다. 한눈에 고르기 높이 112px(2열 태블릿 이상 168px, 모바일 92px). 카드 상세 너비 112px, 발급 바로가기 높이 190px.
- 가로형 카드 이미지는 `--rotate` modifier로 시계 방향 90도 회전해 동일 크기·방향으로 맞춘다.
- `<img>`에 `width`, `height`를 명시한다.
- 첫 화면 밖 이미지는 `loading="lazy"`를 적용한다. 히어로·로고에는 적용하지 않는다.
- 의미 있는 이미지는 내용이 드러나는 `alt`를 제공한다.
- 생성형 AI로 생성·편집한 이미지에는 `본 이미지는 생성형 AI로 생성·편집되었습니다.`를 표기한다.

### 8.3 웹폰트

- KB금융체(woff2·woff)는 `lounge.css`의 `@font-face`에서 `https://card.kbcard.com/CMN/common/fonts/...`로 참조한다.
- 패키지에 폰트 파일을 넣지 않는다.
- 제목체: `KBFGDisplayM_subset`
- 본문체: `KBFGTextL_subset`, `KBFGTextB_subset`
- 제목체 Medium 파일을 700으로(굵기 합성 방지), 본문체는 Light(400)와 Bold(700) 2종만 선언하고 사용한다.
- Google Fonts 외부 로드는 사용하지 않으며, 대체 서체는 토큰(`--lng-font-*`)의 시스템 서체 목록을 따른다.
- 예외: 시안 v2 아티클 레이아웃(`lng-article`) 페이지는 문단·목록·표 본문을 Pretendard(`--lng-font-article`)로 표시한다. 제목(h1~h3)은 KB금융체를 유지한다. Pretendard는 `<head>`에서 `lounge.css` 바로 앞에 `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">`로 불러온다(SIL OFL 무료 서체). 운영 반영 시 외부 CDN 대신 KB 서버 경로로 바꿀 수 있다.
- 서브셋에 없는 문자(© – — −)는 대체 서체로 표시되므로, 신규 콘텐츠에서는 가급적 사용을 피하거나 서브셋 갱신 시 추가한다.

## 9. 준법·접근성

심의 완료 콘텐츠는 문구·구성을 변경할 수 없으므로, 시각 스타일 변경은 디자인 시스템 기준으로만 하고 게시 전 문구와 화면을 검증한다.

### 9.1 심의

변경 금지:
- 화면 문구
- 정보 구성(섹션·순서)
- 수치·조건
- 유의사항 문구

허용:
- 심의 요청서에서 변경 가능으로 지정한 링크 대상, 이미지 교체, 일자
- 디자인 시스템 기준의 시각 스타일(색·글자 크기·굵기·불릿·구분 기호)

- 심의필은 `여신금융협회 심의필 제0000-000-00000호(0000.00.00~0000.00.00)` 형식 그대로 유의사항 마지막에 표기한다.
- 게시 기간은 심의필 유효기간과 같게 관리한다.
- 신뢰 표기(`lng-trust`)에는 작성 기준일, 제작 주체, 참고 자료(상품설명서·외부 기관 원문)를 명시한다.
- 유의사항(`lng-notice`) 불릿은 1단계 `•`, 2단계 `–`를 쓴다.
- 중요 유의사항((연체이자율, 경고 문구)은 `lng-notice__item--strong` 굵기로만 구분한다.
- 체크박스로 오인되는 `■`, `□`는 사용하지 않는다.

### 9.2 변환 검증

- 변환 전후를 PC 1280px, 태블릿 768px, 모바일 375px에서 전체 캡처해 비교한다.
- 본문 텍스트를 문자 단위로 비교해 차이 0건을 확인한다.
- JSON-LD FAQ와 본문 FAQ를 비교해 일치시킨다.

### 9.3 접근성

- 화면에 보이지 않는 설명은 `lng-blind`를 사용한다.
- 장식용 아이콘·구분선·기호는 `aria-hidden="true"`를 사용한다.
- `alt` 값을 가진 img 태그를 감싼 div 태그의 `aria-label`를 동일하게 설정할 필요는 없다.
- 새 창 링크는 `target="_blank" rel="noopener" title="새창열기"`를 적용한다.
- 맨 위로(TOP) 버튼은 `href="#wrap"`으로 연결한다
- 전체 메뉴 버튼은 `type="button"`과 `aria-label`을 제공한다.
- 개발 동작이 필요한 요소(전체 메뉴 등)는 `<!-- 개발 : … -->` 주석으로 요구사항을 남긴다.
- 모든 글자는 바탕 대비 WCAG AA 기준(일반 글자 4.5:1, 24px 이상 또는 18.66px 이상 굵은 글자 3:1) 이상을 따른다.
- `--lng-text-subtle`은 글자에 쓰지 않고, 표 바탕(`bg-section`·`bg-table-tint`) 위 회색 글자는 `text-muted` 이상으로 사용한다.

## 10. 코딩 컨벤션

### 10.1 주요 적용 기준

| 항목 | 컨벤션 기준 | 
| --- | --- |
| DTD | `<!DOCTYPE html>` |
| 스타일 선언 | 인라인 style 미사용하고 클래스 선택자 `<link>`로 CSS 연결 |
| id 스타일 | 레이아웃 외 id에 스타일 금지. id는 목차 앵커 등에만 사용. |
| CSS 표기 | 속성 한 줄에 하나, 선언 순서(레이아웃→테두리·배경→글꼴→동작) |
| 들여쓰기 | HTML Tab(4칸), CSS 공백 4칸 |
| 색상 | 소문자, 3자리 축약, root 변수, 직접 값보다 토큰을 참조한다. |
| 숫자 0 | `border: 0` 처럼 `0`에는 단위를 붙이지 않는다. 소수는 `.94` 형식을 사용한다.|
| 단위 | `font-size`는 rem을 사용한다.|
| 주석 | 영역 주석은 `<!-- 영역명 : s -->` / `<!-- 영역명 : e -->` 형식 |
| 표 | 모든 표에 `<caption>`을 두고 `<col style="width:…">`에 한해 인라인 스타일 허용 |
| 링크 | 새 창  `title="새창열기"` |
| 이벤트 등록 | `addEventListener('click', ...)`을 사용한다. |
| 스크립트 | JSON-LD는 실행 스크립트가 아닌 데이터 블록으로`<head>` 마크업 최하단에 위치 |
| URL | 소문자 사용을 원칙으로 하고 `CMN`에 한해 대문자를 사용한다. |

### 10.2 Entity 적용 범위

| 문자 | 본문 HTML | JSON-LD |
| --- | --- | --- |
| `<` `>` `&` `"` | `&lt;` `&gt;` `&amp;` `&quot;` | JSON 규칙 적용(`"`는 `\"`) |
| `·` | `&middot;` | `&middot;` |
| `→` | `&rarr;` | 해당 없음 |
| `•` `–` `※` `「」` `—` | 문자 그대로(UTF-8) | 문자 그대로 |

### 10.3 적용 예외

| 항목 | 예외 사유 |
| --- | --- |
| `body.ios` 분기 | 웹 표준 레이아웃으로 OS별 렌더링 차이 없으므로 적용하지 않음 |
| 다크모드 | 토큰 2층 구조로 추후 `dark.css`에서 의미 토큰 값만 재정의할 예정 |

## 11. 신규 산출물 체크리스트

GEO 제작사 납품물과 변환 결과물은 아래 항목을 모두 충족해야 게시 요청할 수 있음.

**URL·메타**

- [ ] URL이 `/CMN/lounge/{메뉴}/{주제어}.html` 형식이며 URL 공유표와 일치함
- [ ] canonical·`og:url`·JSON-LD URL이 모두 CMN 포함 동일 URL임
- [ ] title·`og:title`은 `{h1 문구} | 카드라운지 | KB국민카드`, JSON-LD `headline`·`name`은 h1과 동일 문구임
- [ ] description·`og:description`·JSON-LD `description`이 동일 문구임

**구조화 데이터**

- [ ] JSON-LD 노드가 4.1 순서(WebPage → BreadcrumbList → Article → ImageObject → ItemList → FAQPage)를 따르고, WebSite·Organization은 `@id` 참조만 함
- [ ] FAQ 문항 수와 문구가 본문과 일치함
- [ ] 화면 브레드크럼은 3단계, JSON-LD BreadcrumbList는 콘텐츠 제목을 더한 4단계임
- [ ] Google 리치 결과 테스트 또는 Schema Markup Validator에서 오류 0건임

**마크업·CSS**

- [ ] 인라인 `style` 속성이 없음(`<col>` 제외)
- [ ] `<style>` 블록, `!important`, 속성·순서·id 셀렉터가 없음
- [ ] 모든 클래스가 6장 사전에 있거나 추가 절차를 거침
- [ ] 색·여백·글자 크기가 토큰으로만 지정됨
- [ ] 미디어 쿼리가 1024px·600px 외 값을 쓰지 않음
- [ ] h1 1개, 헤딩 단계 건너뜀 없음
- [ ] 모든 표에 `<caption>`·`scope`가 있음
- [ ] 영역별 `: s` / `: e` 주석과 Tab 들여쓰기가 적용됨
- [ ] W3C HTML 검사기 오류 0건임
- [ ] 외부 폰트(Google Fonts 등)를 불러오지 않고, KB금융체는 `lounge.css`의 `@font-face`로만 적용됨(예외: 아티클 페이지의 Pretendard, 8.3 참고)
- [ ] 서브셋 폰트에 없는 문자(© – — −)를 본문에 새로 쓰지 않음
- [ ] 납품 패키지를 로컬에서 열었을 때 CSS는 상대 경로, 웹폰트는 `lounge.css`의 절대 경로(`https://card.kbcard.com/CMN/common/fonts/...`)로 정상 로드됨

**이미지**

- [ ] Base64 이미지가 없고, 신규 라운지 이미지는 납품 시 `../../img1.kbcard.com/home_re/lounge/{폴더}/` 상대 경로로 패키지 파일과 일치함(카드 이미지는 홈페이지 등록 이미지 절대 경로)
- [ ] 파일명이 8장 규칙을 따르고 `width`·`height`·`alt`가 있음
- [ ] OG 이미지(`{주제어}-og.jpg`, JPG 1200×630)가 실제 업로드됨
- [ ] ALT 값 존재

**준법·검증**

- [ ] 심의필 번호·유효기간이 URL 공유표와 일치함
- [ ] 유의사항·신뢰 표기가 포함됨
- [ ] 변환 전·후 본문 텍스트 차이 0건, 3개 해상도 화면 비교 완료
- [ ] 상품 링크가 모두 실제 접속됨
- [ ] 모든 글자가 바탕 대비 4.5:1(큰 글자 3:1) 이상이며, 글자 크기·굵기가 5.2 타이포 위계 안에 있음
- [ ] 유의사항 불릿이 `•`/`–`이고 ■/□를 쓰지 않으며, 위치 경로 구분 기호가 `>`임

**납품·반영 절차**

1. GEO 제작사 산출물을 본 가이드에 맞게 변환하고, 위 체크리스트와 화면 동일성 검증(9.2)을 마침.
2. 납품 패키지(`html/`, `css/`, `img1.kbcard.com/`)를 DX센터에 전달해 검토받음.
3. DX센터 검토본을 도급사에 전달하며, 도급사는 `img1.kbcard.com/` 폴더를 이미지 서버에 업로드하고 신규 이미지 상대 경로(`../../img1.kbcard.com/…`)를 `https://img1.kbcard.com/…` 절대 경로로, CSS 경로를 운영 경로로 바꿔 HTML 형상에 반영함(웹폰트는 `lounge.css`에서 운영 절대 경로를 그대로 사용).
4. 게시 전 운영 URL에서 이미지·폰트 로드와 링크 접속을 다시 확인함.

