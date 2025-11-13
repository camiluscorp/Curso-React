import React from 'react'
import { StyleSheet } from 'react-native'
import { View } from 'react-native'

export const HomeworksScreen = () => {
  return (
    <View style={styles.container}>
        <View style={[styles.box, styles.purpleBox]}/>
        <View style={[styles.box, styles.orangeBox]}/>
        <View style={[styles.box, styles.blueBox]}/>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:'gray',
        justifyContent:'center', //ejercicio 2 - 3 - 7 - 8 - 9
        //justifyContent:'space-between', //ejercicio 4 - 5 - 6
        alignItems:'center', // ejerecicio 4 - 7 - 8 - 9 
        flexDirection: 'row' //ejercicio 5 - 10
    },
    box:{
        width:100, //comentar para ejercicio 6
        height:100, //comentar para ejercicio 5 - 6
        borderWidth:10,
        borderColor:'white'
    },
    purpleBox:{
        backgroundColor:'#5856D6',
        //top: 100 //ejercicio 9
        //alignSelf:'flex-end' //ejercicio 3 - 4 
        //flex: 2, //ejercicio 6

    },
    orangeBox:{
        backgroundColor:'#F0A23B',
        //flex:1, //ejercicio 1
        //flex: 2, //ejercicio 6
        //right: -100 //ejercicio 8 - 9
        top:50

    },
    blueBox:{
        backgroundColor:'#28C4D9',
        //width: '100%' //ejercicio 2
        //alignSelf:'center' //ejercicio 3
        //alignSelf:'flex-start' //ejercicio 4
        //flex: 4, //ejercicio 6
    },
    
})