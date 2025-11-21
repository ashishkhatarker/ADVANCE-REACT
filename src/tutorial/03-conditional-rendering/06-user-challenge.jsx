import { useState } from 'react';

const UseChallenge = () => {
  const [user, setUser] = useState(null);

  const login = () => {
    setUser({ name: 'praneel' });
    console.log('login');
  };
  const logout = () => {
    setUser(null);
    console.log('logout');
  };

  return (
    <div>
      {!user ? (
        <div>
          <button type="button" className="btn" onClick={login}>
            login
          </button>
        </div>
      ) : (
        <div>
          <button type="button" className="btn" onClick={logout}>
            logout
          </button>
          <h4 style={{ margin: '1rem' }}>hello there {user.name}</h4>
        </div>
      )}
    </div>
  );
};
export default UseChallenge;
