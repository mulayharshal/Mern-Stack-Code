const mongoose = require('mongoose');

main()
.then((res)=>{
    console.log("Connection Success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


const bookSchema=new mongoose.Schema({
    title:{
        type: String,
        required: true,  
    },
    author:{
        type: String,
    },
    price:{
        type: Number,
        min:[1, "price is low for amazon seeling"],
    },
    category:{
        type: String,
        enum:["fiction","non-fiction"],
    }
});

const Book =mongoose.model("book", bookSchema);

Book.findByIdAndUpdate("67a7913f16bcaa435de195cb",{price: -500},{runValidators:true})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err.errors.price.properties.message);
});


/*
let book1= new Book({
    title: "marval",
    price: 500,
    category: "comics"
});
book1.save().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

*/