const express =require("express");
const app=express();

// console.dir(app);

let port = 3000;
app.listen(port, ()=> {
    console.log(`app is listening on port ${port}`);
});

// app.use((req, res) =>{
//     console.log("request recived");
//     let code="<h1>Fruits</h1> <ul><li>apple</li><li>orange</li></ul>"
//     res.send(code);
// });

app.get("/",(req,res)=>{
    res.send("Hello, I am root");
})
// app.get("/apple",(req,res)=>{
//     res.send("you in apple patrh");
// })
// app.get("/orange",(req,res)=>{
//     res.send("you in orange patrh");
// })

app.get("/:username/:id", (req,res)=>{
    let {username, id}=req.params;
    // console.log(req.params);
    let htmlStr=`<h1>Welcome to the page of @${username}!</h1>`;
    res.send(htmlStr);
});

app.get("/search" ,(req, res) => {
    let {q}=req.query;
    if(!q){
        res.send(`<h1>Nothing search</h1>`)
    }
    res.send(`<h1>this is search result for query: ${q}</h1>`);
});