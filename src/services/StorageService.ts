export interface KeyValueStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export interface StorageService {
  getJson(key: string): Promise<unknown | null>
  setJson(key: string, value: unknown): Promise<void>
  remove(key: string): Promise<void>
}

export interface BrowserStorageServiceOptions {
  namespace: string
  storage?: KeyValueStorage
}

export function createBrowserStorageService({
  namespace,
  storage = window.localStorage,
}: BrowserStorageServiceOptions): StorageService {
  const getStorageKey = (key: string) => `${namespace}:${key}`
  const remove = (key: string) => {
    storage.removeItem(getStorageKey(key))
  }

  return {
    async getJson(key) {
      const rawValue = storage.getItem(getStorageKey(key))

      if (rawValue === null) {
        return null
      }

      try {
        return JSON.parse(rawValue) as unknown
      } catch {
        remove(key)
        return null
      }
    },

    async setJson(key, value) {
      storage.setItem(getStorageKey(key), JSON.stringify(value))
    },

    async remove(key) {
      remove(key)
    },
  }
}

export function createInMemoryKeyValueStorage(): KeyValueStorage {
  const values = new Map<string, string>()

  return {
    getItem(key) {
      return values.get(key) ?? null
    },

    setItem(key, value) {
      values.set(key, value)
    },

    removeItem(key) {
      values.delete(key)
    },
  }
}
