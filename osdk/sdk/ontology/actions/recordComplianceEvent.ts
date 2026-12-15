import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventSeverity: {
      displayName: 'EventSeverity';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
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
   * Logs a compliance or non-compliance observation against a member organization's adherence to a specific industry rule.
   */
  export interface Params {
    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventSeverity: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a compliance or non-compliance observation against a member organization's adherence to a specific industry rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a compliance or non-compliance observation against a member organization's adherence to a specific industry rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} eventSeverity
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceEvent extends ActionDefinition<recordComplianceEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceEvent';
    description: "Logs a compliance or non-compliance observation against a member organization's adherence to a specific industry rule.";
    displayName: 'Record Compliance Event';
    modifiedEntities: {
      ComplianceEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceEvent.ParamsDefinition;
    rid: 'ri.action.record-compliance-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-event';

    signatures: recordComplianceEvent.Signatures;
  };
  apiName: 'recordComplianceEvent';
  type: 'action';
  unsanitizedApiName: 'record-compliance-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceEvent: recordComplianceEvent = {
  apiName: 'recordComplianceEvent',
  type: 'action',
  unsanitizedApiName: 'record-compliance-event',
  osdkMetadata: $osdkMetadata,
};
