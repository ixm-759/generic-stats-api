export interface TokensList {
  owner_address: string;
  tokens: {
    token0_name: string;
    token0_address: string;
    token0_amount: string;
    token0_usdvalue: string;
    token0_price: string;
    token1_name: string;
    token1_address: string;
    token1_amount: string;
    token1_usdvalue: string;
    token1_price: string;
    usdvalue: string;
    type_: string;
    chain: string;
  }[];
  total_value: string;
  created_at: Date;
}
