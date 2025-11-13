import { StyleSheet, Text, View } from 'react-native'

export default function FlexScreen() {
  return (
    <View style={styles.container}>
     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>

     <View style={[styles.box, styles.box1]}/>
     <View style={[styles.box, styles.box2]}/>
     <View style={[styles.box, styles.box3]}/>
     <View style={[styles.box, styles.box4]}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:'gray',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        flexDirection:'column',
        flexWrap:'wrap',
        //gap: 10,
        //columnGap:30
    },
    box:{
        //flex:1,
        width:100,
        height:100,
    },
    box1:{
        backgroundColor:'#5856D6',
        //top: -100
        //flex:1,
    },
    box2:{
        backgroundColor:'#4240a2',
        //flex:2,
       //alignSelf:'flex-end'
    },
    box3:{
        backgroundColor:'#2e2d71',
        //flex:3,
       // top:100
       //alignSelf:'center'
    },
    box4:{
        backgroundColor:'#222155',
       //alignSelf:'center'
    }
})