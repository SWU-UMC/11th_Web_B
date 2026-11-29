import type { NextRequest } from "next/server";

function isMoviePath(path: string[]) {
  return (
    (path.length === 2 && path[0] === "movie" &&
      (path[1] === "popular" || (/^\d+$/.test(path[1]) && Number.isSafeInteger(Number(path[1])) && Number(path[1]) > 0))) ||
    (path.length === 2 && path[0] === "search" && path[1] === "movie")
  );
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path = [] } = await params;
  if (!isMoviePath(path)) {
    return Response.json({ message: "지원하지 않는 영화 요청이에요." }, { status: 404 });
  }

  const token = process.env.TMDB_ACCESS_TOKEN ?? process.env.VITE_TMDB_ACCESS_TOKEN;
  const baseUrl = process.env.TMDB_API_BASE_URL ?? process.env.VITE_TMDB_API_BASE_URL;
  if (!token || !baseUrl) {
    return Response.json({ message: "TMDB 환경 변수가 필요해요." }, { status: 500 });
  }

  try {
    const url = new URL(`/3/${path.join("/")}`, baseUrl);
    url.searchParams.set("language", "ko-KR");
    for (const key of ["page", "query"]) {
      const value = request.nextUrl.searchParams.get(key);
      if (value !== null) url.searchParams.set(key, value);
    }
    const response = await fetch(url, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      signal: AbortSignal.timeout(10_000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: { "Content-Type": response.headers.get("Content-Type") ?? "application/json" },
    });
  } catch {
    return Response.json({ message: "영화 API에 연결하지 못했어요." }, { status: 502 });
  }
}
