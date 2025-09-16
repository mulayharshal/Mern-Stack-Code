const mongoose = require('mongoose');

main()
.then((res)=>{
    console.log("Connection Success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
});

const User =mongoose.model("User", userSchema);

//insert the single data
/*
const user2=new User({
    name: "mh",
    email:"xyz@df.in",
    age: 50,
});
user2.save().then((res) =>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});
*/


///inder the many data
/*
User.insertMany([
    {name:"Tony",email:"tony@gmail.com",age:40},
    {name:"pitar",email:"pit@gmail.com",age:44},
    {name:"bruce",email:"bru@gmail.com",age:48},
]).then((res)=>{
    console.log(res);

}).catch((err)=>{
    console.log(err);
});

*/

// find the data
/*
User.find({age:{$gt:45}}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});
*/

//udate data
/*
User.updateMany({age:{$gt:45}},{age:55})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});
*/

//delete data

//one 
/*
User.deleteOne({name:"bruce"})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});
*/
//many

User.deleteMany({age:40})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});