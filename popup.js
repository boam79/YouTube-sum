// YouTube 요약기 popup 스크립트
const btn = document.getElementById('summarize');
const statusEl = document.getElementById('status');

// 디버깅: 페이지 로드 확인
console.log('🎬 YouTube 요약기 popup 로드됨');
statusEl.textContent = 'YouTube 요약기 준비 완료';

btn.addEventListener('click', async () => {
  console.log('🔘 요약하기 버튼 클릭됨');
  btn.disabled = true;
  statusEl.textContent = '요약을 요청하는 중...';
  
  try {
    console.log('📤 background.js에 메시지 전송 중...');
    const response = await chrome.runtime.sendMessage({ type: 'SUMMARIZE_ACTIVE_YOUTUBE' });
    console.log('📥 background.js 응답:', response);
    
    if (response && response.ok) {
      statusEl.textContent = '요약 창을 열었습니다.';
    } else if (response && response.error) {
      throw new Error(response.error);
    } else {
      statusEl.textContent = '요약 창을 열었습니다.';
    }
  } catch (e) {
    console.error('❌ 오류 발생:', e);
    statusEl.textContent = '요약 요청 실패: ' + (e?.message || e);
  } finally {
    btn.disabled = false;
  }
});

// 디버깅: chrome.runtime 사용 가능 여부 확인
if (typeof chrome === 'undefined') {
  console.error('❌ chrome API를 사용할 수 없습니다');
  statusEl.textContent = '오류: chrome API 없음';
} else if (typeof chrome.runtime === 'undefined') {
  console.error('❌ chrome.runtime을 사용할 수 없습니다');
  statusEl.textContent = '오류: chrome.runtime 없음';
} else {
  console.log('✅ chrome API 사용 가능');
  console.log('✅ chrome.runtime 사용 가능');
  
  // 확장 프로그램 ID 확인
  if (chrome.runtime.id) {
    console.log('🆔 확장 프로그램 ID:', chrome.runtime.id);
  }
}
