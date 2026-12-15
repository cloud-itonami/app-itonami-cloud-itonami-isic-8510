import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SchoolOperatorProfile } from './SchoolOperatorProfile.js';
import type { ShoukokuShuzokuRecord } from './ShoukokuShuzokuRecord.js';
import type { SafeguardingKiroku } from './SafeguardingKiroku.js';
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

export namespace GakuseiIntakeRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gakuseiId'
    | 'gakuseiKikaku'
    | 'gakuseiMei'
    | 'governanceStatus'
    | 'hoigoDoushi'
    | 'intakeTimestamp'
    | 'safeguardingId'
    | 'shuushokushaId'
    | 'shuzokuId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intakeRecord: $SingleLinkAccessor<ShoukokuShuzokuRecord>;
    readonly intakeRecordRef5: $SingleLinkAccessor<SafeguardingKiroku>;
    readonly intakeRecords: SchoolOperatorProfile.ObjectSet;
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
    readonly gakuseiId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GakuseiKikaku'
     */
    readonly gakuseiKikaku: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GakuseiMei'
     */
    readonly gakuseiMei: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoigoDoushi'
     */
    readonly hoigoDoushi: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafeguardingId'
     */
    readonly safeguardingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShuushokushaId'
     */
    readonly shuushokushaId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShuzokuId'
     */
    readonly shuzokuId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GakuseiIntakeRecord, GakuseiIntakeRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GakuseiIntakeRecord.Props = keyof GakuseiIntakeRecord.Props,
  > = $Osdk.Instance<GakuseiIntakeRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GakuseiIntakeRecord.Props = keyof GakuseiIntakeRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GakuseiIntakeRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GakuseiIntakeRecord';
  primaryKeyApiName: 'gakuseiId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GakuseiIntakeRecord.ObjectSet;
    props: GakuseiIntakeRecord.Props;
    linksType: GakuseiIntakeRecord.Links;
    strictProps: GakuseiIntakeRecord.StrictProps;
    requiredProps: 'gakuseiId';
    apiName: 'GakuseiIntakeRecord';
    description: 'A student enrollment record for a pre-primary or primary school, tracking admission eligibility, guardian consent, and jurisdictional compliance.';
    displayName: 'Student Intake Record';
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
      intakeRecord: $ObjectMetadata.Link<ShoukokuShuzokuRecord, false>;
      intakeRecordRef5: $ObjectMetadata.Link<SafeguardingKiroku, false>;
      intakeRecords: $ObjectMetadata.Link<SchoolOperatorProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gakuseiId';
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
      gakuseiId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GakuseiKikaku'
       */
      gakuseiKikaku: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GakuseiMei'
       */
      gakuseiMei: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoigoDoushi'
       */
      hoigoDoushi: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafeguardingId'
       */
      safeguardingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuushokushaId'
       */
      shuushokushaId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuzokuId'
       */
      shuzokuId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GakuseiIntakeRecord';
    status: 'ACTIVE';
    titleProperty: 'gakuseiId';
    type: 'object';
    visibility: undefined;
  };
}

export const GakuseiIntakeRecord = {
  type: 'object',
  apiName: 'GakuseiIntakeRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gakuseiId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GakuseiIntakeRecord',
  },
} satisfies GakuseiIntakeRecord & { internalDoNotUseMetadata: { rid: string } } as GakuseiIntakeRecord;
