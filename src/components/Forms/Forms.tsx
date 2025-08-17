import React from 'react';
import { Button, ScrollView, Text, TextInput, View } from 'react-native';

import { styles } from './Style';

export function Forms() {
  return (
    <ScrollView>
        <View style={styles.container}>
            <View style={styles.view_box}>
                <Text>Digite Seu Nome'</Text>
                <TextInput 
                    keyboardType='ascii-capable'
                    placeholder='Nome' 
                    style={styles.border_box}
                >
                </TextInput>
            </View>
            <View style={styles.view_box}>
                <Text>Seu Telefone</Text>
                <TextInput 
                    style={styles.border_box}
                    keyboardType='phone-pad'
                    placeholder='Numero telefone' dataDetectorTypes={"phoneNumber"}>
                
                </TextInput>
            </View>
            <View style={styles.view_box}>
                <Text>Calendario</Text>
                <TextInput 
                    style={styles.border_box}
                    keyboardType="numeric"
                    placeholder='Calendario' dataDetectorTypes={"calendarEvent"}>
                </TextInput>
            </View>
            <View style={styles.view_box}>
                <Text>Endereço</Text>
                <TextInput 
                    style={styles.border_box}
                    keyboardType='numeric'
                    placeholder='Endereço' dataDetectorTypes={"address"}>
                </TextInput>
            </View>
            <View>
                <Button title='Enviar Cadastro' onPress={()=>{
                    alert("Cadastrado")
                }}></Button>
            </View>

        </View>
    </ScrollView>
  );
}