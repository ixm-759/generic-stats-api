import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AddressDocument = HydratedDocument<Address>;

@Schema()
export class Address {
  @Prop()
  addresses: string[];

  @Prop()
  blackList: string[];
}

export const AddressSchema = SchemaFactory.createForClass(Address);
