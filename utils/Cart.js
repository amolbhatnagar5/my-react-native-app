import * as Sqlite from 'expo-sqlite';
import * as SecureStore from 'expo-secure-store'

let database = null

const createDatabase = async() =>{
   return database = await Sqlite.openDatabaseAsync("orders");
}

export const createOrdertable =  async() =>{
    database = await createDatabase();

    try{
     await  database.execAsync(`
       CREATE TABLE IF NOT EXISTS orders(
        recid INTEGER PRIMARY KEY AUTOINCREMENT,
        date DATE,
        time TIME,
        details TEXT,
        orderid TEXT,
        user TEXT 
       )   
     `)
     console.log("order table created ")
    }catch(error)
    {
       console.log("Error while creating the order table ="+error)
    }
}


export const insertOrder = async(order_data) =>{
    try{
        let date= new Date().toISOString().split("T")[0];
        let time= new Date().toISOString().split("T")[1].split(".")[0];
        const localUser = await SecureStore.getItemAsync("user");
        let orderId = date.split("-").join("")+time.split(":").join("")+localUser;
       await database.runAsync(`
        INSERT INTO orders(date, time, details, orderid, user) values( ?, ? , ?,?,?) 
       `,[date, time, order_data, orderId, localUser])

       console.log("order inserted")
    }catch(error){
        console.log("order inserted");
    }
}

export const getOrders = async(user) =>{
    try{
       const result = await database.getAllAsync(`
        SELECT * FROM orders WHERE user = ? ORDER BY recid DESC
       `,[user])
       console.log("order fetched");
       return result;
    }catch(error){
        console.log("Error while getting order");
        return []
    }
}


export const dropTable = async () => {
  try {
     if (!database) {
      database = await createDatabase();
    }

    await database.execAsync(`
      DROP TABLE IF EXISTS orders;
    `);

    console.log("Table dropped");
  } catch (error) {
    console.log("Error while dropping table:", error);
  }
};