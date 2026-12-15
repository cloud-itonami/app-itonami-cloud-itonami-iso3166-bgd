import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRegistryListingStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidCapacityBdt: {
      displayName: 'BidCapacityBdt';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    eligibilityCategory: {
      displayName: 'EligibilityCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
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
    isBlacklisted: {
      displayName: 'IsBlacklisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingStatus: {
      displayName: 'ListingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
      multiplicity: false;
      nullable: false;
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Transition the e-GP registry listing status of an entity (activate, suspend, expire, or blacklist).
   */
  export interface Params {
    readonly bidCapacityBdt?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityCategory: ActionParam.PrimitiveType<'string'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlacklisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingStatus: ActionParam.PrimitiveType<'string'>;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the e-GP registry listing status of an entity (activate, suspend, expire, or blacklist).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRegistryListingStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRegistryListingStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the e-GP registry listing status of an entity (activate, suspend, expire, or blacklist).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [bidCapacityBdt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityCategory
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlacklisted]
 * @param {ActionParam.PrimitiveType<"string">} listingStatus
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface updateRegistryListingStatus extends ActionDefinition<updateRegistryListingStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRegistryListingStatus';
    description: 'Transition the e-GP registry listing status of an entity (activate, suspend, expire, or blacklist).';
    displayName: 'Update Registry Listing Status';
    modifiedEntities: {
      ProcurementRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRegistryListingStatus.ParamsDefinition;
    rid: 'ri.action.update-registry-listing-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-registry-listing-status';

    signatures: updateRegistryListingStatus.Signatures;
  };
  apiName: 'updateRegistryListingStatus';
  type: 'action';
  unsanitizedApiName: 'update-registry-listing-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRegistryListingStatus: updateRegistryListingStatus = {
  apiName: 'updateRegistryListingStatus',
  type: 'action',
  unsanitizedApiName: 'update-registry-listing-status',
  osdkMetadata: $osdkMetadata,
};
