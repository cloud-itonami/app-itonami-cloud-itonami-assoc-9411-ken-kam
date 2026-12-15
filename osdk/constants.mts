export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ken-kam" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenkamindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411KenKa" as const;
export const ONTOLOGY_DISPLAY_NAME = "KAM Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kenya Association of Manufacturers (KAM) industry self-regulatory rule catalog aligned to ISIC 9411, tracking membership, rules, compliance events, and audit history." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ken-kam-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KamMemberOrganization": "entityId",
  "IndustryRule": "entityId",
  "ComplianceEvent": "entityId",
  "AuditLedgerEntry": "entityId",
  "KamGovernanceBody": "entityId",
  "IsicClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-member-organization": {
    "objectType": "KamMemberOrganization",
    "primaryKey": "entityId"
  },
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "record-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  },
  "resolve-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  },
  "suspend-member-organization": {
    "objectType": "KamMemberOrganization",
    "primaryKey": "entityId"
  },
  "verify-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
