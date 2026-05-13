# Handoff: my — 개인 사진/이미지 갤러리 랜딩 페이지

## Overview
"my"는 개인이 자신의 사진/이미지를 분류·태깅·검색해서 다시 꺼내볼 수 있는 **개인 시각 라이브러리** 서비스의 랜딩 페이지입니다. 이 핸드오프는 데스크탑 우선, 라이트/다크 모드를 지원하는 **소개 + 로그인/가입** 흐름의 1차 마케팅 페이지에 해당합니다.

## About the Design Files
이 번들에 포함된 HTML/CSS/JSX 파일들은 **프로덕션 코드가 아니라 디자인 레퍼런스**입니다. 의도한 룩앤필과 동작을 보여주기 위해 만든 프로토타입이며, 그대로 가져다 배포하기 위한 코드가 아닙니다.

작업 목표는 이 디자인을 **타깃 코드베이스의 기존 환경(React, Next.js, Vue, SwiftUI 등)에 다시 구현**하는 것입니다. 코드베이스의 기존 컴포넌트 라이브러리, 디자인 토큰 시스템, 라우팅/상태 관리 패턴을 그대로 따르세요. 환경이 아직 없다면 프로젝트 성격에 맞는 프레임워크를 선택해 (예: Next.js 14 + Tailwind) 구현하시면 됩니다.

## Fidelity
**High-fidelity (hifi)** — 색상, 타이포그래피, 여백, 인터랙션이 모두 최종 확정안에 가까운 픽셀 퍼펙트 목업입니다. 개발자는 코드베이스의 라이브러리/패턴을 사용하되, 시각적 결과는 디자인과 동일하게 맞추는 것을 목표로 합니다.

---

## Screens / Views

이 랜딩 페이지는 **단일 페이지(SPA-style scroll page)** + **모달**로 구성됩니다.

### 1. Top Navigation (sticky)
- **Purpose**: 브랜드 정체성 + 섹션 이동 + 로그인/가입 진입점
- **Layout**:
  - `position: sticky; top: 0; z-index: 50`
  - 가로 폭 max 1200px, 좌우 padding 32px
  - 3-column grid: `1fr auto 1fr` (브랜드 / 링크 / 액션)
  - 세로 padding 14px
  - 배경: 반투명 배경 + `backdrop-filter: blur(14px) saturate(140%)`
  - 하단에 1px 옅은 보더
- **Components**:
  - **Brand mark**: 28×28 둥근 사각(border-radius 8px) + 가운데 8px 흰 점, 옆에 "my" 텍스트 (700, 19px, letter-spacing -0.02em)
  - **Nav links**: 4개 (`기능`, `갤러리`, `요금`, `FAQ`), 14.5px / 500 / 회색
  - **로그인 버튼**: ghost 스타일 (배경 없음, hover시 배경)
  - **시작하기 버튼**: primary 스타일 (검정 배경, 흰 글씨, pill, 화살표 아이콘)

### 2. Hero
- **Purpose**: 핵심 가치 제안 전달 + 가입 유도
- **Layout**:
  - `padding: 80px 0 40px`
  - 중앙 정렬 (text-align: center)
  - max-width 1200px
- **Components**:
  - **Eyebrow chip**: 둥근 pill, accent-soft 배경, accent-text 색상, 12.5px / 600. 좌측에 4-pointed sparkle SVG 아이콘. 텍스트: "나만의 시각 라이브러리"
  - **Title (h1)**:
    - `font-size: clamp(44px, 6vw, 76px)`
    - `line-height: 1.05`, `letter-spacing: -0.035em`, weight 700
    - 두 줄: "모아둔 모든 순간을," / "한 곳에서 차분하게."
    - 두 번째 줄은 `<em>` (italic 끄고 weight 700) + accent 색상
  - **Sub copy**: 18px / 1.6 / text-2 / max-width 540px / margin auto
    - "사진과 이미지를 분류하고, 태그를 달고, 다시 꺼내보세요." / "복잡한 설정 없이, 가볍고 단정한 개인 갤러리."
  - **CTA row**:
    - Primary 큰 버튼 "무료로 시작하기" + 화살표 (padding 14px 22px, 15px / 600)
    - 보조 링크 버튼 "데모 둘러보기" (밑줄 hover)
  - **Meta row**: 13px / text-3, 점 구분된 3개 항목 ("무료 플랜 제공", "신용카드 불필요", "1분 안에 가입"). 각 점은 5×5 accent 색 원

