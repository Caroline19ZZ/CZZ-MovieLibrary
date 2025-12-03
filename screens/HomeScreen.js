import { useContext, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Menu } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MovieCard from '../components/MovieCard';
import { MovieContext } from '../contexts/MovieContext';

export default function HomeScreen() {
  const context = useContext(MovieContext);
  const insets = useSafeAreaInsets();

  if (!context || !context.movies) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Loading...</Text>
      </View>
    );
  }

  const { movies } = context;
  const [visible, setVisible] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('All');

  const genres = ['All', ...new Set(movies.map(movie => movie.genre))];
  const filteredMovies = selectedGenre === 'All'
    ? movies
    : movies.filter(movie => movie.genre === selectedGenre);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Caroline's Movie Library</Text>
        <Menu
          visible={visible}
          onDismiss={closeMenu}
          anchor={
            <TouchableOpacity onPress={openMenu} style={styles.filterButton}>
              <Text style={styles.filterText}>{String(selectedGenre)} {'\u25BC'}</Text>
            </TouchableOpacity>
          }
        >
          {genres.map(genre => (
            <Menu.Item
              key={genre}
              title={String(genre)}
              onPress={() => {
                setSelectedGenre(genre);
                closeMenu();
              }}
            />
          ))}
        </Menu>
      </View>

      <FlatList
        data={filteredMovies}
        keyExtractor={item => item._id}
        renderItem={({ item }) => <MovieCard movie={item} />}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF4081',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#f2f2f2',
  },
  filterText: {
    fontSize: 14,
    color: '#333',
  },
});
//
