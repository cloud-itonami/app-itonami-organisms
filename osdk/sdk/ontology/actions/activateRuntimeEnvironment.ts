import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateRuntimeEnvironment {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    environmentName: {
      displayName: 'EnvironmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHealthCheck: {
      displayName: 'LastHealthCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pythonVersion: {
      displayName: 'PythonVersion';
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
   * Activates a runtime environment and triggers an initial health check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHealthCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pythonVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a runtime environment and triggers an initial health check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateRuntimeEnvironment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateRuntimeEnvironment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a runtime environment and triggers an initial health check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} environmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHealthy
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheck]
 * @param {ActionParam.PrimitiveType<"string">} pythonVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateRuntimeEnvironment extends ActionDefinition<activateRuntimeEnvironment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateRuntimeEnvironment';
    description: 'Activates a runtime environment and triggers an initial health check.';
    displayName: 'Activate Runtime Environment';
    modifiedEntities: {
      RuntimeEnvironment: {
        created: true;
        modified: false;
      };
    };
    parameters: activateRuntimeEnvironment.ParamsDefinition;
    rid: 'ri.action.activate-runtime-environment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-runtime-environment';

    signatures: activateRuntimeEnvironment.Signatures;
  };
  apiName: 'activateRuntimeEnvironment';
  type: 'action';
  unsanitizedApiName: 'activate-runtime-environment';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateRuntimeEnvironment: activateRuntimeEnvironment = {
  apiName: 'activateRuntimeEnvironment',
  type: 'action',
  unsanitizedApiName: 'activate-runtime-environment',
  osdkMetadata: $osdkMetadata,
};
