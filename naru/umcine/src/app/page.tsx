import { Suspense } from "react";
import { MovieListPage } from "../features/movies/movie-list-page";

type PageProps = { searchParams: Promise<{ page?: string | string[] }> };

export default function HomePage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<p role="status">영화 목록을 불러오는 중이에요.</p>}>
      <MovieListScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function MovieListScreen({ searchParams }: PageProps) {
  const { page } = await searchParams;
  const parsedPage = typeof page === "string" && /^\d+$/.test(page) ? Number(page) : 1;

  return <MovieListPage page={Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1} />;
}
