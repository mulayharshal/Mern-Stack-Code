const mongoose=require("mongoose");
const Chat = require("./models/chat.js")


main()
.then((res) =>{console.log("Connection Successs")})
.catch((err)=>{console.log(err)});
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}



let Chats=[
    {
    from: "neh ",
    to: "priya",
    msg:"send your exam sheets",
    created_at: new Date(),
    },
    {
        from: "amit ",
        to: "raj",
        msg:" your exam sheets",
        created_at: new Date(),
    },
    {
        from: "raj ",
        to: "ram",
        msg:"send sheets",
        created_at: new Date(),
    },
    {
        from: "ram  ",
        to: "priya",
        msg:"send your exam sheets",
        created_at: new Date(),
    },
    {
        from: "neh ",
        to: "priya",
        msg:"send your exam sheets",
        created_at: new Date(),
    },
    {
        from: "neh ",
        to: "priya",
        msg:"send your exam sheets",
        created_at: new Date(),
    },
    
    
];

Chat.insertMany(Chats);