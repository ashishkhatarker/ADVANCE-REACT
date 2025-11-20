import { useState } from 'react';

const CodeExample = () => {
  const [count, setCount] = useState(0);

  const sayHello = ()=>{
    console.log('Hello there');
    // this will trigger an infinite loop 
    setCount(count+1);
  }
sayHello();

  return (
    <div>
      <h1>Value : {count}</h1>
      <button type="button" className="btn" onClick={() => setCount(count + 1)}>
        click me
      </button>
    </div>
  );
};
export default CodeExample;
