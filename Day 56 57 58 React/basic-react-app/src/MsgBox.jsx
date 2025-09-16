export default function MsgBox({Username, textColor}){
    let styles={color:textColor};
    return(
        <h1 style={styles}>Hello, {Username}</h1>
    )
}