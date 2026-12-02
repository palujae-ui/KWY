/**
 * schema.org 구조화 데이터 빌더.
 *
 * ⚠️ 원칙: 여기 들어가는 사실은 전부 src/data 의 검증된 값에서만 파생한다.
 *    확인되지 않은 식별자(ORCID·Google Scholar 등)는 넣지 않는다 — AI가 잘못된
 *    동명이인 정보를 붙이는 원인이 된다.
 */
import { SITE_URL } from "@/lib/site";
import { profile } from "@/data/profile";
import { education, career } from "@/data/career";
import { publications, type Publication } from "@/data/publications";
import { selectedThemes, forthcoming } from "@/data/selected";
import { policyActivities, type MediaAppearance } from "@/data/insights";

/** 사이트 전체에서 이 URI 하나로 인물을 가리킨다(엔티티 통합). */
export const PERSON_ID = `${SITE_URL}/#person`;
export const SITE_ID = `${SITE_URL}/#website`;
export const ORG_ID = `${SITE_URL}/#organization`;

/**
 * 확인된 외부 신원 링크(sameAs).
 * 두 곳 모두 상명대 공식 페이지이며 같은 교번(empNo=10126915)을 가리킨다.
 * 목록 페이징 파라미터(pager.offset 등)는 신원과 무관하므로 제거했다.
 */
export const FACULTY_PAGE =
  "https://econo.smu.ac.kr/economic/faculty/faculty.do?mode=view&empNo=10126915";

const SAME_AS = [
  FACULTY_PAGE, // 경제금융학부(서울) 교수소개
  "https://kcge.smu.ac.kr/sbe/info/faculty01.do?mode=view&empNo=10126915", // 경영경제대학(서울) 교수소개
];

/** "2010.09" → "2010-09" (schema.org 는 ISO 8601 을 기대한다) */
function toIsoMonth(ym: string): string {
  return ym.replace(".", "-");
}

const DEGREE_EN: Record<string, string> = {
  박사: "PhD",
  석사: "MA",
  학사: "BA",
};

