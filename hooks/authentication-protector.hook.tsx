"use client";

import React from "react";
import { useAuthStore } from "@tymira/components/providers/authStore.provider";
import { usePathname, useRouter } from "next/navigation";

export default function useAuthenticationProtector() {
  const AUTH_STORE = useAuthStore((state) => state);
  const router = useRouter();
  const currentPath = usePathname();

  React.useEffect(() => {
    // Check if the user is authenticated
    if (!AUTH_STORE.isAuthenticated && currentPath !== "/") {
      // Redirect to the login page
      router.push("/");
    } else if (AUTH_STORE.isAuthenticated && currentPath === "/") {
      router.push("/dashboard");
    }
  }, [AUTH_STORE.isAuthenticated, currentPath]);
}
