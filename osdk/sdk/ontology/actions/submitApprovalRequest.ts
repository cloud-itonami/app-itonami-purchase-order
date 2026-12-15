import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitApprovalRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedBy: {
      displayName: 'ApprovedBy';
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
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionAt: {
      displayName: 'DecisionAt';
      multiplicity: false;
      nullable: true;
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
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requestedBy: {
      displayName: 'RequestedBy';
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
   * Submits a purchase order for approval workflow, routing it to the designated approver.
   */
  export interface Params {
    readonly approvedBy: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly decisionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requestedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a purchase order for approval workflow, routing it to the designated approver.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitApprovalRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitApprovalRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a purchase order for approval workflow, routing it to the designated approver.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} requestedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitApprovalRequest extends ActionDefinition<submitApprovalRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitApprovalRequest';
    description: 'Submits a purchase order for approval workflow, routing it to the designated approver.';
    displayName: 'Submit Approval Request';
    modifiedEntities: {
      ApprovalRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitApprovalRequest.ParamsDefinition;
    rid: 'ri.action.submit-approval-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-approval-request';

    signatures: submitApprovalRequest.Signatures;
  };
  apiName: 'submitApprovalRequest';
  type: 'action';
  unsanitizedApiName: 'submit-approval-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitApprovalRequest: submitApprovalRequest = {
  apiName: 'submitApprovalRequest',
  type: 'action',
  unsanitizedApiName: 'submit-approval-request',
  osdkMetadata: $osdkMetadata,
};
