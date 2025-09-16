const express= require("express");
const app=express();
const port =8080;
const path =require("path");
const {v4 : uuidv4 }=require('uuid');
// uuidv4();
const methodOveride=require("method-override");
app.use(methodOveride("_method"));

app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname,"public")));


let posts=[
    {
        id:uuidv4(),
        username: "harshal",
        content:"I love coding",
    },
    {
        id:uuidv4(),
        username: "mulay",
        content: "Hard work",
    },
    {
        id:uuidv4(),
        username: "hm",
        content: "i got selected"
    }

]
app.get("/posts", (req,res) => {
    // res.send("server working well!");
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    // console.log("hello");
    // console.log(req.body);
    let {username, content}=req.body;
    let id =uuidv4();
    posts.push({id,username,content});
    // res.send("post request working");
    res.redirect("/posts")
});

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p) =>id === p.id);
    // console.log(id);
    // console.log(post);
    // res.send("requesr working");
    res.render("show.ejs",{post});
});

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    // console.log(req.body[0]);
    let newContent = req.body.content;
    let post=posts.find((p) =>id === p.id);
    post.content=newContent;
    // console.log(req.body); 
    // console.log(newContent);
    // console.log(post); 
    // console.log(id);
    // res.send("patch request working");
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req,res)=>{
    let {id}=req.params;
    let post=posts.find((p) =>id === p.id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p) =>id !== p.id);

    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`listening to port : ${8080}`);
});
