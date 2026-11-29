"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthReady } from "../../app/providers";
import { useAuthStore } from "../../stores/auth-store";

export function AuthGuard({
  children,
  requireLogin,
}: {
  children: ReactNode;
  requireLogin: boolean;
}) {
  const router = useRouter();
  const authReady = useAuthReady();
  const accessToken = useAuthStore((state) => state.accessToken);
  const canAccess = Boolean(accessToken) === requireLogin;

  useEffect(() => {
    if (authReady && !canAccess) {
      router.replace(requireLogin ? "/login" : "/");
    }
  }, [authReady, canAccess, requireLogin, router]);

  return authReady && canAccess ? children : <p role="status">로그인 상태를 확인하는 중이에요.</p>;
}
