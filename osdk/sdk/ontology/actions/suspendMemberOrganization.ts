import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDuesPaid: {
      displayName: 'AnnualDuesPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    membershipDate: {
      displayName: 'MembershipDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organizationName: {
      displayName: 'OrganizationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Suspends a member organization's active status due to repeated non-compliance, triggering governance review.
   */
  export interface Params {
    readonly annualDuesPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly membershipDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly organizationName: ActionParam.PrimitiveType<'string'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends a member organization's active status due to repeated non-compliance, triggering governance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends a member organization's active status due to repeated non-compliance, triggering governance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [annualDuesPaid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [membershipDate]
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} organizationName
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendMemberOrganization extends ActionDefinition<suspendMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendMemberOrganization';
    description: "Suspends a member organization's active status due to repeated non-compliance, triggering governance review.";
    displayName: 'Suspend Member Organization';
    modifiedEntities: {
      KamMemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendMemberOrganization.ParamsDefinition;
    rid: 'ri.action.suspend-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-member-organization';

    signatures: suspendMemberOrganization.Signatures;
  };
  apiName: 'suspendMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'suspend-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendMemberOrganization: suspendMemberOrganization = {
  apiName: 'suspendMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'suspend-member-organization',
  osdkMetadata: $osdkMetadata,
};
