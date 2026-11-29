import { AuthGuard } from "../../components/layout/auth-guard";
import { LoginPage } from "../../features/auth/login-page";

export default function LoginRoute() {
  return <AuthGuard requireLogin={false}><LoginPage /></AuthGuard>;
}
