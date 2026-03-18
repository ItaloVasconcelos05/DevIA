import {View, ScrollView, Text, Switch} from 'react-native';
import React, {useState} from 'react';

export default function HomeScreen() {

    const[isDarkMode, setIsDarkMode] = useState(false);

    return (
        <View style={{ flex: 1, padding: 40, backgroundColor: isDarkMode ? 'black' : 'white'}}>
            <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
            />

            <Text style={{ 
                color: isDarkMode ? 'white' : 'black',
                fontSize: 24,
                fontWeight: 'bold',
                marginBottom: 20
                }}>
                Atualização em Andamento
            </Text>

            <ScrollView style={{ marginTop: 20}}>
                <Text style={{ 
                    color: isDarkMode ? 'white' : 'black',
                    marginBottom: 10 
                    }}>
                    Notícia 1: Veja os Indicados ao Oscar 2026
                </Text>
                <Text style={{ 
                    color: isDarkMode ? 'white' : 'black',
                    marginBottom: 10  
                    }}>
                    Notícia 2: Confira os vencedores do Golden Globe 2026
                </Text>
            </ScrollView>
        </View>
    )
}