### 3. Hero Showcase (gallery preview window)
- **Purpose**: 실제 갤러리가 어떻게 보이는지 즉시 보여주는 mockup
- **Layout**:
  - 중앙 max-width 1100px, 위쪽 margin 70px
  - 둥근 카드 (border-radius 22px) + 진한 그림자
  - 헤더(window-bar) + 본문(showcase-body)
  - 본문은 좌측 사이드바 220px + 우측 메인 1fr grid
- **Window bar**:
  - 좌측: 신호등 점 3개 (11×11, border-strong 색)
  - 가운데: 모노스페이스 URL pill ("my.gallery / 2026 spring")
  - 우측: 검색 아이콘
- **Side panel**:
  - 라벨 "컬렉션" (uppercase, 11px / 600, letter-spacing 0.06em)
  - 항목: "모든 사진 1,284" (active), "즐겨찾기 48", "여행 312", "음식 기록 167", "작업물 89"
  - active 항목은 surface 배경 + 1px 보더 + accent 색 아이콘 + bold
  - 라벨 "태그" 아래 5개 칩: `#봄`, `#필름`, `#카페`, `#동네`, `#책상`
- **Main panel**:
  - 툴바: 좌측 h3 "2026 봄 · 산책" (17px / 600), 우측 chip "42장" (accent-soft) + ghost chip "최근순"
  - **Tile grid**: 4 columns, auto-rows 100px, gap 10px
    - 8개 placeholder 타일 (사진 자리 — 줄무늬 + 모노스페이스 파일명 라벨)
    - 첫 타일은 `tall` (row span 2), 4번째 타일은 `wide` (col span 2)
    - 6가지 톤 (`--tone-1`~`--tone-6`) 따뜻한 파스텔
- **Floating cards** (absolute positioned around the window):
  - 좌측 카드 "자동 태깅" (top 80px, left -36px): 태그 아이콘 + label + 모노스페이스 sub "#필름 #봄 #산책"
  - 우측 카드 (bottom 60px, right -28px): 큰 숫자 "1,284" (26px / 700) + label "저장된 이미지"
  - 둘 다 surface 배경 + 1px 보더 + shadow-2

### 4. Features Section
- **Purpose**: 핵심 기능 4가지 정리
- **Layout**:
  - `padding: 140px 0 80px`
  - 중앙 정렬 헤딩 + 4-column grid (gap 16px)
- **Section head**:
  - eyebrow "FEATURES" (12px / 600 / accent / letter-spacing 0.14em)
  - h2: "필요한 만큼만, 정확하게." (clamp 30-44px / 700 / -0.025em)
- **Feature card** (×4):
  - surface 배경 + 1px 보더 + radius 14px + padding 28px 24px
  - hover시 살짝 위로(-2px) + 옅은 그림자
  - 40×40 둥근 아이콘 박스 (accent-soft 배경, accent 색 아이콘, radius 10px)
  - h4 (16px / 600), 간격 6px, p (13.5px / 1.55 / text-2)
  - 항목:
    1. Folder 아이콘 — "컬렉션으로 정리" / "주제별로 폴더를 만들고 드래그로 옮기세요."
    2. Tag 아이콘 — "태그와 자동 분류" / "원하는 만큼 태그를 달고, 빠르게 다시 찾아보세요."
    3. Search 아이콘 — "즉각적인 검색" / "파일명, 태그, 날짜로 단숨에 도달합니다."
    4. Lock 아이콘 — "당신만의 공간" / "비공개가 기본. 원할 때만 링크로 공유합니다."

