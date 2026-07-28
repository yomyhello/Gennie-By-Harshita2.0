// IndexedDB and LocalStorage Service for Genie by Harshita

const DB_NAME = 'GenieSupportDB';
const DB_VERSION = 1;
const STORES = ['notes', 'templates', 'knowledge_base', 'history', 'analytics_cache', 'clipboard_history'];

class StorageService {
  constructor() {
    this.db = null;
    this.dbReady = this.initDB();
  }

  async initDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        STORES.forEach((storeName) => {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: 'id' });
          }
        });
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB init error:', event.target.error);
        resolve(null); // Fallback to localStorage if IndexedDB fails
      };
    });
  }

  // LocalStorage Utilities
  getLocal(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(`genie_${key}`);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Error reading localStorage:', e);
      return defaultValue;
    }
  }

  setLocal(key, value) {
    try {
      localStorage.setItem(`genie_${key}`, JSON.stringify(value));
    } catch (e) {
      console.error('Error writing localStorage:', e);
    }
  }

  removeLocal(key) {
    localStorage.removeItem(`genie_${key}`);
  }

  // IndexedDB Methods with fallback to LocalStorage
  async getItems(storeName) {
    await this.dbReady;
    if (!this.db) {
      return this.getLocal(storeName, []);
    }

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve(this.getLocal(storeName, []));
      } catch (e) {
        resolve(this.getLocal(storeName, []));
      }
    });
  }

  async saveItem(storeName, item) {
    await this.dbReady;
    if (!item.id) item.id = Date.now().toString() + Math.random().toString(36).substring(2, 5);

    if (!this.db) {
      const existing = this.getLocal(storeName, []);
      const index = existing.findIndex(i => i.id === item.id);
      if (index >= 0) existing[index] = item;
      else existing.unshift(item);
      this.setLocal(storeName, existing);
      return item;
    }

    return new Promise((resolve, reject) => {
      try {
        const tx = this.db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const req = store.put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = (e) => reject(e);
      } catch (e) {
        reject(e);
      }
    });
  }

  async deleteItem(storeName, id) {
    await this.dbReady;
    if (!this.db) {
      const existing = this.getLocal(storeName, []);
      const filtered = existing.filter(i => i.id !== id);
      this.setLocal(storeName, filtered);
      return true;
    }

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const req = store.delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  }

  async exportAllData() {
    const data = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      settings: this.getLocal('settings', {}),
      announcements: this.getLocal('announcements', []),
      shiftTimings: this.getLocal('shiftTimings', {}),
    };

    for (const storeName of STORES) {
      data[storeName] = await this.getItems(storeName);
    }
    return JSON.stringify(data, null, 2);
  }

  async importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (data.settings) this.setLocal('settings', data.settings);
      if (data.announcements) this.setLocal('announcements', data.announcements);
      if (data.shiftTimings) this.setLocal('shiftTimings', data.shiftTimings);

      for (const storeName of STORES) {
        if (Array.isArray(data[storeName])) {
          for (const item of data[storeName]) {
            await this.saveItem(storeName, item);
          }
        }
      }
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }
}

export const storageService = new StorageService();
