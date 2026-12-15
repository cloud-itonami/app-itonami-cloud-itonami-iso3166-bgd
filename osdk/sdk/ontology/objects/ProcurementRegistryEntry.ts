import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryEntity } from './MarketEntryEntity.js';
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

export namespace ProcurementRegistryEntry {
  export type PropertyKeys =
    | 'bidCapacityBdt'
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibilityCategory'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlacklisted'
    | 'listingStatus'
    | 'registryEntryId'
    | 'updatedAt'
    | 'validationDigest'
    | 'validFrom'
    | 'validUntil';

  export interface Links {
    readonly subjectEntity: $SingleLinkAccessor<MarketEntryEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BidCapacityBdt'
     */
    readonly bidCapacityBdt: $PropType['double'] | undefined;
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
     *   display name: 'EligibilityCategory'
     */
    readonly eligibilityCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsBlacklisted'
     */
    readonly isBlacklisted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingStatus'
     */
    readonly listingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryEntryId'
     */
    readonly registryEntryId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'ValidFrom'
     */
    readonly validFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidUntil'
     */
    readonly validUntil: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementRegistryEntry, ProcurementRegistryEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistryEntry.Props = keyof ProcurementRegistryEntry.Props,
  > = $Osdk.Instance<ProcurementRegistryEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementRegistryEntry.Props = keyof ProcurementRegistryEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementRegistryEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementRegistryEntry';
  primaryKeyApiName: 'registryEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementRegistryEntry.ObjectSet;
    props: ProcurementRegistryEntry.Props;
    linksType: ProcurementRegistryEntry.Links;
    strictProps: ProcurementRegistryEntry.StrictProps;
    requiredProps: 'registryEntryId';
    apiName: 'ProcurementRegistryEntry';
    description: "An entry in the e-GP (e-Government Procurement) system representing an entity's eligibility and listing status for public tenders.";
    displayName: 'Procurement Registry Entry';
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
      subjectEntity: $ObjectMetadata.Link<MarketEntryEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BidCapacityBdt'
       */
      bidCapacityBdt: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EligibilityCategory'
       */
      eligibilityCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsBlacklisted'
       */
      isBlacklisted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingStatus'
       */
      listingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryEntryId'
       */
      registryEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ValidFrom'
       */
      validFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidUntil'
       */
      validUntil: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.ProcurementRegistryEntry';
    status: 'ACTIVE';
    titleProperty: 'registryEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementRegistryEntry = {
  type: 'object',
  apiName: 'ProcurementRegistryEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementRegistryEntry',
  },
} satisfies ProcurementRegistryEntry & { internalDoNotUseMetadata: { rid: string } } as ProcurementRegistryEntry;
