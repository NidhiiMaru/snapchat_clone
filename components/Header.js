import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity,TextInput ,Text, Pressable} from 'react-native';
//import profile from './Screens/profile';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
const Header = ({ title }) => {
    const navigation = useNavigation();
  return (
    <View style={styles.header}>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <Pressable onPress={() => navigation.navigate('profile')}>
      <Image source={require('../assets/avatar.png')} style={styles.avatar}/>
      </Pressable>
      <Icon name="magnify" size={34} color="#555" style={{ marginRight: 29 }} />
     </View>
      <Text style={{marginLeft: 12, fontSize: 20, fontWeight: '800',marginRight:66}}> {title} </Text>
<View style={{flexDirection:'row',alignItems:'center'}}>
      <Icon name="account-plus-outline" size={34} color="#555" style={{ marginRight: 15 }} />
      <Icon name="dots-horizontal" size={34} color="#555" style={{ marginRight: 15 }} />
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 70,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
  elevation: 4,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 12, 
  },
  // icon: {
  //   backgroundColor: '#E4E6EB',
  //   width: 52,
  //   height: 52,
  //   borderRadius: 26,
  // },
//   searchContainer: {
//  width:'50%',
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     borderRadius: 25,
//     paddingHorizontal: 10,
//     height: 40,
//   },
});

export default Header;
