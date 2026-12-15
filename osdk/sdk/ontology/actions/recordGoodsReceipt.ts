import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGoodsReceipt {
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
    inspectionResult: {
      displayName: 'InspectionResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    receiptNumber: {
      displayName: 'ReceiptNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    receivedQuantity: {
      displayName: 'ReceivedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Logs the physical receipt of goods against a purchase order, including quantity and inspection results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly receiptNumber: ActionParam.PrimitiveType<'string'>;

    readonly receivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly receivedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the physical receipt of goods against a purchase order, including quantity and inspection results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGoodsReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGoodsReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the physical receipt of goods against a purchase order, including quantity and inspection results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectionResult]
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} receiptNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} receivedAt
 * @param {ActionParam.PrimitiveType<"integer">} receivedQuantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGoodsReceipt extends ActionDefinition<recordGoodsReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGoodsReceipt';
    description: 'Logs the physical receipt of goods against a purchase order, including quantity and inspection results.';
    displayName: 'Record Goods Receipt';
    modifiedEntities: {
      GoodsReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGoodsReceipt.ParamsDefinition;
    rid: 'ri.action.record-goods-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-goods-receipt';

    signatures: recordGoodsReceipt.Signatures;
  };
  apiName: 'recordGoodsReceipt';
  type: 'action';
  unsanitizedApiName: 'record-goods-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGoodsReceipt: recordGoodsReceipt = {
  apiName: 'recordGoodsReceipt',
  type: 'action',
  unsanitizedApiName: 'record-goods-receipt',
  osdkMetadata: $osdkMetadata,
};
