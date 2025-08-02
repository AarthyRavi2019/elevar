const client=require('./db');


const createTable=async ()=>{
    try{

        await client.query(`CREATE TABLE IF NOT EXISTS practice.user(id SERIAL PRIMARY KEY,name VARCHAR(100),email VARCHAR(100) UNIQUE,password VARCHAR(100))`);
        console.log("created table");

    }
    catch(err){
        console.error("not created",err.stack);
    }
};

createTable();