import { useContext } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../contexts/MovieContext';
import { WishContext } from '../contexts/WishContext';

export default function WishListScreen() {
  const insets = useSafeAreaInsets();
  const { movies } = useContext(MovieContext);
  const { wishlist } = useContext(WishContext);

  const wishedMovies = movies.filter(m => wishlist.includes(m._id));

  return (
    // <View style={styles.container}>
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={wishedMovies}
        keyExtractor={item => item._id}
        renderItem={({ item }) => <MovieCard movie={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your wishlist is empty.</Text>
            <Text style={styles.suggestionText}>Tap the ♥ to add movies you love!</Text>
          </View>
        }
        contentContainerStyle={wishedMovies.length === 0 && styles.centerContent}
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
