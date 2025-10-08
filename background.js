// === 환경 설정 ===
// 웹훅 URL을 여기서 변경하세요
const WEBHOOK_URL = "https://hook.us2.make.com/9h6ryj8twvbcwscqjnetenjw2xl7ik1u";

// 유튜브 URL 판별 유틸
function isYouTubeUrl(url) {
  try {
    const u = new URL(url);
    return (
      u.hostname.includes('youtube.com') ||
      u.hostname === 'youtu.be'
    );
  } catch {
    return false;
  }
}

// data URL로 요약 전용 미니창 생성
async function openSummaryWindow({ title, url, summary }) {
  const html = `
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>요약 결과</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 16px; }
  h2 { margin: 0 0 8px 0; font-size: 18px; }
  .url { color:#1a73e8; word-break: break-all; margin-bottom: 12px; }
  .box { white-space: pre-wrap; line-height: 1.5; border: 1px solid #eee; border-radius: 8px; padding: 12px; background:#fafafa; max-height: 70vh; overflow:auto; }
  .row { display:flex; gap:8px; margin-top:12px;}
  button { padding:8px 12px; border:0; border-radius:8px; cursor:pointer; }
</style>
</head>
<body>
  <h2>요약 결과</h2>
  <div class="url">${title ? `🎬 ${title}<br>` : ''}🔗 <a href="${url}" target="_blank">${url}</a></div>
  <div class="box" id="summary">${summary ? summary : '요약이 비어 있습니다.'}</div>
  <div class="row">
    <button id="copy">복사</button>
    <button id="close">닫기</button>
  </div>
<script>
  document.getElementById('copy').onclick = async () => {
    const text = document.getElementById('summary').textContent;
    try { await navigator.clipboard.writeText(text); alert('복사 완료'); } catch(e) { alert('복사 실패: ' + e); }
  };
  document.getElementById('close').onclick = () => window.close();
</script>
</body>
</html>`;
  const dataUrl = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
  await chrome.windows.create({
    url: dataUrl,
    type: 'popup',
    width: 520,
    height: 680
  });
}

// 현재 활성 탭의 URL/타이틀 조회
async function getActiveTabInfo() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return { url: tab?.url || '', title: tab?.title || '' };
}

// 요약 내용 포맷팅
function formatSummary(data, title, url) {
  let result = '';
  
  // 1. 제목
  if (data.title) {
    result += `📺 제목\n${data.title}\n\n`;
  } else if (title) {
    result += `📺 제목\n${title}\n\n`;
  }
  
  // 2. 영상 요약 전체 내용
  if (data.summary) {
    result += `📝 영상 요약\n${data.summary}\n\n`;
  }
  
  // 3. 영상 링크
  if (data.url) {
    result += `🔗 영상 링크\n${data.url}`;
  } else if (url) {
    result += `🔗 영상 링크\n${url}`;
  }
  
  return result || '요약 내용이 없습니다.';
}


// 디버깅: 서비스 워커 로드 확인
console.log('🎬 YouTube 요약기 background.js 로드됨');

// 서비스 워커 활성화 확인
chrome.runtime.onStartup.addListener(() => {
  console.log('🚀 확장 프로그램 시작됨');
});

chrome.runtime.onInstalled.addListener(() => {
  console.log('📦 확장 프로그램 설치됨');
});

// 메시지 엔트리
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  console.log('📥 background.js 메시지 수신:', msg);
  
  if (msg?.type === 'PAGE_INFO') {
    // content script로부터 페이지 정보 수신
    console.log('📄 페이지 정보 수신:', msg.url, msg.title);
    sendResponse({ ok: true });
    return;
  }
  
  if (msg?.type === 'SUMMARIZE_ACTIVE_YOUTUBE') {
    console.log('✅ 요약 요청 처리 시작');
    (async () => {
      const { url, title } = await getActiveTabInfo();
      if (!isYouTubeUrl(url)) {
        throw new Error('현재 탭이 유튜브 페이지가 아닙니다.');
      }

      // 웹훅 호출
      console.log('🌐 웹훅 호출 중:', WEBHOOK_URL);
      
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`웹훅 오류(${res.status}): ${text || res.statusText}`);
      }

      // 응답 처리
      const responseText = await res.text();
      console.log('웹훅 응답:', responseText);
      
      let summary = '';
      
      // JSON 파싱 시도
      try {
        const data = JSON.parse(responseText);
        summary = formatSummary(data, title, url);
      } catch {
        // JSON이 아니면 텍스트 그대로 사용
        summary = formatSummary({ summary: responseText }, title, url);
      }

      await openSummaryWindow({ title, url, summary });
      sendResponse({ ok: true });
    })().catch(err => {
      console.error(err);
      sendResponse({ ok: false, error: err?.message || String(err) });
    });

    // 비동기 응답
    return true;
  }
});

