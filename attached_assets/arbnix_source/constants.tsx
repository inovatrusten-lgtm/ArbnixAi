
import { DepositAddress } from './types';

export const DEPOSIT_ADDRESSES: DepositAddress[] = [
  {
    network: 'USDT (TRC20)',
    address: 'TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TF9tmxjzyQT5iqjW9NgchfPahvZ83wFNow'
  },
  {
    network: 'USDT (BEP20)',
    address: '0xB55D78b5E3333EEa2612D5748aC088B2F042A766',
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=0xB55D78b5E3333EEa2612D5748aC088B2F042A766'
  }
];

export const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Japan", "India", "Nigeria", "South Africa", "Brazil", "Mexico", "United Arab Emirates", "Singapore"
];
