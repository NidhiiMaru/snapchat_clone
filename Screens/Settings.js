import React from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View ,Image, Modal,TouchableOpacity, Pressable,ImageBackground, ScrollView} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'; 
const Settings = () => {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 100}}  style={{ flex: 1, backgroundColor: "white",padding:16 }} showsVerticalScrollIndicator={false}>
    
    <View style={{marginBottom:24}}>
      <Text style={{fontSize:16,fontWeight:'700'}}>Shortcuts</Text>
      <View style={styles.row}>
      <Text style={styles.rowText}>My account</Text>
      <Icon name="chevron-right" size={28} color="#B5B5B9FF" />
      </View>
      <Text style={styles.rowText}>Password</Text>
      <Text style={styles.rowText}>Notifications</Text>
      <Text style={styles.rowText}>App appearance</Text>
      <Text style={styles.rowText}>Blocked users</Text>
      <Text style={styles.rowText}>My reports</Text>
      <Text style={styles.rowText}>Account status</Text>
      <Text style={styles.rowText}>Delete Account</Text>
    </View>
    <View style={{ borderTopWidth: 1, borderTopColor: '#cccaca', paddingTop: 24 }}>
      <Text style={{fontSize:16,fontWeight:'700'}}>Public Profile Settings</Text>
      <Text style={{fontSize:16,fontWeight:'600',color: '#7D7D82FF',paddingVertical: 20,marginBottom:20}}>Nidhi M</Text>
    </View>
     <View style={{ borderTopWidth: 1, borderTopColor: '#cccaca', paddingTop: 24 }}>
      <Text style={{fontSize:16,fontWeight:'700'}}>App & privacy</Text>
      <Text style={styles.rowText}>My app</Text>
      <Text style={styles.rowText}>My privacy & data</Text>
      <Text style={styles.rowText}>Support & safety</Text>
      <Text style={styles.rowText}>Family Centre</Text>
      <Text style={styles.rowText}>Snapchat +</Text>
      <Text style={styles.rowText}>Game activity</Text>
      <Text style={styles.rowText}>Connected apps</Text>
      <Text style={styles.rowText}>Contact Me</Text>
    </View>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    //paddingVertical: 18,
  },
  rowText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7D7D82FF',
    paddingVertical: 18,
  },
});

export default Settings
