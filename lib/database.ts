import * as SQLite from 'expo-sqlite';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'completed';
}

let db: SQLite.SQLiteDatabase | null = null;

// Initialize the database
export async function initializeDatabase() {
  try {
    db = await SQLite.openDatabaseAsync('tasks.db');
    
    // Create tasks table if it doesn't exist
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'pending'
      );
    `);
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
}

// Get all tasks
export async function getAllTasks(): Promise<Task[]> {
  if (!db) await initializeDatabase();
  
  try {
    const result = await db!.getAllAsync<Task>('SELECT * FROM tasks');
    return result || [];
  } catch (error) {
    console.error('Error getting tasks:', error);
    return [];
  }
}

// Get task by ID
export async function getTaskById(id: number): Promise<Task | null> {
  if (!db) await initializeDatabase();
  
  try {
    const result = await db!.getFirstAsync<Task>(
      'SELECT * FROM tasks WHERE id = ?',
      [id]
    );
    return result || null;
  } catch (error) {
    console.error('Error getting task:', error);
    return null;
  }
}

// Add a new task
export async function addTask(
  title: string,
  description: string,
  status: 'pending' | 'completed' = 'pending'
): Promise<number | null> {
  if (!db) await initializeDatabase();
  
  try {
    const result = await db!.runAsync(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description, status]
    );
    return result.lastInsertRowId || null;
  } catch (error) {
    console.error('Error adding task:', error);
    return null;
  }
}

// Update task
export async function updateTask(
  id: number,
  title: string,
  description: string,
  status: 'pending' | 'completed'
): Promise<boolean> {
  if (!db) await initializeDatabase();
  
  try {
    await db!.runAsync(
      'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
      [title, description, status, id]
    );
    return true;
  } catch (error) {
    console.error('Error updating task:', error);
    return false;
  }
}

// Delete task
export async function deleteTask(id: number): Promise<boolean> {
  if (!db) await initializeDatabase();
  
  try {
    await db!.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Error deleting task:', error);
    return false;
  }
}
