import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BorrowingHistoryScreen from '../screens/BorrowingHistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="BorrowingHistory" component={BorrowingHistoryScreen} options={{ title: 'Borrowing History' }} />
    </Stack.Navigator>
  );
}
