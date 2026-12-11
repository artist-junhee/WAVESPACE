# WAVESPACE

전 세계 라디오 DXing 및 무선통신 경로 분석을 지원하는 전문 지도 기반 방송국 탐색 플랫폼입니다.

## 주요 기능

- **대화형 다중 지도 엔진 (Leaflet)**: 기본/해외/서울시/브이월드/통합/사용자 지정 TMS·XYZ 레이어 지원, 타일 오류 감지 및 자동 복구
- **내장 방송국 데이터베이스 (161개 송신소 보존)**:
  - 대한민국 주요 송신소·중계소 (42)
  - 대한민국 소출력 공동체라디오·특수 중계소 (38)
  - 일본 주요 송신소 (65)
  - 국내·해외 단파(SW) 송신소 (16)
  - 개인 방송국 DB & 즐겨찾기
- **전문 DXing 측지 분석**: 대권(Great-Circle) 곡선 경로, 단경로/장경로(Short/Long Path), 정방위각/역방위각, 16방위, QTH Maidenhead 그리드, 대권 중간지점, 수신지 방위각 방사선, KM/MI/NM 단위 전환
- **DX 수신 기록부 (Logbook)**: 수신 일시, 주파수, 대역/모드, SINPO 코드, 수신 상태, 메모 기록 및 CSV 내보내기
- **데이터 안정성 및 내보내기**: 스키마 버전 관리, 손상 복구, JSON 전체 백업/복원, HiDPI PNG 지도 캡처, GeoJSON 내보내기
- **18개 언어 다국어 지원** 및 데스크톱·태블릿·모바일 반응형 UI

## 시작하기

```bash
npm install
npm run dev
```

### 프로덕션 빌드 및 타입 검사

```bash
npm run lint
npm run build
```

## 환경변수 설정 (보안 안내)

`.env.example`을 `.env.local`로 복사해 필요한 외부 지도 API 키를 설정하세요.

```env
VITE_VWORLD_API_KEY="YOUR_VWORLD_API_KEY"
VITE_STADIA_API_KEY="YOUR_STADIA_API_KEY"
```

> 주의: Vite 클라이언트 번들에 포함되는 `VITE_*` 키는 브라우저 네트워크 요청에 노출될 수 있습니다. 운영 환경에서는 반드시 제공자 콘솔에서 허용 도메인(HTTP Referer) 제한과 일일 호출량 제한을 설정하세요.
