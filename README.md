# 케어사이언스 홈페이지

HTML·CSS·JavaScript로 만든 한 페이지 정적 사이트입니다. 설치나 빌드 과정이 없습니다.
`index.html`을 브라우저로 열면 바로 볼 수 있습니다.

## 문의 받는 방법 (Resend 연동)

"도입 문의하기" 양식을 보내면 `api/contact.js`(Vercel 서버 함수)가 Resend로 메일을 발송합니다. API 키는 코드에 넣지 않고 Vercel 환경변수로만 넣습니다.

1. https://resend.com 에 **문의를 받을 메일 주소로** 가입합니다.
2. API Keys에서 키를 만듭니다. 권한은 **Sending access**로 충분합니다.
3. Vercel 프로젝트의 Settings → Environment Variables에 추가합니다.

   | 이름 | 값 | 필수 |
   |---|---|---|
   | `RESEND_API_KEY` | Resend에서 만든 키 | 필수 |
   | `CONTACT_TO` | 문의를 받을 주소 (비우면 carescience0602@gmail.com) | 선택 |
   | `CONTACT_FROM` | 보내는 사람, 예: `케어사이언스 <contact@내도메인>` | 도메인 인증 후 |

4. 환경변수는 다음 배포부터 적용되므로 Deployments에서 **Redeploy**를 누릅니다.
5. 사이트에서 시험 문의를 보내 메일이 오는지 확인합니다.

도메인을 인증하기 전에는 시험용 주소(`onboarding@resend.dev`)로 발송되며, **Resend에 가입한 메일 주소로만** 받을 수 있습니다. 메일이 오지 않으면 스팸함과 Vercel의 Logs를 확인하세요.

양식은 서버 함수가 필요해서 `index.html`을 바로 열면 전송되지 않습니다. 내 컴퓨터에서 시험하려면 `.env.example`을 `.env.local`로 복사해 키를 넣고 `npx vercel dev`를 실행합니다.

## 고칠 때

- 글과 자세히 보기 창: `index.html`
- 미디어 사진 순서와 유튜브 주소: `js/main.js`의 `MEDIA`
- 사진: `images/` (같은 이름으로 바꿔 넣으면 됩니다)
- 글꼴은 Pretendard를 jsDelivr에서 불러옵니다.

## Vercel 배포

- 사이트 주소: https://carescience-homepage.vercel.app
- GitHub 저장소와 연결되어 있어 `main` 브랜치에 올리면 자동으로 배포됩니다.
- 새로 연결할 때는 Vercel에서 Add New → Project로 이 저장소를 Import하고, 설정은 기본값으로 Deploy합니다.
- 주소가 바뀌면 `index.html`의 `og:url`과 `og:image`도 새 주소로 바꿉니다.

기획안(`docs/`)과 이 문서는 `.vercelignore`에 적혀 있어 사이트에 올라가지 않습니다.
