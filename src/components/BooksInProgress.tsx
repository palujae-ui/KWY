import "./homepage-books.css";

export default function BooksInProgress() {
  return (
<section className="section-y border-b border-slate-200" id="books-in-progress" aria-labelledby="books-heading">
<div className="container-kwy">
<p className="kicker mb-4">Books in Progress</p>
<h2 id="books-heading">집필 중인 책</h2>
<p className="kw-books-intro">가계의 금융 선택을 연구하고 가르치며, 정책 현장에서 평가해 온 경험을 세 권의 책으로 엮고 있습니다.</p>
<nav className="kw-sample-shortcuts" aria-label="공개 견본 바로 읽기">
<p className="kw-sample-shortcuts-label">공개 견본 바로 읽기</p>
<div className="kw-sample-shortcuts-links">
<div className="kw-sample-shortcut">
<a href="/files/books/household-finance-sample-final-20261202-v2.pdf" type="application/pdf" aria-label="가계금융론 공개 견본 PDF 5쪽 바로 읽기" aria-describedby="household-sample-summary">가계금융론 견본 (PDF · 5쪽)</a>
<p id="household-sample-summary" className="kw-shortcut-desc">생활 사례로 배우는 소비·저축 — 계산과 연습문제</p>
</div>
<div className="kw-sample-shortcut">
<a href="/files/books/policy-evaluation-sample-final-20261202-v2.pdf" type="application/pdf" aria-label="정책 성과평가의 실제 공개 견본 PDF 4쪽 바로 읽기" aria-describedby="policy-sample-summary">정책 성과평가 견본 (PDF · 4쪽)</a>
<p id="policy-sample-summary" className="kw-shortcut-desc">지원 이후의 변화를 어떻게 판단할까 — 비교집단과 성과지표</p>
</div>
</div>
</nav>
<div className="kw-books-grid">
<article className="kw-book">
<p className="kw-book-meta"><span>경제 교양서</span><span className="kw-book-state">집필 중</span></p>
<h3>부유해졌다는 착각</h3>
<p className="kw-book-audience">집값과 대출, 노후 준비를 함께 고민하는 일반 독자</p>
<p className="kw-book-copy">더 비싼 집으로 옮긴 뒤, 매달 쓸 수 있는 돈은 오히려 줄 수 있습니다. 집값·순자산·현금흐름을 구분하며 주거와 노후의 선택, 이를 좌우하는 제도를 살펴봅니다.</p>
<details className="kw-short-case"><summary>짧은 사례 읽기</summary><p>대출 없는 7억 원 집을 팔고 저축 2억 원과 새 대출 5억 원을 보태 14억 원 집으로 옮긴다고 가정해 보겠습니다.</p><dl><div><dt>이사 전</dt><dd>집 7억 + 저축 2억 = 순자산 9억</dd></div><div><dt>이사 후</dt><dd>집 14억 − 대출 5억 = 순자산 9억</dd></div></dl><p className="kw-case-note">거래비용은 제외한 계산입니다. 집은 더 비싸졌지만 순자산은 같습니다. 저축은 주택에 들어갔고 대출 상환 부담이 생겼습니다.</p></details>
<div className="kw-book-bottom">
<div className="kw-related"><span className="kw-related-label">함께 읽는 시평</span><a href="https://www.naeil.com/news/read/540258" target="_blank" rel="noopener noreferrer" aria-label="내일신문 한은의 금리인하, 우려와 대응 원문 새 창">한은의 금리인하, 우려와 대응 ↗</a><time dateTime="2025-03-07">내일신문 경제시평 · 2025.03.07</time><p>금리 변화가 주택 구입과 빚 부담에 어떤 영향을 주는지 살펴보는 글입니다.</p></div>
</div>
</article>
<article className="kw-book">
<p className="kw-book-meta"><span>대학 교과서</span><span className="kw-book-state">집필 중</span></p>
<h3>가계금융론</h3>
<p className="kw-book-audience">가계금융을 공부하는 대학생과 수업을 설계하는 교강사</p>
<p className="kw-book-copy">미래에 벌 돈이 같아도 지금 쓸 수 있는 돈은 왜 다를까요? 소비·저축·대출·보험·노후 준비를 생활 속 사례와 경제학 모형으로 설명합니다. 조건을 바꾸어 계산하고 연습문제로 확인하며 가계의 선택을 이해하는 교과서입니다.</p>
<div className="kw-book-bottom">
<div className="kw-book-link"><a href="/files/books/household-finance-sample-final-20261202-v2.pdf" type="application/pdf" aria-label="가계금융론 공개 견본 PDF 5쪽">견본 읽기 (PDF · 5쪽)</a><span className="kw-sample-desc">생애주기 모형 — 사례·계산·연습·해설</span></div>
<div className="kw-related"><span className="kw-related-label">함께 읽는 시평</span><a href="https://www.naeil.com/news/read/547349" target="_blank" rel="noopener noreferrer" aria-label="내일신문 ‘다크 패턴’ 디지털 유혹의 기술 원문 새 창">‘다크 패턴’ 디지털 유혹의 기술 ↗</a><time dateTime="2025-05-09">내일신문 경제시평 · 2025.05.09</time><p>견본의 소비 선택 모형에서 한 걸음 더 나아가, 실제 선택 환경이 판단에 미치는 영향을 생각해 보는 글입니다.</p></div>
</div>
</article>
<article className="kw-book">
<p className="kw-book-meta"><span>정책평가 실무서</span><span className="kw-book-state">집필 중</span></p>
<h3>정책 성과평가의 실제</h3>
<p className="kw-book-audience">평가를 발주·검토하는 실무자와 연구자·대학원생</p>
<p className="kw-book-copy">지원 이후 좋아졌다는 수치, 어디까지를 정책의 효과라고 할 수 있을까요? 정책금융 사례로 질문·자료·비교집단을 정하고, 평가계획과 근거에 맞는 보고 문장을 쓰는 과정을 보여 줍니다. 연구자와 대학원생에게는 연구 질문을 분석과 논문으로 이어 가는 길을 안내합니다.</p>
<div className="kw-book-bottom">
<div className="kw-book-link"><a href="/files/books/policy-evaluation-sample-final-20261202-v2.pdf" type="application/pdf" aria-label="정책 성과평가의 실제 공개 견본 PDF 4쪽">견본 읽기 (PDF · 4쪽)</a><span className="kw-sample-desc">비교집단과 성과지표 — 발주·보고서 검토 편</span></div>
<div className="kw-related"><span className="kw-related-label">함께 읽는 시평</span><a href="https://www.naeil.com/news/read/610842" target="_blank" rel="noopener noreferrer" aria-label="내일신문 성실 상환자에게 도움 안된 정책서민금융 원문 새 창">성실 상환자에게 도움 안된 정책서민금융 ↗</a><time dateTime="2026-12-02">내일신문 경제시평 · 2026.12.02</time><p>대출을 다 갚았다는 실적과 금융생활의 회복을 구분해야 한다는 책의 문제의식을 보여 주는 글입니다.</p></div>
</div>
</article>
</div>
<details className="kw-research-path"><summary>정책 성과평가의 실제 — 연구자·대학원생 안내</summary><p>『정책 성과평가의 실제』는 연구를 시작할 때 다음 질문을 차례로 점검하도록 안내합니다.</p><ol>
<li>질문과 평가 대상: 무엇을 누구에게서 언제 확인할지 정합니다.</li>
<li>자료와 비교 설계: 필요한 기록을 점검하고, 정책이 없었을 상황과 비교할 방법을 고릅니다.</li>
<li>분석과 해석: 가정과 불확실성을 검토하고, 자료가 뒷받침하는 범위에서 결론을 씁니다.</li>
<li>연구 계획과 논문: 연구 질문·자료·방법·한계를 연결해 다른 사람이 검토할 수 있는 형태로 정리합니다.</li>
</ol><p>이번 공개 견본은 이 과정 중 비교 설계·성과지표·결론 작성의 기본 판단을 발주와 보고서 검토의 관점에서 보여 줍니다.</p></details>
</div>
</section>
  );
}
