export type UserLoginSuccessResponse = {
  access_token: string;
  refresh_token: string;
  token_type: "bearer";
  active_role_id: string;
  user_id: string;
  access_expires_at: string;
  refresh_expires_at: string;
  success: boolean;
};

export type GlobalErrorResponse = {
  detail: {
    loc: [string, number];
    msg: string;
    type: string;
  }[];
};
