import {Card, Text} from 'react-native-paper';

interface newsProps{
    titulo: string;
    descricao: string;
}

const NoticiaCard = ({ titulo, descricao }: newsProps) => {
    return (
        <Card style={{ marginBottom: 15 }}>
            <Card.Content>
                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>
                    {titulo}
                </Text>
                <Text variant="bodyMedium">
                    {descricao}
                </Text>
            </Card.Content>
        </Card>
    );
};

export {NoticiaCard};