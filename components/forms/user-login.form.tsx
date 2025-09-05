"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@tymira/components/ui/form";
import { Input } from "@tymira/components/ui/input";
import {
  UserLoginFormSchema,
  UserLoginFormSchemaType,
} from "@tymira/types/login.form";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import UserLoginAction from "@tymira/actions/auth/login.action";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../providers/authStore.provider";

export default function UserLoginForm() {
  const { login } = useAuthStore((state) => state);

  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: UserLoginAction,
    onSuccess: (data, { email }) => {
      login({
        isAuthenticated: true,
        accessToken: data?.access_token as string,
        refreshToken: data?.refresh_token as string,
        email: email,
        username: "--",
      });
      router.push("/dashboard");
    },
  });

  const loginForm = useForm({
    resolver: zodResolver(UserLoginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = React.useCallback(
    (data: UserLoginFormSchemaType) => {
      mutate(data);
    },
    [mutate]
  );

  return (
    <Form {...loginForm}>
      <form
        onSubmit={loginForm.handleSubmit(onSubmit)}
        className="flex flex-col w-full"
      >
        <FormField
          control={loginForm.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={loginForm.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isPending}
          className="bg-primary-sapphire"
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Form>
  );
}
