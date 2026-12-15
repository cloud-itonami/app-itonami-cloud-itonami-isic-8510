import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveSafeguardingKiroku {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gakuseiId: {
      displayName: 'GakuseiId';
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
    jijouKubun: {
      displayName: 'JijouKubun';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kairoTimestamp: {
      displayName: 'KairoTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    safeguardingId: {
      displayName: 'SafeguardingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shinsuTsuu: {
      displayName: 'ShinsuTsuu';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shoriStatus: {
      displayName: 'ShoriStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks a safeguarding incident or review as resolved, closing the compliance loop and updating the student's safeguarding status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gakuseiId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jijouKubun: ActionParam.PrimitiveType<'string'>;

    readonly kairoTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly safeguardingId: ActionParam.PrimitiveType<'string'>;

    readonly shinsuTsuu: ActionParam.PrimitiveType<'integer'>;

    readonly shoriStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a safeguarding incident or review as resolved, closing the compliance loop and updating the student's safeguarding status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveSafeguardingKiroku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveSafeguardingKiroku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a safeguarding incident or review as resolved, closing the compliance loop and updating the student's safeguarding status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gakuseiId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jijouKubun
 * @param {ActionParam.PrimitiveType<"timestamp">} [kairoTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} safeguardingId
 * @param {ActionParam.PrimitiveType<"integer">} shinsuTsuu
 * @param {ActionParam.PrimitiveType<"boolean">} [shoriStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveSafeguardingKiroku extends ActionDefinition<resolveSafeguardingKiroku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveSafeguardingKiroku';
    description: "Marks a safeguarding incident or review as resolved, closing the compliance loop and updating the student's safeguarding status.";
    displayName: 'Resolve Safeguarding Record';
    modifiedEntities: {
      SafeguardingKiroku: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveSafeguardingKiroku.ParamsDefinition;
    rid: 'ri.action.resolve-safeguarding-kiroku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-safeguarding-kiroku';

    signatures: resolveSafeguardingKiroku.Signatures;
  };
  apiName: 'resolveSafeguardingKiroku';
  type: 'action';
  unsanitizedApiName: 'resolve-safeguarding-kiroku';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveSafeguardingKiroku: resolveSafeguardingKiroku = {
  apiName: 'resolveSafeguardingKiroku',
  type: 'action',
  unsanitizedApiName: 'resolve-safeguarding-kiroku',
  osdkMetadata: $osdkMetadata,
};
