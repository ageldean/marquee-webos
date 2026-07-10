export interface AuthTokenSet {
  accessToken: string
  refreshToken?: string
  tokenType: string
  expiresAt: string
  scopes?: readonly string[]
}

export interface AuthSessionProfile {
  id?: string
  displayName?: string
  email?: string
}

export interface AuthSession {
  tokens: AuthTokenSet
  profile?: AuthSessionProfile
  createdAt: string
  updatedAt: string
}

export interface AuthLoginRequest {
  returnPath?: string
}

export type AuthServiceErrorCode =
  | 'login_failed'
  | 'logout_failed'
  | 'refresh_failed'
  | 'session_unavailable'

export interface AuthServiceError {
  code: AuthServiceErrorCode
  message: string
  cause?: unknown
}
