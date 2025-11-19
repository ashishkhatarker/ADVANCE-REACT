import { useState } from 'react';

const useStateBasics = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    // console.log(count);
  };
  return (
    <div>
      <h1>{count}</h1>
      <button type="button" className="btn" onClick={() => setCount(count + 1)}>
        increase
      </button>
    </div>
  );
};
export default useStateBasics;
