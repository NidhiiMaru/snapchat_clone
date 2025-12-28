import { View, SafeAreaView, StyleSheet,StatusBar, Platform } from 'react-native';
import Header from './components/Header';
 import Chat from './Screens/Chat';
 import Maps from './Screens/Maps';
 import Stories from './Screens/Stories';
  import Videos from './Screens/Videos';
  import Camera from './Screens/Camera';
    import profile from './Screens/profile';
        import Settings from './Screens/Settings';
 import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Tab=createBottomTabNavigator();
const Stack = createNativeStackNavigator();


      function Tabs() {
        return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, 
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Chat') iconName = 'comment-outline';
            else if (route.name === 'Stories') iconName = 'account-multiple';
            else if (route.name === 'Maps') iconName = 'google-maps';
            else if (route.name === 'Reels') iconName = 'play';
             else if (route.name === 'Camera') iconName = 'camera';
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#FF3B30',
          tabBarInactiveTintColor: 'gray',
        })}
      >
         <Tab.Screen name="Maps" component={Maps} />
        <Tab.Screen name="Chat">
          {() => (
            <>
            <SafeAreaView
              style={{
                flex: 0,
                backgroundColor: '#fff',
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
              }}
            >
              <Header title="Chat"/>  
            </SafeAreaView> 
              <Chat />  
            </>
          )}
        </Tab.Screen>
        <Tab.Screen name="Camera" component={Camera}/>
        <Tab.Screen name="Stories">
        {() => (
           <>
           <SafeAreaView
              style={{
                flex: 0,
                backgroundColor: '#fff',
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
              }}
            >
              <Header title="Stories"/>  
            </SafeAreaView> 
           <Stories />
            </>
        )}
      </Tab.Screen>


       <Tab.Screen name="Reels" component={Videos} />
   
      </Tab.Navigator>
      )
      }
    
 export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* MainTabs contains ALL your bottom tabs, unchanged */}
        <Stack.Screen name="MainTabs" component={Tabs} />
        {/* Profile is a separate screen on top of tabs */}
        <Stack.Screen name="profile" component={profile} />
        <Stack.Screen name="Settings" component={Settings} options={{headerShown: true, title: "Settings", headerBackTitleVisible: false}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}