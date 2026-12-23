# Footwear Pattern Engineer 웹 이력서 — 개발 로드맵

## 1. 프로젝트 개요

- **목적**: Footwear Pattern Engineer 포지션 지원용 개인 웹 이력서 제작
- **기술 스택**: HTML5, CSS3, JavaScript (ES6+), Tailwind CSS
- **형태**: 단일 페이지 정적 사이트 (SPA 프레임워크 없이 구현)
- **배포 목표**: GitHub Pages 또는 Netlify (무료 정적 호스팅)

### 이력서 콘텐츠 요약

| 섹션 | 주요 내용 |
|---|---|
| Profile | 15년 이상 경력, Footwear Pattern Engineering 전문성, 신발 개발·생산 경험 |
| Core Expertise | 2D Pattern Engineering, 3D Last → 2D Pattern, Upper Pattern Development, Pattern Grading, Flyknit Engineering, Fit & Construction Optimization |
| Work Experience | 회사별 근무 기간·담당 업무, Nike OEM 프로젝트, 베트남 생산공장 협업 |
| Technical Skills | Dimension, Rhino, Pattern Engineering, Upper Construction, Grading & Tooling |
| Key Projects | 신규 신발 모델 패턴 개발, Flyknit Upper 개발, 패턴 최적화·생산성 개선, 글로벌 브랜드 프로젝트 |
| Leadership & Collaboration | 패턴 엔지니어 팀 관리, 개발 일정 관리, 샘플실·생산팀 협업, 문제 해결 및 기술 지도 |

---

## 2. 기획 및 준비 (Phase 0)

- [ ] **콘텐츠 확정**
  - [ ] 회사별 근무 기간, 직책, 담당 업무 정리 (Work Experience 빈칸 채우기)
  - [ ] 프로젝트별 정량 성과 수집 (예: 개발 모델 수, 샘플 라운드 단축 일수, 생산 원가 절감률, 불량률 감소, 담당 팀 인원 수)
  - [x] 웹페이지 언어: **영어 단일 언어**로 작성 (한국어 텍스트 및 한/영 전환 기능 없음)
- [ ] **보안·기밀 검토**
  - [ ] Nike 등 고객사 프로젝트는 NDA 대상일 수 있으므로 공개 가능한 수준으로만 표기 (구체적 스타일 번호, 미공개 기술 세부사항 제외)
  - [ ] 사내 이미지·도면 사용 금지 원칙 확인
- [ ] **포트폴리오 자료 준비**
  - [ ] 패턴 도면 / Rhino·Dimension 작업 화면 캡처 (기밀 제거 후)
  - [ ] Flyknit Upper, 샘플 사진 등 시각 자료 선별 (WebP 변환, 가로 1600px 이하 권장)
- [ ] **디자인 방향 결정**
  - 톤: 전문적이고 깔끔한 엔지니어링 톤 (흰 배경 + 짙은 네이비/그레이 + 포인트 컬러 1색)
  - 참고 사이트 2~3개 수집
- [ ] **와이어프레임 작성** (모바일 / 데스크톱 각 1장)

---

## 3. 프로젝트 셋업 (Phase 1)

- [ ] 폴더 구조 생성

```
footwear-resume/
├── index.html
├── css/
│   ├── tailwind.input.css     # Tailwind 진입점 (@tailwind 지시문, 커스텀 컴포넌트)
│   └── tailwind.css           # 빌드 결과물
├── js/
│   └── main.js                # 공통 인터랙션 (메뉴, 스크롤)
├── data/
│   └── resume.json            # 영문 콘텐츠 데이터 (JS로 렌더링 시, 선택)
├── assets/
│   ├── images/
│   └── documents/             # 이력서 PDF 다운로드본
├── tailwind.config.js
├── package.json
└── ROADMAP.md
```

- [ ] Tailwind 도입 방식 결정
  - **권장**: Tailwind CLI로 빌드 (불필요한 클래스 제거, 배포 용량 최소화)
  - 대안: CDN 스크립트 (프로토타이핑 단계에서만 사용)
