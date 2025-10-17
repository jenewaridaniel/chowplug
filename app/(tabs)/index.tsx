import { StyleSheet, Image, View } from 'react-native'
import React from 'react'
import logo from '../../assets/images/logo.png'

const index = () => {
  return (
    <View style={styles.container}>
      <Image source={logo}/>
    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Poppins Thin',
  },
  text:{
    fontFamily: 'Poppins Thin',
    fontSize: 28,
    fontWeight:"700"
  }
})