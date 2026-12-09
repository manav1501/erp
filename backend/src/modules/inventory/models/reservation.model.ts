import { applyModelDefinition } from '../../../infrastructure/database/definitions.js';
import { reservationDefinition } from './databaseDefinition.js';
import { Schema, type Connection, type Model } from 'mongoose';
import {
  ActorSchema,
  baseMutableFields,
  stockroomSchemaOptions,
} from '../../../infrastructure/database/schemaPrimitives.js';

const ActionStampSchema = new Schema(
  {
    operationId: { type: Schema.Types.ObjectId, required: true },
    at: { type: Date, required: true },
    actor: { type: ActorSchema, required: true },
  },
  { _id: false, id: false, strict: 'throw' },
);

const ReservationSchema = new Schema(
  {
    ...baseMutableFields(true),
    salesOrderId: { type: Schema.Types.ObjectId, required: true },
    salesOrderLineId: { type: Schema.Types.ObjectId, required: true },
    allocationId: { type: Schema.Types.ObjectId, required: true },
    productId: { type: Schema.Types.ObjectId, required: true },
    warehouseId: { type: Schema.Types.ObjectId, required: true },
    binId: { type: Schema.Types.ObjectId, required: true },
    balanceId: { type: Schema.Types.ObjectId, required: true },
    quantity: { type: Schema.Types.BigInt, required: true },
    status: { type: String, enum: ['active', 'consumed', 'released'], required: true },
    confirmationOperationId: { type: Schema.Types.ObjectId, required: true },
    terminal: { type: ActionStampSchema, default: null },
  },
  { ...stockroomSchemaOptions, collection: 'reservations' },
);

ReservationSchema.index(
  { workspaceId: 1, salesOrderId: 1, salesOrderLineId: 1, binId: 1 },
  { unique: true, name: 'uq_reservations_line_bin' },
);

applyModelDefinition(ActionStampSchema, reservationDefinition);

export type ReservationDocument = { _id: Schema.Types.ObjectId };

export function getReservationModel(connection: Connection): Model<ReservationDocument> {
  return (
    connection.models.Reservation ||
    connection.model<ReservationDocument>('Reservation', ReservationSchema)
  );
}
