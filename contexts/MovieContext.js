import { createContext, useContext, useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import api from '../utils/api';
import { AuthContext } from './AuthContext';

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [borrowed, setBorrowed] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchMovies = () => {
    api.get('/movies', {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(res => setMovies(res.data))
      .catch(err => console.log('Movie list error:', err));
  };

  const fetchBorrowed = () => {
    api.get(`/members/${user.id}/borrowed`, {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(res => setBorrowed(res.data.map(m => m._id)))
      .catch(err => console.log('Borrowed list error:', err));
  };

  useEffect(() => {
    if (user?.token) {
      fetchMovies();
      fetchBorrowed();
    }
  }, [user]);

  const borrowMovie = (movieId) => {
    if (!user?.token) {
      Toast.show({ type: 'error', text1: 'Please login' });
      return;
    }

    if (borrowed.length >= 5) {
      Toast.show({ type: 'error', text1: 'Limit reached', text2: 'You can borrow up to 5 DVDs only' });
      return;
    }

    api.put(`/members/${user.id}/borrowed/${movieId}`, {}, {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(() => {
        fetchBorrowed();
        fetchMovies();
        Toast.show({ type: 'success', text1: 'Borrowed successfully!' });
      })
      .catch(err => {
        console.log('Borrow error:', err?.response?.data || err.message);
        Toast.show({ type: 'error', text1: 'Borrow failed' });
      });
  };

  const returnMovie = (movieId) => {
    if (!user?.token) {
      Toast.show({ type: 'error', text1: 'Please login' });
      return;
    }

    api.delete(`/members/${user.id}/borrowed/${movieId}`, {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(() => {
        fetchBorrowed();
        fetchMovies();
        Toast.show({ type: 'success', text1: 'Returned successfully!' });
      })
      .catch(err => {
        console.log('Return error:', err?.response?.data || err.message);
        Toast.show({ type: 'error', text1: 'Return failed' });
      });
  };

  return (
    <MovieContext.Provider value={{ movies, borrowed, borrowMovie, returnMovie }}>
      {children}
    </MovieContext.Provider>
  );
};
