import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupplyItem } from './SupplyItem.js';
import type { StaffShiftProposal } from './StaffShiftProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OrderQueueEntry {
  export type PropertyKeys =
    | 'assignedTo'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'priority'
    | 'queueEntryId'
    | 'status'
    | 'supplyItemId'
    | 'taskDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shiftProposals: StaffShiftProposal.ObjectSet;
    readonly supplyItems: $SingleLinkAccessor<SupplyItem>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedTo'
     */
    readonly assignedTo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Priority'
     */
    readonly priority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QueueEntryId'
     */
    readonly queueEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyItemId'
     */
    readonly supplyItemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OrderQueueEntry, OrderQueueEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrderQueueEntry.Props = keyof OrderQueueEntry.Props,
  > = $Osdk.Instance<OrderQueueEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OrderQueueEntry.Props = keyof OrderQueueEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OrderQueueEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OrderQueueEntry';
  primaryKeyApiName: 'queueEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OrderQueueEntry.ObjectSet;
    props: OrderQueueEntry.Props;
    linksType: OrderQueueEntry.Links;
    strictProps: OrderQueueEntry.StrictProps;
    requiredProps: 'queueEntryId';
    apiName: 'OrderQueueEntry';
    description: 'A tracked entry in the non-food order queue representing pending or in-progress operational tasks.';
    displayName: 'Order Queue Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      shiftProposals: $ObjectMetadata.Link<StaffShiftProposal, true>;
      supplyItems: $ObjectMetadata.Link<SupplyItem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'queueEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedTo'
       */
      assignedTo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Priority'
       */
      priority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QueueEntryId'
       */
      queueEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyItemId'
       */
      supplyItemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OrderQueueEntry';
    status: 'ACTIVE';
    titleProperty: 'queueEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const OrderQueueEntry = {
  type: 'object',
  apiName: 'OrderQueueEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'queueEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OrderQueueEntry',
  },
} satisfies OrderQueueEntry & { internalDoNotUseMetadata: { rid: string } } as OrderQueueEntry;
