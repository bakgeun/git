# 디지털헬스케어센터 웹사이트

## 프로젝트 소개

디지털헬스케어센터 웹사이트는 운동과학 기반 전문직업인력 양성을 위한 교육 및 자격 인증 관리 플랫폼입니다. 기관 소개, 자격증 정보 제공, 온라인 강의, 자격증 신청 및 결제 기능, 수험자 일정 및 시험 결과 관리 등 디지털헬스케어센터의 활동을 종합적으로 지원합니다.

### 주요 기능

- **기관 소개**: 센터 소개, 비전 및 전략, 조직도, 강사 소개
- **자문위원**: 총재 1명, 자문위원 150명 (분야별 필터, 이름/소속 검색, 페이지네이션)
- **학술·연구**: 국내·국제 학회 및 연구소 소개, 홈페이지 바로가기 링크
- **자격증 소개**: 운동건강관리사, 운동재활전문가, 필라테스 전문가, 레크리에이션지도자 자격증 정보
- **교육 과정**: 교육 과정 안내, 신청, 결제 (통합)
- **게시판**: 공지사항, 칼럼, 강의자료, 동영상 강의
- **인증 시스템**: 회원가입, 로그인, 계정 관리
- **마이페이지**: 개인정보 관리, 수강 내역, 자격증 관리 (발급/갱신 통합), 결제 내역
- **관리자 기능**: 회원 관리, 교육 관리, 자격증 관리, 게시판 관리, 결제 관리, 공지 이메일 발송

## 기술 스택

- **프론트엔드**: HTML, CSS, JavaScript
- **백엔드**: Firebase (Authentication, Firestore, Storage, Hosting, Functions v1)
- **UI 프레임워크**: Tailwind CSS
- **결제**: 토스페이먼츠 v2 SDK
- **외부 라이브러리**:
  - Firebase SDK v9 compat (CDN)
  - Daum 우편번호 API
  - PDF 생성 라이브러리 (자격증 발급용)
  - Quill.js 1.3.7 (CDN) — 관리자 이메일 발송 리치 텍스트 편집기

## 디렉토리 구조

```
digital-healthcare-center/
├── public/                   # ★ 웹에 공개되는 파일만 (firebase.json hosting.public)
│   ├── index.html                # 메인 페이지
│   ├── robots.txt                # 검색엔진 수집 규칙 (관리자·마이페이지·결제·인증·API 제외)
│   ├── sitemap.xml               # 사이트맵 (공개 페이지 17개, 네이버 서치어드바이저 제출)
│   ├── naverd316ca447fa7365156c00981541603b5.html  # 네이버 사이트 소유확인 파일 (삭제 금지)
│   ├── pages/                    # 서브 페이지들
│   │   ├── about.html           # 기관 소개 페이지 ✓
│   │   ├── privacy.html         # 개인정보처리방침 ✓ (전체 페이지 푸터에 링크)
│   │   ├── advisor.html         # 자문위원 페이지 ✓ (총재 1명 + 자문위원 150명, 검색/필터/페이지네이션)
│   │   │
│   │   ├── research/             # 학술·연구 관련 페이지들
│   │   │   ├── domestic.html    # 국내 학술·연구 (학회 2개 + 연구소 2개) ✓
│   │   │   └── international.html # 국제 학술·연구 (학회 1개 + 연구소 1개) ✓
│   │   │
│   │   ├── certificate/          # 자격증 관련 페이지들
│   │   │   ├── health-exercise.html  # 운동건강관리사 ✓
│   │   │   ├── rehabilitation.html   # 운동재활전문가 ✓
│   │   │   ├── pilates.html          # 필라테스 전문가 ✓
│   │   │   └── recreation.html       # 레크리에이션지도자 ✓
│   │   │
│   │   ├── education/            # 교육 과정 관련 페이지들
│   │   │   ├── course-application.html # 교육 신청 + 결제 통합 ✓
│   │   │   ├── cert-application.html # 자격증 신청 ✓
│   │   │   └── instructors.html  # 강사 소개 ✓
│   │   │
│   │   ├── board/                # 게시판 관련 페이지들
│   │   │   ├── notice/           # 공지사항
│   │   │   ├── column/           # 칼럼
│   │   │   ├── materials/        # 강의자료
│   │   │   └── videos/           # 동영상 강의
│   │   │
│   │   ├── auth/                 # 인증 관련 페이지들
│   │   │   ├── login.html        # 로그인 ✓
│   │   │   ├── signup.html       # 회원가입 ✓
│   │   │   └── find-account.html # 계정찾기 ✓
│   │   │
│   │   ├── mypage/               # 마이페이지 관련 페이지들
│   │   │   ├── personal-info.html  # 개인정보 관리 ✓
│   │   │   ├── course-history.html # 수강 내역 ✓
│   │   │   ├── cert-management.html # 자격증 관리 (발급+갱신 통합) ✓✨
│   │   │   └── payment-history.html # 결제 내역 ✓
│   │   │
│   │   ├── payment/
│   │   │   ├── fail.html        # 결제 실패 — 실패 사유를 payment_failures에 기록
│   │   │   └── success.html
│   │   │
│   │   └── admin/                # 관리자 페이지들
│   │       ├── dashboard.html    # 대시보드 ✓
│   │       ├── user-management.html # 회원 관리 ✓
│   │       ├── course-management.html # 교육 관리 ✓
│   │       ├── cert-management.html # 자격증 관리 ✓
│   │       ├── board-management.html # 게시판 관리 ✓
│   │       └── payment-management.html # 결제 관리 ✓
│   │
│   ├── assets/
│   │   ├── css/                  # CSS 파일들
│   │   └── js/
│   │       ├── config/
│   │       │   └── firebase-config.js
│   │       ├── services/
│   │       │   ├── auth-service.js
│   │       │   ├── db-service.js
│   │       │   ├── storage-service.js
│   │       │   ├── api-service.js
│   │       │   ├── payment-service.js
│   │       │   └── local-auth-override.js
│   │       ├── utils/
│   │       │   ├── script-loader.js  # 전역 에러 핸들러 포함
│   │       │   ├── admin-auth.js
│   │       │   └── ...
│   │       ├── components/
│   │       └── pages/
│   │
│   ├── 404.html
│   └── manifest.json
│
├── functions/
│   └── index.js              # Cloud Functions (결제, 헬스체크, 자동 백업)
│
├── firebase.json             # 아래 파일들은 public/ 밖에 있으므로 웹에 배포되지 않음
├── firestore.rules
├── firestore.indexes.json
├── storage.rules
├── cors.json
├── package.json
└── README.md 등 내부 문서
```

> **주의:** 웹에서 접근해야 하는 파일만 `public/`에 두세요. 내부 문서·설정·규칙 파일을 `public/`에 넣으면 누구나 열람할 수 있게 됩니다.

## 관리자 계정 설정

관리자 권한은 Firestore `users` 컬렉션의 `userType` 필드로 관리합니다. 소스 코드에 관리자 이메일을 하드코딩하지 않습니다.

### 관리자 계정 등록 방법

1. Firebase Console → Authentication에서 계정 생성
2. Firebase Console → Firestore → `users` 컬렉션에서 해당 UID 문서의 `userType` 필드를 `'admin'`으로 설정

```js
// Firestore users/{uid} 문서 구조
{
  email: "admin@example.com",
  userType: "admin",   // "student" | "admin"
  status: "active",
  ...
}
```

### 관리자 기능

- **대시보드**: 시스템 전반적인 통계 및 현황
- **회원 관리**: 사용자 계정 관리 및 권한 설정
- **교육 관리**: 교육 과정 생성, 수정, 삭제
- **자격증 관리**: 자격증 발급, 갱신, 관리
- **게시판 관리**: 공지사항, 칼럼, 강의자료, 동영상 관리
- **결제 관리**: 결제 내역 조회, 환불 처리

## 로컬 개발 및 배포

### 개발 환경 설정

