import {View, ScrollView, Switch} from 'react-native';
import { PaperProvider, MD3DarkTheme, MD3LightTheme, Card, Text } from 'react-native-paper';
import React, {useState} from 'react';
import {NoticiaCard} from '../components/noticiaCard';


const mockNoticias = [
  { id: '1', titulo: "Manutenção no Prédio", descricao: "O elevador social passará por revisão geral nesta terça-feira, das 14h às 16h." },
  { id: '2', titulo: "Campeonato Interno de LoL", descricao: "As inscrições para o torneio de League of Legends da empresa encerram hoje. Monte seu time!" },
  { id: '3', titulo: "Novidades em IA e Dados", descricao: "A equipe de desenvolvimento apresentará a nova ferramenta de extração de dados amanhã às 15h no auditório." },
  { id: '4', titulo: "Festival Gastronômico", descricao: "Nesta sexta-feira, teremos degustação de guacamole e palha italiana no refeitório do 5º andar." },
  { id: '5', titulo: "Atualização de Servidores", descricao: "Os servidores locais ficarão offline nesta madrugada para manutenção de rotina e troca de peças." },
  { id: '6', titulo: "Sessão de Cinema", descricao: "Na próxima semana, teremos uma exibição especial de filmes e curtas premiados no auditório principal." },
  { id: '7', titulo: "Campanha de Doação", descricao: "A caixa de arrecadação de agasalhos já está disponível na portaria. Participe!" },
  { id: '8', titulo: "Aviso de Segurança", descricao: "Lembre-se de não compartilhar suas senhas de acesso aos sistemas internos." }
];

export default function HomeScreen() {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const currentTheme = isDarkMode ? MD3DarkTheme : MD3LightTheme;

    return (
        <PaperProvider theme={currentTheme}>
            <View style={{ flex: 1, padding: 40, backgroundColor: currentTheme.colors.background}}>
                <Switch
                    value={isDarkMode}
                    onValueChange={setIsDarkMode}
                />

                <Text variant="headlineSmall" style={{ fontWeight: 'bold', marginBottom: 20, marginTop: 10 }}>
                    Atualização em Andamento
                </Text>

                <ScrollView style={{ marginTop: 20}}>
                    {mockNoticias.map((noticia) => (
                        <NoticiaCard 
                            key={noticia.id} 
                            titulo={noticia.titulo} 
                            descricao={noticia.descricao} 
                        />
                    ))}
                </ScrollView>
            </View>
        </PaperProvider>
    )
}