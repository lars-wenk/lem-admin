export const LEM_API_PATHS = {
  session: "/api/v1/session",
  me: "/api/v1/me",
  adminOverview: "/api/v1/admin/overview",
  adminUsers: (params?: { organizationId?: string; status?: "active" | "suspended"; q?: string; limit?: number }) => {
    const query = new URLSearchParams();

    if (params?.organizationId) {
      query.set("organization_id", params.organizationId);
    }

    if (params?.status) {
      query.set("status", params.status);
    }

    if (params?.q) {
      query.set("q", params.q);
    }

    if (params?.limit) {
      query.set("limit", String(params.limit));
    }

    const serialized = query.toString();
    return serialized.length ? `/api/v1/admin/users?${serialized}` : "/api/v1/admin/users";
  },
  organizations: "/api/v1/organizations",
  organizationMembers: (organizationId: string) => `/api/v1/organizations/${organizationId}/members`,
  organizationAiUsageStatus: (organizationId: string) => `/api/v1/organizations/${organizationId}/ai-usage/status`,
  organizationAiUsageHistory: (organizationId: string, limit = 20) =>
    `/api/v1/organizations/${organizationId}/ai-usage/history?limit=${limit}`,
  activity: (params?: { organizationId?: string; limit?: number }) => {
    const query = new URLSearchParams();

    if (params?.organizationId) {
      query.set("organization_id", params.organizationId);
    }

    if (params?.limit) {
      query.set("limit", String(params.limit));
    }

    const serialized = query.toString();
    return serialized.length ? `/api/v1/activity?${serialized}` : "/api/v1/activity";
  },
  workflowRun: (workflowRunId: string) => `/api/v1/workflows/${workflowRunId}`,
  workflowResult: (workflowRunId: string) => `/api/v1/workflows/${workflowRunId}/result`,
  learningDatasets: (params?: { orgId?: string }) => {
    const query = new URLSearchParams();

    if (params?.orgId) {
      query.set("org_id", params.orgId);
    }

    const serialized = query.toString();
    return serialized.length ? `/api/v1/learning-datasets?${serialized}` : "/api/v1/learning-datasets";
  },
  learningDataset: (datasetId: string) => `/api/v1/learning-datasets/${datasetId}`,
  learningDatasetAnalytics: (datasetId: string) => `/api/v1/learning-datasets/${datasetId}/analytics`
} as const;

export interface LemApiOrganizationSummary {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  status: string;
  owner_user_id: string;
  created_at: string;
  updated_at: string;
}

export interface LemApiOrganizationListResponse {
  items: LemApiOrganizationSummary[];
}

export interface LemApiRoleAssignment {
  id: string;
  role: string;
  scope_type: string;
  scope_id: string | null;
  created_at: string;
}

export interface LemApiOrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  membership_status: string;
  joined_at: string | null;
  invited_at?: string | null;
  invited_by?: string | null;
  roles?: LemApiRoleAssignment[];
}

export interface LemApiOrganizationMemberListResponse {
  items: LemApiOrganizationMember[];
}

export interface LemApiOrganizationAiUsageStatus {
  organization_id: string;
  cycle_start_at: string;
  cycle_end_at: string;
  budget_state: "ok" | "near_limit" | "hard_limited";
  monthly_limit_units: number;
  soft_limit_units: number;
  used_units: number;
  remaining_units: number;
  recent_usage_count: number;
}

export interface LemApiOrganizationAiUsageHistoryEntry {
  usage_id: string;
  request_id: string;
  organization_id: string;
  user_id: string | null;
  workflow_run_id: string | null;
  request_correlation_id: string | null;
  provider: string;
  model: string;
  feature_type: string;
  input_units: number;
  output_units: number;
  total_units: number;
  normalized_units: number;
  normalization_basis: string;
  usage_status: string;
  occurred_at: string;
  metadata: Record<string, unknown>;
}

export interface LemApiOrganizationAiUsageHistoryResponse {
  entries: LemApiOrganizationAiUsageHistoryEntry[];
}

