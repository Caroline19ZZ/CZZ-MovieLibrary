import { useNavigation } from '@react-navigation/native';
import { useContext, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { AuthContext } from '../contexts/AuthContext';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext); // ✅ 添加 logout
  const [showFullId, setShowFullId] = useState(false);
  const navigation = useNavigation();

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => logout() } // ✅ 正确调用 logout()
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {String(user?.username?.[0]?.toUpperCase() || 'U')}
        </Text>
      </View>

      <Text style={styles.username}>{String(user?.username || 'User')}</Text>

      <TouchableOpacity onPress={() => setShowFullId(!showFullId)}>
        <Text style={styles.userId}>
          {showFullId ? `User ID: ${String(user?.id || 'N/A')}` : 'Tap to show User ID'}
        </Text>
      </TouchableOpacity>

      {/* <TouchableOpacity
        style={styles.historyButton}
        onPress={() => navigation.navigate('BorrowingHistory')}
      >
        <Text style={styles.buttonText}>📚 View Borrowing History</Text>
      </TouchableOpacity> */}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with 💖 in Caroline's Movie Library</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20
  },
  avatar: {
    backgroundColor: '#f7c6d9',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff'
  },
  username: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 10
  },
  userId: {
    fontSize: 14,
    color: '#888',
    marginVertical: 10,
    textDecorationLine: 'underline'
  },
  historyButton: {
    backgroundColor: '#f7c6d9',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 20
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
  logoutButton: {
    marginTop: 20
  },
  logoutText: {
    color: '#FF4D4F',
    fontSize: 16
  },
  footer: {
    position: 'absolute',
    bottom: 20
  },
  footerText: {
    color: '#aaa',
    fontSize: 12
  }
});