### 5. Footer
- **Layout**:
  - 1px top border, padding 36px 0, margin-top 60px
  - flex row, space-between, wrap
- **Components**:
  - 좌측: 22×22 brand-mark + "my"
  - 가운데: 4 링크 (소개, 이용약관, 개인정보처리방침, 문의)
  - 우측: copyright "© 2026 my. 모든 권리 보유." (12.5px / text-3)

### 6. Login / Signup Modal
- **Purpose**: 로그인 또는 가입 폼
- **Trigger**: nav의 "로그인" / "시작하기" 버튼, hero의 CTA, modal-foot 토글
- **Layout**:
  - 전체 화면 backdrop (어두운 반투명 + 6px blur), z-index 100
  - 가운데 정렬, 카드 max-width 420px, padding 36px 32px 28px, radius 18px
  - 등장 애니메이션: opacity + translateY(8px→0) + scale(0.98→1) 220ms cubic-bezier(.2,.7,.3,1)
- **Components**:
  - 우상단 close × (32×32, hover 배경)
  - 상단 brand mark + "my"
  - 타이틀 (22px / 700 / -0.025em):
    - login: "다시 오신 것을 환영합니다"
    - signup: "계정 만들기"
  - sub (14px / text-2):
    - login: "이메일로 로그인하세요."
    - signup: "이메일로 가입하고 갤러리를 시작해 보세요."
  - **Form**:
    - signup일 때만 이름 필드 표시
    - 이메일, 비밀번호 필드 (각각 라벨 12.5px / 600, input padding 11px 13px / radius 10px / 1px 보더 / focus시 accent 보더)
    - Submit 버튼: primary lg full-width
  - **Divider**: "또는" — 좌우에 옅은 라인
  - **OAuth**: "Google로 계속하기", "Apple로 계속하기" 두 개 버튼 (full-width, 1px 보더, surface 배경, hover시 bg-2)
  - **Modal foot**: 모드 전환 링크 (accent 색)

---

## Interactions & Behavior

- **Sticky nav**: 페이지 스크롤시 nav 고정 + backdrop blur로 콘텐츠 살짝 비침
- **버튼 hover**:
  - primary: opacity 0.9 + `translateY(-1px)` (150ms)
  - ghost: bg-2 배경
  - oauth: 보더 강조 + bg-2
  - feature card: `translateY(-2px)` + shadow-1 + 보더 강조 (200ms)
- **모달 열림/닫힘**:
  - backdrop fade-in 200ms
  - modal pop-in 220ms (translateY + scale)
  - 닫기: × 클릭, backdrop 클릭, 폼 submit
  - login ↔ signup 토글: modal-foot 링크 클릭 시 mode 변경 (모달은 그대로 유지)
- **테마 토글**:
  - 우하단 floating 버튼 (44×44, surface, shadow-1)
  - 클릭시 `data-theme` 속성을 `light` ↔ `dark`로 토글
  - 모든 색상 토큰이 CSS 변수로 정의되어 있어 즉시 반영
  - body 전체에 `transition: background-color 0.3s, color 0.3s`
- **반응형**:
  - 900px 이하: nav 링크 숨김, features 2-column, showcase 사이드바 숨김, floating 카드 숨김, tile grid 3-column
  - 560px 이하: tile grid 2-column, footer flex-column

## State Management

- `theme: 'light' | 'dark'` — 루트 레벨, `<html data-theme="…">`에 반영
- `modal: { open: boolean; mode: 'login' | 'signup' }` — 모달 상태
- `email`, `password`, `name` — 폼 입력값 (현재는 로컬 useState; 실제 구현 시 폼 라이브러리 + 검증 추가)

데이터 fetching 없음. 실제 구현시 다음을 추가해야 합니다:
- Auth API 연동 (이메일 로그인, OAuth)
- 폼 검증 (이메일 형식, 비밀번호 최소 길이 등)
- 에러/로딩 상태 표시
- 가입 후 리다이렉트

