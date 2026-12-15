import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-purchase-order under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "A purchase order record representing a formal request to acquire goods or services from a supplier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    status: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplier = defineObject({
  apiName: "Supplier",
  displayName: "Supplier",
  pluralDisplayName: "Suppliers",
  description: "A registered external supplier entity that provides goods or services to the organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierCode: str(),
    supplierName: str(),
    contactEmail: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderLineItem = defineObject({
  apiName: "OrderLineItem",
  displayName: "Order Line Item",
  pluralDisplayName: "Order Line Items",
  description: "An individual line item within a purchase order, specifying a particular product or service with quantity and pricing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineNumber: int(),
    productName: str(),
    quantity: int(),
    unitPrice: dbl(),
    lineTotal: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoodsReceipt = defineObject({
  apiName: "GoodsReceipt",
  displayName: "Goods Receipt",
  pluralDisplayName: "Goods Receipts",
  description: "A record documenting the receipt of goods from a supplier against a purchase order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    receivedAt: ts(),
    receivedQuantity: int(),
    isComplete: bool(),
    inspectionResult: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRequest = defineObject({
  apiName: "ApprovalRequest",
  displayName: "Approval Request",
  pluralDisplayName: "Approval Requests",
  description: "An approval workflow record that tracks the authorization state of a purchase order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestedBy: str(),
    approvedBy: str(),
    decision: str(),
    decisionAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierRegistration = defineObject({
  apiName: "SupplierRegistration",
  displayName: "Supplier Registration",
  pluralDisplayName: "Supplier Registrations",
  description: "A registration record capturing the onboarding process for a new supplier into the supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    taxIdNumber: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPurchaseOrderContainsLineItem = defineLink({
  apiName: "purchaseOrderContainsLineItem",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "lineItems",
      displayName: "lineItems",
      pluralDisplayName: "lineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderLineItem,
    metadata: {
      apiName: "parentOrder",
      displayName: "parentOrder",
      pluralDisplayName: "parentOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPurchaseOrderAssignedToSupplier = defineLink({
  apiName: "purchaseOrderAssignedToSupplier",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "suppliers",
      displayName: "suppliers",
      pluralDisplayName: "suppliers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplier,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGoodsReceiptFulfillsOrder = defineLink({
  apiName: "goodsReceiptFulfillsOrder",
  one: {
    object: objGoodsReceipt,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalRequestForOrder = defineLink({
  apiName: "approvalRequestForOrder",
  one: {
    object: objApprovalRequest,
    metadata: {
      apiName: "approvalRequests",
      displayName: "approvalRequests",
      pluralDisplayName: "approvalRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierRegistrationCreatesSupplier = defineLink({
  apiName: "supplierRegistrationCreatesSupplier",
  one: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "suppliers",
      displayName: "suppliers",
      pluralDisplayName: "suppliers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplier,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreatePurchaseOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "create-purchase-order",
  displayName: "Create Purchase Order",
  description: "Creates a new purchase order record with initial draft status and assigns line items.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    status: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePurchaseOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "approve-purchase-order",
  displayName: "Approve Purchase Order",
  description: "Transitions a purchase order from pending-approval to approved status, recording the approver identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    status: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSupplier = defineCreateObjectAction({
  objectType: objSupplier,
  apiName: "register-supplier",
  displayName: "Register Supplier",
  description: "Registers a new supplier entity into the supply chain with compliance verification tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierCode: reqStr(),
    supplierName: reqStr(),
    contactEmail: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGoodsReceipt = defineCreateObjectAction({
  objectType: objGoodsReceipt,
  apiName: "record-goods-receipt",
  displayName: "Record Goods Receipt",
  description: "Logs the physical receipt of goods against a purchase order, including quantity and inspection results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    receivedAt: reqTs(),
    receivedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitApprovalRequest = defineCreateObjectAction({
  objectType: objApprovalRequest,
  apiName: "submit-approval-request",
  displayName: "Submit Approval Request",
  description: "Submits a purchase order for approval workflow, routing it to the designated approver.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestedBy: reqStr(),
    approvedBy: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplierCompliance = defineCreateObjectAction({
  objectType: objSupplierRegistration,
  apiName: "verify-supplier-compliance",
  displayName: "Verify Supplier Compliance",
  description: "Initiates or completes the compliance verification process for a supplier registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationDate: reqTs(),
    complianceStatus: reqStr(),
    taxIdNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
