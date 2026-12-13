# 포트폴리오 사이트: 프로젝트 탭 대표 프로젝트 · 당근 v5/v13 내용 반영 · 경력기술서 통합 v6

## Context
- 포트폴리오 사이트 (`/Volumes/Jexists/resume/portfolio`, React + MSW 목업)의 "전체" 탭에만 있는 **대표 프로젝트** 가로 목록을 "프로젝트" 탭 맨 위에도 보여 주고 싶음
- 당근 지원 서류를 만들며 정리한 내용 (`resume/wip/daangn/포트폴리오_v5_good/`, `포트폴리오_v13/문구.md`)이 사이트에는 아직 없음. 사이트 일부는 그 사이 고친 사실과 어긋남 (캐시 "대상 키만 삭제", E2E 39개, 동의어 "검색 로그 후보·승인")
- 사이트 경력기술서 화면은 v35를 옮긴 것 → 최신 **통합 v6 경력 상세**로 교체. 이력서 화면은 그대로
- 사용자 결정 (2026.12.13): 경력기술서 = 통합 v6, 내용은 기존 자리에 나눠 넣기, portfolio 저장소에 직접 작업

## 관련 코드
- 대표 레일: `front/src/features/projects/components/ProjectCollections.tsx` `FeaturedRail` (전체 탭에서 `SearchPage.tsx`가 `featured` 필터로 넘김), `ProjectsTab` 같은 파일
- 경력기술서: `front/src/features/resume/components/CareerDocument.tsx` (문구 고정, `Firm`·`Proj`·`Sec`·`Kv` 재사용)
- 내용 데이터: `mockup/projects.json` (`body` 마크다운), `mockup/careers.json` 브레이스 (`achievements`·`extras`·`body`)
- 사실 기준: `resume/CLAUDE.md` 문서별 기준 (캐시·E2E 30·Atlas·경매 대표 결정·괄호 띄어쓰기 등)

## 범위
1. **프로젝트 탭 대표 프로젝트** — `SearchPage`에서 `tab === 'projects'`이고 `?tag=` 없을 때 `ProjectsTab` 위에 `<FeaturedRail projects={featured} />`. 이미 프로젝트 탭이라 더보기 화살표는 뺌 → `FeaturedRail`에 `moreTo` 생략 옵션 한 개 (`more?: boolean`, 기본 true)
2. **당근 v5·v13 내용 반영 (mockup)**
   - 브레이스 (`careers.json`):
     - `achievements`·`extras`를 통합 v6 문구로 (01 주문·결제·정산 → 02 첫 화면·웹뷰 → 03 경매 → 04 검색, 그 밖에 스토어·재고·캐시). 틀린 줄 교체: 캐시, E2E 39 → 30, 동의어 후보·승인 → 관리자 직접 등록
     - `body`: "사례 3 캐시" 제목·내용을 CLAUDE.md 기준으로 고침, 사례 5 "39개" → 30개 (흐름 4종 6·7·10·7), v13 결제 사례의 맡게 된 과정 (프론트 합류 → 대표가 백엔드 맡김 → 결제·정산)·결과·회고 (화면 단은 손 확인)와 v5 웹뷰 공통 처리·검색 시점별 흐름을 해당 절에 보강
   - `hanbit-math`: v13 사례 2 (빠진 요구는 직접 써 보며 찾음, 전화 신청 대리 등록 예), v5 7장 (공통 UI 18개, 오류 한 형식·DB 제약 15종 문장 변환, 모바일 480px·PC 사이드바, Dify SSE), 회고 (실제 원장·학부모 확인 못 함), AI 작업 방식 (이전 프로젝트 기반 시작, 이후 공통 UI 규칙 정리 — 효과는 쓰지 않음)
   - `salesluv`: 명함 인식 504 → 비동기 전환 제안 (202 접수·백그라운드·폴링), 8개 화면 반복 호출 → 30건 서버 페이지네이션
   - `testory`: AI가 한 건씩 분류 → 작성자가 유형 선택, AI는 모집글 전체 반복 문제 (2–4차 변경 요청은 본인이 고객 역할로 작성)
   - 여행 도구 (`photo-organizer`·`instapic`·`plog`·`travel-content-maker`): v5 8장과 비교해 빠진 줄만 보강
   - 넣지 않음: v13 17장 당근 가설, 자기소개·목차 장 (사이트에 이미 프로필 있음)
3. **경력기술서 통합 v6** — `CareerDocument.tsx` 브레이스 `Proj` 5개를 통합 v6의 01–04 + "그 밖의 개발·운영"으로 교체, 맨 위 원본 주석 경로를 통합 v6로. 성진·뉴스게이트 등 나머지는 v6 문구와 대조해 다른 줄만 고침

## 제외
- 이력서 화면, 백엔드 모델·API (필드 모양은 그대로), 디자인 변경

## 단계
1. `dev-start`로 Issue·브랜치 (`feat/<번호>-daangn-content-sync`)
2. 테스트 먼저: `SearchPage.test.tsx`에 "프로젝트 탭에 대표 프로젝트 레일이 보이고, 태그 검색일 때는 없음" 추가 → 실패 확인 → 구현
3. mockup 내용 수정 (위 2) — 문장은 v5/v13·통합 v6 그대로 옮기고 새로 지어내지 않음
4. `CareerDocument.tsx` 교체, 관련 스냅샷·텍스트 테스트 있으면 갱신
5. 커밋 3개로 나눔: `feat(front/search)`, `docs(mockup)`, `feat(front/resume)` → 사용자 확인 후 `dev-finish` (PR), merge는 승인 후

## 영향 파일
`front/src/features/projects/pages/SearchPage.tsx`, `.../components/ProjectCollections.tsx`, `SearchPage.test.tsx`, `front/src/features/resume/components/CareerDocument.tsx`, `mockup/projects.json`, `mockup/careers.json`

## 위험
- mockup = Mongo 시드라 배포 DB엔 `make seed` 다시 해야 반영 (GitHub Pages는 MSW라 바로 반영)
- 브레이스 `body`가 길어 사실 어긋남이 더 있을 수 있음 → 고칠 때 CLAUDE.md 기준과 grep으로 "39", "대상 키", "후보", "브랜드페이", "오버셀" 확인

## 검증
- `cd front && npm test && npm run lint && npm run build`
- `npm run dev` → 브라우저: `/search?tab=projects` 맨 위 대표 레일 (화살표 없음), `?tag=React`엔 없음, `/search?tab=careerdoc` 통합 v6 순서, 한빛수학·SalesLuv·Testory·브레이스 상세에 새 내용
- `grep -n "39개\|대상 키\|후보" mockup/*.json front/src -r` 결과 없음

## Acceptance Criteria
- 프로젝트 탭 (태그 검색 아님) 맨 위에 전체 탭과 같은 대표 프로젝트 목록
- 경력기술서 화면이 통합 v6 경력 상세와 같은 내용
- 브레이스·한빛수학·SalesLuv·Testory 상세에 v5/v13 내용이 들어가고, CLAUDE.md 기준과 어긋나는 문구가 없음

## Workflow
- type: feat
- issue: new
- title: feat: 프로젝트 탭 대표 프로젝트와 당근 지원 서류 내용 반영
- slug: daangn-content-sync