- [ ] `package.json` 생성 및 `npm run build:css` / `npm run watch:css` 스크립트 설정
- [ ] `tailwind.config.js`에 브랜드 컬러, 폰트 토큰 정의
- [ ] Git 저장소 초기화 및 `.gitignore` 작성 (`node_modules/`, 원본 기밀 자료 폴더 등)
- [ ] 기본 폰트 로드 (Pretendard 또는 Noto Sans KR + Inter)

---

## 4. 마크업 및 섹션 구현 (Phase 2)

- [ ] **레이아웃 골격**: `<header>` 내비게이션, `<main>`, `<footer>`, 시맨틱 `<section>` 구조
- [ ] **Hero / Profile 섹션**
  - 이름, 직함("Footwear Pattern Engineer"), 한 줄 소개 (영어)
  - 핵심 지표 카드 (예: 15+ Years, 시즌 개발 모델 수, 협력 공장 수)
  - 이력서 PDF 다운로드 버튼
- [ ] **Core Expertise 섹션**
  - 6개 역량 카드 (아이콘 + 제목 + 한 줄 설명)
  - 역량 카드 그리드: 모바일 1열 / 태블릿 2열 / 데스크톱 3열
- [ ] **Work Experience 섹션**
  - 타임라인 형태 (회사명, 기간, 직책, 주요 업무 bullet)
  - Nike OEM 프로젝트, 베트남 생산공장 협업은 별도 하이라이트 태그로 강조
- [ ] **Technical Skills 섹션**
  - 툴(Dimension, Rhino) 아이콘 또는 배지
  - 스킬 항목: Pattern Engineering, Upper Construction, Grading & Tooling
  - 숙련도 막대 또는 레벨 표기 (정확한 수치일 때만 사용)
- [ ] **Key Projects 섹션**
  - 프로젝트 카드 4종 (신규 모델 패턴 개발 / Flyknit Upper / 패턴 최적화 / 글로벌 브랜드)
  - 카드 구성: 썸네일, 기간, 역할, 문제–해결–결과(STAR 형식) 요약
  - 상세 보기 모달 또는 확장 아코디언 (선택)
- [ ] **Leadership & Collaboration 섹션**
  - 팀 관리, 일정 관리, 샘플실·생산팀 협업, 기술 지도 항목을 아이콘 리스트로 표현
- [ ] **Contact 섹션 / Footer**
  - 이메일, 링크드인, 포트폴리오 PDF 링크
  - 연락처는 `mailto:` 링크 사용 (스팸 수집 방지 위해 자바스크립트로 조합 가능)

---

## 5. 스타일링 (Phase 3)

- [ ] 반응형 브레이크포인트 점검: 360px / 768px / 1024px / 1440px
- [ ] 타이포그래피 스케일 정의 (제목 h1–h3, 본문, 캡션)
- [ ] 컬러 토큰 정의 및 대비율 확인 (WCAG AA 4.5:1 이상)
- [ ] 카드·버튼·배지 공통 컴포넌트 클래스 정리 (`@layer components`)
- [ ] 인쇄용 스타일 (`@media print`): 내비게이션 숨김, PDF 저장 시 깔끔한 레이아웃
- [x] 다크 모드 기본 적용 + 라이트 모드 토글 지원 (localStorage 저장, 디자인 리뉴얼 Bento 레이아웃)

---

## 6. 인터랙션 및 JavaScript (Phase 4)

- [ ] **모바일 내비게이션**: 햄버거 메뉴 토글, 외부 클릭·ESC 키로 닫기
- [ ] **스크롤 연동**: 현재 보이는 섹션에 맞춰 내비게이션 활성 상태 표시 (`IntersectionObserver` 사용)
- [ ] **부드러운 스크롤**: 앵커 링크 이동 (`scroll-behavior: smooth` 우선, JS 보완)
- [ ] **Key Projects 상세 보기**: 모달 열기/닫기, 포커스 트랩, 접근성 속성(`aria-modal`, `role="dialog"`)
- [ ] **스킬 필터 (선택)**: Core Expertise 또는 Key Projects를 카테고리별로 필터링
- [ ] **연도 자동 갱신**: 경력 연수 표기를 시작 연도 기준으로 계산 (예: 2010년 시작 → "15+ Years" 자동 계산)
- [ ] **외부 라이브러리 최소화**: 바닐라 JS로 구현, 필요 시에만 추가

---

## 7. 접근성 · 성능 · SEO (Phase 5)

