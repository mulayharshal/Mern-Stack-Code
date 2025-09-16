export default function Price({oldPrice,newPrice}){
    let Style={backgroundColor:"#e0c367",
        borderBottomLeftRadius:"30px",
        borderBottomRightRadius:"30px",
        height:"40px",
        dislpay:"flex",
        paddingTop:"10px"
        
    };
    let newStyle={fontWeight:"bold"};
        return(
            <div style={Style}>

                <del><span>{oldPrice} </span></del>
                &nbsp; &nbsp; &nbsp; &nbsp;
                <span style={newStyle}>{newPrice}</span>

            </div>
        )
}