export interface LemApiActivityEntry {
  id: string;
  source_type: "thinking_preview" | "workflow_preview";
  organization_id: string;
  team_id?: string;
  canvas_id: string;
  frame_id?: string;
  title: string;
  subtitle: string;
  review_state: "pending" | "accepted" | "rejected" | "deferred" | "not_required";
  status: string;
  created_at: string;
  updated_at: string;
}

export interface LemApiActivityListResponse {
  items: LemApiActivityEntry[];
}

export interface LemApiUserSummary {
  id: string;
  externalSubjectId: string;
  primaryEmail: string;
  status: "active" | "suspended";
  createdAt: string;
  updatedAt: string;
}

export interface LemApiMeResponse {
  user: LemApiUserSummary;
  displayName: string;
  avatarUrl: string | null;
  locale: string;
  timeZone: string;
  preferences: Record<string, unknown>;
}

export interface LemApiSessionResponse {
  user: LemApiUserSummary;
  memberships: {
    organizations: Array<{ organizationId: string; membershipStatus: string }>;
    teams: Array<{ teamId: string; membershipStatus: string }>;
  };
  roles: Array<{ id: string; role: string; scopeType: string; scopeId: string | null; createdAt: string }>;
  accessibleScopes: {
    organizationIds: string[];
    teamIds: string[];
    dashboardIds: string[];
    canvasIds: string[];
  };
}

export interface LemApiAdminUserListItem {
  user: LemApiUserSummary;
  profile: {
    userId: string;
    displayName: string;
    avatarUrl: string | null;
    locale: string;
    timeZone: string;
    preferences: Record<string, unknown>;
  };
  memberships: {
    organizations: Array<{ organizationId: string; membershipStatus: string }>;
    teams: Array<{ teamId: string; membershipStatus: string }>;
  };
  roles: Array<{ id: string; role: string; scopeType: string; scopeId: string | null; createdAt: string }>;
}

export interface LemApiAdminUserListResponse {
  items: LemApiAdminUserListItem[];
}

export interface LemApiAdminOverviewResponse {
  generated_at: string;
  summary: {
    active_users_7d: number;
    active_organizations: number;
    ai_requests_24h: number;
    tokens_24h: number;
    ai_quality_score: number | null;
    workflow_success_rate: number | null;
  };
  token_series: Array<{
    label: string;
    value: number;
  }>;
  quality_breakdown: Array<{
    label: string;
    value: number;
  }>;
  alerts: Array<{
    id: string;
    title: string;
    severity: "critical" | "high" | "medium" | "low";
    source: string;
    status: "open" | "acknowledged" | "resolved";
    updated_at: string;
  }>;
}

export const LEM_PLATFORM_PATHS = {
  session: "/v1/session",
  organizations: "/v1/organizations",
  organizationTeams: (organizationId: string) => `/v1/organizations/${organizationId}/teams`
} as const;

export const LEM_THINKING_PATHS = {
  adminQualitySummary: (params?: { organizationId?: string; windowDays?: number; limit?: number }) => {
    const query = new URLSearchParams();

    if (params?.organizationId) {
      query.set("organization_id", params.organizationId);
    }

    if (params?.windowDays) {
      query.set("window_days", String(params.windowDays));
    }

    if (params?.limit) {
      query.set("limit", String(params.limit));
    }

    const serialized = query.toString();
    return serialized.length ? `/internal/thinking/admin/quality/summary?${serialized}` : "/internal/thinking/admin/quality/summary";
  },
  adminTokenUsage: (params?: { organizationId?: string; windowDays?: number; limit?: number }) => {
    const query = new URLSearchParams();

    if (params?.organizationId) {
      query.set("organization_id", params.organizationId);
    }

    if (params?.windowDays) {
      query.set("window_days", String(params.windowDays));
    }

    if (params?.limit) {
      query.set("limit", String(params.limit));
    }

    const serialized = query.toString();
    return serialized.length ? `/internal/thinking/admin/token-usage?${serialized}` : "/internal/thinking/admin/token-usage";
  }
} as const;

