import { useState } from 'react';

const MultipleInputs = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
  });
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(user);
    setUser({
      name: '',
      email: '',
      password: '',
    });
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <form className='form' onSubmit={handleSubmit}>
        <h2>Multiple Inputs</h2>
        <div className='form-row'>
          <label htmlFor="name" className='form-label'>
            Name
          </label>
          <input
            className='form-input'
            id="name"
            name="name"
            value={user.name}
            type="text"
            onChange={handleChange}
          />
        </div>
        <div className='form-row'>
          <label htmlFor="email" className='form-label'>
            Email
          </label>
          <input
            className='form-input'
            id="email"
            name="email"
            value={user.email}
            type="email"
            onChange={handleChange}
          />
        </div>
        <div className='form-row'>
          <label htmlFor="name" className='form-label'>
            Password
          </label>
          <input
            className='form-input'
            id="password"
            name="password"
            value={user.password}
            type="password"
            onChange={handleChange}
          />
        </div>
        <button type="submit" className='btn btn-block'>
          submit
        </button>
      </form>
    </div>
  );
};
export default MultipleInputs;
