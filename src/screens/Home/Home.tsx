import React from 'react';
import { Image, View } from 'react-native';
import batLogo from "../../../assets/bat.png";
import { styles } from './Style';

interface Teste2{
  valor_teste: boolean
}

export function Home(props: Teste2) {
  return (
    <View style={props.valor_teste ? styles.container: styles.noView}>
        <Image 
          source={batLogo}
          style={styles.logo}
        ></Image>
    </View>
  );
}