// ─── 레퍼런스 노트: 눈여겨본 SNS 게시물·글에서 뽑은 콘텐츠 원칙 ───
// 원문은 옮기지 않고 요약과 원 링크만 둔다. 반응 수치는 본 시점(로그인 없이) 값이라 비교용이 아니다.
const refPrinciples = [
  { ico:'🗂️', title:'카드뉴스(캐러셀) 구성', items:[
    '표지에 끝까지 넘길 이유를 준다: 순위·상승 그래프, 밈 같은 질문 자막.',
    '본문 장은 한 틀로 고정한다: 이름 → 근거 배지 → 효과 한 줄(핵심어 굵게) → 실제 화면. 또는 위 이미지, 아래 띠에 번호·제목·3줄.',
    '표지 그림은 기사 내용을 그대로 그린 것으로 하고, 카테고리 알약 태그를 붙인다. 출처는 캡션에 나열.',
    '강조색은 단어 하나에만 쓴다.'
  ]},
  { ico:'🎬', title:'릴스 첫 장면·형식', items:[
    '첫 장면은 결과 화면과 한 줄 공식만으로도 충분하다. 말 없이 통하는 영상은 여러 언어권으로 퍼진다.',
    '목록형은 번호 제목을 두고 항목당 약 3초로 넘긴다. 사람 얼굴 위에 화면을 크게 겹쳐 화면을 주인공으로.',
    '아래 자막은 기능 이름보다 체감 한 줄로. 흰 굵은 글씨 + 검정 테두리.',
    '상단 단계 탭으로 지금 위치를, 전후 비교로 변화를 보여 준다.',
    '이슈형: 카테고리 태그 + 두 줄 대비 제목 + 원본 장면과 출처 표기.',
    'AI 티 나는 그림은 오히려 반응을 깎을 수 있다. 뉴스는 실제 영상·사진 우선.'
  ]},
  { ico:'💬', title:'댓글·저장 유도', items:[
    '댓글 키워드를 남기면 자료를 DM으로 보내는 방식이 댓글 수를 끌어올린 사례가 많다.',
    '키워드 없이 "좋아요+댓글"만 부탁하면 참여 문턱이 가장 낮다.',
    '캡션 첫머리 "(저장)" + 체크 리스트, 끝에 검색 키워드 묶음.',
    '빽빽한 전문 시트형 이미지는 좋아요보다 저장을 부른다.',
    '이모지뿐인 댓글은 실제 관심이 크지 않을 수 있다.'
  ]},
  { ico:'🔎', title:'신뢰·사실 확인', items:[
    '"유출", 근거 없는 수익 주장 같은 과장 문구는 쓰지 않는다.',
    '배지·순위 숫자는 원출처에서 다시 확인한다(게시물의 순서가 편집 순서인 경우가 있다).',
    '매출 사례를 인용할 때는 기준(매출·주문·펀딩액, 환율 어림값)과 출처를 함께 적는다.'
  ]},
  { ico:'🧰', title:'클로드 스킬·AI 도구', items:[
    '웹사이트의 "AI 티" 줄이기: 이미 만든 화면은 점검 스킬(Impeccable)부터, 새 화면은 Frontend Design·Taste, 움직임은 GSAP·Emil.',
    'AI 모델별 역할 분담 시트(정찰·리스크 담당 등) 형식은 마케팅 업무 분담 카드로 응용할 수 있다.',
    '소규모 AI 사업 사례는 1~8명 팀이 많고, 사주·운세, AI 캐릭터 대화, 회의록, 전화 응대, 숏폼 편집 유형이 자주 보인다.'
  ]}
];

