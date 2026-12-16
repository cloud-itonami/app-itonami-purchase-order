<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-purchase-order — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-purchase-order-v1`
- **Display Name**: Purchase Order & Supply Chain Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `purchaseOrderSupplyChainToRepositoryAnchor` -> `gov.RepositoryAnchor`, `purchaseOrderSupplyChainToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PurchaseOrder` (PK: `entityId`) — A purchase order representing a procurement commitment to a supplier for goods or services.
- `OrderLineItem` (PK: `entityId`) — A single line item within a purchase order specifying quantity, unit price, and product details.
- `Supplier` (PK: `entityId`) — A registered external supplier entity that can fulfill purchase orders.
- `SupplierRegistration` (PK: `entityId`) — A registration record capturing the onboarding process for a new supplier.
- `ApprovalRequest` (PK: `entityId`) — An approval workflow request associated with a purchase order requiring authorization.
- `GoodsReceipt` (PK: `entityId`) — A record documenting the receipt of goods against a purchase order.
