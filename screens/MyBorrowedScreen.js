import { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../contexts/MovieContext';

export default function MyBorrowedScreen() {
  const { borrowed, movies } = useContext(MovieContext);
  const borrowedMovies = movies.filter(movie => borrowed.includes(movie._id));

  return (
    <View style={styles.container}>
      <FlatList
        data={borrowedMovies}
        keyExtractor={item => item._id}
        renderItem={({ item }) => <MovieCard movie={item} isMyBorrowed={true} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>You haven't borrowed any movies yet.</Text>
            <Text style={styles.suggestionText}>Explore the library and start watching!</Text>
          </View>
        }
        contentContainerStyle={borrowedMovies.length === 0 && styles.centerContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    textAlign: 'center',
    marginBottom: 8
  },
  suggestionText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center'
  },
  centerContent: {
    flexGrow: 1,
    justifyContent: 'center'
  }
});
