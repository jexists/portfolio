import type { ReactNode } from 'react';
import base from './ResumeDocument.module.scss';
import styles from './CareerDocument.module.scss';

// 원본: resume/wip/경력기술서/경력기술서_v35/정주애_경력기술서_v35.html (머리·경력 요약·회사 소개),
// 브레이스 주요 프로젝트는 resume/wip/daangn/통합_v6/정주애_이력서_daangn_통합_v6.html 경력 상세. 전화번호와 위치만 빼고 그대로 옮긴다.
// shortcut: 경력기술서 문구는 이 파일에 고정돼 있다. 관리자 편집이 필요해지면 mockup 컬렉션 + API로 옮긴다.

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

function Kv({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.kv}>
      <b>{label}</b>
      <span>{children}</span>
    </div>
  );
}

function Firm({ name, date, job, children }: { name: string; date: string; job: string; children: ReactNode }) {
  return (
    <div className={styles.firm}>
      <div className={styles.firmHead}>
        <div className={styles.co}>
          <h3>{name}</h3>
          <span className={styles.date}>{date}</span>
        </div>
        <div className={styles.job}>{job}</div>
      </div>
      <div className={styles.intro}>{children}</div>
    </div>
  );
}

function Sec({ label, items, result }: { label: string; items: ReactNode[]; result?: boolean }) {
  return (
    <div className={styles.sec} data-result={result || undefined}>
      <b>{label}</b>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Proj({ no, title, date, role, children }: { no: string; title: string; date: string; role?: string; children: ReactNode }) {
  return (
    <section className={styles.proj}>
      <div className={styles.ph}>
        <span className={styles.no}>{no}</span>
        <h4>{title}</h4>
        <span className={styles.date}>{date}</span>
      </div>
      {role ? <div className={styles.role}>{role}</div> : null}
      {children}
    </section>
  );
}

/** 경력기술서 화면 (경력 탭 타임라인의 "경력기술서 보기"로 들어온다) */
export function CareerDocument() {
  return (
    <article className={`${base.page} ${styles.page}`} aria-label="정주애 경력기술서">
      <header>
        <div className={base.title}>
          <h1>정주애</h1>
          <span className={base.doc}>경력기술서</span>
        </div>
        <div className={base.contact}>
          <a href="mailto:jexists486@gmail.com">
            <Icon>
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </Icon>
            jexists486@gmail.com
          </a>
          <a href="https://github.com/jexists" target="_blank" rel="noopener noreferrer">
            <Icon>
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </Icon>
            github.com/jexists
          </a>
        </div>
      </header>

      <h2>경력 요약</h2>
      <ul className={styles.sum}>
        <li>
          웹 풀스택 개발 5년 8개월. 축구 유니폼 거래 플랫폼 레사모를 출시 전부터 개발·운영
          <br />
          (2025년 기준 누적 가입자 8만 명 · 연간 거래 2.6만 건, 회사 내부 집계)
        </li>
        <li>
          웹 개발 2–3인 조직에서 Angular 프론트엔드와 Go 백엔드를 함께 맡아 경매·결제·정산·재고·물류 등 거래 핵심 기능을 규칙
          정의부터 화면·API·데이터 모델·운영까지 담당
        </li>
        <li>PG 2곳 (Toss · Payple)·네이버 커머스 API·배송 추적 API 연동, 스케줄러 자동화, 관리자·사용자 화면 UX 개선</li>
      </ul>

      <h2>경력사항</h2>
      <Firm name="주식회사 브레이스 (구 아유레디)" date="2020.08 – 2026.04 | 5년 8개월" job="웹 풀스택 개발">
        <Kv label="서비스">축구 유니폼 커뮤니티·중고거래 플랫폼 레사모 (4mation.net). 웹, Android·iOS 앱 웹뷰, 관리자 화면</Kv>
        <Kv label="역할">
          출시 전 프론트엔드 (Angular)로 합류, 2021.04부터 백엔드 (Go · MongoDB) 병행
          <br />
          대표가 제시한 기능 방향의 상세 정책·예외 처리 정의와 구현
        </Kv>
        <Kv label="협업">
          5인 이하 회사 (대표, 시기에 따라 앱 개발자·디자이너·마케터 근무)
          <br />
          대표와 기획·우선순위 논의, 앱 개발자와 웹뷰 연동 조율, 운영자 요청을 관리자 화면에 반영
        </Kv>
        <Kv label="기술">Angular (TypeScript · RxJS), Go (Gin), MongoDB, Redis, Firebase</Kv>
      </Firm>

      <div className={styles.subhead}>주요 프로젝트</div>
      <Proj no="01" title="주문·결제·정산" date="2021.11 – 2026.03" role="상세 기획 · 프론트엔드 · 백엔드 · 운영">
        <Sec
          label="주요 업무"
          items={[
            'Toss Payments · Payple 결제·자동결제·취소·웹훅 연동, PG 구분값으로 취소·환불 분기',
            '결제부터 구매확정·반품·환불까지 판매자·구매자 양쪽의 주문 흐름 정의·개발',
            '42개까지 늘어난 주문 상태 값마다 판매자·구매자 화면에 무엇을 보여줄지 정리',
            '운영용 관리자 화면: 상태별 확인 건수, 주문번호별 결제 이력·배송 조회, 취소·환불·반품 처리, 은행별 정산 엑셀·정산 보류',
          ]}
        />
        <Sec
          label="문제 해결"
          items={[
            '거래 방식마다 결제를 붙여 와 한 흐름을 고치면 확인할 범위가 계속 늘어남 → 결제 흐름 4종 (낙찰·자동결제, 안전결제, 계좌입금, 반품·환불)을 실제 API 순서대로 호출하는 Go 시나리오 30개로 정리. 기능이 아니라 흐름 단위로 나눠, 깨지면 어느 흐름의 몇 번째 단계인지 바로 보이게 설계',
            '겹친 결제로 마지막 재고가 넘치는 경우 → 결제 승인 전 재고 재확인, 락은 마지막 재고일 때만 걸어 재고가 넉넉한 결제는 막지 않음',
            '정산이 끝난 주문의 상태가 바뀌는 문제 → 정산 완료 주문은 상태 변경 차단',
            '이미 팔린 상품에 늦게 들어온 입금 등 확인이 필요한 건 → 결제 로그를 남기고 Slack 별도 채널로 분리 전송',
          ]}
        />
        <Sec
          label="성과"
          result
          items={['결제 코드를 고친 뒤 시나리오 30개로 바로 확인, 앱 결제 구현도 같은 시나리오로 확인해 잘못 구현된 부분을 앱 개발자에게 전달']}
        />
      </Proj>
      <Proj no="02" title="앱 첫 화면 서버 구성·웹뷰" date="2020.08 – 2026.03" role="프론트엔드 · 백엔드 · 사용자·관리자 화면 대부분">
        <Sec
          label="주요 업무"
          items={[
            '웹·앱 웹뷰 공용 화면 구조: User-Agent로 웹뷰를 판별해 같은 화면을 웹은 모달로, 앱은 한 화면으로 띄우고 헤더·푸터는 숨김',
            '로그인·공유·닫기는 앱 스킴으로 연결해 화면 하나로 웹과 앱을 함께 운영',
          ]}
        />
        <Sec
          label="문제 해결"
          items={[
            '앱 첫 화면을 바꿀 때마다 앱 업데이트·심사가 필요 → 레이아웃 12종을 정의하고 섹션별 레이아웃·순서·제목·버튼을 서버에서 내려줘 앱 업데이트 없이 변경 (2024.03~). iOS·Android 분리, 목록 캐시, 관리자 배너·바로가기 화면',
            '첫 화면 목록 쿼리가 전체 기간을 정렬해 느림 → 섹션마다 필요한 기간만 보도록 범위 조건 추가, 날짜 인덱스 대신 기본 _id 인덱스 사용 (2025.04)',
            '본문 이미지를 한꺼번에 받아 CDN 전송량·로딩 부담 → 화면에 들어온 이미지만 불러오는 lazy-load 디렉티브 작성',
          ]}
        />
        <Sec
          label="업그레이드"
          items={[
            'Angular 13 → 20: 한 번에 올렸다가 오류 원인을 찾을 수 없어, 3차례에 걸쳐 한 메이저씩 올리고 단계마다 테스트 사이트·앱 웹뷰에서 확인 후 배포 (2024.04–2025.09)',
          ]}
        />
      </Proj>
      <Proj no="03" title="경매" date="2021.12 – 2026.02" role="프론트엔드 · 백엔드 · 운영">
        <Sec
          label="주요 업무"
          items={[
            '입찰·즉시구매·자동입찰·낙찰 등 경매 화면과 API 개발, 낙찰 이후 자동결제부터 배송·정산·차순위 낙찰·재등록까지',
            '마감 알림 스케줄러: 마감 5분 전, 관심·참여 경매 30분 전, 참여 경매 24시간 전 알림 (작업끼리 겹치지 않게 실행 시각 분산)',
            '마감 몰림 대응 규칙 개발: 정각 마감 금지·같은 분 마감 3개 제한, 등록할 때 앞뒤 5분 마감 경매 수 안내',
            '서버 장애 후 복구용 관리자 화면: 마감 연장·경매중 복귀·안내 댓글·캐시 삭제',
          ]}
        />
        <Sec
          label="문제 해결"
          items={[
            '동시 조회 시 같은 경매가 두 번 마감되어 자동결제 2번 → 판매글 번호 단위 Redis 락 (SETNX)으로 먼저 잡은 요청만 마감, 적용 이후 운영 중 재발 없음',
            '여러 아이디로 낙찰가를 올리는 조작 → 로그인 IP·참여 이력으로 같은 사람인지 확인',
          ]}
        />
      </Proj>
      <Proj no="04" title="검색" date="2022.01 – 2025.11" role="프론트엔드 · 백엔드">
        <Sec
          label="주요 업무"
          items={[
            '검색창·탭을 공통 컴포넌트로 분리해 검색 화면 4개에서 재사용, 최근 검색어는 localStorage, 공백 검색어는 프론트·서버에서 차단',
            '검색 기록 (검색어·유형·사용자·시각)을 쌓아 검색 패턴 분석용 데이터 확보 (2025.02)',
          ]}
        />
        <Sec
          label="문제 해결"
          items={[
            '정규식 검색이라 줄임말·동의어로 찾으면 결과 누락 → MongoDB Atlas Search로 전환, 서비스별 인덱스에 자동완성 (autocomplete)·동의어 (synonyms) 적용',
            '관리자 화면에서 동의어 등록·수정 (양방향 / 단방향), Atlas 동의어 컬렉션에 저장해 검색에 반영',
          ]}
        />
      </Proj>
      <div className={styles.etc}>
        <div className={styles.ph}>
          <h4>그 밖의 개발·운영</h4>
        </div>
        <Kv label="스토어·재고">스토어·장바구니·선물하기, 단일 물품 SKU·조합 상품 BOM 재고 구조, 네이버 커머스 API 연동</Kv>
        <Kv label="캐시">
          입찰 때는 상세 캐시 대신 입찰 키만 삭제, 결제·취소·마감·정품인증 때 해당 판매글 캐시 삭제, DB 타임아웃 응답은 캐시 제외
        </Kv>
      </div>

      <Firm name="필리핀 한인 종합 매거진 뉴스게이트" date="2016.05 – 2019.05 | 3년" job="편집디자인·콘텐츠">
        <Kv label="회사">1996년부터 발행된 필리핀 최초의 한인 종합 매거진 (마닐라)</Kv>
        <Kv label="역할">
          매거진 편집디자인·광고 그래픽 제작, 오프라인 매거진의 온라인 배포 제안·진행
          <br />
          카카오톡 채널·페이스북 페이지 운영, 한인 커뮤니티 웹사이트 기획·디자인·운영
        </Kv>
        <Kv label="도구">InDesign, Illustrator, Photoshop</Kv>
      </Firm>
    </article>
  );
}
