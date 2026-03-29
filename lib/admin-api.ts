import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import {
  LemApiAdminOverviewResponse,
  LemApiAdminUserListItem,
  LemApiAdminUserListResponse,
  LemThinkingQualitySummaryResponse,
  LemThinkingTokenUsageSummaryResponse,
  LEM_THINKING_PATHS,
  LEM_API_PATHS,
  LemApiActivityEntry,
  LemApiActivityListResponse,
  LemApiLearningDatasetAnalyticsSummary,
  LemApiLearningDatasetDetailResponse,
  LemApiLearningDatasetListResponse,
  LemApiMeResponse,
  LemApiOrganizationAiUsageHistoryEntry,
  LemApiOrganizationAiUsageHistoryResponse,
  LemApiOrganizationAiUsageStatus,
  LemApiOrganizationListResponse,
  LemApiOrganizationMember,
  LemApiOrganizationMemberListResponse
} from "@/lib/service-contracts";
import { AdminIdentity, ChartPoint, MetricCard, OrganizationRecord, OverviewPayload, UserRecord } from "@/lib/types";
import { mockOverview, mockOrganizations, mockUsers } from "@/lib/mock-data";

type JsonRecord = Record<string, unknown>;

type ServiceKey = "platform" | "api" | "thinking" | "workflow";

const serviceBaseUrls: Record<ServiceKey, string | undefined> = {
  platform: process.env.LEMSVC_PLATFORM_BASE_URL,
  api: process.env.LEMSVC_API_BASE_URL,
  thinking: process.env.LEMSVC_THINKING_BASE_URL,
  workflow: process.env.LEMSVC_WORKFLOW_BASE_URL
};

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }

  return fallback;
}

function asStringArray(value: unknown): string[] {
  return asArray(value).map((item) => asString(item)).filter(Boolean);
}

function pickList(payload: unknown, keys: string[]): unknown[] {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (!isRecord(payload)) {
    return [];
  }

  for (const key of keys) {
    const direct = payload[key];
    if (Array.isArray(direct)) {
      return direct;
    }

    if (isRecord(direct)) {
      const nested = direct.items;
      if (Array.isArray(nested)) {
        return nested;
      }
    }
  }

  if (isRecord(payload.data) && Array.isArray(payload.data.items)) {
    return payload.data.items;
  }

  return Array.isArray(payload.data) ? payload.data : [];
}

function envBaseUrl(service: ServiceKey): string | null {
  const baseUrl = serviceBaseUrls[service];
  return baseUrl && baseUrl.length > 0 ? baseUrl.replace(/\/+$/, "") : null;
}

async function getAdminRequestContext(): Promise<{ identity: AdminIdentity | null; accessToken: string | null }> {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return { identity: null, accessToken: null };
  }

  return {
    identity: {
      id: session.user.id,
      email: session.user.email ?? "",
      displayName: session.user.name ?? session.user.email ?? "Unknown admin",
      roles: session.user.roles as AdminIdentity["roles"],
      orgScopes: session.user.orgScopes
    },
    accessToken: session.accessToken ?? null
  };
}

async function fetchServicePath(service: ServiceKey, path: string, accessToken: string | null): Promise<unknown | null> {
  const baseUrl = envBaseUrl(service);

  if (!baseUrl) {
    return null;
  }

  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      Accept: "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
    },
    cache: "no-store"
  }).catch(() => null);

  if (!response || !response.ok) {
    return null;
  }

  return response.json().catch(() => null);
}

async function fetchFirstAvailable(
  candidates: Array<{ service: ServiceKey; path: string }>,
  accessToken: string | null
): Promise<unknown | null> {
  for (const candidate of candidates) {
    const payload = await fetchServicePath(candidate.service, candidate.path, accessToken);
    if (payload) {
      return payload;
    }
  }

  return null;
}

