import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogNationalStatute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actNumber: {
      displayName: 'ActNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amendmentCount: {
      displayName: 'AmendmentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    enactmentYear: {
      displayName: 'EnactmentYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    primaryRegulator: {
      displayName: 'PrimaryRegulator';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shortTitle: {
      displayName: 'ShortTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteId: {
      displayName: 'StatuteId';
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
  };

  /**
   * Add or update a national statute reference in the compliance statute catalog.
   */
  export interface Params {
    readonly actNumber: ActionParam.PrimitiveType<'string'>;

    readonly amendmentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentYear: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly primaryRegulator?: ActionParam.PrimitiveType<'string'> | null;

    readonly shortTitle: ActionParam.PrimitiveType<'string'>;

    readonly statuteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a national statute reference in the compliance statute catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogNationalStatute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogNationalStatute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a national statute reference in the compliance statute catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actNumber
 * @param {ActionParam.PrimitiveType<"integer">} [amendmentCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} enactmentYear
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"string">} [primaryRegulator]
 * @param {ActionParam.PrimitiveType<"string">} shortTitle
 * @param {ActionParam.PrimitiveType<"string">} statuteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogNationalStatute extends ActionDefinition<catalogNationalStatute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogNationalStatute';
    description: 'Add or update a national statute reference in the compliance statute catalog.';
    displayName: 'Catalog National Statute';
    modifiedEntities: {
      NationalStatute: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogNationalStatute.ParamsDefinition;
    rid: 'ri.action.catalog-national-statute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-national-statute';

    signatures: catalogNationalStatute.Signatures;
  };
  apiName: 'catalogNationalStatute';
  type: 'action';
  unsanitizedApiName: 'catalog-national-statute';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogNationalStatute: catalogNationalStatute = {
  apiName: 'catalogNationalStatute',
  type: 'action',
  unsanitizedApiName: 'catalog-national-statute',
  osdkMetadata: $osdkMetadata,
};
