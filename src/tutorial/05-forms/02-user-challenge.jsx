import { useState } from 'react';
import { data } from '../../data';

const UserChallenge = () => {
  const [users, setUsers] = useState(data);
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
   e.preventDefault();
    if (!name) return;
    const fakeId = Date.now();
    const newUser = {
      id: fakeId,
      name: name,
    };
    const updatedUser = [...users, newUser];
    setUsers(updatedUser);
    setName('');
  };

  const removeUser = (id) => {
    const updatedUser = users.filter((user) => user.id !== id);
    setUsers(updatedUser);
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <h2>Add User</h2>
        <div className="form-row">
          <label htmlFor="name" className="form-label">
            name
          </label>
          <input
            className="form-input"
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-block">
          submit
        </button>
      </form>

      <h2>Users</h2>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <button
              type="button"
              className="btn"
              onClick={() => removeUser(user.id)}
            >
              remove
            </button>
          </div>
        );
      })}
    </div>
  );
};
export default UserChallenge;