function normalizeOrganization(record: unknown): OrganizationRecord | null {
  if (!isRecord(record)) {
    return null;
  }

  const id = asString(record.id || record.orgId || record.organizationId);
  const name = asString(record.name || record.displayName);

  if (!id || !name) {
    return null;
  }

  return {
    id,
    name,
    slug: asString(record.slug || record.handle, id),
    status:
      asString(record.status, "active") === "suspended"
        ? "suspended"
        : asString(record.status, "active") === "trial"
          ? "trial"
          : "active",
    createdAt: asString(record.createdAt || record.created_at || record.createdDate, ""),
    users: asNumber(record.users || record.userCount || record.memberCount),
    workspaces: asNumber(record.workspaces || record.workspaceCount),
    canvases: asNumber(record.canvases || record.canvasCount),
    sources: asNumber(record.sources || record.sourceCount),
    storageGb: asNumber(record.storageGb || record.storageGB || record.storage_usage_gb),
    monthlyTokens: asNumber(record.monthlyTokens || record.tokenUsage || record.monthlyTokenUsage),
    aiScore: asNumber(record.aiScore || record.aiQualityScore),
    workflowSuccessRate: asNumber(record.workflowSuccessRate || record.workflow_success_rate),
    featureFlags: asStringArray(record.featureFlags || record.features || record.flags)
  };
}

function normalizeUser(record: unknown): UserRecord | null {
  if (!isRecord(record)) {
    return null;
  }

  const id = asString(record.id || record.userId);
  const email = asString(record.email);

  if (!id || !email) {
    return null;
  }

  return {
    id,
    name: asString(record.name || record.displayName || record.fullName, email),
    email,
    status:
      asString(record.status, "active") === "disabled"
        ? "disabled"
        : asString(record.status, "active") === "invited"
          ? "invited"
          : "active",
    organizations: asStringArray(record.organizations || record.organizationNames || record.orgNames),
    roles: asStringArray(record.roles || record.roleNames || record.permissions),
    lastActiveAt: asString(record.lastActiveAt || record.last_active_at || record.lastSeenAt),
    monthlyTokens: asNumber(record.monthlyTokens || record.tokenUsage || record.monthlyTokenUsage),
    aiInteractions: asNumber(record.aiInteractions || record.aiInteractionCount || record.aiRequests)
  };
}

function normalizeAdminDirectoryUser(record: LemApiAdminUserListItem, organizations: OrganizationRecord[]): UserRecord {
  const organizationNames = record.memberships.organizations
    .map((membership) => organizations.find((organization) => organization.id === membership.organizationId)?.name)
    .filter((name): name is string => Boolean(name));

  return {
    id: record.user.id,
    name: record.profile.displayName || record.user.primaryEmail,
    email: record.user.primaryEmail,
    status: record.user.status === "suspended" ? "disabled" : "active",
    organizations: organizationNames,
    roles: Array.from(new Set(record.roles.map((role) => role.role))),
    lastActiveAt: record.user.updatedAt,
    monthlyTokens: 0,
    aiInteractions: 0
  };
}

function mergeOrganizations(primary: OrganizationRecord[], overlays: OrganizationRecord[]): OrganizationRecord[] {
  const byId = new Map(primary.map((record) => [record.id, record]));

  for (const overlay of overlays) {
    const current = byId.get(overlay.id);
    byId.set(overlay.id, current ? { ...current, ...overlay, featureFlags: overlay.featureFlags.length ? overlay.featureFlags : current.featureFlags } : overlay);
  }

  return Array.from(byId.values());
}

function applyOrgScope(organizations: OrganizationRecord[], identity: AdminIdentity | null): OrganizationRecord[] {
  if (!identity || identity.roles.includes("platform_super_admin")) {
    return organizations;
  }

  return organizations.filter((organization) => identity.orgScopes.includes(organization.id));
}

function applyUserScope(users: UserRecord[], organizations: OrganizationRecord[], identity: AdminIdentity | null): UserRecord[] {
  if (!identity || identity.roles.includes("platform_super_admin")) {
    return users;
  }

  const allowedOrgNames = new Set(
    organizations.filter((organization) => identity.orgScopes.includes(organization.id)).map((organization) => organization.name)
  );

  return users.filter((user) => user.organizations.some((organization) => allowedOrgNames.has(organization)));
}

