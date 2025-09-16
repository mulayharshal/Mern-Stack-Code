async function great() {
    throw "404 page not found"
    return "hello!";
}

great()
.then((result)=>{
    console.log("promise are resolved");
    console.log("result was : ",result);
})
.catch((err)=>{
    console.log("promise was rejected with err : ",err);
})