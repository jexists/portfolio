# 구현 결과 — 2026-12-13_2357_1e75c0d5
작성: 2026-12-14 · 브랜치: feat/29-daangn-content-sync

## 1. 변경 파일
`front/src/features/projects/pages/SearchPage.tsx`·`SearchPage.test.tsx`, `front/src/features/projects/components/ProjectCollections.tsx`·`.module.scss`, `front/src/features/resume/components/CareerDocument.tsx`, `mockup/careers.json`, `mockup/projects.json`

## 2. 주요 변경 이유
- 프로젝트 탭에서도 대표 프로젝트를 먼저 보이게 함
- 당근 지원 서류 (포트폴리오 v5·v13, 이력서 통합 v6)에서 정리한 내용을 경력·프로젝트 상세에 반영하고, 그 사이 고친 사실 (캐시, E2E 30개, 동의어 직접 등록, 경매 분산 규칙은 대표 결정)에 맞춤
- 경력기술서 화면을 통합 v6 경력 상세 기준으로 교체

## 3. 테스트·빌드 결과
- `npm run lint`: 통과
- `npm test`: 154 tests 통과
- `npm run build`: 통과
- 브라우저: 프로젝트 탭 대표 3×2 격자·전체 프로젝트 목록, 경력기술서 순서, 브레이스 상세 사례 3·5·15 확인

## 4. 계획 대비 달라진 부분
- 프로젝트 탭 대표: 계획은 가로 목록 (더보기 없음) → 사용자 요청으로 3칸 격자 6개로 변경, plog·튜브어때를 대표로 추가, 아래 목록 제목을 "전체 프로젝트"로 (목록에서 대표를 빼지 않음)
- SalesLuv·여행 도구 본문: 이미 v5·v13 내용이 있어 바꾸지 않음
- 브레이스 본문은 최신 브레이스_프로젝트.md에서 다시 가져온 뒤 보강 (이미지·매출 수치·면접 질문 절은 제외)

## 5. 관련 커밋
- ef963fa feat(front/search): 프로젝트 탭 맨 위에 대표 프로젝트 목록 추가
- 52b7551 docs(mockup): 브레이스 경력 내용을 최신 문서·당근 서류 기준으로 갱신
- 591b0f3 docs(mockup): 한빛수학·Testory 상세에 당근 포트폴리오 내용 보강
- e2eb91e feat(front/resume): 경력기술서 브레이스 주요 프로젝트를 통합 v6 기준으로 교체
- 937303a docs(mockup): plog·튜브어때를 대표 프로젝트로 지정
- 5ff738f design(front/search): 프로젝트 탭 대표 프로젝트를 3칸 격자로, 목록 제목은 전체 프로젝트
