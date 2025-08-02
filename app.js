const http=require('http');
const fs=require('fs');
const express=require('express');
const app=express(); 
const port=3050;
const client=require('./db');

app.use(express.json());


function auth(req,res,next){
    if(req.headers.authorization==='secret'){
        console.log("authorized");
        // res.send('authorized');
        next();
    }
    else{
        console.log("notauthorized");
        res.send('not authorized');
    }
}

app.post('/insertusers',auth,async(req,res)=>{
    console.log("reqqq",req.body);
    const {name,email,password}=req.body;
    try{
        await client.query(`INSERT INTO practice.user(name,email,password) VALUES ($1,$2,$3) RETURNING *`,[name,email,password]);
        console.log("table created");
        res.status(200).send("Insert");
    }
    catch(err){
        console.error("not created",err.stack);
        res.status(500).send("Error");
    }
});

app.get('/getusers', async (req, res) => {
  const search = req.query.search || '';
  try {
    const result = await client.query(
      `SELECT * FROM practice.user WHERE name ILIKE $1 OR email ILIKE $1`,
      [`%${search}%`]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("not get the user", err.stack);
    res.status(500).send("Error");
  }
});

app.put('/updateuser/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  try {
    const result = await client.query(`UPDATE practice.user SET name = $1, email = $2 WHERE id = $3 RETURNING *`,[name, email, id]);
    console.log("result",result);
    if (result.rowCount === 0) {
      return res.status(404).send("not found user");
    }
    res.status(200).json(result.rows);
  } 
  catch (err) {
    console.error("error in update:", err.stack);
    res.status(500).send("Error");
  }
});

app.delete('/deleteuser/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await client.query(`DELETE FROM practice.user WHERE id = $1 RETURNING *`,[id]);
    console.log("result",result);
    if (result.rowCount === 0) {
      return res.status(404).send("not found user");
    }

    res.status(200).json(result.rows[0]);
  } 
  catch (err) {
    console.error("Error in deleting:", err.stack);
    res.status(500).send("Error");
  }
});


app.listen(port,()=>{
    console.log(`connected to server http://localhost:${port}`);
});