import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SchoolOperatorProfile } from './SchoolOperatorProfile.js';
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

export namespace ShoukokuKenteiRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'goyouKyoka'
    | 'isicKubun'
    | 'kenteiTimestamp'
    | 'kyokaBangou'
    | 'shoukokuId'
    | 'shoukokuKubun'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly kenteiRecords: SchoolOperatorProfile.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'GoyouKyoka'
     */
    readonly goyouKyoka: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicKubun'
     */
    readonly isicKubun: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KenteiTimestamp'
     */
    readonly kenteiTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KyokaBangou'
     */
    readonly kyokaBangou: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoukokuId'
     */
    readonly shoukokuId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShoukokuKubun'
     */
    readonly shoukokuKubun: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShoukokuKenteiRecord, ShoukokuKenteiRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukokuKenteiRecord.Props = keyof ShoukokuKenteiRecord.Props,
  > = $Osdk.Instance<ShoukokuKenteiRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukokuKenteiRecord.Props = keyof ShoukokuKenteiRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShoukokuKenteiRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShoukokuKenteiRecord';
  primaryKeyApiName: 'shoukokuId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShoukokuKenteiRecord.ObjectSet;
    props: ShoukokuKenteiRecord.Props;
    linksType: ShoukokuKenteiRecord.Links;
    strictProps: ShoukokuKenteiRecord.StrictProps;
    requiredProps: 'shoukokuId';
    apiName: 'ShoukokuKenteiRecord';
    description: 'A jurisdictional compliance assessment for a school operator, verifying licensing, regulatory standing, and ISIC 8510 classification alignment.';
    displayName: 'Jurisdiction Assessment Record';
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
      kenteiRecords: $ObjectMetadata.Link<SchoolOperatorProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shoukokuId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GoyouKyoka'
       */
      goyouKyoka: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicKubun'
       */
      isicKubun: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KenteiTimestamp'
       */
      kenteiTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KyokaBangou'
       */
      kyokaBangou: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukokuId'
       */
      shoukokuId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukokuKubun'
       */
      shoukokuKubun: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ShoukokuKenteiRecord';
    status: 'ACTIVE';
    titleProperty: 'shoukokuId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShoukokuKenteiRecord = {
  type: 'object',
  apiName: 'ShoukokuKenteiRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shoukokuId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShoukokuKenteiRecord',
  },
} satisfies ShoukokuKenteiRecord & { internalDoNotUseMetadata: { rid: string } } as ShoukokuKenteiRecord;
