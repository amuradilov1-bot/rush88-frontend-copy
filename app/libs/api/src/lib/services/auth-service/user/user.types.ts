export type CityResource = Record<string, unknown>;

export type AvatarResource = Record<string, unknown>;

export type CountryResource = {
  id?: number;
  name?: string;
  code?: string;
} & Record<string, unknown>;

export type RankResource = Record<string, unknown> | null;

export type PlayerLimitResource = Record<string, unknown>;

export type MediaResource = Record<string, unknown>;

/**
 * Raw user shape returned from the auth service.
 * Fields and types follow the backend documentation.
 */
export type User = {
  id: string; // UUID
  country_id: number | null;
  city_id?: number;
  partner_id: string | null;
  referral_code: string | null;
  referral_promocode: string | null;
  referral_query: Record<string, unknown> | null;
  name: string | null;
  first_name: string | null;
  last_name: string | null;
  birth_date: string | null; // Y-m-d
  gender_type: string | null;
  city?: CityResource | null; // only if relation loaded
  state: string | null;
  zip: string | null;
  address: string | null;
  email: string | null;
  tg_id: null; // always null (deprecated)
  identifier: string;
  phone: string | null;
  language: string | null;
  kyc_level_type: string | null;
  blocked: boolean;
  block_reason: string | null;
  loyalty_score: number;
  remember_token: string | null;
  password_updated_at: string | null; // datetime
  kyc_verified_at: string | null; // datetime
  email_verified_at: string | null; // datetime
  phone_verified_at: string | null; // datetime
  blocked_at: string | null; // datetime
  deposit_sum_month: number; // decimal, defaults to 0
  created_at: string; // datetime
  updated_at: string; // datetime
  avatar?: AvatarResource | null; // only if relation loaded
  country?: CountryResource | null; // only if relation loaded
  google2fa_secret: string | null; // sensitive
  google2fa_enable: boolean;
  google2fa_enable_withdraw: boolean;
  rank?: RankResource; // JSON decoded rank_titles or null
  receive_telegram_promos: boolean;
  receive_email_promos: boolean;
  receive_sms_promos: boolean;
  receive_whatsapp_promos: boolean;
  auto_issue_bonuses: boolean;
  timezone: string;
  document_id: string | null;
  document_type: string | null;
  document_country_of_issue: string | null;
  player_document_status: string | null;
  profile_status: string | null;
  blocked_until: string | null; // datetime
  limits?: PlayerLimitResource[] | null; // only if relation loaded
  register_country: string | null;
  last_login_country: string | null;
  telegram: string | null;
  whatsapp: string | null;
  telegram_verified_at: string | null; // datetime
  whatsapp_verified_at: string | null; // datetime
  media?: MediaResource[] | null; // only if relation loaded
};

export type UserResponse = {
  user: User;
};
