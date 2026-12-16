import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPurchaseOrder = defineObject({
  apiName: "PurchaseOrder",
  displayName: "Purchase Order",
  pluralDisplayName: "Purchase Orders",
  description: "A purchase order representing a procurement commitment to a supplier for goods or services.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderLineItem = defineObject({
  apiName: "OrderLineItem",
  displayName: "Order Line Item",
  pluralDisplayName: "Order Line Items",
  description: "A single line item within a purchase order specifying quantity, unit price, and product details.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplier = defineObject({
  apiName: "Supplier",
  displayName: "Supplier",
  pluralDisplayName: "Suppliers",
  description: "A registered external supplier entity that can fulfill purchase orders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    supplierCode: str(),
    complianceStatus: str(),
    isCompliant: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplierRegistration = defineObject({
  apiName: "SupplierRegistration",
  displayName: "Supplier Registration",
  pluralDisplayName: "Supplier Registrations",
  description: "A registration record capturing the onboarding process for a new supplier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    submittedAt: ts(),
    reviewStatus: str(),
    contactEmail: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRequest = defineObject({
  apiName: "ApprovalRequest",
  displayName: "Approval Request",
  pluralDisplayName: "Approval Requests",
  description: "An approval workflow request associated with a purchase order requiring authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestNumber: str(),
    requestedBy: str(),
    decisionStatus: str(),
    submittedAt: ts(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGoodsReceipt = defineObject({
  apiName: "GoodsReceipt",
  displayName: "Goods Receipt",
  pluralDisplayName: "Goods Receipts",
  description: "A record documenting the receipt of goods against a purchase order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    receivedAt: ts(),
    quantityReceived: int(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsLineItem = defineLink({
  apiName: "orderContainsLineItem",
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

export const linkOrderFulfilledBySupplier = defineLink({
  apiName: "orderFulfilledBySupplier",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplier,
    metadata: {
      apiName: "fulfillingOrders",
      displayName: "fulfillingOrders",
      pluralDisplayName: "fulfillingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasApprovalRequest = defineLink({
  apiName: "orderHasApprovalRequest",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "approvalRequests",
      displayName: "approvalRequests",
      pluralDisplayName: "approvalRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalRequest,
    metadata: {
      apiName: "relatedOrder",
      displayName: "relatedOrder",
      pluralDisplayName: "relatedOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplierHasRegistration = defineLink({
  apiName: "supplierHasRegistration",
  one: {
    object: objSupplier,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "registeredSupplier",
      displayName: "registeredSupplier",
      pluralDisplayName: "registeredSupplier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderReceivedGoods = defineLink({
  apiName: "orderReceivedGoods",
  one: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "goodsReceipts",
      displayName: "goodsReceipts",
      pluralDisplayName: "goodsReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGoodsReceipt,
    metadata: {
      apiName: "sourceOrder",
      displayName: "sourceOrder",
      pluralDisplayName: "sourceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "purchaseOrderSupplyChainToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "purchaseOrderSupplyChainGovernedRecords",
      displayName: "purchaseOrderSupplyChainGovernedRecords",
      pluralDisplayName: "purchaseOrderSupplyChainGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "purchaseOrderSupplyChainToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "purchaseOrderSupplyChainDomainItems",
      displayName: "purchaseOrderSupplyChainDomainItems",
      pluralDisplayName: "purchaseOrderSupplyChainDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreatePurchaseOrder = defineCreateObjectAction({
  objectType: objPurchaseOrder,
  apiName: "create-purchase-order",
  displayName: "Create Purchase Order",
  description: "Creates a new purchase order with initial line items and sets status to draft.",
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

export const actionSubmitApprovalRequest = defineCreateObjectAction({
  objectType: objApprovalRequest,
  apiName: "submit-approval-request",
  displayName: "Submit Approval Request",
  description: "Submits an approval request for a purchase order requiring authorization from a designated approver.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestNumber: reqStr(),
    requestedBy: reqStr(),
    decisionStatus: reqStr(),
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
  description: "Approves a purchase order that has a pending approval request, transitioning its status to approved.",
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
  objectType: objSupplierRegistration,
  apiName: "register-supplier",
  displayName: "Register Supplier",
  description: "Registers a new supplier entity and initiates the compliance verification workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    submittedAt: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplierCompliance = defineCreateObjectAction({
  objectType: objSupplier,
  apiName: "verify-supplier-compliance",
  displayName: "Verify Supplier Compliance",
  description: "Executes compliance verification checks against a registered supplier and updates compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    supplierCode: reqStr(),
    complianceStatus: reqStr(),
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
  description: "Records the receipt of goods against a purchase order, updating fulfillment tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    receivedAt: reqTs(),
    quantityReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
