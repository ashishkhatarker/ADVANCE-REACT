import {useState, useEffect, use} from 'react';


const ShortCircuitOverview = () => {
    const[text, setText] = useState('');
    const [name, setName] = useState('susan');

    const codeExample = text || 'hello world'

    
  return (
    <div>
      {}
      <h4>Falsy Or : {text || 'hello world'}</h4>
      <h4>Falsy AND : {text && 'hello world'}</h4>
      <h4>Truthy Or : {name || 'hello world'}</h4>
      <h4>Truthy AND : {name && 'hello world'}</h4>
      {codeExample}
    </div>
  );
}
export default ShortCircuitOverview;