```bash
# 저장소 클론
git clone https://github.com/labcome/digital-healthcare-center.git
cd digital-healthcare-center

# Firebase CLI 설치
npm install -g firebase-tools
firebase login

# 로컬 에뮬레이터 실행 (Functions 테스트 시)
cd functions && npm install
firebase emulators:start --only functions

# 사이트 화면 확인 (public/ 폴더를 http://127.0.0.1:5000 으로 서비스)
firebase emulators:start --only hosting
```

> 웹사이트 파일은 모두 `public/` 폴더에 있습니다. 다른 정적 서버(Live Server 등)를 쓸 때도 `public/`을 루트로 지정하세요.

### 스크립트 로딩 방식

모든 페이지는 `script-loader.js`를 가장 먼저 로드합니다.

```html
<!-- head 태그 안 -->
<script src="../../assets/js/utils/script-loader.js"></script>

<!-- 페이지 하단 -->
<script id="firebase-sdk-template" type="text/template">
    <script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"><\/script>
    <script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js"><\/script>
    <script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"><\/script>
    <script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-storage-compat.js"><\/script>
    <script src="{basePath}assets/js/config/firebase-config.js"><\/script>
    <script src="{basePath}assets/js/services/auth-service.js"><\/script>
    <script src="{basePath}assets/js/services/db-service.js"><\/script>
    <script src="{basePath}assets/js/services/storage-service.js"><\/script>
</script>
```

### 배포

```bash
# 전체 배포 (Hosting + Functions + Rules)
firebase deploy

# Functions만 배포
firebase deploy --only functions

# Hosting만 배포
firebase deploy --only hosting
```

#### 보안 규칙 테스트 (규칙 배포 전 필수)

`firestore.rules` / `storage.rules`를 수정했다면 배포 전에 실행합니다. Firebase Rules 테스트 API로 가상 요청(일반 회원·관리자·공격자)의 허용/거부를 확인하며, 운영 데이터는 읽거나 쓰지 않고 Java·에뮬레이터도 필요 없습니다 (`firebase login` 상태 필요).

```bash
node scripts/rules-test.js   # 실패가 하나라도 있으면 종료 코드 1
```

규칙을 바꾸면 해당 동작의 허용(ALLOW)·거부(DENY) 케이스를 스크립트의 `F`(Firestore)·`S`(Storage) 배열에 함께 추가하세요.

### Hosting 롤백

Firebase Hosting은 배포 버전 이력을 보관합니다.

```bash
# 배포 이력 확인
firebase hosting:releases:list

# 롤백: Firebase Console → Hosting → 이전 버전 → [Rollback] 클릭
```

### Cloud Functions 롤백

Functions에는 자동 롤백 기능이 없습니다. git으로 이전 커밋을 체크아웃 후 재배포합니다.

```bash
git checkout <이전-커밋-해시> -- functions/index.js
firebase deploy --only functions
git checkout HEAD -- functions/index.js
```

## Cloud Functions

`functions/index.js`에 다음 함수들이 정의되어 있습니다.

| 함수 | 경로 | 설명 |
|---|---|---|
| `confirmPayment` | `POST /api/confirmPayment` | 토스페이먼츠 결제 승인 (멱등성 검사 포함) |
| `cancelPayment` | `POST /api/cancelPayment` | 결제 취소 (관리자 전용) |
| `deleteAuthUser` | `POST /api/deleteAuthUser` | Firebase Auth 계정 삭제 (관리자 전용) |
| `sendAdminEmail` | `POST /api/sendAdminEmail` | 관리자 공지 이메일 발송 (관리자 전용) |
| `tossWebhook` | `POST /api/tossWebhook` | 토스 웹훅 수신 및 역검증 |
| `healthCheck` | `GET /api/health` | 서비스 상태 확인 |
| `scheduledBackup` | 매일 03:00 KST | Firestore 자동 백업 |

### 환경 변수 설정

```bash
# 토스페이먼츠 시크릿 키 등록 (배포 전 필수)
firebase functions:secrets:set TOSS_SECRET_KEY
# 입력 프롬프트에 live_sk_... 값 입력
```

로컬 테스트 시 `functions/.env` 파일 생성:

```
TOSS_SECRET_KEY=test_sk_...
GMAIL_USER=발신자@gmail.com
GMAIL_APP_PASSWORD=Gmail_앱_비밀번호_16자리
```

> **Gmail 앱 비밀번호 발급**: Google 계정 → 보안 → 2단계 인증 활성화 → 앱 비밀번호 생성

### 감사 로그

결제 관련 모든 이벤트는 Firestore `_payment_logs` 컬렉션에 자동 기록됩니다.

| action | 발생 시점 |
|---|---|
| `confirm_success` | 결제 승인 성공 |
| `confirm_failed` | 결제 승인 실패 (Toss 오류) |
| `confirm_error` | 결제 승인 중 서버 오류 |
| `cancel_success` | 결제 취소 성공 |
| `cancel_failed` | 결제 취소 실패 |
| `webhook_processed` | 웹훅 처리 완료 |

## 관리자 이메일 발송 기능

관리자 페이지에서 회원에게 공지 이메일을 발송하는 기능입니다.  
기존 Gmail + Nodemailer 인프라(`sendPaymentConfirmEmail`)를 재사용하여 추가 비용 없이 구현합니다.

### 발송 모드

| 모드 | 진입 방법 | 대상 |
|---|---|---|
| **개인 메일** | 테이블 행 "메일" 버튼 클릭 | 해당 회원 1명 |
| **선택 메일** | 체크박스로 복수 선택 후 액션 바 "선택 메일 발송" | 선택된 회원들 |
| **단체 메일** | 필터 영역 "단체 메일 발송" 버튼 클릭 | 현재 필터 결과 전원 |

### 메일 작성 기능

- **리치 텍스트 편집기**: Quill.js 1.3.7 (Snow 테마) — 볼드·이탤릭·밑줄·목록·링크 등 서식 지원
- **파일 첨부**: 파일당 5 MB, 전체 10 MB 제한 / Base64 인코딩으로 Cloud Function 전송
- **CC / BCC**: 토글 버튼으로 표시, 쉼표 구분 복수 주소 입력 가능
- **발송 미리보기**: "미리보기" 버튼 → `<iframe srcdoc>` 로 클라이언트 사이드 렌더링

### 수신 대상 필터링

- Firestore `users/{uid}.emailOptOut: true` 설정된 회원은 단체·선택 발송에서 자동 제외
- 모달 상단에 수신자 수·수신 거부 제외 수 표시

### 체크박스 선택 기능 (선택 메일)

- 회원 목록 테이블에 체크박스 열 추가
- 헤더 체크박스로 현재 페이지 전체 선택 / 해제 (일부 선택 시 indeterminate 표시)
- 선택 내역은 페이지 이동 시에도 유지, 필터 변경 시 초기화
- 선택된 회원이 있으면 테이블 위 액션 바 표시 (선택 수 · 해제 · 발송 버튼)

### 발송 처리 (백엔드)

- 엔드포인트: `POST /api/sendAdminEmail`
- 관리자 Firebase ID 토큰 + Firestore `userType === 'admin'` 이중 검증
- 요청 바디: `{ subject, body, targets, cc?, bcc?, attachments? }`
- 수신자당 개별 발송 (각 메일에 수신자 이름 삽입)
- 한 번에 최대 500명 제한
- 발송 결과 `_email_logs` 컬렉션에 자동 기록 (`type: 'admin_notice'`)

### 이메일 HTML 템플릿

기존 결제 확인 이메일(`buildEmailHtml`)과 동일한 디자인 언어 적용.  
Quill 리치 텍스트 HTML을 본문에 그대로 삽입 (관리자 전용 기능으로 XSS 허용).  
푸터에 수신 거부 안내 문구 포함 (정보통신망법 준수).

### 관련 파일

