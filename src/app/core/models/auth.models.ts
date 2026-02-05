/** Request body for POST /api/v1/auth/signIn */
export interface SignInUserRequest {
  username: string;
  password: string;
}

/** Request body for POST /api/v1/auth/signUp */
export interface SignupUserRequest {
  email: string;
  username: string;
  password: string;
  fullname: string;
  birthdate: string; // format: date (YYYY-MM-DD)
  gender: string; // 1 character
}

/** Response from POST /api/v1/auth/signIn */
export interface AuthenticationResult {
  accessToken: string;
  expiration: number;
  type?: string;
}
