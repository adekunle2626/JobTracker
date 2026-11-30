export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface AuthResponse {
  user: User;
  accesToken: string;
  refreshToken: string;
}
