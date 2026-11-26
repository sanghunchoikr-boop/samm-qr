# SAMM QR 스테이션 (PWA)

SAMM Apodaca 공장의 QR 기반 Lot 추적 시스템용 라벨 생성·스캔 웹앱입니다.
PC에서는 라벨을 발행·인쇄하고, 휴대폰(Android·iPhone)에서는 실시간 카메라로 스캔합니다.

## 파일 구성
| 파일 | 역할 |
|---|---|
| index.html | 앱 본체 (생성·인식·인쇄·기록) |
| manifest.webmanifest, icon-*.png | 홈 화면 설치용 설정과 아이콘 |
| sw.js | 오프라인 캐시 (앱을 수정하면 `VER` 숫자를 올릴 것) |

라이브러리(CDN, 버전 고정): qrcode-generator 1.4.4 (MIT), jsQR 1.4.0 (Apache-2.0). 처음 한 번 열면 단말에 저장되어 오프라인에서도 동작합니다.

## GitHub Pages 배포 (최초 1회, 약 5분)
1. github.com 로그인 → 우측 상단 **+** → **New repository**
   - Repository name: `samm-qr` / **Public** 선택 (무료 계정에서 Pages를 쓰려면 Public이어야 함) → Create
2. 생성된 저장소 화면에서 **uploading an existing file** 클릭
   → 파일 전부 끌어다 놓기 → **Commit changes**
3. 저장소 **Settings → Pages**
   - Source: **Deploy from a branch** / Branch: **main**, 폴더 **/(root)** → Save
4. 1~2분 뒤 표시되는 주소로 접속: `https://<계정명>.github.io/samm-qr/`

> 저장소가 Public이므로 앱 코드는 외부에서도 볼 수 있습니다.
> 스캔 기록은 각 단말 안에만 저장되고 GitHub로 올라가지 않습니다.

## 단말 설치
- **Android (Chrome):** 주소 접속 → 메뉴(⋮) → **홈 화면에 추가 / 앱 설치**
- **iPhone (Safari):** 주소 접속 → 공유 버튼 → **홈 화면에 추가** (iOS 16.4 이상 권장)
- **PC (Chrome/Edge):** 주소창 오른쪽 **설치** 아이콘 → 바탕화면 앱으로 실행
- 처음 카메라를 켤 때 나오는 권한 요청에서 **허용**을 누를 것

## 라벨 인쇄 (PC)
1. ① 생성 탭에서 구분·ID·품번·수량을 입력하고 연속 발행 수량을 지정 → **QR 생성**
2. 인쇄 용지 선택: 100×50mm / 100×150mm 라벨, A4(12장/페이지), Letter(10장/페이지)
3. **인쇄** → 인쇄 창에서 용지 크기를 같게, 여백 **없음**, 배율 **100%**로 설정
   - Zebra 등 라벨 프린터는 드라이버의 용지 크기를 라벨 크기와 맞출 것

## 업데이트
수정한 파일을 저장소에 다시 업로드하고 `sw.js`의 `VER`를 올리면
각 단말에서 앱을 다음에 열 때 새 버전이 반영됩니다.
