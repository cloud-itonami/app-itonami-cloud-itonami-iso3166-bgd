export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bgd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bgdmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bgd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bangladesh Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking public-sector market-entry eligibility, statutory compliance obligations, and procurement registry status for entities operating in Bangladesh under ISO 3166-1 alpha-3 code BGD." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bgd-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatutoryObligation": "obligationId",
  "ProcurementRegistryEntry": "registryEntryId",
  "ComplianceAuditRecord": "auditRecordId",
  "NationalStatute": "statuteId",
  "MarketEntryPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-statutory-compliance": {
    "objectType": "ComplianceAuditRecord",
    "primaryKey": "auditRecordId"
  },
  "update-registry-listing-status": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "catalog-national-statute": {
    "objectType": "NationalStatute",
    "primaryKey": "statuteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