export function personSchema() {
  const current = career.filter((c) => c.to === null);
  const awards = Array.from(
    new Set(publications.filter((p) => p.award).map((p) => p.award as string))
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.nameKo,
    alternateName: [profile.nameEn, profile.nameHanja],
    givenName: "경원",
    familyName: "유",
    jobTitle: profile.title,
    // 첫 문장 = 사이트 전체의 정체성 문장(홈 h1과 동일). 답변엔진이 "누구인가"에 그대로 쓴다.
    description: `${profile.nameKo}은 가계금융과 포용금융을 연구하는 경제학자로, ${profile.affiliation} ${profile.title}입니다. ${profile.heroLede}`,
    disambiguatingDescription: `${profile.affiliation} ${profile.title}(경제학 박사, Michigan State University). 한국개발연구원·한국은행·보험연구원 출신.`,
    url: `${SITE_URL}/`,
    mainEntityOfPage: `${SITE_URL}/profile/`,
    image: `${SITE_URL}/portrait-smu-960.jpg`,
    email: `mailto:${profile.contact.email}`,
    telephone: profile.contact.phone,
    worksFor: { "@id": ORG_ID },
    affiliation: { "@id": ORG_ID },
    workLocation: {
      "@type": "Place",
      name: profile.contact.office,
      address: {
        "@type": "PostalAddress",
        addressLocality: "서울",
        addressCountry: "KR",
      },
    },
    // 서강대 석사·학사처럼 같은 학교가 두 번 나오므로 중복 제거
    alumniOf: Array.from(new Set(education.map((e) => e.school))).map((name) => ({
      "@type": "CollegeOrUniversity",
      name,
    })),
    hasCredential: education.map((e) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      educationalLevel: DEGREE_EN[e.degree] ?? e.degree,
      about: e.field,
      recognizedBy: { "@type": "CollegeOrUniversity", name: e.school },
    })),
    knowsAbout: Array.from(
      new Set([
        "가계금융",
        "포용금융",
        ...selectedThemes.map((t) => t.title),
        ...profile.researchAreas.map((a) => a.title),
        "정책서민금융 성과 평가",
        "소상공인 신용평가",
        "채무조정",
        "디지털 금융소외",
        "Household Finance",
        "Financial Inclusion",
      ])
    ),
    knowsLanguage: ["ko", "en"],
    hasOccupation: {
      "@type": "Occupation",
      name: "경제학 교수",
      occupationalCategory: "Postsecondary Economics Teacher",
    },
    // 현직 위원·임원직 — "지금 무슨 일을 하는 사람인가"에 대한 답의 근거.
    // schema.org 권장 형태는 OrganizationRole 로 기간을 감싸는 것이다.
    memberOf: [
      ...current.map((c) => ({
        "@type": "OrganizationRole",
        roleName: c.role,
        startDate: toIsoMonth(c.from),
        memberOf: { "@type": "Organization", name: c.org },
      })),
      // 이력서(career)에 시작 시점이 없는 활동은 공개 근거 URL 과 함께 넣는다.
      ...policyActivities
        .filter((a) => a.org === "금융감독원" && !current.some((c) => c.org === a.org))
        .map((a) => ({
          "@type": "OrganizationRole",
          roleName: a.role,
          description: a.summary,
          memberOf: { "@type": "GovernmentOrganization", name: `${a.org} ${a.title}` },
          ...(a.sources[0]?.url ? { subjectOf: { "@type": "WebPage", url: a.sources[0].url } } : {}),
        })),
    ],
    award: awards,
    sameAs: SAME_AS,
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "@id": ORG_ID,
    name: "상명대학교",
    alternateName: "Sangmyung University",
    department: {
      "@type": "Organization",
      name: profile.affiliation,
      alternateName: profile.affiliationEn,
    },
    url: "https://www.smu.ac.kr/",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE_URL}/`,
    name: `${profile.nameKo} | ${profile.affiliation}`,
    inLanguage: "ko-KR",
    about: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };
}

/** 논문 1건 → ScholarlyArticle. ym 은 YYYYMM 또는 YYYY. */
function articleSchema(p: Publication) {
  const year = p.ym.slice(0, 4);
  const month = p.ym.length >= 6 ? p.ym.slice(4, 6) : null;
  return {
    "@type": p.type === "저서" ? "Book" : "ScholarlyArticle",
    name: p.title,
    headline: p.title,
    datePublished: month ? `${year}-${month}` : year,
    author: { "@id": PERSON_ID },
    isPartOf: { "@type": "Periodical", name: p.venue },
    about: p.topics,
    inLanguage: p.type === "해외저널" ? "en" : "ko-KR",
    ...(p.award ? { award: p.award } : {}),
  };
}

export function researchListSchema(pubs: Publication[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/research/#collection`,
    url: `${SITE_URL}/research/`,
    name: `${profile.nameKo} 논문·보고서`,
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: pubs.length,
      itemListElement: pubs.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: articleSchema(p),
      })),
    },
  };
}

export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/profile/#page`,
    url: `${SITE_URL}/profile/`,
    name: `${profile.nameKo} 약력`,
    mainEntity: { "@id": PERSON_ID },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

/**
 * 정책·기고 페이지 — 연재 칼럼을 원문 URL과 함께 노출한다.
 * 칼럼 본문은 언론사 사이트에 있으므로 url 로 1차 출처를 가리키고 저자만 명시한다.
 */
/**
 * 매체가 언론사인지 — 연구기관 논단과 신문 칼럼을 스키마에서 구분하기 위함.
 * "신문"이 들어가는지로 판별하면 서울경제·한국경제 같은 매체를 놓치므로,
 * 연구기관 쪽을 예외로 두고 나머지를 언론사로 본다.
 */
function isNews(outlet: string): boolean {
  return !/연구소|연구원|진흥원/.test(outlet);
}

export function insightsSchema(
  columns: { title: string; outlet: string; date: string; url?: string }[],
  essays: { title: string; outlet: string; date: string; url: string }[] = []
) {
  const all = [...columns, ...essays];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/insights/#collection`,
    url: `${SITE_URL}/insights/`,
    name: `${profile.nameKo} 정책 활동·기고`,
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      name: "기고 칼럼·논단",
      numberOfItems: all.length,
      itemListElement: all.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        // 신문 칼럼은 OpinionNewsArticle, 연구소 논단은 일반 Article 로 구분한다.
        // 하나금융연구소는 언론사가 아니므로 NewsMediaOrganization 이 아니다.
        item: {
          "@type": isNews(c.outlet) ? "OpinionNewsArticle" : "Article",
          headline: c.title,
          datePublished: c.date.replace(/\./g, "-"),
          author: { "@id": PERSON_ID },
          publisher: {
            "@type": isNews(c.outlet) ? "NewsMediaOrganization" : "Organization",
            name: c.outlet,
          },
          inLanguage: "ko-KR",
          ...(c.url ? { url: c.url, mainEntityOfPage: c.url } : {}),
        },
      })),
    },
  };
}


