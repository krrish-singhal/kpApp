import AsyncStorage from '@react-native-async-storage/async-storage';

export class StorageService {
  private prefix = '@master_kp_global_';

  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const fullKey = `${this.prefix}${key}`;
      const serialized = JSON.stringify(value);
      await AsyncStorage.setItem(fullKey, serialized);
    } catch (error) {
      console.error('[v0] Storage setItem error:', error);
      throw error;
    }
  }

  async getItem<T>(key: string, defaultValue?: T): Promise<T | null> {
    try {
      const fullKey = `${this.prefix}${key}`;
      const item = await AsyncStorage.getItem(fullKey);
      if (item === null) {
        return defaultValue ?? null;
      }
      return JSON.parse(item) as T;
    } catch (error) {
      console.error('[v0] Storage getItem error:', error);
      return defaultValue ?? null;
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      const fullKey = `${this.prefix}${key}`;
      await AsyncStorage.removeItem(fullKey);
    } catch (error) {
      console.error('[v0] Storage removeItem error:', error);
      throw error;
    }
  }

  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const keysToRemove = keys.filter((key) => key.startsWith(this.prefix));
      await AsyncStorage.multiRemove(keysToRemove);
    } catch (error) {
      console.error('[v0] Storage clear error:', error);
      throw error;
    }
  }

  async getAllKeys(): Promise<string[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.filter((key) => key.startsWith(this.prefix)).map((key) => key.replace(this.prefix, ''));
    } catch (error) {
      console.error('[v0] Storage getAllKeys error:', error);
      return [];
    }
  }
}

export const storageService = new StorageService();
