import { useEffect, useRef, useState } from 'react';

const UseRefBasics = () => {
  const [value, setValue] = useState(0);
  const refContainer = useRef(null);
  const isMounted = useRef(false)
//   console.log(refContainer);

useEffect(()=>{
   refContainer.current.focus();
})

  useEffect(()=>{
    if(!isMounted.current){
        isMounted.current = true;
        return
    }
    console.log('re-render')
  },[value])

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = refContainer.current.value;
    console.log(name);
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input type="name" id="name" ref={refContainer} className="form-input" />
        </div>
        <button type="submit" className="btn btn-block">
          Submit
        </button>
      </form>
      <h1>Value : {value}</h1>
      <button onClick={() => setValue(value + 1)} className="btn">
        Increase
      </button>
    </div>
  );
};
export default UseRefBasics;
