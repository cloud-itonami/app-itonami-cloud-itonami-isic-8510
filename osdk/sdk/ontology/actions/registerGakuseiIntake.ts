import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGakuseiIntake {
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
    gakuseiKikaku: {
      displayName: 'GakuseiKikaku';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gakuseiMei: {
      displayName: 'GakuseiMei';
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
    hoigoDoushi: {
      displayName: 'HoigoDoushi';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    safeguardingId: {
      displayName: 'SafeguardingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shuushokushaId: {
      displayName: 'ShuushokushaId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shuzokuId: {
      displayName: 'ShuzokuId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new student intake record, validates guardian consent, and links the student to the school operator profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gakuseiId: ActionParam.PrimitiveType<'string'>;

    readonly gakuseiKikaku: ActionParam.PrimitiveType<'string'>;

    readonly gakuseiMei: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoigoDoushi: ActionParam.PrimitiveType<'boolean'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly safeguardingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shuushokushaId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shuzokuId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new student intake record, validates guardian consent, and links the student to the school operator profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGakuseiIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGakuseiIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new student intake record, validates guardian consent, and links the student to the school operator profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gakuseiId
 * @param {ActionParam.PrimitiveType<"string">} gakuseiKikaku
 * @param {ActionParam.PrimitiveType<"string">} gakuseiMei
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hoigoDoushi
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [safeguardingId]
 * @param {ActionParam.PrimitiveType<"string">} [shuushokushaId]
 * @param {ActionParam.PrimitiveType<"string">} [shuzokuId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGakuseiIntake extends ActionDefinition<registerGakuseiIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGakuseiIntake';
    description: 'Creates a new student intake record, validates guardian consent, and links the student to the school operator profile.';
    displayName: 'Register Student Intake';
    modifiedEntities: {
      GakuseiIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGakuseiIntake.ParamsDefinition;
    rid: 'ri.action.register-gakusei-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gakusei-intake';

    signatures: registerGakuseiIntake.Signatures;
  };
  apiName: 'registerGakuseiIntake';
  type: 'action';
  unsanitizedApiName: 'register-gakusei-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGakuseiIntake: registerGakuseiIntake = {
  apiName: 'registerGakuseiIntake',
  type: 'action',
  unsanitizedApiName: 'register-gakusei-intake',
  osdkMetadata: $osdkMetadata,
};