---

## Design Tokens

CSS 변수로 `:root`와 `[data-theme="dark"]`에 정의되어 있습니다. 타깃 코드베이스의 디자인 토큰 시스템(예: Tailwind config, theme.ts)에 매핑하세요.

### Colors — Light
| Token | oklch | 대략 hex | 용도 |
|---|---|---|---|
| `--bg` | `oklch(0.985 0.008 80)` | `#FAF8F4` | 페이지 배경 |
| `--bg-2` | `oklch(0.965 0.012 80)` | `#F4F0E9` | 옅은 배경 (사이드바, hover) |
| `--surface` | `oklch(1 0 0)` | `#FFFFFF` | 카드, 모달, 입력 배경 |
| `--border` | `oklch(0.92 0.012 75)` | `#E7E2D9` | 일반 보더 |
| `--border-strong` | `oklch(0.86 0.014 75)` | `#D3CCC0` | 강조 보더 |
| `--text` | `oklch(0.22 0.018 60)` | `#2A2520` | 본문 텍스트 |
| `--text-2` | `oklch(0.45 0.018 60)` | `#6A6258` | 보조 텍스트 |
| `--text-3` | `oklch(0.62 0.014 60)` | `#9B9389` | 약한 텍스트 |
| `--accent` | `oklch(0.52 0.09 55)` | `#8E5A2E` | 액센트 (브랜드 마크, 강조) |
| `--accent-2` | `oklch(0.62 0.10 55)` | `#B07239` | 액센트 hover |
| `--accent-soft` | `oklch(0.93 0.025 60)` | `#F1E4D4` | 칩 배경 |
| `--accent-text` | `oklch(0.32 0.06 50)` | `#5C3A1F` | 칩 위 텍스트 |

### Colors — Dark
| Token | oklch | 대략 hex |
|---|---|---|
| `--bg` | `oklch(0.18 0.012 60)` | `#1F1B16` |
| `--bg-2` | `oklch(0.22 0.014 60)` | `#28231C` |
| `--surface` | `oklch(0.24 0.014 60)` | `#2C2620` |
| `--border` | `oklch(0.30 0.014 60)` | `#3A332B` |
| `--border-strong` | `oklch(0.36 0.016 60)` | `#473F35` |
| `--text` | `oklch(0.96 0.008 80)` | `#F5F1EA` |
| `--text-2` | `oklch(0.78 0.012 70)` | `#C2B8AB` |
| `--text-3` | `oklch(0.62 0.014 70)` | `#988F82` |
| `--accent` | `oklch(0.78 0.08 60)` | `#D4A87A` |
| `--accent-soft` | `oklch(0.30 0.03 55)` | `#3F332A` |

> hex는 대략값이며, 정확한 값은 oklch에서 변환하세요. CSS는 oklch를 직접 지원합니다 (모던 브라우저).

### Tile tones (placeholder 갤러리 타일 — 따뜻한 파스텔 6톤)
- `--tone-1` 베이지, `--tone-2` 살구, `--tone-3` 크림, `--tone-4` 테라코타, `--tone-5` 옐로우-크림, `--tone-6` 살몬