- [ ] 시맨틱 태그 사용 여부 점검 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- [ ] 모든 이미지에 `alt` 텍스트, 장식용 이미지는 `alt=""`
- [ ] 키보드만으로 전체 탐색 가능한지 확인 (Tab 순서, focus-visible 스타일)
- [ ] `<title>`, `<meta name="description">`, Open Graph 태그 작성
- [ ] 이미지 지연 로딩 (`loading="lazy"`), WebP 포맷 사용
- [ ] Tailwind 빌드 후 미사용 CSS 제거 확인 (`content` 경로 설정)
- [ ] Lighthouse 점수 목표: Performance / Accessibility / Best Practices / SEO 각 90점 이상
- [ ] 브라우저 테스트: Chrome, Edge, Safari 최신 버전, 모바일 Chrome·Safari

---

## 8. 콘텐츠 검수 (Phase 6)

- [ ] 오탈자 및 용어 검수 (Pattern Grading, Last, Upper 등 업계 표준 용어 확인)
- [ ] 수치·기간·직책이 실제 경력과 일치하는지 교차 확인
- [ ] 기밀 정보 최종 검수 (고객사명, 미공개 모델명, 공장 상세 정보)
- [ ] 영어 문장 톤 통일 (네이티브 또는 전문가 교정 권장)
- [ ] 채용 담당자 관점 리뷰 (3분 안에 핵심 역량 파악 가능한지)

---

## 9. 배포 (Phase 7)

- [ ] 배포 방식 선택
  - **GitHub Pages**: 저장소 Settings → Pages에서 `main` 브랜치 루트 배포
  - **Netlify / Vercel**: 저장소 연결 후 자동 배포 (커스텀 도메인 연결 쉬움)
- [ ] 빌드 결과물(`css/tailwind.css`) 커밋 포함 여부 확인
- [ ] 커스텀 도메인 연결 (선택)
- [ ] 배포 후 실제 URL에서 모바일·데스크톱 최종 확인
- [ ] 이력서 PDF 버전 동기화 (웹과 PDF 내용 불일치 방지)

---

## 10. 유지보수 (Phase 8)

- [ ] 경력 추가·수정 절차 문서화 (콘텐츠 데이터 파일 위주로 수정하도록 구조화)
- [ ] 분기별 콘텐츠 점검 (신규 프로젝트, 성과 지표 업데이트)
- [ ] 방문 분석 도입 여부 결정 (Google Analytics 또는 Cloudflare Web Analytics, 개인정보 고지 필요 시 추가)

---

## 11. 마일스톤 요약

| 단계 | 산출물 | 완료 기준 |
|---|---|---|
| M0. 기획 | 콘텐츠 원고, 와이어프레임, 기밀 검수 목록 | 모든 섹션 빈칸 없이 원고 확정 |
| M1. 셋업 | 프로젝트 구조, Tailwind 빌드 파이프라인 | `npm run build:css` 정상 동작 |
| M2. 마크업 | 전체 섹션 HTML 구조 | 모든 섹션 콘텐츠 노출 (스타일 미완 허용) |
| M3. 스타일 | 반응형 디자인, 인쇄 스타일 | 4개 브레이크포인트에서 깨짐 없음 |
| M4. 인터랙션 | 메뉴, 스크롤 연동, 모달 | 키보드·모바일 동작 확인 |
| M5. 품질 | 접근성, SEO, 성능 최적화 | Lighthouse 90점 이상 |
| M6. 출시 | 배포 URL, PDF 버전 | 실제 URL에서 최종 검수 완료 |

---

## 12. 결정이 필요한 사항 (Open Questions)

1. **회사별 근무 기간과 직책**을 알려주시면 Work Experience 섹션에 바로 반영할 수 있습니다.
2. **정량 성과 수치** (예: 샘플 리드타임 단축, 생산 원가 절감률, 담당 모델 수)가 있으면 신뢰도 높은 이력서가 됩니다.
3. **포트폴리오 이미지**를 공개해도 되는 범위.
4. **연락처 및 링크드인 주소**.
5. **Tailwind 도입 방식**: 빌드 방식(권장) 또는 CDN 방식.
6. **배포 플랫폼**: GitHub Pages 또는 Netlify.
