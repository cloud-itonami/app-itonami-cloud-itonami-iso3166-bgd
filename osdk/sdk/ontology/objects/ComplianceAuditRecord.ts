import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatutoryObligation } from './StatutoryObligation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ComplianceAuditRecord {
  export type PropertyKeys =
    | 'auditorId'
    | 'auditOutcome'
    | 'auditRecordId'
    | 'auditTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceHash'
    | 'executionMode'
    | 'governanceStatus'
    | 'notes'
    | 'obligationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly subjectObligation: $SingleLinkAccessor<StatutoryObligation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditorId'
     */
    readonly auditorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditOutcome'
     */
    readonly auditOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditRecordId'
     */
    readonly auditRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditTimestamp'
     */
    readonly auditTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceHash'
     */
    readonly evidenceHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Notes'
     */
    readonly notes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationId'
     */
    readonly obligationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceAuditRecord, ComplianceAuditRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceAuditRecord.Props = keyof ComplianceAuditRecord.Props,
  > = $Osdk.Instance<ComplianceAuditRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceAuditRecord.Props = keyof ComplianceAuditRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceAuditRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceAuditRecord';
  primaryKeyApiName: 'auditRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceAuditRecord.ObjectSet;
    props: ComplianceAuditRecord.Props;
    linksType: ComplianceAuditRecord.Links;
    strictProps: ComplianceAuditRecord.StrictProps;
    requiredProps: 'auditRecordId';
    apiName: 'ComplianceAuditRecord';
    description: 'An immutable audit record capturing a compliance verification event against a statutory obligation.';
    displayName: 'Compliance Audit Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      subjectObligation: $ObjectMetadata.Link<StatutoryObligation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'auditRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditorId'
       */
      auditorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditOutcome'
       */
      auditOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditRecordId'
       */
      auditRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditTimestamp'
       */
      auditTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceHash'
       */
      evidenceHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Notes'
       */
      notes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationId'
       */
      obligationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceAuditRecord';
    status: 'ACTIVE';
    titleProperty: 'auditRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceAuditRecord = {
  type: 'object',
  apiName: 'ComplianceAuditRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceAuditRecord',
  },
} satisfies ComplianceAuditRecord & { internalDoNotUseMetadata: { rid: string } } as ComplianceAuditRecord;
