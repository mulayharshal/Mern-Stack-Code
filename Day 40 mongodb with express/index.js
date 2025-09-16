const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const exp = require("constants");
const methodOverride=require("method-override");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));


main()
  .then((res) => {
    console.log("Connection Successs");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// let chat1 =new Chat({
//     from: "neha",
//     to: "priya",
//     msg:"send your exam sheets",
//     created_at: new Date(),
// });
// chat1.save().then(res=>{
//     console.log(res);
// }).catch(err=>{
//     console.log(err);
// })

// index route
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
//   console.log(chats);
  res.render("index.ejs", { chats });
});

//new chat page get
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});
// submit add new chat
app.post("/chats", (req, res) => {
  let { from, msg, to } = req.body;
  let nchat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });
  nchat.save()
  .then((res)=>{
    console.log("chat are saved");
  })
  .catch((err)=>{
    console.log(err);
  });
 res.redirect("/chats")
});

//edit the chat for show edit page
app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    // console.log(id);
    let chat =await Chat.findById( id);
    // console.log(chat);
    res.render("edit.ejs",{chat});
});

// update
app.put("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let {msg:newmsg} = req.body;
    let updateChat=await Chat.findByIdAndUpdate(id, {msg: newmsg},{runValidators: true, new:true  });
    res.redirect("/chats");
});
// delete
app.delete("/chats/:id", async(req,res)=>{
    let {id} = req.params;
    let {msg:newmsg} = req.body;
    let updateChat=await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});
app.get("/", (req, res) => { 
  res.send("Hello World");
});
app.listen(8080, () => {
  console.log("server is running on port 8080");
});