### Typography
- **Family (Korean primary)**: Pretendard Variable (CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css`)
- **Family fallback**: `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, sans-serif`
- **Mono**: JetBrains Mono / SF Mono / Menlo (URL pill, 파일명 라벨에만 사용)
- **Scale**:
  - Hero h1: clamp(44px, 6vw, 76px) / 700 / -0.035em / line-height 1.05
  - Section h2: clamp(30px, 3.6vw, 44px) / 700 / -0.025em
  - Modal title: 22px / 700 / -0.025em
  - h3 (showcase toolbar): 17px / 600 / -0.02em
  - h4 (feature): 16px / 600 / -0.01em
  - Body: 14-15px / 1.55-1.6
  - Sub copy: 18px / 1.6
  - Eyebrow / labels: 11-12.5px / 600 (uppercase일 때 letter-spacing 0.06-0.14em)

### Spacing scale
- 6, 8, 10, 12, 14, 16, 18, 22, 24, 28, 32, 36, 40, 56, 60, 70, 80, 140 (px)
- container max-width 1200, side padding 32

### Radius
- sm: 10px (입력, 작은 칩, 타일)
- md: 14px (feature card, floating card)
- lg: 22px (showcase window)
- pill: 999px (버튼, 칩)
- modal: 18px

### Shadows
```
--shadow-1: 0 1px 2px rgba(0,0,0,0.04), 0 4px 14px rgba(0,0,0,0.05);
--shadow-2: 0 4px 14px rgba(0,0,0,0.06), 0 24px 60px rgba(0,0,0,0.08);
--shadow-3: 0 10px 30px rgba(0,0,0,0.10), 0 40px 90px rgba(0,0,0,0.12);
```
다크모드는 alpha를 0.3-0.5로 강화. 정확한 값은 `styles.css` 참고.

### Transitions
- 일반 hover: 150ms ease (opacity, transform, color, background)
- 카드 hover: 200ms ease
- 테마 전환: 300ms ease
- 모달 등장: 220ms cubic-bezier(.2,.7,.3,1)

---

## Assets

이 디자인은 **외부 이미지 자산을 사용하지 않습니다**. 모든 시각 요소는 다음 중 하나입니다:

- **인라인 SVG 아이콘** (`app.jsx`의 `Icon` 객체): Image, Folder, Search, Lock, Sun, Moon, Arrow, Sparkle, Heart, Tag — 모두 24×24 viewBox, currentColor 스트로크. 직접 그렸으니 라이선스 자유롭게 교체 가능합니다. 실제 코드베이스에서는 lucide-react / heroicons 같은 아이콘 라이브러리로 대체 권장.
- **갤러리 타일**: 실제 이미지가 아니라 "사진이 들어갈 자리"를 나타내는 placeholder입니다. 6가지 따뜻한 톤의 단색 배경 + 사선 줄무늬 오버레이(`repeating-linear-gradient`) + 모노스페이스 파일명 라벨. 실제 구현 시 `<img>` 또는 `next/image`로 교체.
- **브랜드 마크**: 둥근 사각 + 가운데 흰 점 (CSS만으로). 향후 실제 로고로 교체 가능.

폰트는 Pretendard CDN 1개를 외부에서 로드합니다.

---

## Files

핸드오프 폴더 안에 동봉된 디자인 레퍼런스 파일:

- `index.html` — 진입점. React/Babel/Pretendard CDN 로드 + 두 스크립트 import
- `app.jsx` — 메인 React 앱. 모든 컴포넌트(Nav, Hero, HeroShowcase, Features, LoginModal, Footer, App), 아이콘, 타일 데이터
- `styles.css` — 전체 스타일시트. CSS 변수 토큰, 컴포넌트 스타일, 반응형, 다크모드
- `tweaks-panel.jsx` — 디자인 단계에서 라이트/다크 모드 토글용 (실제 프로덕션에는 불필요)

브라우저에서 `index.html`을 열어 동작/룩앤필을 확인하세요.

---

## Implementation Notes (suggested stack)

타깃 코드베이스가 정해져 있다면 그걸 따르세요. 없다면 권장 스택:

- **Framework**: Next.js 14 App Router
- **Styling**: Tailwind CSS + CSS variables (위 토큰을 `globals.css`에 옮기고 Tailwind config에 매핑)
- **Fonts**: `next/font` 로 Pretendard local 로드
- **Icons**: lucide-react
- **Forms**: react-hook-form + zod 검증
- **Auth**: NextAuth.js (Google, Apple, Email)
- **Theme**: next-themes (라이트/다크)
- **이미지**: next/image (실제 갤러리 사진)

랜딩 페이지는 SSG(`export const dynamic = 'force-static'`)로 충분합니다.
