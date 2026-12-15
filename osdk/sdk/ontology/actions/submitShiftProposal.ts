import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitShiftProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    queueEntryId: {
      displayName: 'QueueEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reservationId: {
      displayName: 'ReservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffMemberName: {
      displayName: 'StaffMemberName';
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
   * Submits a new staff shift proposal for governor review and confidence scoring.
   */
  export interface Params {
    readonly concernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly queueEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reservationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffMemberName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new staff shift proposal for governor review and confidence scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitShiftProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitShiftProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new staff shift proposal for governor review and confidence scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [concernId]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [queueEntryId]
 * @param {ActionParam.PrimitiveType<"string">} [reservationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} staffMemberName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitShiftProposal extends ActionDefinition<submitShiftProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitShiftProposal';
    description: 'Submits a new staff shift proposal for governor review and confidence scoring.';
    displayName: 'Submit Shift Proposal';
    modifiedEntities: {
      StaffShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitShiftProposal.ParamsDefinition;
    rid: 'ri.action.submit-shift-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-shift-proposal';

    signatures: submitShiftProposal.Signatures;
  };
  apiName: 'submitShiftProposal';
  type: 'action';
  unsanitizedApiName: 'submit-shift-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitShiftProposal: submitShiftProposal = {
  apiName: 'submitShiftProposal',
  type: 'action',
  unsanitizedApiName: 'submit-shift-proposal',
  osdkMetadata: $osdkMetadata,
};
