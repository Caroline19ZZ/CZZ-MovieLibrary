import { NavigationContainer } from '@react-navigation/native';
import * as Device from 'expo-device';
import * as Font from 'expo-font';
import * as Notifications from 'expo-notifications';
import { useContext, useEffect, useState } from 'react';
import { Image, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';
import Toast from 'react-native-toast-message';

import { AuthContext, AuthProvider } from './contexts/AuthContext';
import { MovieProvider } from './contexts/MovieContext';
import { WishProvider } from './contexts/WishContext';
import RootNavigator from './navigation/RootNavigator';

// ✅ 设置通知行为
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const fetchFonts = () => {
  return Font.loadAsync({
    'PoetsenOne': require('./assets/fonts/PoetsenOne-Regular.ttf'),
  });
};

async function registerForPushNotificationsAsync() {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.warn('Failed to get push token for push notification!');
      return;
    }
  } else {
    console.warn('Must use physical device for Push Notifications');
  }
}

function MainApp() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    registerForPushNotificationsAsync();

    if (user) {
      Toast.show({
        type: 'success',
        text1: `Welcome back, ${user.username}!`,
      });

      Notifications.scheduleNotificationAsync({
        content: {
          title: 'Login Successful 🎉',
          body: `Welcome back, ${user.username}!`,
        },
        trigger: { seconds: 1 },
      });
    }
  }, [user]);

  return (
    <NavigationContainer>
      <RootNavigator />
      <Toast />
    </NavigationContainer>
  );
}

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    async function prepare() {
      try {
        await fetchFonts();
        setFontsLoaded(true);
      } catch (e) {
        console.warn(e);
      } finally {
        setTimeout(() => setShowSplash(false), 2000);
      }
    }
    prepare();
  }, []);

  if (!fontsLoaded || showSplash) {
    return (
      <View style={styles.splash}>
        <Image source={require('./assets/logo.png')} style={{ width: 200, height: 200 }} />
        <Text style={styles.text}>Welcome to Caroline's Movie Library</Text>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        {/* StatusBar*/}
        <StatusBar barStyle="dark-content" backgroundColor="white" />
        <PaperProvider>
          <AuthProvider>
            <MovieProvider>
              <WishProvider>
                <MainApp />
              </WishProvider>
            </MovieProvider>
          </AuthProvider>
        </PaperProvider>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  text: {
    marginTop: 20,
    fontSize: 26,
    fontFamily: 'PoetsenOne',
    color: '#F78DA7',
    textAlign: 'center',
  },
});
