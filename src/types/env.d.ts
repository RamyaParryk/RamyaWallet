// 1. @env モジュールの型を定義 (react-native-dotenv用)
declare module '@env' {
  export const JUPITER_API_KEY: string;
  export const HELIUS_API_KEY: string;
  export const REFERRAL_ACCOUNT_PUBKEY: string;
  
  export const ADMOB_ANDROID_BANNER_ID: string;
  export const ADMOB_ANDROID_APP_ID: string;
  export const ADMOB_IOS_APP_ID: string;
  export const ADMOB_IOS_BANNER_ID: string;

  export const COIN_GENKO_API_KEY: string;
  export const MORALIS_API_KEY: string;
  export const ZERION_API_KEY: string;
  export const REOWN: string;
}