// 로그인 후 이동 경로(getSafeRedirectPath) 테스트 — 오픈 리다이렉트 차단 확인
// 사용: node scripts/redirect-test.js public/assets/js/pages/auth/login.js  (npm 설치 불필요)
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.resolve(process.argv[2]), 'utf8');
const start = src.indexOf('function getSafeRedirectPath()');
if (start < 0) { console.log('FAIL getSafeRedirectPath 함수를 찾을 수 없음'); process.exit(1); }
// 함수 본문만 잘라서 실행 (중괄호 짝 맞추기)
let depth = 0, end = src.indexOf('{', start);
for (let i = end; i < src.length; i++) {
    if (src[i] === '{') depth++;
    if (src[i] === '}' && --depth === 0) { end = i + 1; break; }
}
const fnSrc = src.slice(start, end);
const ORIGIN = 'https://dhcenter.co.kr';
function run(redirectParam) {
    const location = new URL(ORIGIN + '/pages/auth/login.html');
    if (redirectParam !== null) location.searchParams.set('redirect', redirectParam);
    const window = { location: { search: location.search, origin: ORIGIN } };
    return new Function('window', 'URLSearchParams', 'URL', fnSrc + '\nreturn getSafeRedirectPath();')(window, URLSearchParams, URL);
}
// 결과 경로를 브라우저처럼 해석했을 때 이 사이트에 머무는지
const staysOnSite = (r) => r === null || new URL(r, ORIGIN + '/pages/auth/login.html').origin === ORIGIN;
let fail = 0;
const check = (name, cond) => { console.log((cond ? 'PASS ' : 'FAIL ') + name); if (!cond) fail++; };

const internal = '/pages/education/course-application.html?courseId=abc#apply';
check('정상 내부 경로는 그대로 복귀', run(internal) === internal);
check('redirect 없으면 null(홈으로)', run(null) === null);
const attacks = [
    ['//evil.com', '// 시작'],
    ['/\t/evil.com', '탭 끼워 넣기'],
    ['/\n/evil.com', '줄바꿈 끼워 넣기'],
    ['/\r/evil.com', 'CR 끼워 넣기'],
    ['/\\evil.com', '역슬래시'],
    ['https://evil.com', '절대 주소'],
    ['javascript:alert(1)', 'javascript:'],
    ['/\t\\evil.com', '탭+역슬래시'],
];
for (const [a, name] of attacks) {
    const r = run(a);
    check(`외부 이동 차단: ${name}`, staysOnSite(r));
}
console.log(fail ? `${fail} failed` : 'all passed');
process.exit(fail ? 1 : 0);
