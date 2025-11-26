import React, { useState } from 'react';
import { StyleSheet, Text, View ,Image, Modal,TouchableOpacity, Pressable} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { data } from './Data';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const Chat=()=>{
const [modalVisible, setModalVisible] = useState(false);
const [selectedSnap, setSelectedSnap] = useState(null);
  const handleSnap=(item)=>{
    setSelectedSnap(item.snap); 
    setModalVisible(true); 
  }

  const renderItem = ({ item }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent:'space-between', paddingVertical: 10 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center'}}>
      <Image source={{ uri: item.img }} style={styles.image} />
      <View >
        <Text style={styles.namestyle}>{item.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
           onPress={() => handleSnap(item)}
            >
         <View style={styles.redSquare} />
          <Text style={styles.newSnapStyle}>New Snap</Text>
        </TouchableOpacity>

        
      <Text style={styles.timeStyle}>{item.time}</Text>
      <Text style={styles.streakStyle}>🔥: {item.streak}</Text>
    </View>
    </View>
    </View>
    <View  style={{ flexDirection: 'row', alignItems: 'center'}}>
      <Image source={{ uri: "https://images.vexels.com/media/users/3/134485/isolated/preview/bcde859a8ad3a45cb93aed78d8a63686-cool-emoji-emoticon.png" }} style={styles.emoji} />
      <View style={styles.verticalLine}/>
     <Icon name="comment-outline" size={26} color="#555" style={{ marginRight: 17 }} />
      </View>
    </View>
     
  )
}

    return(
      <GestureHandlerRootView style={{ flex: 1,paddingLeft:10,marginTop:10 }}>
            <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item)=>item.id}
            ItemSeparatorComponent={()=>(
            <View style={styles.lineStyle} /> 
            )}
    />
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType="fade"
    >
      <Pressable
        style={styles.modalBackground}
        onPress={() => setModalVisible(false)} 
      >
        <Image source={{ uri: selectedSnap }} style={styles.snapImage} />
      </Pressable>
    </Modal>
  
        </GestureHandlerRootView>
    )
}

const styles = StyleSheet.create({
  container: {

    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image:{
    width: 42,
    height: 42,
    borderRadius: 26,
    marginRight: 12, 
  },
  namestyle:{
    fontSize: 16, 
    fontWeight: '500' 

  },
  newSnapStyle:{
      fontSize: 13,
      fontWeight: 'bold',
      marginHorizontal:6,
    color:'#FF3B30'

  },
  redSquare: {
  width: 12,        
  height: 12,
  backgroundColor: '#FF3B30',
  borderRadius: 3,    
  marginRight: 2,
},
  timeStyle:{
    fontSize:12,
    marginHorizontal:6,
    color:'grey'

  },
streakStyle:{
fontSize: 13,
fontWeight: 'bold',

},
lineStyle:{
  borderBottomWidth:0.4,
  borderBottomColor:'grey',
  marginVertical:9
},
emoji:{
    width: 26,
    height: 26,
    borderRadius: 13 ,
    marginHorizontal:3
  },
  verticalLine:{
    borderRightWidth:1,
    height:20,
    borderRightColor:'grey',
    marginHorizontal:10,
  
  },
  modalBackground: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.9)',
  justifyContent: 'center',
  alignItems: 'center',
},
snapImage: {
  width: 300,
  height: 600,
  resizeMode: 'contain',
},

});


export default Chat
