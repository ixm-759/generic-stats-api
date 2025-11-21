import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StatsDocument = HydratedDocument<Stats>;

@Schema()
export class Stats {
  @Prop({ lowercase: true })
  owner_address: string;

  @Prop()
  total_value: string;

  @Prop()
  tokens: [];

  @Prop({ default: Date.now })
  created_at: Date;
}

export const StatsSchema = SchemaFactory.createForClass(Stats);
