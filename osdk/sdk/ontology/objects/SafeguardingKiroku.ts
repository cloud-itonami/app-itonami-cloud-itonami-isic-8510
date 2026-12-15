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

export namespace SafeguardingKiroku {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gakuseiId'
    | 'governanceStatus'
    | 'jijouKubun'
    | 'kairoTimestamp'
    | 'safeguardingId'
    | 'shinsuTsuu'
    | 'shoriStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly safeguardingRecords: GakuseiIntakeRecord.ObjectSet;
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
     *   display name: 'JijouKubun'
     */
    readonly jijouKubun: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KairoTimestamp'
     */
    readonly kairoTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafeguardingId'
     */
    readonly safeguardingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShinsuTsuu'
     */
    readonly shinsuTsuu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShoriStatus'
     */
    readonly shoriStatus: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafeguardingKiroku, SafeguardingKiroku.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafeguardingKiroku.Props = keyof SafeguardingKiroku.Props,
  > = $Osdk.Instance<SafeguardingKiroku, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafeguardingKiroku.Props = keyof SafeguardingKiroku.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafeguardingKiroku extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafeguardingKiroku';
  primaryKeyApiName: 'safeguardingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafeguardingKiroku.ObjectSet;
    props: SafeguardingKiroku.Props;
    linksType: SafeguardingKiroku.Links;
    strictProps: SafeguardingKiroku.StrictProps;
    requiredProps: 'safeguardingId';
    apiName: 'SafeguardingKiroku';
    description: "A safeguarding incident or review record ensuring child protection compliance across the school's operations.";
    displayName: 'Safeguarding Record';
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
      safeguardingRecords: $ObjectMetadata.Link<GakuseiIntakeRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'safeguardingId';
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
       *   display name: 'JijouKubun'
       */
      jijouKubun: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KairoTimestamp'
       */
      kairoTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafeguardingId'
       */
      safeguardingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinsuTsuu'
       */
      shinsuTsuu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShoriStatus'
       */
      shoriStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.SafeguardingKiroku';
    status: 'ACTIVE';
    titleProperty: 'safeguardingId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafeguardingKiroku = {
  type: 'object',
  apiName: 'SafeguardingKiroku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'safeguardingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafeguardingKiroku',
  },
} satisfies SafeguardingKiroku & { internalDoNotUseMetadata: { rid: string } } as SafeguardingKiroku;
