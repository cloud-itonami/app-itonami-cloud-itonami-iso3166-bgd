import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatutoryCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditorId: {
      displayName: 'AuditorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditOutcome: {
      displayName: 'AuditOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditRecordId: {
      displayName: 'AuditRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a compliance verification audit against a statutory obligation, producing an immutable audit trail.
   */
  export interface Params {
    readonly auditorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditOutcome: ActionParam.PrimitiveType<'string'>;

    readonly auditRecordId: ActionParam.PrimitiveType<'string'>;

    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a compliance verification audit against a statutory obligation, producing an immutable audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatutoryCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatutoryCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a compliance verification audit against a statutory obligation, producing an immutable audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditorId]
 * @param {ActionParam.PrimitiveType<"string">} auditOutcome
 * @param {ActionParam.PrimitiveType<"string">} auditRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStatutoryCompliance extends ActionDefinition<verifyStatutoryCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatutoryCompliance';
    description: 'Record a compliance verification audit against a statutory obligation, producing an immutable audit trail.';
    displayName: 'Verify Statutory Compliance';
    modifiedEntities: {
      ComplianceAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatutoryCompliance.ParamsDefinition;
    rid: 'ri.action.verify-statutory-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statutory-compliance';

    signatures: verifyStatutoryCompliance.Signatures;
  };
  apiName: 'verifyStatutoryCompliance';
  type: 'action';
  unsanitizedApiName: 'verify-statutory-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatutoryCompliance: verifyStatutoryCompliance = {
  apiName: 'verifyStatutoryCompliance',
  type: 'action',
  unsanitizedApiName: 'verify-statutory-compliance',
  osdkMetadata: $osdkMetadata,
};
