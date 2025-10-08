// 유튜브 페이지에서 실행되는 콘텐츠 스크립트
console.log('🎬 YouTube 요약기 content.js 로드됨');

// 페이지 로드 완료 후 실행
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  console.log('📺 YouTube 페이지에서 content script 초기화');
  
  // 현재 페이지가 유튜브 영상 페이지인지 확인
  const isVideoPage = window.location.href.includes('/watch?v=');
  
  if (isVideoPage) {
    console.log('✅ 유튜브 영상 페이지 감지됨');
    
    // 영상 제목 가져오기
    const titleElement = document.querySelector('h1.title.style-scope.ytd-video-primary-info-renderer');
    const title = titleElement ? titleElement.textContent.trim() : '';
    
    console.log('📝 영상 제목:', title);
    
    // 백그라운드 스크립트에 페이지 정보 전달
    chrome.runtime.sendMessage({
      type: 'PAGE_INFO',
      url: window.location.href,
      title: title
    });
  }
}

