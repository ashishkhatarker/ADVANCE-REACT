import { useState } from 'react';

const UseStateObject = () => {
  const [person, setPerson] = useState({
    name:'peter',
    age:24,
    hobby:'watching TV'
  })

  const nextPerson = () => {
   //setPerson({name:'John',age: 26 ,hobby:'Read Books'});
   setPerson({...person, name:'susan'})
  };

  return (
    <div>
      <h2>{person.name}</h2>
      <h2>{person.age}</h2>
      <h2>Enjoys :{person.hobby}</h2>
      <button type="button" className="btn" onClick={() => nextPerson()}>
        Show Next Person
      </button>
    </div>
  );
};

export default UseStateObject;
