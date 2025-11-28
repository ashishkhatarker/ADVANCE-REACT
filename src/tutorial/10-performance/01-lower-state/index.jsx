import { useState } from "react";
import { data } from "../../../data";
import List from "./List";
import Counter from "./Counter";


const LowerState = () => {
 const[people, setPeople] = useState(data);
 
  return (
    <div>
         <Counter/>
        <List people= {people}/>
    </div>
  )
}
export default LowerState;