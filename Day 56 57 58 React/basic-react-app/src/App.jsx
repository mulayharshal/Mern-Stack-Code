import "./App.css";
//import
import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./MsgBox.jsx";
import Button from "./Button.jsx";
import Form from "./Form.jsx";
import LikeButton from "./LikeButton.jsx";


function Description(){
  return <h3>I am the Description!</h3>;
}
function App() { 
  return (
    <>
    
      {/* <MsgBox Username="Harshal" textColor="orange"/> */}
      {/* <MsgBox Username="Mulay" textColor="blue"/> */}

      {/* <h2>Blockbuster Deals | Shop Now </h2>
      <ProductTab/> */}

      {/* <Button></Button> */}
      {/* <Form/> */}

        <LikeButton/>
      
      
    </>
  );


}

export default App;
