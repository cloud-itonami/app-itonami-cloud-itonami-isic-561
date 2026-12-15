import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmReservation {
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
    guestName: {
      displayName: 'GuestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partySize: {
      displayName: 'PartySize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reservationId: {
      displayName: 'ReservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reservedAt: {
      displayName: 'ReservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tableNumber: {
      displayName: 'TableNumber';
      multiplicity: false;
      nullable: true;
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
   * Confirms a pending table reservation and assigns a table number.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestName: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly partySize: ActionParam.PrimitiveType<'integer'>;

    readonly reservationId: ActionParam.PrimitiveType<'string'>;

    readonly reservedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly tableNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a pending table reservation and assigns a table number.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmReservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmReservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms a pending table reservation and assigns a table number.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestName
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"integer">} partySize
 * @param {ActionParam.PrimitiveType<"string">} reservationId
 * @param {ActionParam.PrimitiveType<"timestamp">} reservedAt
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} [tableNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmReservation extends ActionDefinition<confirmReservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmReservation';
    description: 'Confirms a pending table reservation and assigns a table number.';
    displayName: 'Confirm Reservation';
    modifiedEntities: {
      Reservation: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmReservation.ParamsDefinition;
    rid: 'ri.action.confirm-reservation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-reservation';

    signatures: confirmReservation.Signatures;
  };
  apiName: 'confirmReservation';
  type: 'action';
  unsanitizedApiName: 'confirm-reservation';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmReservation: confirmReservation = {
  apiName: 'confirmReservation',
  type: 'action',
  unsanitizedApiName: 'confirm-reservation',
  osdkMetadata: $osdkMetadata,
};
