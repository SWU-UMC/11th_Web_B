# UMCine

Next.js App Router 기반 영화 탐색 앱입니다.

## 로컬 실행

Node.js 24와 pnpm을 사용합니다.

```sh
pnpm install
pnpm dev
```

앱은 `http://localhost:3001`에서 실행합니다. 회원 API는 기본적으로 `http://localhost:3000/`에 요청합니다. 다른 주소를 쓰면 `NEXT_PUBLIC_API_BASE_URL`을 설정하고, 백엔드 CORS 설정에서 앱의 출처를 허용합니다.

`.env.local`에 `TMDB_API_BASE_URL`과 `TMDB_ACCESS_TOKEN`을 설정합니다. 기존 `VITE_TMDB_API_BASE_URL`과 `VITE_TMDB_ACCESS_TOKEN`도 서버에서 읽을 수 있습니다. 이전에 `VITE_API_BASE_URL`로 기본값 이외의 회원 API 주소를 사용했다면 `NEXT_PUBLIC_API_BASE_URL`로 옮깁니다.

## 검증

```sh
pnpm lint
pnpm test
pnpm build
pnpm start
```
