import { useState } from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);
  return (
    <div>
      <button type="button" className="btn" onClick={() => setCount(count + 1)}>
        Count {count}
      </button>
    </div>
  );
};
export default Counter;
