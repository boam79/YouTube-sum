# YouTube 요약기 Chrome Extension

유튜브 영상의 URL을 웹훅으로 전송하여 AI 요약을 받아 별도 창에 표시하는 크롬 확장 프로그램입니다.

## ✨ 주요 기능

- 🎬 유튜브 영상 페이지에서 원클릭으로 요약 요청
- 🌐 웹훅을 통한 실시간 AI 요약 처리
- 📋 깔끔한 UI로 요약 결과 표시
- 📋 복사 기능으로 요약 내용 클립보드 저장

## 🚀 설치 및 사용법

### 1. 설치

1. 이 저장소를 클론하거나 다운로드
2. Chrome 브라우저에서 `chrome://extensions/` 접속
3. 우측 상단의 **"개발자 모드"** 활성화
4. **"압축해제된 확장 프로그램을 로드합니다"** 클릭
5. 프로젝트 폴더 선택

### 2. 사용법

1. 유튜브 영상 페이지로 이동
2. Chrome 우측 상단의 확장 프로그램 아이콘 클릭
3. "YouTube 요약기" 팝업에서 **"요약하기"** 버튼 클릭
4. 새 창에서 요약 결과 확인
5. "복사" 버튼으로 요약 내용 복사

## 📁 프로젝트 구조

```text
youtube-summarizer-extension/
├── manifest.json          # 확장 프로그램 설정
├── popup.html            # 팝업 UI
├── popup.js              # 팝업 스크립트
├── background.js         # 백그라운드 서비스 워커
├── content.js            # 콘텐츠 스크립트
├── icon.png              # 확장 프로그램 아이콘
├── generate-icon.html    # 아이콘 생성기 (선택사항)
└── README.md             # 프로젝트 문서
```

## 🔧 웹훅 설정

### 요청 형식

확장 프로그램이 웹훅으로 전송하는 데이터:

```json
{
  "url": "https://www.youtube.com/watch?v=..."
}
```

### 응답 형식

웹훅에서 반환해야 하는 데이터 (권장):

```json
{
  "title": "영상 제목",
  "summary": "영상 요약 전체 내용...",
  "url": "https://www.youtube.com/watch?v=..."
}
```

### 표시 결과

```text
📺 제목
영상 제목

📝 영상 요약
영상 요약 전체 내용...

🔗 영상 링크
https://www.youtube.com/watch?v=...
```

## 🛠️ 웹훅 URL 설정

`background.js` 파일에서 웹훅 URL을 변경할 수 있습니다:

```javascript
const WEBHOOK_URL = "https://your-webhook-url.com/api/summarize";
```

그리고 `manifest.json`에서 해당 도메인 권한을 추가하세요:

```json
"host_permissions": [
  "https://*.youtube.com/*",
  "https://youtu.be/*",
  "https://your-webhook-url.com/*"
]
```

## 🔧 기술 스택

- **Manifest V3** - 최신 Chrome Extension API
- **Service Worker** - 백그라운드 처리
- **Content Scripts** - 유튜브 페이지 상호작용
- **Chrome APIs** - 탭 관리 및 팝업 창 생성

## 📋 지원하는 응답 형식

### 1. 완전한 JSON (권장)

```json
{
  "title": "영상 제목",
  "summary": "영상 요약 전체 내용...",
  "url": "https://www.youtube.com/watch?v=..."
}
```

### 2. 간단한 JSON

```json
{
  "summary": "요약 내용"
}
```

### 3. 단순 텍스트

```text
요약 내용
```

## 🐛 문제 해결

### "현재 탭이 유튜브 페이지가 아닙니다" 에러

- 유튜브 영상 페이지(`youtube.com/watch?v=...`)에서 실행하세요

### 웹훅 오류

- 웹훅 서버가 정상 작동 중인지 확인
- 브라우저 개발자 도구(F12) → Console 탭에서 에러 로그 확인
- CORS 설정이 올바른지 확인

### 아이콘이 표시되지 않음

- `icon.png` 파일이 프로젝트 루트에 있는지 확인
- 128x128 픽셀 PNG 형식인지 확인

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

문제가 발생하거나 개선 사항이 있으시면 이슈를 생성해주세요.
