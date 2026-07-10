import type { AuthLoginRequest, AuthSession } from '../types/auth'

export interface AuthFlowProvider {
  login(request?: AuthLoginRequest): Promise<AuthSession>
  logout(session: AuthSession): Promise<void>
  refresh(session: AuthSession): Promise<AuthSession>
}

export interface AuthSessionStore {
  getSession(): Promise<AuthSession | null>
  setSession(session: AuthSession): Promise<void>
  clearSession(): Promise<void>
}

export interface AuthService {
  login(request?: AuthLoginRequest): Promise<AuthSession>
  logout(): Promise<void>
  refresh(): Promise<AuthSession | null>
  getSession(): Promise<AuthSession | null>
}

export interface AuthServiceDependencies {
  authFlow: AuthFlowProvider
  sessionStore: AuthSessionStore
}

export function createAuthService({
  authFlow,
  sessionStore,
}: AuthServiceDependencies): AuthService {
  return {
    async login(request) {
      const session = await authFlow.login(request)
      await sessionStore.setSession(session)

      return session
    },

    async logout() {
      const session = await sessionStore.getSession()

      try {
        if (session) {
          await authFlow.logout(session)
        }
      } finally {
        await sessionStore.clearSession()
      }
    },

    async refresh() {
      const session = await sessionStore.getSession()

      if (!session) {
        return null
      }

      const refreshedSession = await authFlow.refresh(session)
      await sessionStore.setSession(refreshedSession)

      return refreshedSession
    },

    getSession() {
      return sessionStore.getSession()
    },
  }
}

export function createInMemoryAuthSessionStore(
  initialSession: AuthSession | null = null,
): AuthSessionStore {
  let session = initialSession

  return {
    async getSession() {
      return session
    },

    async setSession(nextSession) {
      session = nextSession
    },

    async clearSession() {
      session = null
    },
  }
}
