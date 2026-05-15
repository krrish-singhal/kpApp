export interface Project {
  id: string;
  name: string;
  sector: string;
  zone: string;
  state: string;
  contact: string;
  email: string;
  phone: string;
  stage: "Lead" | "Negotiation" | "Contract" | "Active" | "Completed";
  uploadedAt: Date;
  description: string;
  budget: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  membershipId: string;
  membershipStatus: "active" | "inactive" | "expired";
  membershipValidUntil: Date;
}

export interface Membership {
  id: string;
  userId: string;
  planId: string;
  startDate: Date;
  endDate: Date;
  status: "active" | "inactive" | "expired";
  savedProjects: string[];
  downloadCount: number;
}
