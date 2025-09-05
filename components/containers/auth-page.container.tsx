"use client";

import React from "react";
import useAuthenticationProtector from "@tymira/hooks/authentication-protector.hook";

export default function AuthPageLayout({
  children,
  className,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  useAuthenticationProtector();

  return <div className={className}>{children}</div>;
}
