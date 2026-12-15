import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GakuseiIntakeRecord } from './GakuseiIntakeRecord.js';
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

export namespace ShoukokuShuzokuRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gakuseiId'
    | 'genNenkyuu'
    | 'governanceStatus'
    | 'goyouShoukoku'
    | 'shoukokuNenkyuu'
    | 'shuzokuId'
    | 'shuzokuTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shuzokuRecords: GakuseiIntakeRecord.ObjectSet;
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
     *   display name: 'GenNenkyuu'
     */
    readonly genNenkyuu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GoyouShoukoku'
     */
    readonly goyouShoukoku: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoukokuNenkyuu'
     */
    readonly shoukokuNenkyuu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShuzokuId'
     */
    readonly shuzokuId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShuzokuTimestamp'
     */
    readonly shuzokuTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShoukokuShuzokuRecord, ShoukokuShuzokuRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukokuShuzokuRecord.Props = keyof ShoukokuShuzokuRecord.Props,
  > = $Osdk.Instance<ShoukokuShuzokuRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShoukokuShuzokuRecord.Props = keyof ShoukokuShuzokuRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShoukokuShuzokuRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShoukokuShuzokuRecord';
  primaryKeyApiName: 'shuzokuId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShoukokuShuzokuRecord.ObjectSet;
    props: ShoukokuShuzokuRecord.Props;
    linksType: ShoukokuShuzokuRecord.Links;
    strictProps: ShoukokuShuzokuRecord.StrictProps;
    requiredProps: 'shuzokuId';
    apiName: 'ShoukokuShuzokuRecord';
    description: 'A student promotion record tracking grade advancement decisions, curriculum alignment, and safeguarding review completion.';
    displayName: 'Promotion Finalization Record';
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
      shuzokuRecords: $ObjectMetadata.Link<GakuseiIntakeRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shuzokuId';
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
       *   display name: 'GenNenkyuu'
       */
      genNenkyuu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GoyouShoukoku'
       */
      goyouShoukoku: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoukokuNenkyuu'
       */
      shoukokuNenkyuu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuzokuId'
       */
      shuzokuId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuzokuTimestamp'
       */
      shuzokuTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ShoukokuShuzokuRecord';
    status: 'ACTIVE';
    titleProperty: 'shuzokuId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShoukokuShuzokuRecord = {
  type: 'object',
  apiName: 'ShoukokuShuzokuRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shuzokuId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShoukokuShuzokuRecord',
  },
} satisfies ShoukokuShuzokuRecord & { internalDoNotUseMetadata: { rid: string } } as ShoukokuShuzokuRecord;
