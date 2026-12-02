/**
 * 홈 「대표 연구」 — 세 주제 묶음 (2026.12 교수님 요청 「홈페이지 게시 자료 목록」 기준)
 * 제목·설명·링크는 교수님이 정리해 준 문구와 공개 출처를 그대로 쓴다. PDF는 사이트에 올리지 않는다.
 * 전체 논문 검색·분류(/research)는 DB(publications)를 그대로 쓰고, 이 목록과는 별개다.
 */

export type SelectedLink = { label: string; url: string };

export type SelectedWork = {
  title: string;
  titleLang?: "en";
  year: string;
  desc: string;
  links: SelectedLink[];
  /** 같은 주제 아래 「관련 자료/연구」로 작게 붙는 항목 */
  related?: boolean;
};

export type SelectedTheme = {
  title: string;
  lede: string;
  works: SelectedWork[];
};

export const selectedThemes: SelectedTheme[] = [
  {
    title: "가계의 소비·저축과 자산 형성",
    lede: "소득 위험에 대비하는 가계의 저축에서 출발해, 부채와 자산분배로 연구를 넓혔습니다.",
    works: [
      {
        title: "Precautionary Behavior, Migrant Networks, and Household Consumption Decisions: An Empirical Analysis Using Household Panel Data from Rural China",
        titleLang: "en",
        year: "2007",
        desc: "중국 농촌 가계가 소득 위험에 대비하는 방식을 분석한 ReStat 공동연구.",
        links: [{ label: "저널·DOI", url: "https://doi.org/10.1162/rest.89.3.534" }],
      },
      {
        title: "가계부채와 자산분배",
        year: "2017",
        desc: "가계 부채와 자산분배의 관계를 살핀 연구.",
        links: [
          {
            label: "KCI 서지",
            url: "https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002273352",
          },
        ],
      },
      {
        title: "잠비아 등 아프리카 5개국 농촌 가계의 위험 대응",
        year: "2004",
        desc: "성인 사망 이후 가계의 대응을 비교한 MSU 워킹페이퍼 82호.",
        links: [{ label: "공개 PDF", url: "https://ageconsearch.umn.edu/record/54571/files/IDWP82.pdf" }],
        related: true,
      },
    ],
  },
  {
    title: "고령화와 금융제도의 영향",
    lede: "고령화가 가계에 미치는 영향과 대출 규제가 금융안정·소득분배에 가져온 변화를 분석했습니다.",
    works: [
      {
        title: "한·일 인구 고령화와 가계경제",
        year: "2018",
        desc: "고령화가 가계에 미치는 영향을 한국과 일본에서 비교.",
        links: [{ label: "국회도서관 서지", url: "https://dl.nanet.go.kr/detail/MONO1201848403" }],
      },
      {
        title: "가계부채 규제와 금융안정·소득분배",
        year: "2024",
        desc: "가계대출 규제의 금융안정 및 분배 효과를 분석.",
        links: [
          {
            label: "KCI 서지",
            url: "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003156860",
          },
        ],
      },
    ],
  },
  {
    title: "포용금융과 금융 접근",
    lede: "보험과 디지털 금융의 이용 장벽, 채무조정 이후의 상환 행태와 재기를 연구했습니다.",
    works: [
      {
        title: "저소득층 보험 접근과 소액보험",
        year: "2010",
        desc: "저소득층의 보험 이용을 넓히기 위한 소액보험 정책 제안.",
        links: [
          {
            label: "보험연구원 발표·원문",
            url: "https://www.kiri.or.kr/community/materialView.do?bid=587&tpcd=P01",
          },
        ],
      },
      {
        title: "핀테크와 디지털 금융포용",
        year: "2020",
        desc: "서은숙·유경원 공저, KIEP APEC Study Series 20-03.",
        links: [
          {
            label: "KIEP 발간 페이지",
            url: "https://www.kiep.go.kr/gallery.es?act=view&b_list=10&bid=0001&keyField=&keyWord=&list_no=9340&mid=a20205050000&nPage=36&orderby=&tag=&vlist_no_npage=0",
          },
          {
            label: "공개 PDF",
            url: "https://www.kiep.go.kr/galleryDownload.es?bid=0001&list_no=9340&seq=1",
          },
        ],
      },
      {
        title: "국내 디지털 금융소외",
        year: "2024",
        desc: "디지털 금융을 이용하기 어려운 요인을 분석한 관련 연구.",
        links: [{ label: "저널·DOI", url: "https://doi.org/10.15790/cope.2024.20.3.001" }],
        related: true,
      },
      {
        title: "채무조정과 자영업자 재기",
        year: "2026",
        desc: "공적 채무조정 이후 재무적 재기와 연체 행태를 분석.",
        links: [{ label: "학술 자료 기록", url: "https://k-knowledge.kr/srch/read.jsp?id=291689774" }],
        related: true,
      },
    ],
  },
];

/**
 * 게재 확정 논문 — 공식 발간 전에는 링크 없이 표기한다(원고 업로드 금지).
 * 발간 후 url 을 채우고 status 를 "발간" 으로 바꾼다.
 */
export const forthcoming = {
  status: "게재 확정",
  title: "자산불평등과 가계부채의 상호작용: 자산-부채 경로와 제도적 효과를 중심으로",
  authors: "정지수 · 유경원(교신저자)",
  venue: "『금융안정연구』 제27권 제2호",
  note: "2026년 12월 31일 발간 예정",
  url: undefined as string | undefined,
};
