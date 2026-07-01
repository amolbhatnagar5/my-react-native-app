import * as SQLite from "expo-sqlite";

let database = null;

const getDatabase = async () => {
  if (!database) {
    database = await SQLite.openDatabaseAsync("myShop");
  }
  return database;
};

export const createUserTable = async () => {
  const db = await getDatabase();
  try{
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users(
      recid INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      mobile TEXT,
      username TEXT,
      password TEXT
    );
  `);
//    console.log("table Created successfully")
  }catch(e){
    // console.log("failed to create table")
  }
};

export const saveUser = async(user) =>{
     const db = await getDatabase();
  try{
    
   await  db.runAsync(`
      INSERT INTO users (name, mobile, username, password)  VALUES (?, ?, ?, ?)  
    `,
    user.name,user.mobile,user.username,user.password
    );
    return "success"
  }catch(e)
  {
    // console.log("erro ="+JSON.stringify(e.stack))
    return "failed"
  }
}

export const getUser = async (username, password) => {
  const db = await getDatabase();

  try {
    const result = await db.getFirstAsync(
      `SELECT * FROM users WHERE username = ? AND password = ?`,
      [username, password]
    );

    return result;
  } catch (e) {
    console.log(e);
    return null;
  }
};