| 파일 | 변경 내용 |
|---|---|
| `functions/index.js` | `sendAdminEmail` 함수, `buildAdminEmailHtml` 헬퍼 추가 |
| `firebase.json` | `/api/sendAdminEmail` 라우팅, CSP `style-src`·`font-src`·`frame-src` 갱신 |
| `pages/admin/user-management.html` | Quill CSS 로드, 체크박스 열, 선택 액션 바, 이메일 모달(CC/BCC·첨부·미리보기), 미리보기 모달 추가 |
| `assets/js/pages/admin/user-management.js` | 체크박스 선택 메서드, 3가지 발송 모드 메서드, Quill 초기화, 첨부 파일 처리, 미리보기 빌더 추가 |

---

## 운영 및 모니터링

### 헬스체크

`GET https://dhcenter.co.kr/api/health` 로 서비스 상태를 확인할 수 있습니다.

```json
{
  "status": "ok",
  "checks": {
    "firestore": "ok",
    "tossSecretKey": "configured"
  },
  "responseTimeMs": 142,
  "timestamp": "2026-05-11T18:00:00.000Z"
}
```

외부 업타임 모니터(UptimeRobot 무료 플랜 등)에서 이 URL을 5분 간격으로 호출하면 장애 발생 시 이메일/SMS 알림을 받을 수 있습니다.

### 배포 후 체크리스트

배포 직후 아래 항목을 순서대로 확인합니다.

```
□ 메인 페이지 로드 확인 (dhcenter.co.kr)
□ 로그인 → 내 정보 페이지 진입
□ 교육 과정 목록 로드 확인
□ GET /api/health → 200 OK, "status": "ok" 확인
□ Firebase Console → Functions → 에러 0건 확인
□ Firebase Console → Firestore → 최근 _health/ping 문서 갱신 확인
□ 내부 파일 비공개 확인: /README.md, /.git/config, /firebase.json → 404
```

### 클라이언트 에러 로그 확인

프로덕션에서 JS 런타임 에러와 미처리 Promise 오류는 `localStorage`에 자동 저장됩니다.  
문제가 의심될 때 DevTools 콘솔에서 다음 명령어로 확인합니다.

```js
window.getErrorLog()
// 최근 50건의 에러 배열 반환
// [ { type, detail, url, ts }, ... ]
```

### Cloud Logging 확인

Cloud Functions의 구조화된 로그는 Google Cloud Console에서 확인합니다.

