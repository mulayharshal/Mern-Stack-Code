const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path= require("path");
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"/views"));


let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(), // before version 9.1.0, use userName()
    faker.internet.email(),
    faker.internet.password(),
  ];
};

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "1234",
});

// insert new data
// let q=" INSERT INTO user (id, username, email, password) VALUES ?";

// let data =[];

// for (let i=0; i<=100;i++){
//     data.push(getRandomUser()); //100 fake user

// }

//   console.log(getRandomUser());

app.get("/", (req, res) => {
  let q = `SELECT count(*) FROM user `;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      console.log(result[0]["count(*)"]);
      let count =result[0]["count(*)"];
    //   res.send("success");
        res.render("home.ejs",{count});

    });
  } catch (err) {
    console.log(err);
    res.send(`some error in dtatabase`);
  }
//   res.send("Hello World");
});

// show user route
app.get("/user", (req,res)=>{
  let q=` SELECT * FROM user`;
  try{
    connection.query(q,(err,users)=>{
      if(err) throw err;
     res.render("showusers.ejs",{users});
      
    });
  }catch(err){
    console.log(err);
    res.send("error in databases");
  }
});

//edit route
app.get("/user/:id/edit",(req,res)=>{
  let {id}=req.params;
  let q=`SELECT * FROM user where id='${id}'`;
  // console.log(id);
  try{
    connection.query(q,(err,result)=>{
      if(err) throw err;
      console.log(result);
      let user= result[0];
      res.render("edit.ejs",{user});
      
    });
  }catch(err){
    console.log(err);
    res.send("error in databases");
  }
   
});

//update route
app.patch("/user/:id",(req,res)=>{
  let {id}=req.params;
  let {password: formPass, username: newUsername}=req.body;
  
  let q=`SELECT * FROM user where id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if(err) throw err;
      let user= result[0];
     if(formPass!=user.password){
      res.send("wrong passowred");
     }else{

      let q2=`UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
      connection.query(q2, (err,result)=>{
        if (err) throw err;
        res.redirect("/user");

      })

     }
      
    });
  }catch(err){
    console.log(err);
    res.send("error in databases");
  }

});
app.get("/user/new",(req,res)=>{
  res.render("new.ejs");
});
app.post("/user",(req,res)=>{
  let {id, username, email, password}=req.body;
  // console.log(id, username, email,password); 
  let q=` INSERT INTO user (id, username, email, password) VALUES ('${id}','${username}','${email}','${password}') `;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      res.redirect("/user");
    });
  }
  catch(err){
    console.log(err);
    res.send("err in databases");
  }
  
});
app.delete("/user/:id",(req,res)=>{
  let {id}=req.params;
  let q= `DELETE FROM user WHERE id='${id}'`;
  try{
    connection.query(q,(err,result)=>{
      if (err) throw err;
      res.redirect("/user");
    })
  }catch (err){
    console.log(err);
    res.send("err in databases");
  }

})
app.listen(8080, () => {
  console.log(`server is lisning to port 8080`);
});

// try{
//     connection.query(q,[data], (err,result)=>{
//     if(err) throw err;
//     console.log(result);
//     // console.log(result.length);
//     // console.log(result[1]);
// })
// }catch(err){
//     console.log(err);
// }
// connection.end();
