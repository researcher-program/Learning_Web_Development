
// Example connection:DataBase

const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function run() {
   try{

     await client.connect();
    const db = client.db("myApp");
    const collection = db.collection("users");

     const result = await collection.insertOne({ name: "Arafat", age: 20 });
    console.log("Inserted:", result.insertedId);

    const users = await collection.find({}).toArray();
    console.log("All Users:", users);
    
   } catch{
      await client.close();

}/*
catch / finally{
    // Same !
}
*/
} 

run();