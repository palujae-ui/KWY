import cv from "./cv.json";

export const pendingPapers = cv.publications.filter((p) => p.type === "게재 확정");
export const wealthPaper = cv.publications.find((p) => p.id === 100001)!;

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
  titleEn: string;
  lede: string;
  works: SelectedWork[];
};

export const selectedThemes: SelectedTheme[] = [
  {
    "title": "가계금융",
    "titleEn": "Household Finance",
    "lede": "가계부채·저축·자산 형성을 중심으로, 소득의 불확실성과 생애주기 변화가 가계의 금융 선택에 미치는 영향을 연구합니다.",
    "works": [
      {
        title: wealthPaper.title,
        year: wealthPaper.ym.slice(0, 4),
        desc: "정지수·유경원(교신저자), 『금융안정연구』 27(2), 123–171쪽. OECD 38개국 자료로 자산불평등과 가계부채의 양방향 관계를 분석했습니다.",
        links: [
          { label: "KCI 초록·서지", url: "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003422398" },
          { label: "DOI", url: "https://doi.org/" + wealthPaper.doi }
        ]
      },
      {
        "title": "Precautionary Behavior, Migrant Networks, and Household Consumption Decisions: An Empirical Analysis Using Household Panel Data from Rural China",
        "year": "2007",
        "desc": "중국 농촌 가계가 소득 위험에 대비하는 방식을 분석한 ReStat 공동연구.",
        "links": [
          {
            "label": "저널·DOI",
            "url": "https://doi.org/10.1162/rest.89.3.534"
          }
        ],
        "titleLang": "en"
      },
      {
        "title": "가계부채와 자산분배",
        "year": "2017",
        "desc": "가계의 부채 보유와 자산분배의 관계를 살핀 연구.",
        "links": [
          {
            "label": "KCI 서지",
            "url": "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002273352"
          }
        ]
      },
      {
        "title": "민간신용과 소득분배 관계에 대한 실증연구: 가계부채와 소득 불평등 관계를 중심으로",
        "year": "2024",
        "desc": "OECD 국가 패널과 한국의 시계열 자료로 가계부채와 소득 불평등의 관계를 분석한 연구.",
        "links": [
          {
            "label": "저널·DOI",
            "url": "https://doi.org/10.29143/KUIFG.2024.10.2.49"
          }
        ],
        "related": true
      }
    ]
  },
  {
    "title": "포용금융·개발금융",
    "titleEn": "Financial Inclusion & Development Finance",
    "lede": "금융 이용의 장벽과 소외의 원인을 살피고, 공적개발원조와 민간투자가 개발도상국의 성장에 어떤 역할을 하는지 분석합니다.",
    "works": [
      {
        "title": "핀테크와 디지털 금융포용",
        "year": "2020",
        "desc": "서은숙·유경원 공저, KIEP APEC Study Series 20-03. 디지털 금융을 통한 금융포용을 논의.",
        "links": [
          {
            "label": "KIEP 발간 페이지",
            "url": "https://www.kiep.go.kr/gallery.es?act=view&bid=0001&list_no=9340&mid=a20205050000"
          },
          {
            "label": "공개 PDF",
            "url": "https://www.kiep.go.kr/galleryDownload.es?bid=0001&list_no=9340&seq=1"
          }
        ]
      },
      {
        "title": "공적개발원조(ODA)와 해외직접투자(FDI)가 개도국 경제성장에 미치는 영향에 대한 실증연구",
        "year": "2022",
        "desc": "정성수·유경원 공동연구. 원조와 민간투자의 역할을 제도적 여건과 함께 분석.",
        "links": [
          {
            "label": "KCI 서지",
            "url": "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002924216"
          }
        ]
      },
      {
        "title": "디지털 금융 확산의 영향과 디지털 금융소외 원인 분석",
        "year": "2024",
        "desc": "디지털 금융 이용의 격차와 금융소외의 원인을 분석.",
        "links": [
          {
            "label": "저널·DOI",
            "url": "https://doi.org/10.15790/cope.2024.20.3.001"
          }
        ],
        "related": true
      }
    ]
  },
  {
    "title": "정책평가",
    "titleEn": "Policy Evaluation",
    "lede": "금융정책과 지원사업을 중심으로 성과지표와 비교 대상을 설계하고, 관찰된 변화가 정책의 효과를 얼마나 뒷받침하는지 검토합니다.",
    "works": [
      {
        "title": "가계부채 규제가 금융 안정성과 소득분배에 미치는 영향",
        "year": "2024",
        "desc": "가계대출 규제가 금융안정과 소득분배에 미치는 영향을 분석.",
        "links": [
          {
            "label": "KCI 서지",
            "url": "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003156860"
          }
        ]
      },
      {
        "title": "자산매입 후 임대(SLB) 프로그램의 중소기업 지원 효과 분석: 지원 규모의 차이를 중심으로",
        "year": "2025",
        "desc": "지원 규모와 기업 성과의 관계를 비교하고, 정책효과 해석의 한계를 검토.",
        "links": [
          {
            "label": "KCI 서지",
            "url": "https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003296965"
          }
        ]
      },
      {
        "title": "공적 채무조정제도가 과중 채무 자영업 소비자의 재무적 재기와 연체 행태에 미치는 영향",
        "year": "2026",
        "desc": "공적 채무조정 이후 재무적 재기와 연체 행태를 분석.",
        "links": [
          {
            "label": "학술 자료 기록",
            "url": "https://k-knowledge.kr/srch/read.jsp?id=291689774"
          }
        ],
        "related": true
      }
    ]
  }
];