/** 링크 URL에서 DOI 를 뽑는다(doi.org 링크만). */
function doiOf(url: string): string | null {
  const m = url.match(/doi\.org\/(10\.[^?#]+)/);
  return m ? m[1] : null;
}

/**
 * 홈 — 대표 연구(세 주제)와 게재 확정 논문.
 * 각 연구에 공개 출처 URL·DOI 를 붙여 답변엔진이 1차 출처로 연결할 수 있게 한다.
 */
export function homeSchema() {
  const works = selectedThemes.flatMap((t) =>
    t.works.map((w) => {
      const doi = w.links.map((l) => doiOf(l.url)).find(Boolean);
      return {
        "@type": "ScholarlyArticle",
        name: w.title,
        headline: w.title,
        description: w.desc,
        datePublished: w.year,
        author: { "@id": PERSON_ID },
        about: t.title,
        url: w.links[0].url,
        ...(w.links.length > 1 ? { sameAs: w.links.slice(1).map((l) => l.url) } : {}),
        ...(doi ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: doi } } : {}),
      };
    })
  );

  const accepted = {
    "@type": "ScholarlyArticle",
    name: forthcoming.title,
    headline: forthcoming.title,
    creativeWorkStatus: forthcoming.url ? "Published" : "Accepted",
    author: [
      { "@type": "Person", name: "정지수" },
      { "@id": PERSON_ID },
    ],
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: "2",
      isPartOf: { "@type": "PublicationVolume", volumeNumber: "27", isPartOf: { "@type": "Periodical", name: "금융안정연구" } },
    },
    ...(forthcoming.url ? { url: forthcoming.url } : {}),
    inLanguage: "ko-KR",
  };

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#page`,
    url: `${SITE_URL}/`,
    name: `${profile.nameKo} — 가계금융과 포용금융을 연구하는 경제학자`,
    description: profile.heroLede,
    inLanguage: "ko-KR",
    isPartOf: { "@id": SITE_ID },
    mainEntity: { "@id": PERSON_ID },
    primaryImageOfPage: `${SITE_URL}/portrait-smu-960.jpg`,
    hasPart: {
      "@type": "ItemList",
      name: "대표 연구",
      numberOfItems: works.length + 1,
      itemListElement: [...works, accepted].map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item,
      })),
    },
  };
}

/**
 * 정책·기고 — 정책 활동(기관·역할·공개 근거)과 언론 보도.
 * 언론 기사는 유경원 교수가 쓴 글이 아니므로 author 가 아니라 mentions 로 연결한다.
 */
export function policyMediaSchema(media: MediaAppearance[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/insights/#policy`,
    name: `${profile.nameKo} 정책 활동과 언론 보도`,
    itemListElement: [
      ...policyActivities.map((a) => ({
        "@type": "OrganizationRole",
        roleName: a.role,
        description: a.summary,
        memberOf: { "@type": "Organization", name: `${a.org} ${a.title}` },
        member: { "@id": PERSON_ID },
        ...(a.sources.find((x) => x.url)
          ? { subjectOf: a.sources.filter((x) => x.url).map((x) => ({ "@type": "WebPage", name: x.label, url: x.url })) }
          : {}),
      })),
      ...media.map((m) => ({
        "@type": "NewsArticle",
        headline: m.headline,
        datePublished: m.date.replace(/\./g, "-"),
        url: m.url,
        publisher: { "@type": "NewsMediaOrganization", name: m.outlet },
        abstract: m.context,
        mentions: { "@id": PERSON_ID },
        ...(m.links?.length ? { citation: m.links.map((l) => ({ "@type": "WebPage", name: l.label, url: l.url })) } : {}),
      })),
    ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  };
}
