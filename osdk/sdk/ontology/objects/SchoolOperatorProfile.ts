import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GakuseiIntakeRecord } from './GakuseiIntakeRecord.js';
import type { KyoukanShinsaRecord } from './KyoukanShinsaRecord.js';
import type { ShoukokuKenteiRecord } from './ShoukokuKenteiRecord.js';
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

export namespace SchoolOperatorProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gakuseiId'
    | 'governanceStatus'
    | 'isicKubun'
    | 'katsudouStatus'
    | 'kyoukanId'
    | 'operatorId'
    | 'operatorMei'
    | 'shoukokuId'
    | 'tourokuTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatorProfile: $SingleLinkAccessor<GakuseiIntakeRecord>;
    readonly operatorProfileRef2: $SingleLinkAccessor<KyoukanShinsaRecord>;
    readonly operatorProfileRef3: $SingleLinkAccessor<ShoukokuKenteiRecord>;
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
     *   display name: 'GakuseiId'
     */
    readonly gakuseiId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicKubun'
     */
    readonly isicKubun: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KatsudouStatus'
     */
    readonly katsudouStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KyoukanId'
     */
    readonly kyoukanId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OperatorMei'
     */
    readonly operatorMei: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoukokuId'
     */
    readonly shoukokuId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TourokuTimestamp'
     */
    readonly tourokuTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SchoolOperatorProfile, SchoolOperatorProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SchoolOperatorProfile.Props = keyof SchoolOperatorProfile.Props,
  > = $Osdk.Instance<SchoolOperatorProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SchoolOperatorProfile.Props = keyof SchoolOperatorProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SchoolOperatorProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SchoolOperatorProfile';
  primaryKeyApiName: 'operatorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SchoolOperatorProfile.ObjectSet;
    props: SchoolOperatorProfile.Props;
    linksType: SchoolOperatorProfile.Links;
    strictProps: SchoolOperatorProfile.StrictProps;
    requiredProps: 'operatorId';
    apiName: 'SchoolOperatorProfile';
    description: 'The licensed school operator entity that governs intake, screening, promotion, and safeguarding workflows under ISIC 8510.';
    displayName: 'School Operator Profile';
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
      operatorProfile: $ObjectMetadata.Link<GakuseiIntakeRecord, false>;
      operatorProfileRef2: $ObjectMetadata.Link<KyoukanShinsaRecord, false>;
      operatorProfileRef3: $ObjectMetadata.Link<ShoukokuKenteiRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operatorId';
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
       *   display name: 'GakuseiId'
       */
      gakuseiId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicKubun'
       */
      isicKubun: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KatsudouStatus'
       */
      katsudouStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KyoukanId'
       */
      kyoukanId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorMei'
       */
      operatorMei: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukokuId'
       */
      shoukokuId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TourokuTimestamp'
       */
      tourokuTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SchoolOperatorProfile';
    status: 'ACTIVE';
    titleProperty: 'operatorId';
    type: 'object';
    visibility: undefined;
  };
}

export const SchoolOperatorProfile = {
  type: 'object',
  apiName: 'SchoolOperatorProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operatorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SchoolOperatorProfile',
  },
} satisfies SchoolOperatorProfile & { internalDoNotUseMetadata: { rid: string } } as SchoolOperatorProfile;
