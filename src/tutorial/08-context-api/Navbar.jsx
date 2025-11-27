import { useState,createContext } from 'react';
import NavLinks from './NavLinks';
import { useContext } from 'react';

export const NavbarContext = createContext();

// custom hook
export const useAppContext = ()=> useContext(NavbarContext)

const Navbar = () => {
  const [user, setUser] = useState({ name: 'praneel' });

  const logout = () => {
    setUser(null);
  };
  return (
    <NavbarContext value={{user,logout}}>
      <div className="navbar">
        <h5>CONTEXT API</h5>
        <NavLinks />
      </div>
    </NavbarContext>
  );
};
export default Navbar;
