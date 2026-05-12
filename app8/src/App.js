import {Link} from "react-router-dom";
import PCard from "./PCard";

const App=()=>
{
 
   let items=[{"code":101,"price":200,qty:20},
    {"code":102,"price":100,qty:10},
    {"code":103,"price":900,qty:90},
    {"code":104,"price":200,qty:20}
   ]
 
    return(<>
        
    {
    items.map((i)=><PCard code={i.code} price={i.price} qty={i.qty}/>)
 
    
     }
   
    </>)
}
export default App;