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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-561 under ADR-2608130100 and ADR-0093.",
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

export const objReservation = defineObject({
  apiName: "Reservation",
  displayName: "Table Reservation",
  pluralDisplayName: "Table Reservations",
  description: "A booked table or seat reservation for a restaurant or mobile food service venue.",
  primaryKeyPropertyApiName: "reservationId",
  titlePropertyApiName: "reservationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reservationId: str(),
    guestName: str(),
    partySize: int(),
    reservedAt: ts(),
    status: str(),
    tableNumber: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyItem = defineObject({
  apiName: "SupplyItem",
  displayName: "Non-Food Supply Item",
  pluralDisplayName: "Non-Food Supply Items",
  description: "A non-food consumable or operational supply tracked in inventory (napkins, cleaning supplies, utensils, etc.).",
  primaryKeyPropertyApiName: "supplyItemId",
  titlePropertyApiName: "supplyItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyItemId: str(),
    itemName: str(),
    category: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "A proposed staff shift assignment for back-office or service personnel, subject to governor approval.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    staffMemberName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    confidenceScore: dbl(),
    governorDecision: str(),
    reservationId: str(),
    concernId: str(),
    queueEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Facility Safety Concern",
  pluralDisplayName: "Facility Safety Concerns",
  description: "An escalated non-food safety concern related to facility sanitation, cleanliness, or operational hazard.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    description: str(),
    severity: str(),
    reportedAt: ts(),
    resolved: bool(),
    reportedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderQueueEntry = defineObject({
  apiName: "OrderQueueEntry",
  displayName: "Order Queue Entry",
  pluralDisplayName: "Order Queue Entrys",
  description: "A tracked entry in the non-food order queue representing pending or in-progress operational tasks.",
  primaryKeyPropertyApiName: "queueEntryId",
  titlePropertyApiName: "queueEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    queueEntryId: str(),
    taskDescription: str(),
    priority: int(),
    status: str(),
    assignedTo: str(),
    supplyItemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a governance decision or operational action for transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    timestamp: ts(),
    details: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReservationAssignedToShift = defineLink({
  apiName: "reservationAssignedToShift",
  one: {
    object: objReservation,
    metadata: {
      apiName: "shiftProposals",
      displayName: "shiftProposals",
      pluralDisplayName: "shiftProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "reservations",
      displayName: "reservations",
      pluralDisplayName: "reservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reservationId",
});

export const linkSupplyItemTrackedInOrder = defineLink({
  apiName: "supplyItemTrackedInOrder",
  one: {
    object: objSupplyItem,
    metadata: {
      apiName: "orderQueueEntries",
      displayName: "orderQueueEntries",
      pluralDisplayName: "orderQueueEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderQueueEntry,
    metadata: {
      apiName: "supplyItems",
      displayName: "supplyItems",
      pluralDisplayName: "supplyItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "supplyItemId",
});

export const linkSafetyConcernEscalatedToShift = defineLink({
  apiName: "safetyConcernEscalatedToShift",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "shiftProposals",
      displayName: "shiftProposals",
      pluralDisplayName: "shiftProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkAuditLedgerRecordsAction = defineLink({
  apiName: "auditLedgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "reservations",
      displayName: "reservations",
      pluralDisplayName: "reservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservation,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkOrderQueueEntryAssignedToShift = defineLink({
  apiName: "orderQueueEntryAssignedToShift",
  one: {
    object: objOrderQueueEntry,
    metadata: {
      apiName: "shiftProposals",
      displayName: "shiftProposals",
      pluralDisplayName: "shiftProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "orderQueueEntries",
      displayName: "orderQueueEntries",
      pluralDisplayName: "orderQueueEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "queueEntryId",
});

export const actionConfirmReservation = defineCreateObjectAction({
  objectType: objReservation,
  apiName: "confirm-reservation",
  displayName: "Confirm Reservation",
  description: "Confirms a pending table reservation and assigns a table number.",
  status: "active",
  parameterConfiguration: {
    reservationId: reqStr(),
    guestName: reqStr(),
    partySize: reqInt(),
    reservedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockSupplyItem = defineCreateObjectAction({
  objectType: objSupplyItem,
  apiName: "restock-supply-item",
  displayName: "Restock Supply Item",
  description: "Updates the quantity on hand for a non-food supply item after restocking.",
  status: "active",
  parameterConfiguration: {
    supplyItemId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitShiftProposal = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "submit-shift-proposal",
  displayName: "Submit Shift Proposal",
  description: "Submits a new staff shift proposal for governor review and confidence scoring.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    staffMemberName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "escalate-safety-concern",
  displayName: "Escalate Safety Concern",
  description: "Escalates a facility safety concern to high severity and triggers a shift proposal.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    description: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteOrderQueueEntry = defineCreateObjectAction({
  objectType: objOrderQueueEntry,
  apiName: "complete-order-queue-entry",
  displayName: "Complete Order Queue Entry",
  description: "Marks an order queue entry as completed and records the audit ledger.",
  status: "active",
  parameterConfiguration: {
    queueEntryId: reqStr(),
    taskDescription: reqStr(),
    priority: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry for a governance decision or operational action.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
