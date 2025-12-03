import { useContext, useRef } from 'react';
import {
  Alert,
  Animated,
  Button,
  Image,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { MovieContext } from '../contexts/MovieContext';
import { WishContext } from '../contexts/WishContext';

export default function MovieCard({ movie, isMyBorrowed = false }) {
  const { borrowMovie, returnMovie, borrowed } = useContext(MovieContext);
  const { wishlist, toggleWish } = useContext(WishContext);
  const lastTap = useRef(null);

  const isBorrowed = borrowed.includes(movie._id);
  const isWished = wishlist.includes(movie._id);

  const duration = typeof movie.duration === 'number' ? `${movie.duration} mins` : 'Unknown duration';
  const availableText = typeof movie.availableCopies === 'number' ? `Available: ${movie.availableCopies}` : 'Unknown';

  const scaleAnim = useRef(new Animated.Value(0)).current;

  const handleShare = async () => {
    try {
      const message = `Check out this movie: ${movie.title}\n${movie.posterUrl}`;
      await Share.share({ message, url: movie.posterUrl });
    } catch (error) {
      Alert.alert('Error', 'Failed to share movie.');
    }
  };

  const triggerHeartAnimation = () => {
    scaleAnim.setValue(0);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.5,
        duration: 150,
        useNativeDriver: true
      }),
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true
      })
    ]).start();
  };

  const handleDoubleTap = () => {
    const now = Date.now();
    if (lastTap.current && now - lastTap.current < 300) {
      toggleWish(movie._id);
      triggerHeartAnimation();
    }
    lastTap.current = now;
  };

  const renderRightActions = () => (
    <TouchableOpacity onPress={() => toggleWish(movie._id)} style={styles.swipeAction}>
      <Text style={styles.swipeText}>
        {String(isWished ? 'Remove ❤️' : 'Add 🤍')}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable renderRightActions={renderRightActions}>
      <View style={styles.card}>
        <TouchableOpacity onPress={handleShare} style={styles.share}>
          <Text style={{ fontSize: 18 }}>{'📤'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => toggleWish(movie._id)} style={styles.heart}>
          <Text style={{ fontSize: 20 }}>{String(isWished ? '❤️' : '🤍')}</Text>
        </TouchableOpacity>

        <TouchableWithoutFeedback onPress={handleDoubleTap}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: movie.posterUrl }} style={styles.image} />
            <Animated.View
              style={[
                styles.animatedHeart,
                {
                  transform: [{ scale: scaleAnim }]
                }
              ]}
            >
              <Text style={{ fontSize: 50 }}>❤️</Text>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>

        <Text style={styles.title}>{String(movie.title)}</Text>
        <Text>
          {String([movie.genre, movie.classification, duration].filter(Boolean).join(' | '))}
        </Text>
        {!isMyBorrowed && <Text>{String(availableText)}</Text>}
        {isMyBorrowed ? (
          <Button title="Return" onPress={() => returnMovie(movie._id)} />
        ) : (
          <Button
            title={String(isBorrowed ? 'Borrowed' : 'Borrow')}
            onPress={() => borrowMovie(movie._id)}
            disabled={isBorrowed}
          />
        )}
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
    position: 'relative'
  },
  imageContainer: {
    position: 'relative'
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius: 8,
    marginBottom: 10
  },
  animatedHeart: {
    position: 'absolute',
    top: '40%',
    left: '40%',
    zIndex: 20
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4
  },
  heart: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10
  },
  share: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 10
  },
  swipeAction: {
    backgroundColor: '#FFB6C1',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginVertical: 8,
    borderRadius: 8
  },
  swipeText: {
    color: 'white',
    fontWeight: 'bold'
  }
});
