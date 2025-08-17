import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Cadastro } from './src/screens/Cadastro/Cadastro';
import { Home } from './src/screens/Home/Home';

export default function App() {
  const [telaHome, setTelaHome]= useState(true)

  useEffect(()=>{
    telaHome
  },[])  

  return (
    <View style={styles.container}>
      <Home valor_teste={telaHome}/>
      <Cadastro teste={telaHome}/>
      <Text 
        style={telaHome ? styles.text_home : styles.noViewBt}
        onPress={()=>{setTelaHome(()=>!telaHome)}}
      >
        Ativar o BatSinal 
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: "100%"
  },
  text_home: {
    backgroundColor: "#000",
    color: "#fff",
    padding: 10,
    borderRadius: 20,
    width: "80%",
    textAlign: "center",
    elevation: 5
  },
  noViewBt:{
    display: "none"
  }
});
