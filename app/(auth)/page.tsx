"use client";

import UserLoginForm from "@tymira/components/forms/user-login.form";
import AuthPageLayout from "@tymira/components/containers/auth-page.container";
import useAuthenticationProtector from "@tymira/hooks/authentication-protector.hook";

export default function LoginPage() {
  useAuthenticationProtector();

  return (
    <AuthPageLayout className="flex flex-col w-full items-center justify-center gap-3 p-2">
      <h1 className="text-5xl font-bold mb-2">
        Welcome to{" "}
        <span className="text-primary-phthalo font-bold">TymiraHealth 360</span>
      </h1>
      <p className="text-lg text-gray-800">
        This is the login page to for health providers. please log in with your
        credentials to continue.
      </p>
      <UserLoginForm />
    </AuthPageLayout>
  );
}