function deriveOverview(
  organizations: OrganizationRecord[],
  users: UserRecord[],
  summaryPayload: unknown,
  tokenSeriesPayload: unknown,
  qualityPayload: unknown
): OverviewPayload {
  const summary = isRecord(summaryPayload) ? summaryPayload : {};
  const requestsDelta = asString(summary.aiRequestsDelta) || mockOverview.metrics[2]?.delta || "";
  const tokensDelta = asString(summary.tokensDelta) || mockOverview.metrics[3]?.delta || "";
  const qualityDelta = asString(summary.aiQualityDelta) || mockOverview.metrics[4]?.delta || "";
  const workflowDelta = asString(summary.workflowSuccessDelta) || mockOverview.metrics[5]?.delta || "";
  const metrics: MetricCard[] = [
    {
      id: "active-users",
      label: "Active users (7d)",
      value: asNumber(summary.activeUsers7d, users.length).toLocaleString(),
      delta: asString(summary.activeUsersDelta, `${users.length} visible in scope`),
      tone: "good"
    },
    {
      id: "active-orgs",
      label: "Active orgs",
      value: asNumber(summary.activeOrganizations, organizations.length).toLocaleString(),
      delta: asString(summary.activeOrganizationsDelta, `${organizations.length} visible in scope`),
      tone: "good"
    },
    {
      id: "requests",
      label: "AI requests (24h)",
      value: asString(summary.aiRequests24h, mockOverview.metrics[2]?.value ?? "0"),
      delta: requestsDelta,
      tone: "default"
    },
    {
      id: "tokens",
      label: "Tokens (24h)",
      value: asString(summary.tokens24h, mockOverview.metrics[3]?.value ?? "0"),
      delta: tokensDelta,
      tone: "warn"
    },
    {
      id: "ai-score",
      label: "AI quality score",
      value: asString(summary.aiQualityScore, mockOverview.metrics[4]?.value ?? "0"),
      delta: qualityDelta,
      tone: "warn"
    },
    {
      id: "workflow-health",
      label: "Workflow success",
      value: asString(summary.workflowSuccessRate, mockOverview.metrics[5]?.value ?? "0"),
      delta: workflowDelta,
      tone: "warn"
    }
  ];

  const tokenUsage = pickList(tokenSeriesPayload, ["points", "series", "tokenUsage", "data"])
    .map((point) => {
      if (!isRecord(point)) {
        return null;
      }

      return {
        label: asString(point.label || point.day || point.date),
        value: asNumber(point.value || point.tokens || point.total)
      } satisfies ChartPoint;
    })
    .filter((point): point is ChartPoint => Boolean(point?.label));

  const aiQuality = pickList(qualityPayload, ["points", "series", "ratings", "data"])
    .map((point) => {
      if (!isRecord(point)) {
        return null;
      }

      return {
        label: asString(point.label || point.name || point.metric),
        value: asNumber(point.value || point.count || point.score)
      } satisfies ChartPoint;
    })
    .filter((point): point is ChartPoint => Boolean(point?.label));

  return {
    metrics,
    tokenUsage: tokenUsage.length ? tokenUsage : mockOverview.tokenUsage,
    aiQuality: aiQuality.length ? aiQuality : mockOverview.aiQuality,
    alerts: mockOverview.alerts,
    services: mockOverview.services,
    organizations
  };
}

