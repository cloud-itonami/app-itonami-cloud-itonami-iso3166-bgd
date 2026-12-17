import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A business entity registered or seeking registration for public-procurement market entry in Bangladesh, tracked via e-GP and RJSC records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    tradeName: str(),
    registrationNumber: str(),
    tinNumber: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A specific legal obligation imposed by a national statute on a market-entry entity, tracked for ongoing compliance.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statuteReference: str(),
    regulatoryAuthority: str(),
    complianceStatus: str(),
    filingDeadline: ts(),
    lastVerifiedAt: ts(),
    isMandatory: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistryEntry = defineObject({
  apiName: "ProcurementRegistryEntry",
  displayName: "Procurement Registry Entry",
  pluralDisplayName: "Procurement Registry Entrys",
  description: "An entry in the e-GP (e-Government Procurement) system representing an entity's eligibility and listing status for public tenders.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    listingStatus: str(),
    eligibilityCategory: str(),
    validFrom: ts(),
    validUntil: ts(),
    bidCapacityBdt: dbl(),
    isBlacklisted: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditRecord = defineObject({
  apiName: "ComplianceAuditRecord",
  displayName: "Compliance Audit Record",
  pluralDisplayName: "Compliance Audit Records",
  description: "An immutable audit record capturing a compliance verification event against a statutory obligation.",
  primaryKeyPropertyApiName: "auditRecordId",
  titlePropertyApiName: "auditRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditRecordId: str(),
    auditTimestamp: ts(),
    auditOutcome: str(),
    evidenceHash: str(),
    auditorId: str(),
    notes: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNationalStatute = defineObject({
  apiName: "NationalStatute",
  displayName: "National Statute",
  pluralDisplayName: "National Statutes",
  description: "A reference record for a national statute relevant to market-entry compliance in Bangladesh, maintained in the statute catalog.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    shortTitle: str(),
    actNumber: str(),
    enactmentYear: int(),
    amendmentCount: int(),
    isInForce: bool(),
    primaryRegulator: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry lifecycle for an entity, from initial registration through active procurement participation.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    exitedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasStatutoryObligation = defineLink({
  apiName: "entityHasStatutoryObligation",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasRegistryEntry = defineLink({
  apiName: "entityHasRegistryEntry",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistryEntry,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatutoryObligationReferencesStatute = defineLink({
  apiName: "statutoryObligationReferencesStatute",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "referencedStatutes",
      displayName: "referencedStatutes",
      pluralDisplayName: "referencedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNationalStatute,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkStatutoryObligationHasAuditRecord = defineLink({
  apiName: "statutoryObligationHasAuditRecord",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditRecord,
    metadata: {
      apiName: "subjectObligation",
      displayName: "subjectObligation",
      pluralDisplayName: "subjectObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkEntityHasMarketEntryPhase = defineLink({
  apiName: "entityHasMarketEntryPhase",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new market-entry entity record with initial RJSC registration data and TIN verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    tradeName: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatutoryCompliance = defineCreateObjectAction({
  objectType: objComplianceAuditRecord,
  apiName: "verify-statutory-compliance",
  displayName: "Verify Statutory Compliance",
  description: "Record a compliance verification audit against a statutory obligation, producing an immutable audit trail.",
  status: "active",
  parameterConfiguration: {
    auditRecordId: reqStr(),
    auditTimestamp: reqTs(),
    auditOutcome: reqStr(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRegistryListingStatus = defineCreateObjectAction({
  objectType: objProcurementRegistryEntry,
  apiName: "update-registry-listing-status",
  displayName: "Update Registry Listing Status",
  description: "Transition the e-GP registry listing status of an entity (activate, suspend, expire, or blacklist).",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    listingStatus: reqStr(),
    eligibilityCategory: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Record the transition of an entity to the next phase in the market-entry lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogNationalStatute = defineCreateObjectAction({
  objectType: objNationalStatute,
  apiName: "catalog-national-statute",
  displayName: "Catalog National Statute",
  description: "Add or update a national statute reference in the compliance statute catalog.",
  status: "active",
  parameterConfiguration: {
    statuteId: reqStr(),
    shortTitle: reqStr(),
    actNumber: reqStr(),
    enactmentYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
