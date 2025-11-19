import { useState } from 'react';
import { data, people } from '../../data.js';

const UseStateArray = () => {
  const [people, setPeople] = useState(data);

  const RemovePerson = (id) => {
    const newPeople = people.filter((p) => p.id !== id);
    setPeople(newPeople);
  };

  const ClearList = () => {
    setPeople([]);
  };

  return (
    <div>
      {people.map((person) => {
        const { id, name } = person;
        return (
          <div key={id} className="item">
            <h4>{name}</h4>
            <button
              className="btn"
              type="button"
              onClick={() => RemovePerson(id)}
            >
              remove
            </button>
          </div>
        );
      })}
      <button
        type="button"
        style={{ marginTop: '2rem', backgroundColor: 'red' }}
        className="btn"
        onClick={() => ClearList()}
      >
        clear list
      </button>
    </div>
  );
};
export default UseStateArray;
