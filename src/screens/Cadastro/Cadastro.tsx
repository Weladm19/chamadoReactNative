import React from 'react';
import { View } from 'react-native';

import { Forms } from '../../components/Forms/Forms';
import { styles } from './Style';


interface Troca{
  teste?: boolean
}

export function Cadastro(props: Troca) {

  return (
    <View style={props.teste ? styles.noView : styles.container}>
      <Forms></Forms>
    </View>
  );
}