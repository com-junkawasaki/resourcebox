import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecatePropertyDefinition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isFunctional: {
      displayName: 'IsFunctional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxCardinality: {
      displayName: 'MaxCardinality';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    minCardinality: {
      displayName: 'MinCardinality';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    propertyIri: {
      displayName: 'PropertyIri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rangeType: {
      displayName: 'RangeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Marks a property definition as deprecated and removes it from active shapes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFunctional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxCardinality?: ActionParam.PrimitiveType<'integer'> | null;

    readonly minCardinality: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly propertyIri: ActionParam.PrimitiveType<'string'>;

    readonly rangeType: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a property definition as deprecated and removes it from active shapes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecatePropertyDefinition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecatePropertyDefinition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a property definition as deprecated and removes it from active shapes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFunctional]
 * @param {ActionParam.PrimitiveType<"integer">} [maxCardinality]
 * @param {ActionParam.PrimitiveType<"integer">} minCardinality
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} propertyIri
 * @param {ActionParam.PrimitiveType<"string">} rangeType
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecatePropertyDefinition extends ActionDefinition<deprecatePropertyDefinition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecatePropertyDefinition';
    description: 'Marks a property definition as deprecated and removes it from active shapes.';
    displayName: 'Deprecate Property Definition';
    modifiedEntities: {
      PropertyDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecatePropertyDefinition.ParamsDefinition;
    rid: 'ri.action.deprecate-property-definition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-property-definition';

    signatures: deprecatePropertyDefinition.Signatures;
  };
  apiName: 'deprecatePropertyDefinition';
  type: 'action';
  unsanitizedApiName: 'deprecate-property-definition';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecatePropertyDefinition: deprecatePropertyDefinition = {
  apiName: 'deprecatePropertyDefinition',
  type: 'action',
  unsanitizedApiName: 'deprecate-property-definition',
  osdkMetadata: $osdkMetadata,
};
