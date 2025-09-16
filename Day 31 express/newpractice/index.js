const express =require("express");
const app= express();

// console.log(app);


let port =3000;
app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});

// app.use((req, res)=>{
//     console.log("request received");
//     // res.send("this is a respond. ");
//     // res.send({
//     //     name:"apple",
//     //     color:"red",

//     // });
//     let code="<h1>Fruits</h1><ul><li>apple</li><li>orange</li></ul>";

//     res.send(code);

//     // res.send("hellp harshal");
// })


app.get("/",(req,res )=>{
    res.send("you are in root path");
});
// app.get("/apple",(req,res )=>{
//     res.send("you are in apple path");
// });
// app.get("/orange",(req,res )=>{
//     res.send("you are in orange path");
// });
// app.get("*", (req,res)=>{
//     res.send("You in standernd path")
// });

app.get("/:username",( req,res)=>{
    console.log(req.params);
    res.send("hello, i am root");
})