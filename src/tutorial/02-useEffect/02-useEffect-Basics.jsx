import { useState, useEffect } from 'react';

const UseEffectBasics = () => {
  const [count, setCount] = useState(0);

  const sayHello = () => {
    console.log('hello there');
  };
  sayHello();

  useEffect(() => {
    console.log('hello from useEffect');
  },[]);

  return (
    <div>
      <h1>Count : {count}</h1>
      <button
        className="btn"
        type="button"
        onClick={() => setCount(count + 1)}
      >Click me</button>
    </div>
  );
};
export default UseEffectBasics;
