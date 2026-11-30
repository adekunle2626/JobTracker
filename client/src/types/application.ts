// import type { User } from "./auth";

export interface Application {
  jobType: string;
  company: string;
  location: string;
  position: string;
  description: string;
}

export interface ApplicationUser {
  _id: string;
  name: string;
  email: string;
}

export interface ApplicationResponse {
  _id: string;
  jobType: string;
  company: string;
  location: string;
  position: string;
  description: string;
  user: ApplicationUser;
  status: "applied" | "assessment" | "offered" | "rejected";
  applicationDate: string;
}
