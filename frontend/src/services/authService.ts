
import { apiRequest } from "./api";

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export async function signup(data: SignupData) {
  return apiRequest("/users/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const formData = new URLSearchParams();

  formData.append("username", email);
  formData.append("password", password);

  return apiRequest("/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData.toString(),
  });
}

export async function refreshSession(): Promise<AuthResponse> {
  return apiRequest("/auth/refresh", {
    method: "POST",
  });
}

export async function logout() {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
}
