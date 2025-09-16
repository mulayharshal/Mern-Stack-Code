//lect 1
//array methods

//for each
let arr=[1,2,3,4,5];
let print =function(el){
    console.log(el);
};
arr.forEach(print);

let arr1=[{
    name:"Harshal",
    marks:95
},
{
    name:"Mulay",
    marks:95
},
{
    name:"HM",
    marks:99
}];
arr1.forEach((student) =>{
    console.log(student.name);
});
 