import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOrganismSpecimen {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionDate: {
      displayName: 'CollectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    commonName: {
      displayName: 'CommonName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kingdom: {
      displayName: 'Kingdom';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxonomicName: {
      displayName: 'TaxonomicName';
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
   * Registers a new biological specimen into the Itonami organism registry with taxonomic metadata.
   */
  export interface Params {
    readonly collectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly commonName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kingdom: ActionParam.PrimitiveType<'string'>;

    readonly taxonomicName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new biological specimen into the Itonami organism registry with taxonomic metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOrganismSpecimen.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOrganismSpecimen.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new biological specimen into the Itonami organism registry with taxonomic metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectionDate]
 * @param {ActionParam.PrimitiveType<"string">} commonName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} kingdom
 * @param {ActionParam.PrimitiveType<"string">} taxonomicName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerOrganismSpecimen extends ActionDefinition<registerOrganismSpecimen.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOrganismSpecimen';
    description: 'Registers a new biological specimen into the Itonami organism registry with taxonomic metadata.';
    displayName: 'Register Organism Specimen';
    modifiedEntities: {
      OrganismSpecimen: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOrganismSpecimen.ParamsDefinition;
    rid: 'ri.action.register-organism-specimen';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-organism-specimen';

    signatures: registerOrganismSpecimen.Signatures;
  };
  apiName: 'registerOrganismSpecimen';
  type: 'action';
  unsanitizedApiName: 'register-organism-specimen';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOrganismSpecimen: registerOrganismSpecimen = {
  apiName: 'registerOrganismSpecimen',
  type: 'action',
  unsanitizedApiName: 'register-organism-specimen',
  osdkMetadata: $osdkMetadata,
};
