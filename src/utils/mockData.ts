import type { Project } from "@app-types/index";
import { SECTORS, ZONES } from "@constants/config";

const projectStages: ("Lead" | "Negotiation" | "Contract" | "Active" | "Completed")[] = ["Lead", "Negotiation", "Contract", "Active", "Completed"];
const statesList = Object.values(ZONES).flatMap((z) => z.states);

export const generateMockProjects = (count: number): Project[] => {
  const projects: Project[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const sector = SECTORS[Math.floor(Math.random() * SECTORS.length)];
    const zoneKey = Object.keys(ZONES)[Math.floor(Math.random() * 4)] as keyof typeof ZONES;
    const zone = ZONES[zoneKey];
    const state = zone.states[Math.floor(Math.random() * zone.states.length)];

    projects.push({
      id: `proj-${i + 1}`,
      name: `Project ${sector} ${i + 1}`,
      sector,
      zone: zone.name,
      state,
      contact: `Contact Person ${i + 1}`,
      email: `contact${i + 1}@business.com`,
      phone: `+91${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
      stage: projectStages[Math.floor(Math.random() * projectStages.length)],
      uploadedAt: new Date(now.getTime() - Math.random() * 24 * 60 * 60 * 1000),
      description: `Business opportunity in ${sector} sector located in ${state}`,
      budget: Math.floor(Math.random() * 10000000 + 100000),
    });
  }

  return projects;
};

export const groupProjectsByZone = (projects: Project[]) => {
  return {
    north: projects.filter((p) => p.zone === "North"),
    east: projects.filter((p) => p.zone === "East"),
    west: projects.filter((p) => p.zone === "West"),
    south: projects.filter((p) => p.zone === "South"),
  };
};

export const groupProjectsBySector = (projects: Project[]) => {
  const grouped: Record<string, Project[]> = {};
  SECTORS.forEach((sector) => {
    grouped[sector] = projects.filter((p) => p.sector === sector);
  });
  return grouped;
};

export const groupProjectsByState = (projects: Project[]) => {
  const grouped: Record<string, Project[]> = {};
  statesList.forEach((state) => {
    grouped[state] = projects.filter((p) => p.state === state);
  });
  return grouped;
};
