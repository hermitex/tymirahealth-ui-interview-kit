"use server";

import {
  GlobalErrorResponse,
  UserLoginSuccessResponse,
} from "@tymira/types/login.api";
import { UserLoginFormSchemaType } from "@tymira/types/login.form";
import { API_URL } from "@tymira/utlis/env_variables.config";

export default async function UserLoginAction(
  formData: UserLoginFormSchemaType
): Promise<UserLoginSuccessResponse | null> {
  let loginResponse: UserLoginSuccessResponse | null = null;

  return {
    access_expires_at: "2024-10-06T14:26:21.589Z",
    access_token: "your_access_token_here",
    active_role_id: "role_id_here",
    refresh_expires_at: "2024-11-05T14:26:21.589Z",
    refresh_token: "your_refresh_token_here",
    success: true,
    token_type: "bearer",
    user_id: "user_id_here",
  };

  try {
    const res = await fetch(`${API_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    if (res !== null && res.status !== 200) {
      const errorMessage = res.json() as Promise<GlobalErrorResponse>;
      const errorDetail = await errorMessage;
      const errorMsg = errorDetail.detail.map((err) => err.msg).join(", ");
      throw new Error(`Login failed: ${errorMsg}`);
    }

    loginResponse = (await res.json()) as UserLoginSuccessResponse;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }

  return loginResponse;
}