export interface LemThinkingQualityBreakdownEntry {
  key: string;
  requests: number;
  completed: number;
  failed: number;
  helpful: number;
  unhelpful: number;
  pending_review: number;
  deferred: number;
  acceptance_rate: number | null;
  average_confidence: number | null;
  average_latency_ms: number | null;
}

export interface LemThinkingQualitySummaryResponse {
  generated_at: string;
  window_days: number;
  summary: {
    total_requests: number;
    completed_requests: number;
    failed_requests: number;
    helpful_count: number;
    unhelpful_count: number;
    pending_review_count: number;
    deferred_count: number;
    acceptance_rate: number | null;
    average_confidence: number | null;
    average_latency_ms: number | null;
    retrieval_coverage_rate: number | null;
    citation_coverage_rate: number | null;
  };
  by_operation: LemThinkingQualityBreakdownEntry[];
  by_model: LemThinkingQualityBreakdownEntry[];
  by_organization: LemThinkingQualityBreakdownEntry[];
}

export interface LemThinkingTokenUsageBreakdownEntry {
  key: string;
  requests: number;
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  average_tokens_per_request: number | null;
}

export interface LemThinkingTokenUsageSeriesEntry {
  label: string;
  requests: number;
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
}

export interface LemThinkingTokenUsageSummaryResponse {
  generated_at: string;
  window_days: number;
  summary: {
    total_requests: number;
    total_input_tokens: number;
    total_output_tokens: number;
    total_tokens: number;
    average_tokens_per_request: number | null;
  };
  series: LemThinkingTokenUsageSeriesEntry[];
  by_operation: LemThinkingTokenUsageBreakdownEntry[];
  by_model: LemThinkingTokenUsageBreakdownEntry[];
  by_organization: LemThinkingTokenUsageBreakdownEntry[];
}

export interface LemApiLearningDatasetSummary {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  subcategory: string | null;
  type: "snippet" | "template";
  scope: "org_private" | "org_shared" | "platform_curated";
  status: string;
  sourceCanvasId: string;
  sourceBoardId: string | null;
  sourceOrgId: string;
  sourceElementIds: string[];
  syncStatus: string;
  updatedAt: string;
}

export interface LemApiLearningDatasetListResponse {
  items: LemApiLearningDatasetSummary[];
}


export interface LemApiLearningDatasetVersion {
  id: string;
  datasetId: string;
  versionNumber: number;
  normalizedPayload: Record<string, unknown>;
  contentHash: string;
  structureHash: string;
  sourceHash: string;
  metadataHash: string;
  createdBy: string;
  createdAt: string;
  changeReason: string | null;
}

export interface LemApiLearningDatasetSyncState {
  datasetId: string;
  driftStatus: "none" | "stale" | "orphaned_source";
  syncStatus: string;
  lastCheckedAt: string | null;
  lastSyncedAt: string | null;
  lastSourceHash: string;
  lastContentHash: string;
  syncJobId: string | null;
  lastError: string | null;
  lastIndexedVersionId: string | null;
  lastIndexedChunkCount: number | null;
  lastIndexedPointCount: number | null;
  lastIndexedResourceType: string | null;
  lastSuccessfulIndexJobId: string | null;
}

export interface LemApiLearningDatasetDetailResponse {
  dataset: LemApiLearningDatasetSummary & {
    orgId: string;
    semanticKeywords: string[];
    semanticSummary: string | null;
    templateFlags: Record<string, boolean>;
    createdBy: string;
    createdAt: string;
    deletedAt: string | null;
    currentVersionId: string;
  };
  currentVersion: LemApiLearningDatasetVersion;
  versions: LemApiLearningDatasetVersion[];
  syncState: LemApiLearningDatasetSyncState;
}


export interface LemApiLearningDatasetAnalyticsSummary {
  datasetId: string;
  retrievedCount: number;
  suggestedCount: number;
  shownCount: number;
  appliedCount: number;
  dismissedCount: number;
  referencedInOutputCount: number;
  lastRetrievedAt: string | null;
  totalUsageEvents: number;
}
