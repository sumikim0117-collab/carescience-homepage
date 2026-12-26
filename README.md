# 케어사이언스 홈페이지

HTML·CSS·JavaScript로 만든 한 페이지 정적 사이트입니다. 설치나 빌드 과정이 없습니다.
`index.html`을 브라우저로 열면 바로 볼 수 있습니다.

## 문의 받는 방법

문의 양식 없이 이메일로 받습니다. "이메일로 문의하기"를 누르면 적을 항목이 채워진 메일 창이 열립니다.

## 이미지

사진 없이 만든 화면입니다. `images/`에는 글자로 만든 탭 아이콘(`favicon.png`)과 링크 공유 미리보기(`og.png`)만 있습니다.

## Vercel 배포

- 사이트 주소: https://carescience-homepage.vercel.app
- GitHub 저장소와 연결되어 있어 `main` 브랜치에 올리면 자동으로 배포됩니다.
- 새로 연결할 때는 Vercel에서 Add New → Project로 이 저장소를 Import하고, 설정은 기본값으로 Deploy합니다.
- 주소가 바뀌면 `index.html`의 `og:url`과 `og:image`도 새 주소로 바꿉니다.

기획안(`docs/`)과 이 문서는 `.vercelignore`에 적혀 있어 사이트에 올라가지 않습니다.
