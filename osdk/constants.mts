export const REPO_FULL_NAME = "cloud-itonami/app-itonami-purchase-order" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-purchase-order-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.purchaseordersupplychain" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPurchaseOrder" as const;
export const ONTOLOGY_DISPLAY_NAME = "Purchase Order & Supply Chain Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for purchase order lifecycle management and supply chain coordination, covering order creation, approval, supplier registration, and goods receipt tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/purchase-order-supply-chain-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PurchaseOrder": "entityId",
  "Supplier": "entityId",
  "OrderLineItem": "entityId",
  "GoodsReceipt": "entityId",
  "ApprovalRequest": "entityId",
  "SupplierRegistration": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-purchase-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "approve-purchase-order": {
    "objectType": "PurchaseOrder",
    "primaryKey": "entityId"
  },
  "register-supplier": {
    "objectType": "Supplier",
    "primaryKey": "entityId"
  },
  "record-goods-receipt": {
    "objectType": "GoodsReceipt",
    "primaryKey": "entityId"
  },
  "submit-approval-request": {
    "objectType": "ApprovalRequest",
    "primaryKey": "entityId"
  },
  "verify-supplier-compliance": {
    "objectType": "SupplierRegistration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
