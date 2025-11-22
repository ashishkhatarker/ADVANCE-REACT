import { useEffect, useState } from 'react';

const CleanupFunction = () => {
const [toggle, setToggle] = useState(false); 



 return(
    <div>
        <button 
        type='button'
        className='btn'
        onClick={()=>setToggle(!toggle)}>button</button>
        {console.log(toggle)}
        {toggle && <SomeComponent/>}
    </div>
 )
};

const SomeComponent=()=>{
    useEffect(() => {
      console.log('from use effect')
      const intId = setInterval(()=>{
        console.log('hello from interval')
      },1000)
      return ()=>{
        clearInterval(intId)
      }
    }, []);
    return<h2>from SomeComponent</h2>
}
export default CleanupFunction;
