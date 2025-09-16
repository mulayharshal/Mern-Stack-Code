import Product from "./Product.jsx";
function ProductTab(){
    // let options=[<li>"hi-tech"</li>,<li>"durable"</li>,<li>"fast"</li>];
    let options=["hi-tech","durable","fast"];
    let options2={a:"hi-tech",b:"durable",c:"fast"};
    let styles={
        display:"flex",
        flexWrap:"wrap",
        justfyContent:"center",
        alignItems:"center",
    }
    
    return (
        // <>
        //     <Product 
        //     title="phone" 
        //     price={30000} 
        //     features={options} 
        //     features2={options2}
        //     />
        //     <Product title="laptop" price={70000}/>  
        //     <Product title="Pen" price={30}/> 
        // </>
        
        <div  style={styles}>
           
            <Product name="Logitech MX Master" freature1id={0} freature2id={0} priceId={0}/>
            <Product name="Apple Pencil (2nd Gen)" freature1id={1} freature2id={1} priceId={1}/>
            <Product name="Zebronics" freature1id={2} freature2id={2} priceId={2}/>
            <Product name="Petronics Toad" freature1id={3} freature2id={3} priceId={3}/>
        </div>
    )
}

export default ProductTab;