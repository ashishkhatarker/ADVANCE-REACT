import { useState, useEffect } from "react"

const MultipleEffects = () => {
    const[firstValue, setFirstValue] = useState(0);
    const[secondValue, setSecondValue] = useState(0);

     useEffect(() => {
      console.log('hello there from first useEffect')
    }, [firstValue]);

     useEffect(() => {
      console.log('hello there from second useEffect')
    }, [secondValue]);
    

  return (
    <div>
        <h1>First Value : {firstValue}</h1>
        <button className='btn' type="button" onClick={()=>setFirstValue(firstValue+1)}>First Value</button>

        <h1>Second Value : {secondValue}</h1>
        <button className="btn" type="button" onClick={()=>setSecondValue(secondValue+1)}>Second Value</button>
    </div>
  )
}
export default MultipleEffects;