import React, { useState } from 'react';
import { StyleSheet, Text, View ,Image, Modal,TouchableOpacity, Pressable,ImageBackground, ScrollView} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { data } from './Data';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
const profile = () => {
  const navigation = useNavigation();
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 100}}  style={{ flex: 1, backgroundColor: "white" }} showsVerticalScrollIndicator={false}>
    <View style={styles.avatar}>
          <ImageBackground
          source={require('../assets/profile.png')}
          style={styles.background}
          resizeMode="cover" 
        >

         <View style={styles.topBar}>
             <View style={styles.iconBubble}><Icon name="arrow-left" size={30} color="#ECF1F3FF" /></View> 
         
             <View style={{ flex: 1 }} />

              <View style={styles.iconBubble}><Icon name="bell-outline" size={30} color="#ECF1F3FF" /></View>
              <View style={styles.iconBubble}><Icon name="hanger" size={30} color="#ECF1F3FF" /></View>
              <View style={styles.iconBubble}><Icon name="image-outline" size={30} color="#ECF1F3FF"/></View>
             <View style={styles.iconBubble}><Icon name="share-variant" size={30} color="#ECF1F3FF"/></View>

             <Pressable onPress={() => navigation.navigate('Settings')}>
             <View style={styles.iconBubble}><Icon name="cog-outline" size={30} color="#ECF1F3FF"/></View> </Pressable>
         </View>



            <View style={{flexDirection:'row',  alignItems:'center' }}>
                <Image source={require('../assets/qr.jpeg')} style={{width:75,height:75,marginBottom:10,marginLeft:10,borderWidth:4,borderColor:'black',borderRadius:8}}/>
            <View style={{marginLeft: 8, justifyContent: 'center'}}>
            <Text style={{color: 'white', fontWeight: 'bold', fontSize: 18}}>Nidhi M</Text>
            <Text style={{color: 'white', fontSize:14, }}>nidhi_1921</Text>
            </View>
            </View>
            <View style={{flexDirection:'row',marginBottom:5}}>
            <View style={[styles.oval, { marginRight:18}]}> 
                <Text style={{color: 'white', fontWeight: 'bold', fontSize: 16}}>My account</Text>
            </View>
            <View style={[styles.oval, { marginRight:10 }]}> 
                <Text style={{color: 'white', fontWeight: 'bold', fontSize: 16}}>Public Profile</Text>
            </View>
            </View>
        </ImageBackground>
        </View>
        <View style={{flexDirection:'row',marginTop:9,paddingHorizontal:10}}>
            <View style={styles.smalloval}> 
                <Text style={styles.smallovaltxt}>🎈 1 Sept</Text>
            </View>
            <View style={styles.smalloval}> 
                <Text style={styles.smallovaltxt}>👻 12,814</Text>
            </View>
            <View style={styles.smalloval}> 
                <Text style={styles.smallovaltxt}>♍ Virgo</Text>
            </View>
            <View style={styles.smalloval}> 
                <Text style={styles.smallovaltxt}>+ join school</Text>
            </View>
            </View>
            <View style={styles.rect}>
             <Image source={require('../assets/snapgold.jpeg')} style={{width:55,height:55,marginBottom:10,marginLeft:10,borderRadius:8,marginRight:12}}/>
             <View>
                <Text style={{fontSize:16,fontWeight:'600'}}>Snapchat+</Text>
                <Text style={{fontSize:14,fontWeight:'200'}}>Custom app themes,Instant Streaks</Text>
                <Text style={{fontSize:14,fontWeight:'200'}}> and more!</Text>
             </View>
            </View>

            <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 30}}>Stories</Text>

    <View style={styles.storyCard}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
                <Icon name="camera-outline" size={38} color="#46B6E2FF" style={{ padding:10}} />
               <View style={{flex:1}}>
               <Text style={{fontSize:17, fontWeight:'600'}}>Add to My Story</Text>
               <Text style={{fontSize:14, color:'gray'}}>Just for friends</Text>
              </View>
            <Text style={{fontSize:25, color:'gray',marginRight:15}}>⋯</Text>
             </View>
        <View style={styles.bottomRow}>
        <View style={styles.bottomBox}>
            <Icon name="lock" size={32} color="#46B6E2FF" style={{ padding:10}} />
            <Text style={{fontSize:14}}>New Private Story</Text>
        </View>

        <View style={styles.bottomBox}>
            <Icon name="account-group" size={32} color="purple" style={{ padding:10}} />
            <Text style={{fontSize:14}}>New Shared Story </Text>
        </View>
       </View>
    </View>


    <View style={[styles.rect2, { height:55}]}>
        <Image source={require('../assets/avatar.png')} style={styles.smallAvatar}/>
        <View style={{marginLeft:13}}>
        <Text style={{fontSize:17, fontWeight:'600',marginBottom:1}}>Add to My Story. public</Text>
        <Text style={{fontSize:14, color:'gray'}}>Friends,followers and everyone</Text>
        </View>
    </View>

    <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 28}}>Friends</Text>
        <View style={[styles.rect2, { height: 60}]}>
        <Icon name="account-plus-outline" size={38} color="#5C5E5DFF" style={{ padding:9,marginLeft:10}} />
        <Text style={{fontSize:17, fontWeight:'600',marginLeft:13,flex:1}}>Add Friends</Text>
        <Text style={{marginRight:15,fontSize:25, fontWeight:'600',color:'gray'}}> {'>'} </Text>
        </View>

        <View style={[styles.rect2, { height: 60}]}>
        <Icon name="account-supervisor-outline" size={38} color="#5C5E5DFF" style={{ padding:9,marginLeft:10}} />
        <Text style={{fontSize:17, fontWeight:'600',marginLeft:13,flex:1}}>My Friends</Text>
        <Text style={{marginRight:15,fontSize:25, fontWeight:'600',color:'gray'}}> {'>'} </Text>
        </View>

   <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 26}}>Communities</Text>
    <View style={[styles.rect2, { height:83}]}>
        <Image source={require('../assets/hat.png')} style={styles.smallAvatar}/>
        <View style={{marginLeft:13,flex:1}}>
        <Text style={{fontSize:17, fontWeight:'600',marginBottom:1}}>Add School</Text>
        <Text style={{fontSize:14, color:'gray'}}>Meet new friends and view</Text>
        <Text style={{fontSize:14, color:'gray'}}>your community Story!</Text>
        </View>
        <Text style={{marginRight:15,fontSize:25, fontWeight:'600',color:'gray'}}> {'>'} </Text>
    </View>


    <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 28}}>Snap Map</Text>
    <View style={[styles.rect2, { height:145,overflow:'hidden'}]}>
        <ImageBackground
        source={require('../assets/map.png')}
          style={[styles.mapImage,{justifyContent: 'center',alignItems:'center' }]}
          resizeMode="cover" 
        >
     <View style={styles.overlay} />
     <Text style={{color: 'white',fontSize:19,fontWeight:'900',marginBottom:15 }}>Tap to explore Snap Map</Text>
     <TouchableOpacity onPress={() => alert("Button pressed!")}>
       <View style={{ padding: 10, backgroundColor:"#65AED9FF", borderRadius:80,width:'80',height:40, alignItems: 'center'}}>
          <Text style={{ color: "white", fontSize: 18,fontWeight:'800' }}>Enter</Text>
       </View>
     </TouchableOpacity>
        </ImageBackground>
    </View>



    <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 28}}>Countdowns</Text>
    <View style={[styles.rect2, { height: 60}]}>
        <Icon name="calendar-blank-outline" size={38} color="#5C5E5DFF" style={{ padding:9,marginLeft:10}} />
        <View style={{marginLeft:10,flex:1}}>
        <Text style={{fontSize:17, fontWeight:'600',marginBottom:2.5}}>Create a new Countdown!</Text>
        <Text style={{fontSize:14, color:'gray'}}>Invite friends or use privately</Text>
        </View>
        <Text style={{marginRight:15,fontSize:25, fontWeight:'600',color:'gray'}}> {'>'} </Text>
        </View>


    <Text style={{fontSize:16,fontWeight:'800', marginLeft: 15, marginTop: 28}}>My Selfie</Text>
   <View style={[styles.selfie, { height: 180,}]}>
        <View style={{ width: '100%',height: 120,padding:10}}>
       <Image source={require('../assets/myselfie.jpeg')} style={{width:'100%',height:'100%'}}/>
    </View>
       <TouchableOpacity style={{ borderTopWidth: 1, borderTopColor: '#eee',}}>
        <View style={{flexDirection: 'row',marginTop:10,alignItems:'center'}}>
        <Icon name="emoticon-happy-outline" size={32} color="#000" style={{ marginRight: 10 }}/>
        <View>
          <Text style={{fontSize:17, fontWeight:'600',marginBottom:2.5}}>Create My Selfie</Text>
          <Text style={{fontSize:14, color:'gray'}}>AI Snaps of you and your friends</Text>
          </View>
        </View>
      </TouchableOpacity>
  </View>
  
        </ScrollView>
  )
}
const styles = StyleSheet.create({
  avatar: {
    height: 340,  
    //marginTop:10,
    overflow:'hidden',
  },
background: {
  flex: 1, // **important: makes ImageBackground fill the parent
  justifyContent: 'flex-end', 
  padding: 5,
},
oval:{
    flex: 1, 
    borderRadius: 30,
    borderWidth:2,
    borderColor:"white",
    backgroundColor: 'rgba(255,255,255,0.4)',
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems:'center',
},
smalloval:{
    //flex: 1, 
    borderRadius: 30,
    borderWidth:1,
    borderColor:"#A3A2A0FF",
    paddingVertical:6,
    paddingHorizontal: 10,
    alignItems:'center',
    marginRight:10,
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius:3,
    elevation:5,
    shadowOffset: { width: 0, height:2},
},
smallovaltxt:{
    fontWeight: '500',
    color: 'black',
    fontSize: 13
},
rect:{
    marginTop:15,
    height:75,
    borderWidth:2,
    marginHorizontal:10,
    borderColor:'#E6D67AFF',
    borderRadius:10,
    flexDirection:'row',
    padding:7,
    shadowColor: '#000', 
    shadowOpacity: 0.2,
    shadowRadius:3,
    elevation:5,
    shadowOffset: { width: 0, height:2},
},
storyCard:{
    backgroundColor: 'white',
    marginTop:20,
    // borderWidth:2,
    // borderColor:'white',
    height:130,
    marginHorizontal:16,
    borderRadius:10,
    shadowColor: '#000', 
    shadowOpacity: 0.3,
    shadowRadius:3,
    elevation:6,
    shadowOffset: { width: 0, height:3},
},
bottomRow: {
        flexDirection: 'row',
        //marginTop: 15,
        borderTopWidth: 1,
        borderTopColor: '#eee'
    },

    bottomBox: {
        flex: 1,
        flexDirection:'row',
        alignItems:'center',
        paddingVertical: 10,
        justifyContent:'center',
        borderRightWidth: 1,
        borderRightColor: '#eee'
    },
    rect2:{
    flexDirection:'row',
    backgroundColor: 'white',
    marginTop:12,
    //borderWidth:2,
    //height:55,
    marginHorizontal:16,
    borderRadius:10,
    shadowColor: '#000', 
    shadowOpacity: 0.2,
    shadowRadius:3,
    elevation:5,
    shadowOffset: { width: 0, height:3},
   //justifyContent:'center',
    alignItems:'center',
    },
    smallAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 10,
},
mapImage: {
  width: '100%',
  height: '100%',
},
overlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)', 
},
selfie:{
    //flexDirection:'row',
    backgroundColor: 'white',
    marginTop:12,
    //borderWidth:2,
    //height:55,
    marginHorizontal:16,
    borderRadius:10,
    shadowColor: '#000', 
    shadowOpacity: 0.3,
    shadowRadius:3,
    elevation:5,
    shadowOffset: { width: 0, height:3},
   //justifyContent:'center',
   // alignItems:'center',
},
topBar: {
  position: 'absolute',
  top: 45,
  left: 14,
  right: 14,
  flexDirection: 'row',
  alignItems: 'center',
  //zIndex: 10,
},

iconBubble: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: 'rgba(0,0,0,0.45)', 
  justifyContent: 'center',
  alignItems: 'center',
  marginHorizontal: 6,
},

});

export default profile
