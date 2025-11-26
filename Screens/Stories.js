import React,{ useState }  from 'react'
import { data } from './Data'; 
import { View, Text,ScrollView,StyleSheet,FlatList,Image,ImageBackground, Modal,TouchableOpacity, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const Stories = () => {
  const [modalVisible, setModalVisible] = useState(false);
const [selectedSnap, setSelectedSnap] = useState(null);
  const handleSnap=(item)=>{
    setSelectedSnap(item.snap); 
    setModalVisible(true); 
  }
  const renderStories=({item, index})=>{
    return(
      <View style={[styles.storyItem, index === 0 && { marginLeft: 10 }]}>
        <TouchableOpacity onPress={() => handleSnap(item)}>
        <Image source={{ uri: item.img }} style={styles.image} />
        </TouchableOpacity>
        <View style={styles.smalloval}>
          <Icon name="account-plus-outline" size={20} color="#ffffff"  />
        </View>
        <Text style={styles.name}>{item.name}</Text>
        </View>
    )
  }


 const renderFollowing=({item,index})=>{
  return(
    <View style={[styles.following,index === 0 && { marginLeft: 16 }]}>
      <ImageBackground
      source={{ uri: item.snap}} 
      style={styles.background}
      resizeMode="cover" 
    >
      <Text style={{fontSize:16,fontWeight:'bold',color:'white',}}>{item.name}</Text>
    </ImageBackground>
    </View>
  )
 }
 const renderDiscover=({item,index})=>{
  return(
    <View style={[styles.discover,index === 0 && { marginLeft: 16 }]}>
      <ImageBackground
      source={{ uri: item.snap}} 
      style={styles.background}
      resizeMode="cover" 
    >
      <Text style={{fontSize:16,fontWeight:'bold',color:'white',}}>{item.name}</Text>
    </ImageBackground>
    </View>
  )
 }
  return (
<>
<ScrollView style={{ flex: 1 }} >
   <Text style={{marginHorizontal:20,fontSize:16,fontWeight:'bold',marginTop:10}}>Friends</Text>
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <FlatList
                    horizontal
                    data={data}
                    renderItem={renderStories}
                    keyExtractor={(item)=>item.id}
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
                    <View>
                    <Image source={{ uri: selectedSnap }} style={styles.snapImage} />
                    </View>
                  </Pressable>
                </Modal>
    </View>


    <Text style={{marginHorizontal:20,fontSize:18,fontWeight:'bold',marginTop:10}}>Following</Text>
    <View >
        <FlatList
                  
                    horizontal
                    data={data}
                    renderItem={renderFollowing}
                    keyExtractor={(item)=>item.id}
            />
    </View>


    <Text style={{marginHorizontal:20,fontSize:18,fontWeight:'bold',marginTop:10}}>Discover</Text>
    <View >
        <FlatList
                    numColumns={2}
                    data={data}
                    renderItem={renderDiscover}
                    keyExtractor={(item)=>item.id}
            />
    </View>

    </ScrollView>
    </>

  )
}
const styles = StyleSheet.create({
  scrollContent: {
    padding: 15,
  },
  image:{
    width: 64,
    height: 65,
    borderRadius: 29,
    marginRight: 12, 
    marginTop:6,
    borderWidth:4,
    borderColor:'purple',
    //borderWidth:item.story ? 5:0,
    padding:5 ,
  },
  storyItem: {
    alignItems: 'center', 
    marginRight:16,
     position: 'relative',
  },
  name: {
    marginTop: 6,
    fontSize: 16,
    color: '#000',
  },
  following: {
    borderRadius: 8,
    height:170,
    width:110,
    marginRight:12,
    marginTop:10,
    overflow:'hidden',
  },
background: {
  flex: 1, // **important: makes ImageBackground fill the parent
  justifyContent: 'flex-end', // example: to place text at bottom
  padding: 5,
},
discover: {
    borderRadius: 8,
    height:300,
    width:183,
    marginRight:12,
    marginTop:10,
    overflow:'hidden',
  },
  snapImage: {
  width: 300,
  height: 600,
  resizeMode: 'contain',
},
modalBackground: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.9)',
  justifyContent: 'center',
  alignItems: 'center',
},
smalloval:{
  marginTop: -15,
  width:50,
  height:22,
  backgroundColor:'purple',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 10,
  flexDirection:'row',
  
}
});

export default Stories
