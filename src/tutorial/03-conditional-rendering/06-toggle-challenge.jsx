import { useState } from 'react';

const ToggleChallenge = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div>
      <button className="btn" onClick={() => setToggle(!toggle)}>
        Toggle
      </button>
      <h2>{console.log(toggle)}</h2>
      {toggle ? <Truthy/> : <Falsy/>}
    </div>
  );
};
const Truthy =()=>{
return <div style={{ backgroundColor: '#2B65EC' }}>
          toggle is True
        </div>
}
const Falsy =()=>{
return <div style={{ backgroundColor: '#FF7F7F' }}>
          toggle is False
        </div>
}
export default ToggleChallenge;
