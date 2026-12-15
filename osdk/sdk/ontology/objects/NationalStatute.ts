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

export namespace NationalStatute {
  export type PropertyKeys =
    | 'actNumber'
    | 'amendmentCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactmentYear'
    | 'executionMode'
    | 'governanceStatus'
    | 'isInForce'
    | 'obligationId'
    | 'primaryRegulator'
    | 'shortTitle'
    | 'statuteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly obligation: $SingleLinkAccessor<StatutoryObligation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActNumber'
     */
    readonly actNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AmendmentCount'
     */
    readonly amendmentCount: $PropType['integer'] | undefined;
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
     *   display name: 'EnactmentYear'
     */
    readonly enactmentYear: $PropType['integer'] | undefined;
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
     *   display name: 'IsInForce'
     */
    readonly isInForce: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationId'
     */
    readonly obligationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrimaryRegulator'
     */
    readonly primaryRegulator: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShortTitle'
     */
    readonly shortTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<NationalStatute, NationalStatute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NationalStatute.Props = keyof NationalStatute.Props,
  > = $Osdk.Instance<NationalStatute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NationalStatute.Props = keyof NationalStatute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NationalStatute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NationalStatute';
  primaryKeyApiName: 'statuteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NationalStatute.ObjectSet;
    props: NationalStatute.Props;
    linksType: NationalStatute.Links;
    strictProps: NationalStatute.StrictProps;
    requiredProps: 'statuteId';
    apiName: 'NationalStatute';
    description: 'A reference record for a national statute relevant to market-entry compliance in Bangladesh, maintained in the statute catalog.';
    displayName: 'National Statute';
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
      obligation: $ObjectMetadata.Link<StatutoryObligation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statuteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActNumber'
       */
      actNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AmendmentCount'
       */
      amendmentCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EnactmentYear'
       */
      enactmentYear: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsInForce'
       */
      isInForce: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationId'
       */
      obligationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrimaryRegulator'
       */
      primaryRegulator: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShortTitle'
       */
      shortTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.NationalStatute';
    status: 'ACTIVE';
    titleProperty: 'statuteId';
    type: 'object';
    visibility: undefined;
  };
}

export const NationalStatute = {
  type: 'object',
  apiName: 'NationalStatute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statuteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NationalStatute',
  },
} satisfies NationalStatute & { internalDoNotUseMetadata: { rid: string } } as NationalStatute;
