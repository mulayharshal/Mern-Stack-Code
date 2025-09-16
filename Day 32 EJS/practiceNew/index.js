const express=require("express");
const app=express();
const path =require("path");

const instadata = require("./data.json");

const port =8080;

app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "/view"));
app.use(express.static(path.join(__dirname, "/public")));


app.listen(port, () =>{
    console.log(`listing on port ${port}`);
}); 
 
app.get("/",(req,res) =>{
    // res.send("this is the root path");
    res.render("home");
});

app.get("/rolldice",(req,res)=>{
    let diceval= Math.floor(Math.random()*6)+1;
    res.render("rolldice",{diceval});
});

app.get("/ig/:username", (req,res) => {
    let {username}= req.params;
    // console.log(username);
    console.log(instadata[username]);
    res.render("instagram.ejs",{data : instadata[username]});
});