1. [Google Cloud Console](https://console.cloud.google.com) → Logging → Log Explorer
2. 필터: `resource.type="cloud_function"` + `severity>=ERROR`
3. 또는 Firebase CLI로 빠른 확인:

```bash
firebase functions:log --only confirmPayment
```

### 결제 실패 원인 확인

"결제가 안 된다"는 문의가 오면 Firestore `payment_failures` 컬렉션을 확인합니다.

| `source` 값 | 기록 위치 | 주요 내용 |
|---|---|---|
| `fail_page` | `pages/payment/fail.html` | 카드 거절 등 토스 `failUrl`로 돌아온 실패 — 토스 오류 코드(`error.code`)·메시지·주문번호·userAgent |
| (없음) | `course-application.js` `handlePaymentFailure()` | 결제창 단계 오류 — 대부분 `USER_CANCEL`(사용자 취소) |

- `fail_page` 기록의 문서 ID는 `fail_{주문번호}`이므로 주문번호로 바로 조회할 수 있습니다.
- 로그인 사용자만 기록됩니다(보안 규칙상 `payment_failures` 생성은 인증 필요).
- 결제 승인 요청(`confirmPayment`) 로그가 없다면 카드사·토스 단계에서 거절된 것입니다. 상세 사유는 토스페이먼츠 상점관리자 → 결제내역(실패 건 포함)에서도 확인할 수 있습니다.

## Firestore 자동 백업

매일 오전 3시(KST) `scheduledBackup` 함수가 실행되어 주요 컬렉션을 Cloud Storage로 내보냅니다.

백업 대상 컬렉션: `users`, `payments`, `enrollments`, `certificates`, `applications`, `pending_applications`, `_payment_logs`

### 최초 설정 (1회만 실행)

Cloud Storage 버킷 생성과 서비스 계정 권한 부여가 필요합니다.  
`gcloud` CLI가 없으면 먼저 [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)를 설치하고 `gcloud auth login`을 실행합니다.

```bash
# 1. 백업용 버킷 생성 (서울 리전)
gcloud storage buckets create gs://digital-healthcare-cente-2204b-backups \
  --location=asia-northeast3

# 2. 서비스 계정에 Firestore 내보내기 권한 부여
gcloud projects add-iam-policy-binding digital-healthcare-cente-2204b \
  --member="serviceAccount:digital-healthcare-cente-2204b@appspot.gserviceaccount.com" \
  --role="roles/datastore.importExportAdmin"

# 3. 서비스 계정에 스토리지 쓰기 권한 부여
gcloud storage buckets add-iam-policy-binding gs://digital-healthcare-cente-2204b-backups \
  --member="serviceAccount:digital-healthcare-cente-2204b@appspot.gserviceaccount.com" \
  --role="roles/storage.admin"
```

### 배포

```bash
firebase deploy --only functions
```

Firebase Console → Functions 목록에 `scheduledBackup`이 표시되면 완료입니다.

### 즉시 테스트

배포 후 정상 동작 여부를 확인하려면:

1. [Firebase Console](https://console.firebase.google.com) → Functions → `scheduledBackup` → 상세 → **지금 실행**
2. [Cloud Storage Console](https://console.cloud.google.com/storage) → `digital-healthcare-cente-2204b-backups` 버킷에 날짜 폴더 생성 확인

### 백업 파일 구조

```
gs://digital-healthcare-cente-2204b-backups/
  └── 2026-05-11/
        └── all_namespaces/
              └── kinds/
                    ├── users/
                    ├── payments/
                    ├── enrollments/
                    └── ...
```

### 복구 방법

특정 날짜 백업으로 복구할 때는 아래 명령어를 사용합니다.  
`--collection-ids`를 지정하면 특정 컬렉션만 선택적으로 복구할 수 있습니다.

```bash
# 전체 복구 (기존 데이터 덮어씀 — 신중하게 사용)
gcloud firestore import gs://digital-healthcare-cente-2204b-backups/2026-05-11

# 특정 컬렉션만 복구
gcloud firestore import gs://digital-healthcare-cente-2204b-backups/2026-05-11 \
  --collection-ids=payments,enrollments
```

> **주의**: 복구는 기존 데이터를 덮어씁니다. 가능하면 별도 프로젝트에서 먼저 테스트하세요.

## 보안

### 적용된 보안 조치

- **관리자 권한**: 소스 코드의 하드코딩 이메일 제거 → Firestore `userType` 필드 기반으로 통일
- **콘솔 로그**: 프로덕션에서 `console.log` 비활성화, 개인정보(이메일·전화번호·주소·UID) 로깅 전면 제거
- **에러 메시지**: 사용자 노출 오류 메시지에서 내부 Firebase 오류 코드·스택 제거
- **결제 키**: `paymentKey`를 URL, 콘솔 로그에서 제거
- **원자적 쓰기**: `payments` + `enrollments` 동시 생성을 Firestore `batch()`로 처리
- **자격증 번호**: 카운터 증가 + 자격증 업데이트를 단일 `runTransaction()`으로 처리

### 프로덕션 디버깅

프로덕션 환경에서 콘솔 로그가 필요한 경우 관리자 계정으로 로그인 후 DevTools 콘솔에서 실행합니다.

```js
// 관리자 계정으로 로그인된 상태에서 실행
await enableAdminDebug()
// → Firestore userType 검증 후 디버그 모드 활성화, 페이지 자동 새로고침
```

## 사용된 외부 리소스

- [Firebase](https://firebase.google.com/) - 백엔드 서비스
- [토스페이먼츠](https://docs.tosspayments.com/) - 결제 연동 (v2 SDK)
- [Tailwind CSS](https://tailwindcss.com/) - UI 스타일링
- [Google Fonts - Noto Sans KR](https://fonts.google.com/specimen/Noto+Sans+KR) - 웹 폰트
- [Daum 우편번호 API](https://postcode.map.daum.net/guide) - 주소 검색
- [Quill.js](https://quilljs.com/) - 관리자 이메일 발송 리치 텍스트 편집기

## 구현 완료 — 승인 확인 모달 & 결제 완료자 시작 번호 지정

### 배경

자격증 번호 수동 입력은 관리자 수동 발급 경로에만 적용됨.
나머지 두 경로(사용자 신청 승인, 결제 완료자 선택 발급)는 번호 수정이 불가능한 상태.
오프라인 실물 자격증 번호와의 일치 요구사항을 모든 발급 경로에서 충족해야 함.

---

### 작업 범위

#### A. 사용자 신청 승인 — 발급 확정 모달

**설계 원칙**: "승인" 클릭 시 즉시 처리하지 않고, 자격증 번호·발급일·만료일을 확인/수정할 수 있는 소형 모달을 먼저 표시. 수동 번호 입력 시 중복 검증.

##### A-1. `pages/admin/cert-management.html`

`approval-confirm-modal` 신규 추가 (cert-modal-quaternary 레벨):
- 자격증 번호 입력 필드 (pre-fill: `previewNextCertNumber()`, 수정 가능)
- "번호 재생성" 버튼
- 발급일 (기본값: 오늘)
- 만료일 (발급일 + 3년 자동)
- [취소] [발급 확정] 버튼

##### A-2. `assets/js/pages/admin/cert-management.js`

| 함수 | 변경 내용 |
|---|---|
| `approveApplication(id)` | 즉시 처리 → `showApprovalConfirmModal(id)` 호출로 변경 |
| `showApprovalConfirmModal(id)` 신규 | 모달 오픈, applicationId hidden 저장, 번호 pre-fill |
| `closeApprovalConfirmModal()` 신규 | 모달 닫기 |
| `confirmApproval()` 신규 | 모달의 번호·날짜 읽어 기존 `approveApplication` 트랜잭션 실행. 수동 번호 시 중복 체크 |
| `modalStates` | `approval-confirm-modal` 항목 추가 |

---

#### B. 결제 완료자 선택 발급 — 시작 번호 지정

**설계 원칙**: 다건 발급 시 개별 번호 입력 대신 시작 번호만 지정. 선택된 신청자 순서대로 +1씩 자동 증가. 번호가 지정되지 않으면 현재 카운터에서 이어서 발급.

##### B-1. `pages/admin/cert-management.html`

`paid-applicants-modal`의 "자격증 발급 설정" 영역에 추가:
- 시작 자격증 번호 입력 필드 (pre-fill: `previewNextCertNumber()`, 수정 가능)
- "번호 재생성" 버튼
- 안내 문구: "선택된 N명에게 이 번호부터 순서대로 발급됩니다."

##### B-2. `assets/js/pages/admin/cert-management.js`

| 함수 | 변경 내용 |
|---|---|
| `showPaidApplicantsModal()` | 시작 번호 필드 pre-fill 추가 |
| `regenerateBulkStartNumber()` 신규 | "번호 재생성" 버튼 핸들러 |
| `issueSelectedCertificates()` | 시작 번호 읽어 각 신청자에게 순번 적용. 수동 번호 시 중복 체크. Firebase 실제 저장 구현 (현재 시뮬레이션 상태) |

---

### 수정 대상 파일 요약

| 파일 | 변경 내용 |
|---|---|
| `pages/admin/cert-management.html` | `approval-confirm-modal` 신규, `paid-applicants-modal`에 시작 번호 필드 추가 |
| `assets/js/pages/admin/cert-management.js` | `approveApplication` 흐름 변경, 신규 함수 4개 추가, `issueSelectedCertificates` 실제 저장 구현 |

---

## 구현 완료 — 자격증 번호 수동 입력 & 조회 오류 수정

### 배경

오프라인(실물) 자격증 발급 시 클라이언트 자체 번호 양식이 존재하며, 온라인 시스템과 번호를 일치시켜야 하는 요구사항 발생.
동시에 `cert-application.html` 자격증 조회 기능이 런타임 오류로 동작하지 않는 버그 확인.

---

### 작업 범위

#### A. 관리자 수동 발급 — 자격증 번호 직접 입력 기능 (Option A)

**설계 원칙**: 자동생성 번호를 기본값으로 pre-fill하되 관리자가 덮어쓸 수 있음. 저장 전 Firestore에서 중복 여부 검증.

##### A-1. `pages/admin/cert-management.html`

- `cert-issue-modal` 폼 상단에 자격증 번호 필드 추가

```html
<!-- 수료자명 필드 위에 삽입 -->
<div class="form-field">
  <label for="issue-cert-number" class="block text-sm font-medium text-gray-700">
    자격증 번호 <span class="text-red-500">*</span>
  </label>
  <div class="flex gap-2 mt-1">
    <input type="text" id="issue-cert-number" name="certNumber"
      class="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-indigo-500"
      placeholder="자동 생성 또는 직접 입력">
    <button type="button" id="btn-regen-cert-number"
      onclick="certManager.regenerateCertNumber()"
      class="admin-btn admin-btn-secondary whitespace-nowrap">번호 재생성</button>
  </div>
  <p class="text-xs text-gray-500 mt-1">
    모달 열림 시 자동 생성됩니다. 실물 자격증 번호와 일치시킬 경우 직접 입력하세요.
  </p>
</div>
```

##### A-2. `assets/js/pages/admin/cert-management.js`

| 위치 | 변경 내용 |
|---|---|
| `showIssueCertModal()` | 모달 오픈 시 `generateCertificateNumber()`를 호출해 `#issue-cert-number`에 pre-fill |
| `regenerateCertNumber()` 신규 추가 | "번호 재생성" 버튼 핸들러 — `generateCertificateNumber()` 재호출 후 필드 갱신 |
| `issueCertificate()` | `formData.get('certNumber')`를 우선 사용; 비어있으면 `generateCertificateNumber()` 호출. 저장 전 `checkCertNumberDuplicate()` 호출 |
| `checkCertNumberDuplicate()` 신규 추가 | `certificates` 컬렉션에서 `certificateNumber == value` 쿼리. 중복 시 오류 반환 |
| `validateIssueData()` | `certNumber` 필드 필수값 검증 추가 |

**카운터 필드 통일 (버그 수정)**

`cert-management.js`의 `generateCertificateNumber()`는 카운터 문서의 `.value` 필드를 사용하나,
`db-service.js`의 `generateCertificateNumber()`는 `.count` 필드를 사용 — 동일 카운터 문서가 두 필드를 별도로 증가시켜 순번이 분기됨.

→ `cert-management.js`의 카운터 필드를 `.count`로 통일 (db-service.js 기준 따름).

---

#### B. 자격증 조회 오류 수정 (`cert-application.js`)

##### B-1. 오류 원인 분석

| 원인 | 상세 |
|---|---|
| **존재하지 않는 메서드 호출** | `verifyCertificate()`가 `window.dbService.queryDocuments()` 호출. 이 메서드는 db-service.js에 없음 — 실제 메서드는 `getDocuments(options)` |
| **타입 불일치 — issueDate** | Firestore에 `issueDate`가 Timestamp로 저장되나 조회 시 `string` 으로 비교 → 항상 불일치 |

##### B-2. `assets/js/pages/education/cert-application.js` — `verifyCertificate()` 수정

```js
// Before (오류 발생)
const result = await window.dbService.queryDocuments('certificates', queryConditions);

// After
const result = await window.dbService.getDocuments('certificates', {
    where: [
        { field: 'certificateNumber', operator: '==', value: certNumber }
    ],
    limit: 1
});
```

- `issueDate` 조건을 쿼리에서 제거하고 **결과 반환 후 클라이언트에서 날짜 비교**로 대체
  - Firestore Timestamp → `toDate()` → `YYYY-MM-DD` 문자열로 변환 후 입력값과 비교
  - 이유: Firestore에서 `Timestamp == string` 비교는 항상 false

```js
// 날짜 비교 (클라이언트 사이드)
const cert = result.data[0];
const storedDate = cert.issueDate?.toDate
    ? cert.issueDate.toDate().toISOString().slice(0, 10)
    : cert.issueDate;

if (storedDate !== certDate) {
    return { success: false, error: '일치하는 자격증 정보를 찾을 수 없습니다.' };
}
```

---

### 수정 대상 파일 요약

| 파일 | 변경 유형 | 내용 요약 |
|---|---|---|
| `pages/admin/cert-management.html` | 수정 | `cert-issue-modal`에 자격증 번호 입력 필드 + 재생성 버튼 추가 |
| `assets/js/pages/admin/cert-management.js` | 수정 | `showIssueCertModal` pre-fill, `regenerateCertNumber` 신규, `issueCertificate` 수동 번호 지원, `checkCertNumberDuplicate` 신규, 카운터 필드 `.value` → `.count` 통일 |
| `assets/js/pages/education/cert-application.js` | 수정 | `verifyCertificate`에서 `queryDocuments` → `getDocuments` 교체, issueDate 타입 불일치 해소 |

---

### 데이터 정합성 — 카운터 필드 마이그레이션 주의사항

`_counters` 컬렉션에 `.value` 필드만 있는 기존 문서가 존재할 경우:
- `cert-management.js` 수정 후 `.count` 필드로 읽으면 `undefined` → 순번이 1부터 재시작될 수 있음
- **마이그레이션 처리**: `cert-management.js`의 `generateCertificateNumber()` 트랜잭션 안에서 `snap.data().count ?? snap.data().value ?? 0`으로 기존 `.value` 필드도 fallback으로 읽어 자연스럽게 이관

---

## 변경 이력

### 2026-12-22 — Cloud Functions 의존성 보안 업데이트 (1단계)

- **배경**: 정기 점검에서 `functions/` 의존성 취약점 23건(critical 3, high 13, moderate 7)
- **수정**: 메이저 버전 변경 없는 업데이트만 적용 — `npm audit fix`, `firebase-functions` 7.2.5 → 7.4.1(배포 시 나오던 구버전 경고 해소). 코드 변경 없음
- **결과**: 23건 → 12건 (critical 1, high 7, moderate 4). `proxy-addr`·`websocket-driver`(critical), `body-parser`·`node-forge`·`qs` 등 해결
- **검증**: 함수 7개 로드·트리거 정의 확인, 업데이트 전후 함수 배포 설정(리전·시크릿·트리거) 동일 확인, `scripts/email-trigger-test.js` 통과
- **남은 것(2단계, 별도 작업)**: `firebase-admin` 11 → 14(`protobufjs` critical 포함 대부분), `nodemailer` 8 → 11은 메이저 업그레이드라 결제·메일 기능 테스트 후 진행
- **배포**: `firebase deploy --only functions`
### 2026-12-22 — 로그인 후 이동 경로 오픈 리다이렉트 차단

- **배경**: 12-14 정기 점검에서 발견. `login.js`의 `getSafeRedirectPath()`가 `?redirect=` 값을 문자열로만 검사("`/`로 시작, `//`로 시작 안 함, `\` 없음")해서, `/<탭>/evil.com`처럼 탭·줄바꿈을 끼워 넣으면 검사를 통과했음. 브라우저는 URL에서 탭·줄바꿈을 지우므로 실제로는 `//evil.com` → 외부 사이트로 이동. 진짜 센터 로그인 페이지를 거쳐 가짜 사이트로 보내는 피싱 링크에 쓰일 수 있었음(일반 회원만 해당)
- **수정**: `redirect` 값을 `new URL()`로 브라우저와 같은 방식으로 해석한 뒤 출처(origin)가 이 사이트일 때만 `pathname + search + hash`로 이동
- **검증**: `scripts/redirect-test.js`(10건) 수정 후 전부 통과, 수정 전 코드는 탭·줄바꿈·CR 3건 실패. 기존 호출부(`course-application.js`, `mypage.js`, `personal-info.js`)는 모두 `/`로 시작하는 내부 경로를 넘기므로 동작 변화 없음
- **배포**: 호스팅만 (`firebase deploy --only hosting`)

### 2026-11-23 — 정기 보안 점검, 결제 확인 메일 악용 차단

#### 보안 — 결제 확인 메일(`sendPaymentConfirmEmail`) 악용 차단

- **배경**: `payments` 문서는 브라우저(`success.js`)가 작성하고, 회원은 본인 `users.email`을 바꿀 수 있음. 그래서 결제 없이 `payments`에 `status: 'completed'` 문서를 직접 만들면 센터 Gmail에서 임의 주소로 "신청 완료" 메일이 발송됐고, 상품명·이름이 메일 HTML에 이스케이프 없이 들어가 링크를 넣은 피싱 메일도 가능했음
- **수정** (`functions/index.js`, 결제 화면·흐름은 변경 없음)
  - `confirmPayment`가 남긴 `_payment_logs`의 `confirm_success` 기록(주문번호·회원 uid 일치)이 있을 때만 발송
  - 받는 주소를 `users.email` 대신 Firebase Auth 계정 이메일로 변경
  - 메일 금액은 토스 승인 금액 사용, 메일 HTML 값 전부 이스케이프, 제목 줄바꿈 제거·길이 제한
- **검증**: `scripts/email-trigger-test.js`(모의 객체 테스트 9건) 수정 후 전부 통과, 수정 전 코드는 7건 실패
- **위험 수용(운영자 결정)**: 결제 금액을 브라우저가 정하는 문제와 `payments`·`enrollments`를 회원이 직접 만들 수 있는 문제는 현장 대면 교육이고 결제는 토스페이먼츠 내역으로 관리하므로 코드 수정 없이 둠. **수강 확정·출석 명단은 관리자 화면이 아니라 토스 결제 내역과 대조해 확정할 것**
- **정기 점검**: 매주 월요일 Claude가 보안 점검 실행, 보고서는 프로젝트 파일 `security/날짜.md`

### 2026-11-22 — 개인정보처리방침, 검색엔진 등록, 결제 실패 기록, 보안 점검·수정

#### 신규 기능

- **개인정보처리방침 페이지**: `pages/privacy.html` 신규 작성(시행일 2025-10-01), 전체 페이지 푸터에 링크 추가. 회원가입·교육 신청의 개인정보 동의 문구를 방침과 일치하도록 수정
- **네이버 서치어드바이저 등록**: `robots.txt`, `sitemap.xml`, 네이버 소유확인 파일을 사이트 루트에 추가하고 사이트맵 제출 완료. 대표 주소는 `https://dhcenter.co.kr` (www 주소는 미연결)
  - 공개 페이지를 추가·삭제하면 `sitemap.xml`의 URL 목록도 함께 수정할 것
  - 소유확인 파일(`naverd316ca447fa7365156c00981541603b5.html`)은 삭제하면 네이버 소유 인증이 풀리므로 유지할 것

#### 운영 개선 — 결제 실패 사유 기록

- **배경**: 법인카드 결제가 되지 않았다는 문의가 들어왔으나 원인을 확인할 수 없었음. 카드사·토스에서 거절된 결제는 서버(`confirmPayment`)까지 오지 않고 토스가 사용자를 `fail.html`로 보내는데, 이 페이지는 오류 코드를 화면에만 표시하고 저장하지 않았음
- **수정**: `fail.html`에 Firebase SDK를 로드하고, 진입 시 토스 오류 코드·메시지·주문번호·userAgent를 `payment_failures`에 `source: 'fail_page'`로 기록. 문서 ID를 `fail_{주문번호}`로 지정해 새로고침 시 중복 기록 방지(기존 문서 덮어쓰기는 보안 규칙상 거부됨). 기록 실패는 사용자 화면에 영향 없음
- **확인**: 운영 사이트에서 테스트 URL로 기록 저장 확인 후 테스트 문서 삭제

#### 보안 — 내부 파일 노출 차단 및 `public/` 폴더 분리

- **배경**: `firebase.json`의 `hosting.public`이 `"."`(저장소 루트 전체)이어서 내부 파일이 운영 사이트에서 누구나 열람 가능(HTTP 200)했음
  - `README.md`, `CONSOLE_GUIDE.md`, `FIRESTORE_UPDATE_GUIDE.md`, `firestore.rules`, `storage.rules`, `firestore.indexes.json`, `cors.json`, `package.json`, `package-lock.json`
  - **`.git/` 폴더 전체**(config, index, logs, pack 파일) — git 이력 전체 복원이 가능한 상태였음. `ignore`의 `"**/.*"`는 점(.) 파일만 막고 `.git/`, `.claude/` 같은 점 폴더 안의 파일은 막지 못함
  - `.claude/settings.local.json`(로컬 경로 포함)
- **노출 내용 점검**: 운영 토스 시크릿 키·Gmail 앱 비밀번호·`.env`·서비스 계정 키는 git 이력 전체에 없음을 확인. 과거 커밋에 토스 **테스트** 키와 운영자 본인·관리자 이메일이 있었으나 실사용 키가 아니고 회원 정보가 아니어서 별도 조치 불필요로 판단
- **1차 조치**: `hosting.ignore`에 점 폴더·문서·규칙·설정 파일 추가 후 배포, `.claude/settings.local.json` git 추적 해제 및 `.gitignore` 추가
- **2차 조치(구조 변경)**: 웹에 공개할 파일만 `public/` 폴더로 이동하고 `hosting.public`을 `"public"`으로 변경. 이제 `public/` 밖의 파일은 이름과 관계없이 배포되지 않음. URL은 바뀌지 않음(`public/pages/...` → `/pages/...`)
- **확인**: 운영 사이트에서 HTML 38개와 참조 자원 79개 전부 200, 위 내부 파일 전부 404, `/api/health` 200
- **부수 수정**: 링크 점검 중 발견한 기존 오류 2건 수정
  - `about.html`: 존재하지 않는 `partner2.jpg`(git 이력에도 없음)를 가리키던 협력 기관 카드 제거 — 로고 파일이 확보되면 `public/assets/images/about/`에 넣고 카드 재추가
  - `instructors.html`: 강사 지원서 `.hwp` 링크의 한글 파일명이 자모 분리형(NFD)이라 다운로드가 404였음 → 완성형(NFC)으로 정규화
- **주의**: 새 파일을 추가할 때 웹에서 접근해야 하는 파일만 `public/`에 둘 것. `lib/firebase/`는 어디서도 참조하지 않아 루트에 남겨 둠(배포되지 않음, 삭제 검토 대상)

#### 보안 — 권한 상승 차단 및 개인정보 파일 접근 제한

- **배경**: 보안 점검에서 규칙 취약점 발견
  - `firestore.rules`의 `users` 생성 규칙이 `userType`을 검사하지 않아, 일반 회원이 자기 문서를 `userType: 'admin'`으로 만들어 관리자 권한(결제 취소·회원 삭제·단체 메일 API 포함)을 얻을 수 있었음 — 점검 결과 실제 악용 흔적 없음(admin은 운영 계정 1개)
  - `storage.rules`의 `certificate-photos/`(증명사진), `applications/`(갱신 첨부)를 로그인 회원 누구나 목록 조회·다운로드·덮어쓰기 가능했음
  - 파일 형식·크기 검사 함수가 새 파일(`request.resource`)이 아닌 기존 파일(`resource`)을 검사하고 있었음
- **수정**
  - `users` 생성: 관리자가 아니면 `userType`이 없거나 `'student'`일 때만 허용
  - `certificate-photos/`, `applications/`: 업로드한 본인(`metadata.uploadedBy`)과 관리자만 읽기·덮어쓰기·삭제, 목록 조회는 관리자만. 신규 업로드는 `uploadedBy`가 본인 uid여야 함
  - `isValidFileType()`·`isValidFileSize()`를 `request.resource` 기준으로 수정, 사용하지 않는 `profiles/`·`uploads/`는 관리자 전용으로 제한
  - `cert-application.js`: 증명사진 업로드 시 `uploadedBy`에 Firebase Auth uid를 보조로 사용
- **장애 이력**: 첫 배포 규칙의 `resource == null` 비교가 신규 업로드에서 오류로 평가되어, 재배포 전까지 수십 분간 증명사진·갱신 첨부 업로드가 거부됐을 수 있음 → `create`/`update` 규칙 분리로 수정
- **검증**: `scripts/rules-test.js` 신규 작성(26개 케이스 전부 통과). 일반 회원 계정으로 실제 화면 업로드는 미확인
- **남은 점검 항목**(별도 작업 예정): 결제 금액·결제 기록의 클라이언트 신뢰 문제(`_pending_payments`·`payments`·`enrollments`를 클라이언트가 작성), 회원 `email` 변경을 통한 결제 확인 메일 악용 가능성

#### 보안 — 관리자 화면 저장형 XSS 차단

- **배경**: 회원이 입력한 값(자격증 신청 이름·이메일·주소 등)이 관리자 화면에 `innerHTML`로 이스케이프 없이 출력되어, 이름에 `<img src=x onerror=...>`를 넣으면 관리자가 목록을 여는 순간 관리자 권한으로 스크립트가 실행될 수 있었음(CSP `'unsafe-inline'` 허용 상태). 알림(toast)도 메시지를 `innerHTML`로 넣고 있었음
- **수정**: 관리자 화면 6개 파일과 `toast.js`의 HTML 템플릿에 들어가는 데이터를 모두 이스케이프(267곳)
  - `escapeHtml()`: 텍스트·속성 값용
  - `escapeJsStr()` 신규: `onclick="fn('${...}')"`처럼 이벤트 속성 안 JS 문자열에 넣는 값용 (HTML 이스케이프만으로는 `'`로 JS 문자열을 탈출할 수 있음)
  - 배지·버튼 등 HTML 조각, 이미 이스케이프된 값(`safeRecipient` 등), 메일 본문 미리보기(`bodyHtml`)는 제외
- **규칙**: 앞으로 `innerHTML`/템플릿에 데이터를 넣을 때는 반드시 `escapeHtml()`(이벤트 속성 안이면 `escapeJsStr()`)로 감쌀 것
- **검증**: 공격 문자열로 자격증 목록 행 렌더링 테스트(수정 전 취약 → 수정 후 무력화), Edge에서 관리자 페이지 6개 스크립트 로드 오류 없음, toast 공격 문자열 미실행 확인. 관리자 로그인 상태의 실제 화면은 운영자 확인 필요

#### 조사 메모

- Firestore에 App Check(reCAPTCHA v3, 최소 점수 0.5)가 강제 적용(ENFORCED)되어 있음. 헤드리스 브라우저 같은 자동화 환경에서는 토큰 발급이 거부되어 과정 목록이 로드되지 않지만, 실제 브라우저에서는 정상 동작함을 확인. reCAPTCHA 사이트 키에는 `dhcenter.co.kr`만 등록되어 있어 `*.web.app` 주소에서는 Firestore 접근이 차단됨
- 2026-07-06 이후 신청서(`applications`) 생성 기록이 0건 — 원인 미확인(사이트 장애는 아닌 것으로 판단)

#### 수정 대상 파일 요약

| 파일 | 변경 내용 |
|---|---|
| `pages/privacy.html` | 개인정보처리방침 신규 |
| 전체 공개 페이지 HTML | 푸터에 개인정보처리방침 링크 추가 |
| `pages/auth/signup.html`, `pages/education/course-application.html` | 개인정보 동의 문구 수정 |
| `robots.txt`, `sitemap.xml`, `naverd316ca447fa7365156c00981541603b5.html` | 검색엔진 등록용 파일 신규 |
| `pages/payment/fail.html` | Firebase SDK 로드, `logPaymentFailure()` 추가로 실패 사유를 `payment_failures`에 기록 |
| `firebase.json` | `hosting.public`을 `"public"`으로 변경, `ignore`에 점 폴더(`**/.*/**`)·`**/*.md` 추가 |
| `.gitignore` | `.claude/settings.local.json` 추가 (git 추적 해제) |
| 사이트 파일 전체 | `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `manifest.json`, 네이버 소유확인 파일, `assets/`, `pages/` → `public/`으로 이동 |
| `public/pages/about.html` | 깨진 `partner2.jpg` 협력 기관 카드 제거 |
| `public/pages/education/instructors.html` | 강사 지원서 `.hwp` 링크 파일명 NFC 정규화 |
| `firestore.rules` | `users` 생성 시 `userType`을 `'student'`로 제한 (관리자 권한 자가 부여 차단) |
| `storage.rules` | 증명사진·갱신 첨부를 본인·관리자 전용으로 제한, 파일 검사 함수 `request.resource` 기준으로 수정, `profiles/`·`uploads/` 관리자 전용 |
| `public/assets/js/pages/education/cert-application.js` | 증명사진 `uploadedBy`에 Auth uid 보조 사용 |
| `scripts/rules-test.js` | 보안 규칙 테스트 스크립트 신규 |
| `public/assets/js/pages/admin/*.js` (cert·course·board·user·payment-management, dashboard) | HTML 템플릿 데이터 이스케이프, `escapeHtml`·`escapeJsStr` 헬퍼 추가 |
| `public/assets/js/components/toast.js` | 알림 메시지 이스케이프 |

---

### 2026-07-21 — 결제 관리 검색 기능 버그 수정

#### 버그 수정

- **결제 관리 검색 결과 항상 0건**: `payment-management.html`에서 결제자 이름/결제번호로 검색하면 등록된 결제내역이 실제로는 있어도 "없음"으로 표시되던 문제 해결
  - **원인**: `searchPayments()`가 Firestore `payments` 문서의 `paymentId`, `userName` 필드를 검색 대상으로 사용했으나, 실제 결제 문서(`success.js`에서 생성)에는 두 필드가 저장되지 않음 — `orderId`, `userId`만 저장되고 이름은 조회 시점에 `users` 컬렉션과 조인해 화면에만 표시되는 값이었음. 존재하지 않는 필드를 검색하니 항상 매치 0건
  - **수정**: 필터 조건에 맞는 결제 문서를 전체 조회 → `users` 컬렉션과 조인해 이름/이메일 보강 → 실제 존재하는 `orderId`와 보강된 `userName`/`userEmail` 기준으로 클라이언트 사이드 검색하도록 `searchPayments()` 재작성
- **결제 관리 페이지네이션 뒤로가기 시 데이터 불일치**: 3페이지 → 2페이지처럼 이전 페이지로 되돌아가면 페이지 번호(#11~#20 등)는 맞지만 실제 목록 내용은 다른 배치(예: 4페이지 데이터)가 표시되던 문제 해결
  - **원인**: Firestore 커서 페이징(`startAfter`)의 시작 커서를 `this.lastDoc` 변수 하나에만 계속 덮어써서 저장 — 뒤로 이동해도 `currentPage`만 바뀔 뿐, 조회에는 항상 "가장 최근에 로드한 페이지의 마지막 문서" 커서가 사용되어 엉뚱한 페이지 데이터를 가져옴
  - **수정**: 페이지 번호별 시작 커서를 캐시하는 `pageStartCursors` 객체로 교체. 이미 방문한 페이지는 캐시된 커서를 재사용하고, 방문한 적 없는 페이지로 건너뛸 때는 가장 가까운 캐시 지점부터 순차 조회해 커서 체인을 채우는 `getCursorForPage()` 헬퍼 추가. 필터 변경 시에는 캐시 전체 초기화

#### 수정 대상 파일 요약

| 파일 | 변경 내용 |
|---|---|
| `assets/js/pages/admin/payment-management.js` | `searchPayments()` 검색 필드를 `paymentId`/`userName`(미존재) → `orderId`/보강된 `userName`/`userEmail`로 교체; `loadRealPayments()`에서 검색 결과 중복 보강 방지; `lastDoc` 단일 변수 → `pageStartCursors` 캐시로 교체, `getCursorForPage()` 신규 추가로 페이지 뒤로가기/건너뛰기 시 커서 재사용 |

---

### 2026-07-10 — 명칭 통일 및 자격증 급수 기능 추가

#### 명칭 일괄 변경

- **"건강운동처방사" → "운동건강관리사" 전체 일괄 수정**: 21개 파일(관리자 페이지, 마이페이지, 교육/자격증 JS, 컴포넌트, 인증 HTML 등)에 잔존하던 구 명칭을 모두 교체

#### 신규 기능 — 자격증 급수(1급/2급)

- **교육 과정 개설/수정**: 급수 선택 필드(1급/2급) 추가 → 저장 시 `grade` 필드로 Firestore에 기록
- **자격증 발급**: 교육 과정 선택 시 해당 과정의 급수를 자동으로 읽어 `issue-grade` hidden 필드에 저장 → 발급 데이터(`certificateData.grade`)에 반영
- **자격증 수정 모달**: 급수 편집 select 추가 → 저장 시 Firestore 업데이트에 포함 (기존 자격증 급수 수동 지정 가능)
- **PDF 자격증**: "급 수" 항목 하드코딩 `1급` → `certData.grade`(동적 값, 미설정 시 `1급` 폴백)로 교체

#### 버그 수정 — 자격증 수정 기능

- **수정 버튼 누락**: 자격증 목록 각 행에 **수정** 버튼 추가 (상세 옆, 초록색)
- **`editCert` 목업 데이터 참조 제거**: `getMockCertificateById()` 대신 메모리 목록(`this.certificates`) → Firebase 직접 조회 순으로 실제 데이터 사용
- **`handleUpdateCertificate` 미구현 저장 로직 완성**: "구현 예정" 더미 코드 → `_editingCertId`를 사용한 Firestore 실제 업데이트(`certificates/{id}.update()`)로 교체

#### 수정 대상 파일 요약

| 파일 | 변경 내용 |
|---|---|
| 21개 파일 전체 | `건강운동처방사` → `운동건강관리사` 일괄 치환 |
| `pages/admin/course-management.html` | 교육 과정 모달에 급수 select 추가 |
| `assets/js/pages/admin/course-management.js` | `collectEnhancedFormData` · `buildEnhancedCourseData` · `editCourse`에 `grade` 처리 추가 |
| `pages/admin/cert-management.html` | 발급 폼 `issue-grade` hidden 필드, 수정 모달 급수 select 추가 |
| `assets/js/pages/admin/cert-management.js` | 과정 선택 시 급수 자동 설정, 발급/수정 저장 시 `grade` 포함, `extractCertificateData`에 `grade` 추가, PDF 급수 동적 처리, 수정 버튼 추가, `editCert` 실제 데이터 조회, `handleUpdateCertificate` 실제 저장 |

---

### 2026-06-10 — 관리자 이메일 발송 기능 추가

#### 신규 기능

- **개인·선택·단체 3가지 발송 모드**: 회원 행 "메일" 버튼(1명), 체크박스 다중 선택 후 액션 바(선택 인원), 필터 결과 전체 일괄 발송
- **체크박스 선택 UI**: 테이블에 체크박스 열 추가, 헤더 체크박스(전체 선택·indeterminate 표시), 선택 액션 바, 페이지 이동 시 선택 유지·필터 변경 시 초기화
- **Quill.js 리치 텍스트 편집기**: Snow 테마, 기존 인스턴스 재사용으로 중복 초기화 방지
- **파일 첨부**: FileReader Base64 인코딩, 5 MB/파일·10 MB 전체 클라이언트 검증, 청크 제거 목록 UI
- **CC / BCC 필드**: 토글 버튼, 쉼표 구분 이메일 정규식 검증, 숨김 시 값 초기화
- **발송 미리보기**: `<iframe srcdoc>` 클라이언트 렌더링, 서버 템플릿과 동일한 HTML 구조
- **수신 거부 자동 제외**: `emailOptOut: true` 회원 필터링, 제외 수 모달 상단 표시

#### 버그 수정

- **`nodemailer.createTransporter` → `createTransport`**: 기존 `sendPaymentConfirmEmail`의 잘못된 메서드 이름 수정

#### 인프라 변경

- **`functions/index.js`**: `sendAdminEmail` Cloud Function, `buildAdminEmailHtml` 헬퍼 추가 (관리자 ID 토큰 + `userType` 이중 검증, Base64 첨부 처리, CC/BCC 지원, `_email_logs` 자동 기록)
- **`firebase.json`**: `/api/sendAdminEmail` 라우팅 추가; CSP `style-src`·`font-src`에 `https://cdn.jsdelivr.net` 추가, `frame-src`에 `'self'` 추가 (Quill CSS 및 미리보기 iframe 허용)
- **`pages/admin/user-management.html`**: Quill CSS CDN 로드, 체크박스 열(colspan 8→9), 선택 액션 바, 이메일 모달(CC/BCC·첨부·미리보기), 미리보기 모달, Quill JS CDN 로드
- **`assets/js/pages/admin/user-management.js`**: `_selectedUserIds(Set)`, `_quillInstance`, `_emailAttachments` 상태 추가; 체크박스·액션 바·발송 모달 관련 메서드 전체 추가

#### 배포 전 필수 설정

```bash
# functions/.env 에 추가 (로컬) 또는 Firebase 환경변수 설정 (운영)
GMAIL_USER=발신자@gmail.com
GMAIL_APP_PASSWORD=Gmail_앱_비밀번호_16자리
```

> **배포 주의**: CC/BCC 발송은 Cloud Function 안에서 처리됩니다.  
> Hosting만 배포하면 CC/BCC가 동작하지 않습니다. 반드시 `firebase deploy --only functions` 또는 `firebase deploy`로 Function도 함께 배포하세요.

#### 추가 버그 수정 (2026-06-10)

- **Quill 링크 버튼 미작동**: 모달의 `overflow-y: auto`가 Quill 기본 URL 입력 툴팁을 화면 밖으로 잘라냄 → `prompt()` 대화상자로 대체, 텍스트 미선택 시 안내 메시지 표시
- **Quill 서식제거(Tx) 버튼 미작동**: 텍스트 미선택 상태에서 클릭해도 아무 반응 없어 고장처럼 보이던 문제 → 미선택 시 "텍스트를 먼저 선택하세요" 안내 알림 추가
- **CC/BCC 발송 디버그 로그 추가**: `functions/index.js`에 `[sendAdminEmail] CC/BCC 수신 확인` 로그 추가 — Firebase Console에서 CC/BCC 전달 여부 확인 가능

---

### 2026-05-11 — 보안 강화 및 운영 안정성 개선

#### 보안 수정

- **관리자 이메일 하드코딩 제거**: `admin.js`, `board.js`, `dashboard.js`, `script-loader.js`, `signup.js`, `header.js` 등 전체 파일에서 하드코딩된 관리자 이메일 제거 → Firestore `userType === 'admin'` 체크로 통일
- **개인정보 콘솔 로그 제거**: `auth-service.js`, `admin-auth.js`, `personal-info.js`, `cert-management-enhanced.js`, `login.js`, `signup.js`, `course-application.js`, `cert-application.js`, 관리자 3개 페이지 등 11개 파일에서 이메일·전화번호·주소·UID 로깅 제거
- **내부 에러 메시지 노출 제거**: `board-management.js`, `personal-info.js`, `signup.js`, `success.js` 등에서 Firebase 오류 코드/스택을 사용자 화면에 그대로 출력하던 코드 수정
- **결제 키 노출 제거**: `success.js`에서 `paymentKey`를 URL 파라미터, 콘솔 로그에 출력하던 코드 제거

#### 데이터 정합성 수정 (부분 쓰기 방지)

- **`success.js`**: `payments` + `enrollments` 두 컬렉션 생성을 별도 호출 → 단일 `db.batch()` 커밋으로 원자화
- **`cert-management.js` (admin)**: 자격증 번호 카운터 증가 + 자격증 상태 업데이트를 단일 `runTransaction()`으로 원자화, 승인/거절에 `_processingIds` 중복 처리 방지 추가
- **`cert-management-enhanced.js`**: 갱신 신청 모달 중복 열기 방지, 스토리지 고아 파일 업로드 즉시 추적 후 오류 시 개별 삭제
- **`payment-management.js` (admin)**: 결제 취소 전 Firestore 실시간 상태 재조회로 캐시 기반 오류 방지

#### 런타임 버그 수정

- **`functions/index.js:277`**: `deleteAuthUser`의 관리자 권한 검사 필드 `role` → `userType` 수정 (회원 삭제 기능 항상 403이던 버그)
- **`login.js:186`**: `new firebase.auth.GoogleAuthProvider()` → `new window.dhcFirebase.firebase.auth.GoogleAuthProvider()` (전역 참조 일관성)
- **`course-application.js`**: `buildTossPaymentData`에서 `applicationData.orderId` 기록 추가
- **`success.js:160`**: Firestore 폴백 검색 키 `applicationId` → `orderId` 수정 (localStorage 없는 환경에서 결제 후 수강 등록 실패하던 버그)

#### 배포 전 최종 점검 수정

- **보안 헤더 추가** (`firebase.json`): `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Referrer-Policy`, `Permissions-Policy` 5개 HTTP 응답 헤더를 모든 경로에 적용
- **테스트 데이터 제거** (`user-management.js`): 실제 이메일 주소와 가짜 UID가 하드코딩된 `syncMissingUsers()` 내 `knownUsers` 배열 제거 — 배포 시 Firestore에 유효하지 않은 사용자 문서가 생성될 수 있었음

#### 운영 가시성 추가

- **`functions/index.js`**: `console.*` → `logger.*` 전환 (Google Cloud Logging 심각도 분류 적용)
- **`functions/index.js`**: `writePaymentLog()` 추가 — 결제 이벤트를 `_payment_logs` 컬렉션에 감사 로그로 기록
- **`functions/index.js`**: `confirmPayment`에 멱등성 검사 추가 — 동일 `orderId` 중복 승인 요청 방지
- **`functions/index.js`**: `healthCheck` 함수 추가 (`GET /api/health`)
- **`functions/index.js`**: `scheduledBackup` 함수 추가 — 매일 03:00 KST 7개 컬렉션 Cloud Storage 자동 백업
- **`firebase.json`**: `/api/health` 라우팅 추가
- **`script-loader.js`**: `window.onerror` + `unhandledrejection` 전역 에러 핸들러 추가 — 클라이언트 오류를 `localStorage['dhc_error_log']`에 누적 저장, `window.getErrorLog()` 확인 함수 제공

---

### 2026-02-19 — 자문위원 및 학술·연구 메뉴 추가

- 헤더 네비게이션에 `자문위원`, `학술·연구` 메뉴 추가
- 자문위원 페이지 신규 개발 (총재 + 자문위원 150명, 검색/필터/페이지네이션)
- 학술·연구 국내/국제 페이지 신규 개발
- 수정 파일: `index.html`, `assets/js/components/header.js`

### 2026-01-26 — 교육 과정 관리 개선

- 신청자 관리 마스터-디테일 패턴 구현
- 정원/신청자 표시 순서 수정, 기수 입력 필드 추가
- Firebase 복합 쿼리 최적화

### 2025-05-28 — 주요 구조 개선

- 교육 신청 + 결제, 자격증 신청 + 결제 각각 원스톱 통합
- 중복 파일 정리 (`payment.html`, `cert-issuance.html`, `cert-renewal.html` 삭제)
- `cert-management-enhanced.js`로 자격증 발급/갱신 통합

### 2025-05-13 — 관리자 시스템 완성

- 관리자 권한 미들웨어, 대시보드 통계, 자격증 발급 관리, 결제 관리 기능 구현
- 스크립트 로더 유틸리티 개선

### 2025-05-10~12 — 초기 개발

- 프로젝트 초기 설정
- 인증, 자격증, 교육, 게시판, 마이페이지, 관리자 모듈 전체 개발 완료
- Firebase 인증/DB/스토리지 서비스 모듈 구현
