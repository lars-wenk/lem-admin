import { loadAIQualitySummary, loadAITokenUsageSummary, loadLearningDatasetAnalytics, loadLearningDatasetDetail, loadLearningDatasets, loadOrganizations, loadOverview, loadUsers } from "@/lib/admin-api";
import { mockAuditLogs, mockOrganizations, mockPrompts, mockServices } from "@/lib/mock-data";
import { LearningDatasetAdminDetailRecord, LearningDatasetAdminRecord } from "@/lib/types";

export async function getOverviewData() {
  return loadOverview();
}

export async function getOrganizations() {
  return loadOrganizations();
}

export async function getOrganization(id: string) {
  const organizations = await loadOrganizations();
  return organizations.find((org) => org.id === id) ?? mockOrganizations.find((org) => org.id === id) ?? null;
}

export async function getUsers() {
  return loadUsers();
}

export async function getUser(id: string) {
  const users = await loadUsers();
  return users.find((user) => user.id === id) ?? null;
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

export async function getAIQualitySummary() {
  return loadAIQualitySummary();
}

export async function getAITokenUsageSummary() {
  return loadAITokenUsageSummary();
}


export async function getLearningDatasets(orgId?: string): Promise<LearningDatasetAdminRecord[]> {
  const payload = await loadLearningDatasets(orgId);
  const items = payload?.items ?? [];

  return items.map((item) => ({
    id: item.id,
    title: item.title,
    type: item.type,
    scope: item.scope,
    status: item.status,
    syncStatus: item.syncStatus,
    category: item.category,
    subcategory: item.subcategory,
    sourceCanvasId: item.sourceCanvasId,
    sourceBoardId: item.sourceBoardId,
    sourceOrgId: item.sourceOrgId,
    sourceElementCount: item.sourceElementIds.length,
    updatedAt: item.updatedAt
  }));
}


export async function getLearningDatasetDetail(datasetId: string): Promise<LearningDatasetAdminDetailRecord | null> {
  const [detail, analytics] = await Promise.all([loadLearningDatasetDetail(datasetId), loadLearningDatasetAnalytics(datasetId)]);
  if (!detail) {
    return null;
  }

  return {
    id: detail.dataset.id,
    title: detail.dataset.title,
    description: detail.dataset.description,
    type: detail.dataset.type,
    scope: detail.dataset.scope,
    status: detail.dataset.status,
    syncStatus: detail.dataset.syncStatus,
    category: detail.dataset.category,
    subcategory: detail.dataset.subcategory,
    sourceCanvasId: detail.dataset.sourceCanvasId,
    sourceBoardId: detail.dataset.sourceBoardId,
    sourceOrgId: detail.dataset.sourceOrgId,
    sourceElementCount: detail.dataset.sourceElementIds.length,
    sourceElementIds: detail.dataset.sourceElementIds,
    updatedAt: detail.dataset.updatedAt,
    semanticKeywords: detail.dataset.semanticKeywords,
    semanticSummary: detail.dataset.semanticSummary,
    templateFlags: detail.dataset.templateFlags,
    createdBy: detail.dataset.createdBy,
    createdAt: detail.dataset.createdAt,
    deletedAt: detail.dataset.deletedAt,
    currentVersionId: detail.dataset.currentVersionId,
    currentVersionNumber: detail.currentVersion.versionNumber,
    versionCount: detail.versions.length,
    contentHash: detail.currentVersion.contentHash,
    structureHash: detail.currentVersion.structureHash,
    metadataHash: detail.currentVersion.metadataHash,
    driftStatus: detail.syncState.driftStatus,
    lastCheckedAt: detail.syncState.lastCheckedAt,
    lastSyncedAt: detail.syncState.lastSyncedAt,
    syncJobId: detail.syncState.syncJobId,
    lastError: detail.syncState.lastError,
    lastIndexedVersionId: detail.syncState.lastIndexedVersionId,
    lastIndexedChunkCount: detail.syncState.lastIndexedChunkCount,
    lastIndexedPointCount: detail.syncState.lastIndexedPointCount,
    lastIndexedResourceType: detail.syncState.lastIndexedResourceType,
    lastSuccessfulIndexJobId: detail.syncState.lastSuccessfulIndexJobId,
    retrievedCount: analytics?.retrievedCount ?? 0,
    suggestedCount: analytics?.suggestedCount ?? 0,
    shownCount: analytics?.shownCount ?? 0,
    appliedCount: analytics?.appliedCount ?? 0,
    dismissedCount: analytics?.dismissedCount ?? 0,
    referencedInOutputCount: analytics?.referencedInOutputCount ?? 0,
    lastRetrievedAt: analytics?.lastRetrievedAt ?? null,
    totalUsageEvents: analytics?.totalUsageEvents ?? 0
  };
}
