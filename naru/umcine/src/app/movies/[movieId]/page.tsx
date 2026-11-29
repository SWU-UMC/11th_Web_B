import { Suspense } from "react";
import { MovieDetailPage } from "../../../features/movies/movie-detail-page";

type PageProps = { params: Promise<{ movieId: string }> };

export default function MoviePage({ params }: PageProps) {
  return (
    <Suspense fallback={<p role="status">영화 정보를 불러오는 중이에요.</p>}>
      <MovieScreen params={params} />
    </Suspense>
  );
}

async function MovieScreen({ params }: PageProps) {
  const { movieId } = await params;
  return <MovieDetailPage movieId={movieId} />;
}
