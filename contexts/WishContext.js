import { createContext, useContext, useState } from 'react';
import { AuthContext } from './AuthContext';

export const WishContext = createContext();

export const WishProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [wishlist, setWishlist] = useState([]);

  const toggleWish = (movieId) => {
    if (!user) return alert('Please login');
    setWishlist(prev =>
      prev.includes(movieId)
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  return (
    <WishContext.Provider value={{ wishlist, toggleWish }}>
      {children}
    </WishContext.Provider>
  );
};
