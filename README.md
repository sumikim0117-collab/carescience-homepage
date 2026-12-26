# 케어사이언스 홈페이지

HTML·CSS·JavaScript로 만든 한 페이지 정적 사이트입니다. 설치나 빌드 과정이 없습니다.
`index.html`을 브라우저로 열면 바로 볼 수 있습니다.

## 문의 받는 방법

문의 양식 없이 이메일로 받습니다. "이메일로 문의하기"를 누르면 적을 항목이 채워진 메일 창이 열립니다.

## 이미지

사진 없이 만든 화면입니다. `images/`에는 글자로 만든 탭 아이콘(`favicon.png`)과 링크 공유 미리보기(`og.png`)만 있습니다.

## Vercel에 배포하기

1. https://vercel.com 에 가입하고 로그인합니다.
2. 이 폴더에서 터미널을 열고 `npx vercel`을 실행한 뒤 안내에 따라 로그인합니다. 설정 질문은 기본값으로 두면 됩니다.
3. 미리보기 주소에서 화면을 확인하고, 이상이 없으면 `npx vercel --prod`로 공개합니다.
4. 정해진 주소를 `index.html`의 `og:image`에 넣고 다시 `npx vercel --prod`를 실행합니다.
   예: `content="https://내주소.vercel.app/images/og.png"`

기획안(`docs/`)과 이 문서는 `.vercelignore`에 적혀 있어 사이트에 올라가지 않습니다.
