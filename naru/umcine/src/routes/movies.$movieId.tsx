import { createFileRoute } from "@tanstack/react-router";
import { MovieDetailPage } from "../features/movies/movie-detail-page";

export const Route = createFileRoute("/movies/$movieId")({
  component: MovieDetailPage,
});
