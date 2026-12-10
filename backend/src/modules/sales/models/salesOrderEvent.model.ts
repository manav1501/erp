import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { salesEventDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  baseImmutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const EventAllocationSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    reservationId: { type: Schema.Types.ObjectId, required: true },
    salesOrderLineId: { type: Schema.Types.ObjectId, required: true },
    productId: { type: Schema.Types.ObjectId, required: true },
    binId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const AllocationAcknowledgementSchema = new Schema(
  {
    allocationId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const SalesOrderEventSchema = new Schema(
  {
    ...baseImmutableFields(),
    salesOrderId: { type: Schema.Types.ObjectId, required: true },
    sourceRevision: { type: Schema.Types.BigInt, required: true },
    eventType: {
      type: String,
      enum: ['draftCreated', 'draftUpdated', 'confirmed', 'picked', 'shipped', 'cancelled'],
      required: true,
    },
    operationId: { type: Schema.Types.ObjectId, default: null },
    reservationEffect: {
      type: String,
      enum: ['none', 'reserve', 'consume', 'release'],
      required: true,
    },
    allocations: { type: [EventAllocationSchema], required: true, default: [] },
    acknowledgements: { type: [AllocationAcknowledgementSchema], required: true, default: [] },
    shipmentId: { type: Schema.Types.ObjectId, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'sales_order_events' },
);

applyModelDefinition(EventAllocationSchema, salesEventDefinition);

export type SalesOrderEventDocument = { _id: Schema.Types.ObjectId };

export function getSalesOrderEventModel(connection: Connection): Model<SalesOrderEventDocument> {
  return (
    connection.models.SalesOrderEvent ||
    connection.model<SalesOrderEventDocument>('SalesOrderEvent', SalesOrderEventSchema)
  );
}
