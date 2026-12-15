import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveShoukokuKentei {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    goyouKyoka: {
      displayName: 'GoyouKyoka';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isicKubun: {
      displayName: 'IsicKubun';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kenteiTimestamp: {
      displayName: 'KenteiTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    kyokaBangou: {
      displayName: 'KyokaBangou';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shoukokuId: {
      displayName: 'ShoukokuId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shoukokuKubun: {
      displayName: 'ShoukokuKubun';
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
   * Finalizes a jurisdictional compliance assessment, confirming the operator's licensing and ISIC 8510 classification alignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly goyouKyoka?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isicKubun: ActionParam.PrimitiveType<'string'>;

    readonly kenteiTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly kyokaBangou: ActionParam.PrimitiveType<'string'>;

    readonly shoukokuId: ActionParam.PrimitiveType<'string'>;

    readonly shoukokuKubun: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a jurisdictional compliance assessment, confirming the operator's licensing and ISIC 8510 classification alignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveShoukokuKentei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveShoukokuKentei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a jurisdictional compliance assessment, confirming the operator's licensing and ISIC 8510 classification alignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [goyouKyoka]
 * @param {ActionParam.PrimitiveType<"string">} isicKubun
 * @param {ActionParam.PrimitiveType<"timestamp">} [kenteiTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} kyokaBangou
 * @param {ActionParam.PrimitiveType<"string">} shoukokuId
 * @param {ActionParam.PrimitiveType<"string">} shoukokuKubun
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveShoukokuKentei extends ActionDefinition<approveShoukokuKentei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveShoukokuKentei';
    description: "Finalizes a jurisdictional compliance assessment, confirming the operator's licensing and ISIC 8510 classification alignment.";
    displayName: 'Approve Jurisdiction Assessment';
    modifiedEntities: {
      ShoukokuKenteiRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveShoukokuKentei.ParamsDefinition;
    rid: 'ri.action.approve-shoukoku-kentei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-shoukoku-kentei';

    signatures: approveShoukokuKentei.Signatures;
  };
  apiName: 'approveShoukokuKentei';
  type: 'action';
  unsanitizedApiName: 'approve-shoukoku-kentei';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveShoukokuKentei: approveShoukokuKentei = {
  apiName: 'approveShoukokuKentei',
  type: 'action',
  unsanitizedApiName: 'approve-shoukoku-kentei',
  osdkMetadata: $osdkMetadata,
};
