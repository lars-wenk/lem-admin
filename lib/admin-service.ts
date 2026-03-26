import { mockAuditLogs, mockOrganizations, mockOverview, mockPrompts, mockServices, mockUsers } from "@/lib/mock-data";

export async function getOverviewData() {
  return mockOverview;
}

export async function getOrganizations() {
  return mockOrganizations;
}

export async function getOrganization(id: string) {
  return mockOrganizations.find((org) => org.id === id) ?? null;
}

export async function getUsers() {
  return mockUsers;
}

export async function getUser(id: string) {
  return mockUsers.find((user) => user.id === id) ?? null;
}

export async function getHealthServices() {
  return mockServices;
}

export async function getPrompts() {
  return mockPrompts;
}

export async function getAuditLogs() {
  return mockAuditLogs;
}
