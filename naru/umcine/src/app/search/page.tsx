import { Suspense } from "react";
import { SearchPage } from "../../features/movies/search-page";

type PageProps = { searchParams: Promise<{ query?: string | string[] }> };

export default function MovieSearchPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<p role="status">영화 검색을 준비하는 중이에요.</p>}>
      <SearchScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchScreen({ searchParams }: PageProps) {
  const { query } = await searchParams;
  return <SearchPage query={typeof query === "string" ? query : undefined} />;
}