export async function loadOrganizations(): Promise<OrganizationRecord[]> {
  if (process.env.LEMSVC_MOCK_MODE === "true") {
    return mockOrganizations;
  }

  const { identity, accessToken } = await getAdminRequestContext();
  const payload = (await fetchServicePath("api", LEM_API_PATHS.organizations, accessToken)) as LemApiOrganizationListResponse | null;
  const organizations = asArray(payload?.items)
    .map(normalizeOrganization)
    .filter((item): item is OrganizationRecord => Boolean(item));
  const scoped = applyOrgScope(organizations, identity);

  if (!scoped.length) {
    return applyOrgScope(mockOrganizations, identity);
  }

  const enriched = await Promise.all(
    scoped.map(async (organization) => {
      const [membersPayload, usagePayload, activityPayload] = await Promise.all([
        fetchServicePath("api", LEM_API_PATHS.organizationMembers(organization.id), accessToken) as Promise<LemApiOrganizationMemberListResponse | null>,
        fetchServicePath("api", LEM_API_PATHS.organizationAiUsageStatus(organization.id), accessToken) as Promise<LemApiOrganizationAiUsageStatus | null>,
        fetchServicePath("api", LEM_API_PATHS.activity({ organizationId: organization.id, limit: 50 }), accessToken) as Promise<LemApiActivityListResponse | null>
      ]);

      const members = asArray(membersPayload?.items) as LemApiOrganizationMember[];
      const activities = asArray(activityPayload?.items) as LemApiActivityEntry[];
      const aiAccepted = activities.filter((activity) => activity.source_type === "thinking_preview" && activity.review_state === "accepted").length;
      const aiTotal = activities.filter((activity) => activity.source_type === "thinking_preview").length;
      const workflowHealthy = activities.filter(
        (activity) => activity.source_type === "workflow_preview" && ["completed", "accepted", "succeeded"].includes(activity.status)
      ).length;
      const workflowTotal = activities.filter((activity) => activity.source_type === "workflow_preview").length;

      return {
        ...organization,
        users: members.length || organization.users,
        monthlyTokens: Math.round(usagePayload?.used_units ?? organization.monthlyTokens),
        aiScore: aiTotal > 0 ? Number(((aiAccepted / aiTotal) * 5).toFixed(1)) : organization.aiScore,
        workflowSuccessRate: workflowTotal > 0 ? Number(((workflowHealthy / workflowTotal) * 100).toFixed(1)) : organization.workflowSuccessRate
      };
    })
  );

  return mergeOrganizations(scoped, enriched);
}

export async function loadUsers(organizations?: OrganizationRecord[]): Promise<UserRecord[]> {
  if (process.env.LEMSVC_MOCK_MODE === "true") {
    return mockUsers;
  }

  const { identity, accessToken } = await getAdminRequestContext();
  const orgs = organizations ?? (await loadOrganizations());
  const adminUsersPayload = (await fetchServicePath("api", LEM_API_PATHS.adminUsers({ limit: 200 }), accessToken)) as LemApiAdminUserListResponse | null;

  if (adminUsersPayload?.items?.length) {
    const usageByUserId = new Map<string, { monthlyTokens: number; aiInteractions: number }>();
    const usageHistories = await Promise.all(
      orgs.map((organization) =>
        fetchServicePath("api", LEM_API_PATHS.organizationAiUsageHistory(organization.id, 100), accessToken) as Promise<LemApiOrganizationAiUsageHistoryResponse | null>
      )
    );

    for (const payload of usageHistories) {
      for (const entry of asArray(payload?.entries) as LemApiOrganizationAiUsageHistoryEntry[]) {
        if (!entry.user_id) {
          continue;
        }

        const current = usageByUserId.get(entry.user_id) ?? { monthlyTokens: 0, aiInteractions: 0 };
        usageByUserId.set(entry.user_id, {
          monthlyTokens: current.monthlyTokens + entry.total_units,
          aiInteractions: current.aiInteractions + 1
        });
      }
    }

    const users = adminUsersPayload.items.map((item) => {
      const normalized = normalizeAdminDirectoryUser(item, orgs);
      const usage = usageByUserId.get(normalized.id);

      return usage
        ? {
            ...normalized,
            monthlyTokens: usage.monthlyTokens,
            aiInteractions: usage.aiInteractions
          }
        : normalized;
    });

    const scoped = applyUserScope(users, orgs, identity);
    return scoped.length ? scoped : applyUserScope(mockUsers, orgs, identity);
  }

  const [mePayload] = await Promise.all([fetchServicePath("api", LEM_API_PATHS.me, accessToken) as Promise<LemApiMeResponse | null>]);

  const perOrgMembers = await Promise.all(
    orgs.map(async (organization) => {
      const membersPayload = (await fetchServicePath(
        "api",
        LEM_API_PATHS.organizationMembers(organization.id),
        accessToken
      )) as LemApiOrganizationMemberListResponse | null;
      const usagePayload = (await fetchServicePath(
        "api",
        LEM_API_PATHS.organizationAiUsageHistory(organization.id, 100),
        accessToken
      )) as LemApiOrganizationAiUsageHistoryResponse | null;

      return {
        organization,
        members: asArray(membersPayload?.items) as LemApiOrganizationMember[],
        usageEntries: asArray(usagePayload?.entries) as LemApiOrganizationAiUsageHistoryEntry[]
      };
    })
  );

  const usersById = new Map<string, UserRecord>();

  for (const group of perOrgMembers) {
    for (const member of group.members) {
      const current = usersById.get(member.user_id);
      const usageEntries = group.usageEntries.filter((entry) => entry.user_id === member.user_id);
      const monthlyTokens = usageEntries.reduce((total, entry) => total + entry.total_units, 0);
      const aiInteractions = usageEntries.length;
      const roleNames = (member.roles ?? []).map((role) => role.role);
      const meUserId = mePayload?.user.id;
      const enrichedName = member.user_id === meUserId ? mePayload?.displayName : undefined;
      const enrichedEmail = member.user_id === meUserId ? mePayload?.user.primaryEmail : undefined;

      usersById.set(member.user_id, {
        id: member.user_id,
        name: enrichedName ?? current?.name ?? member.user_id,
        email: enrichedEmail ?? current?.email ?? `${member.user_id}@unknown.local`,
        status:
          member.membership_status === "invited"
            ? "invited"
            : member.membership_status === "suspended"
              ? "disabled"
              : "active",
        organizations: Array.from(new Set([...(current?.organizations ?? []), group.organization.name])),
        roles: Array.from(new Set([...(current?.roles ?? []), ...roleNames])),
        lastActiveAt: current?.lastActiveAt ?? member.joined_at ?? "",
        monthlyTokens: (current?.monthlyTokens ?? 0) + monthlyTokens,
        aiInteractions: (current?.aiInteractions ?? 0) + aiInteractions
      });
    }
  }

  const scoped = applyUserScope(Array.from(usersById.values()), orgs, identity);

  if (!scoped.length) {
    return applyUserScope(mockUsers, orgs, identity);
  }

  return scoped;
}

