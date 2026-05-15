import { create } from "zustand";
import type { Project } from "@app-types/index";
import { generateMockProjects } from "@utils/mockData";

interface AppStore {
  projects: Project[];
  filteredProjects: Project[];
  searchQuery: string;
  selectedZone: string | null;
  selectedSector: string | null;
  selectedState: string | null;
  userZone: string;

  setProjects: (projects: Project[]) => void;
  setFilteredProjects: (projects: Project[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedZone: (zone: string | null) => void;
  setSelectedSector: (sector: string | null) => void;
  setSelectedState: (state: string | null) => void;
  setUserZone: (zone: string) => void;

  initializeProjects: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  projects: [],
  filteredProjects: [],
  searchQuery: "",
  selectedZone: null,
  selectedSector: null,
  selectedState: null,
  userZone: "north",

  setProjects: (projects) => set({ projects }),
  setFilteredProjects: (projects) => set({ filteredProjects: projects }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedZone: (zone) => set({ selectedZone: zone }),
  setSelectedSector: (sector) => set({ selectedSector: sector }),
  setSelectedState: (state) => set({ selectedState: state }),
  setUserZone: (zone) => set({ userZone: zone }),

  initializeProjects: () => {
    const mockProjects = generateMockProjects(100);
    set({ projects: mockProjects, filteredProjects: mockProjects });
  },
}));

interface MembershipStore {
  isMember: boolean;
  membershipPlan: string | null;
  membershipValidUntil: Date | null;
  savedProjects: string[];

  setMembership: (plan: string, validUntil: Date) => void;
  removeMembership: () => void;
  saveProject: (projectId: string) => void;
  removeProject: (projectId: string) => void;
}

export const useMembershipStore = create<MembershipStore>((set) => ({
  isMember: false,
  membershipPlan: null,
  membershipValidUntil: null,
  savedProjects: [],

  setMembership: (plan, validUntil) =>
    set({ isMember: true, membershipPlan: plan, membershipValidUntil: validUntil }),
  removeMembership: () =>
    set({ isMember: false, membershipPlan: null, membershipValidUntil: null }),
  saveProject: (projectId) =>
    set((state) => ({
      savedProjects: [...new Set([...state.savedProjects, projectId])],
    })),
  removeProject: (projectId) =>
    set((state) => ({
      savedProjects: state.savedProjects.filter((id) => id !== projectId),
    })),
}));
