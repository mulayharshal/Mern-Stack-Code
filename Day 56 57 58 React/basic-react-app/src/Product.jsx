import "./Product.css";
import Price from "./Price.jsx";
function Product({name,freature1id,freature2id,priceId} ){  
    // console.log(features2.a);
    // const list=features.map((features) => <li>{features}</li>);
    // let styles={backgroundColor:price>30000?"pink":""};

    let oldPrices=["12,495","11,900","1,599","599"];
    let newPrices=["8,999","9,199","899","278"];
    let freature1=["8000 DPI","Intenutive Touch pad","Designed for iPad Pro","WirelessMouse 2.4GHz" ];
    let freature2=["5 Programmable Buttons","Designed for iPad Pro","Intutive touch Surface","Optical Orentation"];

    return(
        // <div className="Product" style={styles}>
        //     <h3>{title}</h3>
        //     <h5>price: {price}</h5>
        //     {price>30000 && <p>"50%"</p>}
        //     {/* <p>{features}</p> */}
        //     {/* <p>{features.map((features) => <li>{features}</li>)}</p> */}
           
        // </div>
        <div className="Product">
            <h3>{name}</h3>
            <p>{freature1[freature1id]}</p>
            <p>{freature2[freature2id]}</p>
            {/* <p>price ={price}</p> */}
            <Price oldPrice={oldPrices[priceId]} newPrice={newPrices[priceId]}/>

        </div>
    )
}

export default Product; 