export async function loadOverview(): Promise<OverviewPayload> {
  if (process.env.LEMSVC_MOCK_MODE === "true") {
    return mockOverview;
  }

  const { accessToken } = await getAdminRequestContext();
  const organizations = await loadOrganizations();
  const users = await loadUsers(organizations);
  const adminOverview = (await fetchServicePath("api", LEM_API_PATHS.adminOverview, accessToken)) as LemApiAdminOverviewResponse | null;

  if (adminOverview) {
    const summaryPayload = {
      activeUsers7d: adminOverview.summary.active_users_7d,
      activeOrganizations: adminOverview.summary.active_organizations,
      aiRequests24h: `${adminOverview.summary.ai_requests_24h.toLocaleString()} events`,
      tokens24h: `${adminOverview.summary.tokens_24h.toLocaleString()} units`,
      aiQualityScore:
        adminOverview.summary.ai_quality_score === null ? undefined : `${adminOverview.summary.ai_quality_score.toFixed(1)} / 5`,
      workflowSuccessRate:
        adminOverview.summary.workflow_success_rate === null
          ? undefined
          : `${adminOverview.summary.workflow_success_rate.toFixed(1)}%`
    };

    const overview = deriveOverview(organizations, users, summaryPayload, adminOverview.token_series, adminOverview.quality_breakdown);

    return {
      ...overview,
      alerts: adminOverview.alerts.map((alert) => ({
        id: alert.id,
        title: alert.title,
        severity: alert.severity,
        source: alert.source,
        status: alert.status,
        updatedAt: alert.updated_at
      }))
    };
  }

  const [recentActivity, usageHistories] = await Promise.all([
    fetchServicePath("api", LEM_API_PATHS.activity({ limit: 50 }), accessToken) as Promise<LemApiActivityListResponse | null>,
    Promise.all(
      organizations.map((organization) =>
        fetchServicePath("api", LEM_API_PATHS.organizationAiUsageHistory(organization.id, 30), accessToken) as Promise<LemApiOrganizationAiUsageHistoryResponse | null>
      )
    )
  ]);

  const allUsageEntries = usageHistories.flatMap((payload) => asArray(payload?.entries) as LemApiOrganizationAiUsageHistoryEntry[]);
  const dayTotals = new Map<string, number>();
  for (const entry of allUsageEntries) {
    const day = entry.occurred_at.slice(0, 10);
    dayTotals.set(day, (dayTotals.get(day) ?? 0) + entry.total_units);
  }

  const tokenSeries = Array.from(dayTotals.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .slice(-7)
    .map(([day, total]) => ({
      label: new Date(day).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      value: Math.round(total / 1_000_000)
    }));

  const activityItems = asArray(recentActivity?.items) as LemApiActivityEntry[];
  const qualityCounts = [
    { label: "Helpful", value: activityItems.filter((item) => item.source_type === "thinking_preview" && item.review_state === "accepted").length },
    { label: "Unhelpful", value: activityItems.filter((item) => item.source_type === "thinking_preview" && item.review_state === "rejected").length },
    { label: "Deferred", value: activityItems.filter((item) => item.source_type === "thinking_preview" && item.review_state === "deferred").length },
    { label: "Pending", value: activityItems.filter((item) => item.source_type === "thinking_preview" && item.review_state === "pending").length }
  ];

  const summaryPayload = {
    activeUsers7d: users.length,
    activeOrganizations: organizations.length,
    aiRequests24h: `${allUsageEntries.length.toLocaleString()} events`,
    tokens24h: `${allUsageEntries.reduce((total, entry) => total + entry.total_units, 0).toLocaleString()} units`,
    aiQualityScore:
      qualityCounts[0].value + qualityCounts[1].value > 0
        ? `${((qualityCounts[0].value / (qualityCounts[0].value + qualityCounts[1].value)) * 5).toFixed(1)} / 5`
        : mockOverview.metrics[4]?.value,
    workflowSuccessRate:
      activityItems.filter((item) => item.source_type === "workflow_preview").length > 0
        ? `${(
            (activityItems.filter(
              (item) => item.source_type === "workflow_preview" && ["completed", "accepted", "succeeded"].includes(item.status)
            ).length /
              activityItems.filter((item) => item.source_type === "workflow_preview").length) *
            100
          ).toFixed(1)}%`
        : mockOverview.metrics[5]?.value
  };

  return deriveOverview(organizations, users, summaryPayload, tokenSeries, qualityCounts);
}


export async function loadLearningDatasets(orgId?: string) {
  const { accessToken } = await getAdminRequestContext();
  return fetchServicePath("api", LEM_API_PATHS.learningDatasets({ orgId }), accessToken) as Promise<LemApiLearningDatasetListResponse | null>;
}


export async function loadLearningDatasetDetail(datasetId: string) {
  const { accessToken } = await getAdminRequestContext();
  return fetchServicePath("api", LEM_API_PATHS.learningDataset(datasetId), accessToken) as Promise<LemApiLearningDatasetDetailResponse | null>;
}


export async function loadLearningDatasetAnalytics(datasetId: string) {
  const { accessToken } = await getAdminRequestContext();
  return fetchServicePath("api", LEM_API_PATHS.learningDatasetAnalytics(datasetId), accessToken) as Promise<LemApiLearningDatasetAnalyticsSummary | null>;
}

export async function loadAIQualitySummary() {
  const { accessToken } = await getAdminRequestContext();
  return fetchServicePath("thinking", LEM_THINKING_PATHS.adminQualitySummary(), accessToken) as Promise<LemThinkingQualitySummaryResponse | null>;
}

export async function loadAITokenUsageSummary() {
  const { accessToken } = await getAdminRequestContext();
  return fetchServicePath("thinking", LEM_THINKING_PATHS.adminTokenUsage(), accessToken) as Promise<LemThinkingTokenUsageSummaryResponse | null>;
}
