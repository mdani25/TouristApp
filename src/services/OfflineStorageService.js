import AsyncStorage from '@react-native-async-storage/async-storage';
import SQLite from 'react-native-sqlite-storage';

class OfflineStorageService {
  constructor() {
    this.db = null;
    this.initDatabase();
  }

  // Initialize SQLite database
  async initDatabase() {
    try {
      this.db = await SQLite.openDatabase(
        { name: 'TouristApp.db', location: 'default' },
        () => console.log('Database opened successfully'),
        (error) => console.error('Error opening database:', error)
      );

      // Create tables
      await this.createTables();
    } catch (error) {
      console.error('Database initialization error:', error);
    }
  }

  // Create necessary tables
  async createTables() {
    const tables = [
      `CREATE TABLE IF NOT EXISTS itineraries (
        id TEXT PRIMARY KEY,
        title TEXT,
        destination TEXT,
        duration INTEGER,
        budget REAL,
        notes TEXT,
        createdAt TEXT,
        syncStatus INTEGER DEFAULT 0
      )`,
      `CREATE TABLE IF NOT EXISTS expenses (
        id TEXT PRIMARY KEY,
        title TEXT,
        amount REAL,
        category TEXT,
        date TEXT,
        notes TEXT,
        createdAt TEXT,
        syncStatus INTEGER DEFAULT 0
      )`,
      `CREATE TABLE IF NOT EXISTS places (
        id TEXT PRIMARY KEY,
        name TEXT,
        description TEXT,
        latitude REAL,
        longitude REAL,
        category TEXT,
        rating REAL,
        isBookmarked INTEGER DEFAULT 0,
        syncStatus INTEGER DEFAULT 0
      )`
    ];

    for (const table of tables) {
      await this.executeQuery(table);
    }
  }

  // Execute SQL query
  executeQuery(query, params = []) {
    return new Promise((resolve, reject) => {
      this.db.transaction(
        (tx) => {
          tx.executeSql(
            query,
            params,
            (tx, result) => resolve(result),
            (tx, error) => reject(error)
          );
        },
        (error) => reject(error)
      );
    });
  }

  // Save data to AsyncStorage
  async saveToAsyncStorage(key, data) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('AsyncStorage save error:', error);
      throw error;
    }
  }

  // Get data from AsyncStorage
  async getFromAsyncStorage(key) {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('AsyncStorage get error:', error);
      return null;
    }
  }

  // Remove data from AsyncStorage
  async removeFromAsyncStorage(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('AsyncStorage remove error:', error);
      throw error;
    }
  }

  // Save itinerary offline
  async saveItineraryOffline(itinerary) {
    const query = `
      INSERT OR REPLACE INTO itineraries 
      (id, title, destination, duration, budget, notes, createdAt, syncStatus)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      itinerary.id,
      itinerary.title,
      itinerary.destination,
      itinerary.duration,
      itinerary.budget,
      itinerary.notes,
      itinerary.createdAt,
      0 // 0 = not synced, 1 = synced
    ];

    await this.executeQuery(query, params);
  }

  // Get offline itineraries
  async getOfflineItineraries() {
    const query = 'SELECT * FROM itineraries ORDER BY createdAt DESC';
    const result = await this.executeQuery(query);
    return result.rows.raw();
  }

  // Save expense offline
  async saveExpenseOffline(expense) {
    const query = `
      INSERT OR REPLACE INTO expenses 
      (id, title, amount, category, date, notes, createdAt, syncStatus)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      expense.id,
      expense.title,
      expense.amount,
      expense.category,
      expense.date,
      expense.notes,
      expense.createdAt,
      0
    ];

    await this.executeQuery(query, params);
  }

  // Get offline expenses
  async getOfflineExpenses() {
    const query = 'SELECT * FROM expenses ORDER BY date DESC';
    const result = await this.executeQuery(query);
    return result.rows.raw();
  }

  // Save place offline
  async savePlaceOffline(place) {
    const query = `
      INSERT OR REPLACE INTO places 
      (id, name, description, latitude, longitude, category, rating, isBookmarked, syncStatus)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      place.id,
      place.name,
      place.description,
      place.latitude,
      place.longitude,
      place.category,
      place.rating,
      place.isBookmarked ? 1 : 0,
      0
    ];

    await this.executeQuery(query, params);
  }

  // Get offline places
  async getOfflinePlaces() {
    const query = 'SELECT * FROM places';
    const result = await this.executeQuery(query);
    return result.rows.raw();
  }

  // Mark data as synced
  async markAsSynced(table, id) {
    const query = `UPDATE ${table} SET syncStatus = 1 WHERE id = ?`;
    await this.executeQuery(query, [id]);
  }

  // Get unsynced data
  async getUnsyncedData(table) {
    const query = `SELECT * FROM ${table} WHERE syncStatus = 0`;
    const result = await this.executeQuery(query);
    return result.rows.raw();
  }

  // Clear all offline data
  async clearAllOfflineData() {
    const tables = ['itineraries', 'expenses', 'places'];
    for (const table of tables) {
      await this.executeQuery(`DELETE FROM ${table}`);
    }
    
    // Also clear AsyncStorage
    const keys = await AsyncStorage.getAllKeys();
    const appKeys = keys.filter(key => key.startsWith('@TouristApp:'));
    await AsyncStorage.multiRemove(appKeys);
  }

  // Get database size
  async getDatabaseSize() {
    try {
      const tables = ['itineraries', 'expenses', 'places'];
      let totalSize = 0;
      
      for (const table of tables) {
        const result = await this.executeQuery(`SELECT COUNT(*) as count FROM ${table}`);
        totalSize += result.rows.item(0).count;
      }
      
      return totalSize;
    } catch (error) {
      console.error('Error getting database size:', error);
      return 0;
    }
  }
}

export default new OfflineStorageService();
