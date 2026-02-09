export type AuthResponse = {
  auth: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
    session_uuid: string;
  };
  user: {
    id: string;
    email?: string;
    phone?: string;
    name?: string;
    first_name?: string;
    last_name?: string;
    language?: string;
    kyc_level_type?: string;
    blocked: boolean;
    avatar?: string;
  };
};
