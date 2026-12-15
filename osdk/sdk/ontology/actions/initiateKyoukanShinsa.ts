import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateKyoukanShinsa {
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
    goyouStatus: {
      displayName: 'GoyouStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kibouShinsaTsuka: {
      displayName: 'KibouShinsaTsuka';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kyoukanId: {
      displayName: 'KyoukanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kyoukanMei: {
      displayName: 'KyoukanMei';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shikakuLevel: {
      displayName: 'ShikakuLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shinsaTimestamp: {
      displayName: 'ShinsaTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Opens a background-check screening for a staff member, triggering qualification verification and safeguarding clearance workflows.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly goyouStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kibouShinsaTsuka: ActionParam.PrimitiveType<'boolean'>;

    readonly kyoukanId: ActionParam.PrimitiveType<'string'>;

    readonly kyoukanMei: ActionParam.PrimitiveType<'string'>;

    readonly shikakuLevel: ActionParam.PrimitiveType<'string'>;

    readonly shinsaTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a background-check screening for a staff member, triggering qualification verification and safeguarding clearance workflows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateKyoukanShinsa.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateKyoukanShinsa.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a background-check screening for a staff member, triggering qualification verification and safeguarding clearance workflows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [goyouStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} kibouShinsaTsuka
 * @param {ActionParam.PrimitiveType<"string">} kyoukanId
 * @param {ActionParam.PrimitiveType<"string">} kyoukanMei
 * @param {ActionParam.PrimitiveType<"string">} shikakuLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [shinsaTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateKyoukanShinsa extends ActionDefinition<initiateKyoukanShinsa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateKyoukanShinsa';
    description: 'Opens a background-check screening for a staff member, triggering qualification verification and safeguarding clearance workflows.';
    displayName: 'Initiate Staff Background Check';
    modifiedEntities: {
      KyoukanShinsaRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateKyoukanShinsa.ParamsDefinition;
    rid: 'ri.action.initiate-kyoukan-shinsa';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-kyoukan-shinsa';

    signatures: initiateKyoukanShinsa.Signatures;
  };
  apiName: 'initiateKyoukanShinsa';
  type: 'action';
  unsanitizedApiName: 'initiate-kyoukan-shinsa';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateKyoukanShinsa: initiateKyoukanShinsa = {
  apiName: 'initiateKyoukanShinsa',
  type: 'action',
  unsanitizedApiName: 'initiate-kyoukan-shinsa',
  osdkMetadata: $osdkMetadata,
};
