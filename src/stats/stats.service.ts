import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Stats } from 'fs';
import { Model } from 'mongoose';
import { StatsDocument } from './schemas/stats.schema';
import { Address, AddressDocument } from './schemas/address.schema';
import { TokensList } from './interface';

@Injectable()
export class StatsService {
  constructor(
    @InjectModel(Stats.name) private statsModel: Model<StatsDocument>,
    @InjectModel(Address.name) private addressModel: Model<AddressDocument>,
  ) {}
  async getDates() {
    const group = await this.statsModel.aggregate([
      { $group: { _id: '$created_at' } },
      { $sort: { _id: -1 } },
    ]);
    const filter = group.map(
      (g) => new Date(g._id).toISOString().split('T')[0],
    );
    const dates = [...new Set(filter)];

    return { dates };
  }

  async getWalletBalances(data: any) {
    const { created_at } = data?.filter ? data.filter : { created_at: null };
    const addresses = data.addresses
      .map((x) => x.toLowerCase())
      .filter(Boolean);
    const blackList = data.blacklist
      .map((x) => x.toLowerCase())
      .filter(Boolean);

    await this.addressModel.updateOne(
      {},
      {
        $set: {
          addresses,
          blackList,
        },
      },
      { upsert: true },
    );

    const info = [];
    let filter = {};
    if (created_at) {
      const gte = new Date(`${created_at}`);
      const lte = new Date(`${created_at}`);
      lte.setDate(lte.getDate() + 1);

      filter = { created_at: { $gte: gte, $lt: lte } };
    }

    for (let index = 0; index < addresses.length; index++) {
      const owner_address = addresses[index];
      info.push(
        this.statsModel
          .findOne({ owner_address, ...filter })
          .sort({ created_at: -1 }),
      );
    }

    const list = await Promise.all(info);
    const plainList = list.map((entry) => entry && entry.toObject());

    const filteredData: TokensList[] = [];
    for (let index = 0; index < plainList.length; index++) {
      const entry = plainList[index];
      if (!entry) continue;
      filteredData.push({
        ...entry,
        tokens: entry?.tokens.filter(
          (token) => !blackList.includes(token.token0_address),
        ),
      });
    }
    return filteredData;
  }
}
