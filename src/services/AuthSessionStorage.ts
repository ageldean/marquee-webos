import type { AuthSessionStore } from './AuthService'
import {
  createBrowserStorageService,
  type StorageService,
} from './StorageService'
import type { AuthSession, AuthSessionProfile, AuthTokenSet } from '../types/auth'

const AUTH_SESSION_STORAGE_KEY = 'auth.session.v1'
const STORAGE_NAMESPACE = 'marquee-webos'

export interface PersistentAuthSessionStoreOptions {
  now?: () => Date
  storageService?: StorageService
}

export function createPersistentAuthSessionStore({
  now = () => new Date(),
  storageService = createBrowserStorageService({
    namespace: STORAGE_NAMESPACE,
  }),
}: PersistentAuthSessionStoreOptions = {}): AuthSessionStore {
  return {
    async getSession() {
      const storedValue = await storageService.getJson(AUTH_SESSION_STORAGE_KEY)

      if (!isAuthSession(storedValue)) {
        await storageService.remove(AUTH_SESSION_STORAGE_KEY)
        return null
      }

      if (isExpired(storedValue, now())) {
        await storageService.remove(AUTH_SESSION_STORAGE_KEY)
        return null
      }

      return storedValue
    },

    async setSession(session) {
      await storageService.setJson(AUTH_SESSION_STORAGE_KEY, session)
    },

    async clearSession() {
      await storageService.remove(AUTH_SESSION_STORAGE_KEY)
    },
  }
}

function isExpired(session: AuthSession, now: Date): boolean {
  const expiresAt = Date.parse(session.tokens.expiresAt)

  if (Number.isNaN(expiresAt)) {
    return true
  }

  return expiresAt <= now.getTime()
}

function isAuthSession(value: unknown): value is AuthSession {
  if (!isRecord(value)) {
    return false
  }

  return (
    isAuthTokenSet(value.tokens) &&
    isOptionalAuthSessionProfile(value.profile) &&
    isString(value.createdAt) &&
    isString(value.updatedAt)
  )
}

function isAuthTokenSet(value: unknown): value is AuthTokenSet {
  if (!isRecord(value)) {
    return false
  }

  return (
    isString(value.accessToken) &&
    isOptionalString(value.refreshToken) &&
    isString(value.tokenType) &&
    isString(value.expiresAt) &&
    isOptionalReadonlyStringArray(value.scopes)
  )
}

function isOptionalAuthSessionProfile(
  value: unknown,
): value is AuthSessionProfile | undefined {
  if (value === undefined) {
    return true
  }

  if (!isRecord(value)) {
    return false
  }

  return (
    isOptionalString(value.id) &&
    isOptionalString(value.displayName) &&
    isOptionalString(value.email)
  )
}

function isOptionalReadonlyStringArray(
  value: unknown,
): value is readonly string[] | undefined {
  if (value === undefined) {
    return true
  }

  return Array.isArray(value) && value.every(isString)
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || isString(value)
}

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
