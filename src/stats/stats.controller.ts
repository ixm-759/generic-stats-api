import { Body, Controller, Get, Post } from '@nestjs/common';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private statsService: StatsService) {}

  @Get('/dates')
  async getDates() {
    return await this.statsService.getDates();
  }

  @Post('/balances')
  async getWalletBalances(@Body() data: any) {
    return await this.statsService.getWalletBalances(data);
  }
}
