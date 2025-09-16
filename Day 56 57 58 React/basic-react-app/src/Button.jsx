function printHello(){
    console.log("Hello!");
}
function PrintBy(){
    console.log("Bye!")
}
export default function Button(){
    return(
        <div>
            <button onClick={printHello}>Click Me!</button>
            <p onMouseOver={PrintBy}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium voluptatem nam molestias aut voluptates neque eveniet dicta facilis non? Cupiditate repellat sunt accusantium accusamus earum nostrum, tenetur qui quod velit?  this is para demo</p>
        </div>
    )
}