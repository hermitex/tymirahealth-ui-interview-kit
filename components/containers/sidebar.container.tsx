"use client";

import React, { useCallback } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuItem,
  SidebarTrigger,
} from "@tymira/components/ui/sidebar";
import { Button } from "@tymira/components/ui/button";
import { LucideLogOut } from "lucide-react";
import { useAuthStore } from "../providers/authStore.provider";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@tymira/lib/utils";

export default function SidebarContainer() {
  const { logout } = useAuthStore((state) => state);
  const router = useRouter();
  const pathname = usePathname();

  const isActive = useCallback(
    (itemUrl: string) => {
      return pathname === itemUrl;
    },
    [pathname]
  );

  function handleUseLogout() {
    logout();
    router.push("/");
  }
  return (
    <Sidebar>
      <SidebarHeader className="h-30"></SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="flex flex-col gap-3">
          <SidebarMenuItem
            className={cn(
              "decoration-0 list-none p-3 bg-blue-100 capitalize text-md rounded-md text-center",
              isActive("/dashboard") ? "text-primary-phthalo" : "text-gray-600"
            )}
            onClick={() => router.push("/dashboard")}
          >
            Dashboard
          </SidebarMenuItem>
          <SidebarMenuItem
            className={cn(
              "decoration-0 list-none p-3 bg-blue-100 capitalize text-md rounded-md text-center",
              isActive("/profile") ? "text-primary-phthalo" : "text-gray-600"
            )}
            onClick={() => router.push("/profile")}
          >
            Profile
          </SidebarMenuItem>
          <SidebarMenuItem
            className={cn(
              "decoration-0 list-none p-3 bg-blue-100 capitalize text-md rounded-md text-center",
              isActive("/settings") ? "text-primary-phthalo" : "text-gray-600"
            )}
            onClick={() => router.push("/settings")}
          >
            Settings
          </SidebarMenuItem>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button onClick={handleUseLogout} variant="destructive">
          Logout
          <LucideLogOut />
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
