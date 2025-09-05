import z from "zod";

export const UserLoginFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type UserLoginFormSchemaType = z.infer<typeof UserLoginFormSchema>;
