export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-561" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-561-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.restaurantoperationscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic561" as const;
export const ONTOLOGY_DISPLAY_NAME = "Restaurant & Mobile Food Service Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office, non-food-preparation logistics coordination in restaurants and mobile food service activities (ISIC 561), covering reservations, supply inventory, staff shifts, and facility" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/restaurant-operations-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Reservation": "reservationId",
  "SupplyItem": "supplyItemId",
  "StaffShiftProposal": "proposalId",
  "SafetyConcern": "concernId",
  "OrderQueueEntry": "queueEntryId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-reservation": {
    "objectType": "Reservation",
    "primaryKey": "reservationId"
  },
  "restock-supply-item": {
    "objectType": "SupplyItem",
    "primaryKey": "supplyItemId"
  },
  "submit-shift-proposal": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "proposalId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "complete-order-queue-entry": {
    "objectType": "OrderQueueEntry",
    "primaryKey": "queueEntryId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
