import { useContext } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { MovieContext } from '../contexts/MovieContext';

export default function BorrowingHistoryScreen() {
  const { borrowedDetails } = useContext(MovieContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={borrowedDetails}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.posterUrl }} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.cardTitle}>{String(item.title)}</Text>
              <Text style={styles.cardSub}>Borrowed at: {String(item.borrowedAt || 'Unknown')}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2
  },
  image: {
    width: 80,
    height: 120,
    borderRadius: 8
  },
  textContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    flexShrink: 1
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },
  cardSub: {
    fontSize: 14,
    color: '#555'
  }
});
