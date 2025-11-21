import { useState } from 'react';

const ShortCircuitExample = () => {
  const [text, setText] = useState('');

  const [name, setName] = useState('praneel');
  const [user, setUser] = useState({ name: 'ash' });
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      <h2>{text || 'default value'}</h2>
      {text && (
        <div>
          <h2>whatever return</h2>
          <h2>{name}</h2>
        </div>
      )}

      {name && <SomeComponent name={user.name} />}
      <h2 style={{ margin: '1rem' }}>Ternary Operator</h2>
      <button className="btn">{isEditing ? 'edit' : 'add'}</button>
      {user ? (
        <div>
          <h2>hello there user {user.name}</h2>
        </div>
      ) : (
        <div>
          <h2>please login</h2>
        </div>
      )}
    </div>
  );
};

const SomeComponent = ({ name }) => {
  return (
    <div>
      <h2>returning from someComponent</h2>
      <h2>{name}</h2>
    </div>
  );
};
export default ShortCircuitExample;