const refSources = [
  { date:'12/13', kind:'캐러셀', name:'ai.trend.kr', url:'https://www.instagram.com/p/Dg3uCoSiEKw/', note:'클로드 디자인 플러그인 5개. 하단 흰 굵은 2줄 표지, 장마다 번호·제목·3줄.', react:'좋아요 268 · 댓글 384' },
  { date:'12/13', kind:'캐러셀', name:'yeonsidesign', url:'https://www.instagram.com/p/Dg33atzoyNV/', note:'모션그래픽 키워드 6종. 3D 캐릭터 + 밈 질문 표지, 캡션 "(저장)".', react:'좋아요 223 · 댓글 87' },
  { date:'12/13', kind:'캐러셀', name:'prompt_what', url:'https://www.instagram.com/p/Dg4R7AoEVGA/', note:'AI 뉴스. 기사 내용을 그린 표지, 베이지 격자 본문, 키워드 빨강.', react:'20분 만에 좋아요 82' },
  { date:'12/14', kind:'캐러셀', name:'31brand', url:'https://www.instagram.com/p/Dg5HrTMk85E/', note:'클로드 스킬 10개, 12장. 상승 그래프 표지, 장마다 같은 틀. 배지 숫자는 미확인.', react:'7시간 좋아요 51 · 댓글 19' },
  { date:'12/13', kind:'릴스', name:'mobum_ai', url:'https://www.instagram.com/reel/Dg2sdkeg18w/', note:'광고 관리자 없이 메타 광고. 상단 검정 띠 제목 + 민트 하이라이트.', react:'좋아요 6' },
  { date:'12/13', kind:'릴스', name:'filatov.design', url:'https://www.instagram.com/reel/Dfcn5gdN5a-/', note:'AI로 쇼핑몰 만들기 시연. 첫 장면 화면 실사 + 한 줄 공식, 자막·내레이션 없음.', react:'좋아요 8.7K · 댓글 3.7K' },
  { date:'12/13', kind:'릴스', name:'thehosooyoo', url:'https://www.instagram.com/reel/DgsZBaNhHWX/', note:'웹 효과 번호 목록. 얼굴 위에 화면을 크게 겹치고 항목당 약 3초.', react:'좋아요 531 · 댓글 726' },
  { date:'12/13', kind:'릴스', name:'yanggang_ing', url:'https://www.instagram.com/reel/DgrLozMTBM8/', note:'링크드인 팁. 일상 영상 위 한·영 자막, 키워드 없는 "좋아요+댓글" 요청.', react:'좋아요 1.1K · 댓글 4.5K' },
  { date:'12/13', kind:'릴스', name:'taoagou', url:'https://www.instagram.com/reel/DNras-5XqSP/', note:'말 없이 통하는 참여형 영상. 1년 넘게 댓글이 이어짐.', react:'좋아요 1.6M · 댓글 6.8K' },
  { date:'12/13', kind:'릴스', name:'ppt_hunter', url:'https://www.instagram.com/reel/Dg4cIaGibh6/', note:'포트폴리오 탈락 이유. 단계 탭, 핵심어만 형광 초록, 전후 비교.', react:'3시간 좋아요 12' },
  { date:'12/12', kind:'릴스', name:'mirae_code', url:'', note:'해외 이슈 영상. 카테고리 태그 + 두 줄 대비 제목 + 원본 장면·출처.', react:'9시간 좋아요 739 · 댓글 118' },
  { date:'12/13', kind:'X 게시물', name:'AI 모델 6개 자동매매 시트', url:'', note:'"유출"처럼 꾸민 본인 글 홍보. 수익 근거 없음. 시트형 이미지는 저장이 좋아요보다 많았다.', react:'조회 11.7K · 좋아요 90 · 저장 159' },
  { date:'12/16', kind:'글', name:'웹사이트 AI 티 줄이는 클로드 스킬 9개', url:'https://aitrend-library.pages.dev/g/claude-website-skills-9/', note:'만들기·다듬기, 움직임, 시선 세 묶음으로 스킬 소개. npx 설치, Node.js 22.20 이상.', react:'' },
  { date:'12/12', kind:'목록', name:'AI 100 (매출 공개 AI 사업 100개)', url:'', note:'금액은 순이익이 아닌 매출·주문·펀딩액, 해외는 환율 어림값. 직접 확인된 건 일부.', react:'' }
];

function renderRefNotes() {
  const el = document.getElementById('page-refnotes');
  if (!el) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
  const principle = p => `<div class="panel" style="margin-top:18px">
      <div class="panel-head"><span class="ico">${p.ico}</span><div><div class="panel-title">${esc(p.title)}</div></div></div>
      <ul style="margin:6px 0 0 1.1em;line-height:1.7">${p.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>`;
  const card = s => {
    const top = `<div class="src-top"><span class="src-name">${esc(s.name)}</span><span class="src-en">${esc(s.date + ' · ' + s.kind)}</span>${s.url ? '<span class="src-go" aria-hidden="true">↗</span>' : ''}</div>`;
    const body = `<div class="src-desc">${esc(s.note)}${s.react ? `<br><span style="color:var(--text-muted)">${esc(s.react)}</span>` : ''}</div>`;
    return s.url
      ? `<a class="src-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${top}${body}</a>`
      : `<div class="src-card">${top}${body}</div>`;
  };
  el.innerHTML = `
    <div class="tool-wrap">
      <div class="tool-hero">
        <div class="eyebrow">🗂️ 레퍼런스 노트</div>
        <h1>잘 된 게시물에서 뽑은 콘텐츠 원칙</h1>
        <p>카드뉴스·릴스·뉴스레터를 만들 때 참고하려고 눈여겨본 SNS 게시물과 글 ${refSources.length}건을 정리했습니다. 원문은 옮기지 않고 <b>요약과 원 링크</b>만 둡니다.</p>
      </div>
      <div class="callout info"><span class="c-ico">💡</span><div>반응 수치는 2026년 12월, 로그인 없이 본 시점의 값입니다. 게시 직후 값이 섞여 있어 게시물끼리 비교하는 용도로는 맞지 않습니다.</div></div>
      ${refPrinciples.map(principle).join('')}
      <div class="panel" style="margin-top:18px">
        <div class="panel-head"><span class="ico">📎</span><div><div class="panel-title">원 자료</div><div class="panel-sub">링크가 없는 항목은 원 주소를 따로 남기지 않은 자료입니다</div></div></div>
        <div class="src-grid">${refSources.map(card).join('')}</div>
      </div>
      <div class="callout warn" style="margin-top:16px"><span class="c-ico">⚠️</span><div>외부 링크입니다. 게시물이 지워지거나 비공개로 바뀔 수 있습니다.</div></div>
      <div class="btn-row"><button class="btn btn-ghost btn-sm" onclick="showPage('sources')">📰 인사이트 소스</button><button class="btn btn-ghost btn-sm" onclick="showPage('specs')">📐 소재 규격표</button></div>
    </div>`;
}
window.renderRefNotes = renderRefNotes;
