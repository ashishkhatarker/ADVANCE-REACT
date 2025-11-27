import { useReducer, useState } from 'react';
import { data, people } from '../../data';
import { CLEAR_LIST,RESET_LIST,REMOVE_ITEM } from './actions';
import reducer from './reducer';

const defaultState = {
  people: data,
};



const ReducerBasics = () => {
  const [state, dispatch] = useReducer(reducer, defaultState);

  const removeItem = (id) => {
    dispatch({type: 'REMOVE_ITEM',payload: {id}})
    // let newPeople = people.filter((person) => person.id !== id);
    // setPeople(newPeople);
  };

  const clearList = () => {
    dispatch({ type: 'CLEAR_LIST' });
    // setPeople([]);
  };
  const resetList = () => {
    dispatch({ type: 'RESET_LIST'})
    // setPeople(data);
  };

  return (
    <div>
      {state.people.map((person) => {
        const { name, id } = person;
        return (
          <div key={id} className="item">
            <h4>{name}</h4>
            <button type="button" onClick={() => removeItem(id)}>
              remove
            </button>
          </div>
        );
      })}
      {state.people.length < 1 ? (
        <button
          style={{ marginTop: '2rem' }}
          className="btn"
          onClick={resetList}
        >
          reset
        </button>
      ) : (
        <button
          style={{ marginTop: '2rem' }}
          className="btn"
          onClick={clearList}
        >
          clear all
        </button>
      )}
    </div>
  );
};
export default ReducerBasics;
