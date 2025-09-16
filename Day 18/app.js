//lect 1
//creating object literls
let students={
    name: "Harshal",
    age:20,
    marks:90
};
console.log(students);

//lect 2
//creating the post
const post={
    username: "@harshalmulay",
    content: "Thise is my post",
    like: 150,
    reposts: 5, 
    tags : ["@harshal","@mulay"]
};
console.log(post);

//lect 4
//get values
console.log(post["username"]);
console.log(post.content);
console.log(post.reposts);
console.log(post.username);
console.log(post.tags);
console.log(post["like"]);

//lect 6
//add update
const stud={
    name :"harshal",
    age:20,
    marks:100,
    city: "pune"
};
console.log(stud);
stud.city="mumbai";
stud.marks="O";
delete stud.age;
console.log(stud);

//lect 7
//nested objects
console.log("");
const classinfo={
    harshal :{
        grade : "A+",
        city : "nager"
    },
    mulay:{
        grade: "O",
        city : "pune"
    },
    hm :{
        grade: "A",
        city:"Mumbai"
    }
};
console.log(classinfo);
console.log(classinfo.harshal);
console.log(classinfo.mulay.city);
classinfo.mulay.city="mulewadi";
console.log(classinfo.mulay.city);
classinfo.harshal.age=20;
console.log(classinfo.harshal);


//lect 9
//math object
console.log("");
console.log(Math.abs(-34));
console.log(Math.pow(2,3));
console.log(Math.floor(5.98765434567));
console.log(Math.ceil(5.2));
console.log(Math.random());

//lect 10
//random inegers
console.log("");
let num=Math.floor(Math.random()*10)+1;
console.log(num);

//lect 11
//q1
//genrate the no 1 to 100
console.log("");
let q1=Math.floor(Math.random()*100)+1;
console.log(q1);

//q2
//genrate the no 1 to 5
console.log("");
let q2=Math.floor(Math.random()*5)+1;
console.log(q2);