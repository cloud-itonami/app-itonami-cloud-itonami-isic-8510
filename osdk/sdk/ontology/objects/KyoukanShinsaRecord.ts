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

export namespace KyoukanShinsaRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'goyouStatus'
    | 'kibouShinsaTsuka'
    | 'kyoukanId'
    | 'kyoukanMei'
    | 'shikakuLevel'
    | 'shinsaTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shinsaRecords: SchoolOperatorProfile.ObjectSet;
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
     *   display name: 'GoyouStatus'
     */
    readonly goyouStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KibouShinsaTsuka'
     */
    readonly kibouShinsaTsuka: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KyoukanId'
     */
    readonly kyoukanId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'KyoukanMei'
     */
    readonly kyoukanMei: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShikakuLevel'
     */
    readonly shikakuLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinsaTimestamp'
     */
    readonly shinsaTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KyoukanShinsaRecord, KyoukanShinsaRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KyoukanShinsaRecord.Props = keyof KyoukanShinsaRecord.Props,
  > = $Osdk.Instance<KyoukanShinsaRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KyoukanShinsaRecord.Props = keyof KyoukanShinsaRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KyoukanShinsaRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KyoukanShinsaRecord';
  primaryKeyApiName: 'kyoukanId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KyoukanShinsaRecord.ObjectSet;
    props: KyoukanShinsaRecord.Props;
    linksType: KyoukanShinsaRecord.Links;
    strictProps: KyoukanShinsaRecord.StrictProps;
    requiredProps: 'kyoukanId';
    apiName: 'KyoukanShinsaRecord';
    description: 'A background-check screening record for school staff, covering qualification verification, criminal-history screening, and safeguarding clearance.';
    displayName: 'Staff Background-Check Screening';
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
      shinsaRecords: $ObjectMetadata.Link<SchoolOperatorProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'kyoukanId';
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
       *   display name: 'GoyouStatus'
       */
      goyouStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KibouShinsaTsuka'
       */
      kibouShinsaTsuka: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KyoukanId'
       */
      kyoukanId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KyoukanMei'
       */
      kyoukanMei: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShikakuLevel'
       */
      shikakuLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinsaTimestamp'
       */
      shinsaTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.KyoukanShinsaRecord';
    status: 'ACTIVE';
    titleProperty: 'kyoukanId';
    type: 'object';
    visibility: undefined;
  };
}

export const KyoukanShinsaRecord = {
  type: 'object',
  apiName: 'KyoukanShinsaRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'kyoukanId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KyoukanShinsaRecord',
  },
} satisfies KyoukanShinsaRecord & { internalDoNotUseMetadata: { rid: string } } as KyoukanShinsaRecord;
