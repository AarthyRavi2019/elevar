const {Client}=require('pg');


const client=new Client({
    user:'postgres',
    host:'localhost',
    database:'honeybell',
    password:'arra',
    port:3000
});

client.connect()
    .then(()=>console.log("connected db"))
    .catch(err=>console.error("not connecting db",err.stack))

module.exports=client;