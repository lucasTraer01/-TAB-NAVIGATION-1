import { Text, View } from 'react-native';
import ScreenContainer from './ScreenContainer';
import styles from './screenStyles';

const destaqueNoticias = [
  {
    titulo: 'Clube Aurora vence classico e assume a lideranca',
    resumo: 'Com posse de bola dominante e um gol no fim, o time embalou a terceira vitoria seguida.',
  },
  {
    titulo: 'Atacante Bruno Reis chega aos 15 gols na temporada',
    resumo: 'O camisa 9 vive grande fase e virou o principal nome do ataque nas ultimas rodadas.',
  },
  {
    titulo: 'Treinador reforca foco defensivo para a semifinal',
    resumo: 'A comissao tecnica trabalhou compactacao e saida rapida para surpreender o adversario.',
  },
];

export default function NoticiasScreen() {
  return (
    <ScreenContainer
      title="Central da Torcida"
      subtitle="As principais noticias do Aurora FC reunidas em uma so tela."
    >
      {destaqueNoticias.map((item) => (
        <View key={item.titulo} style={styles.card}>
          <Text style={styles.cardTag}>DESTAQUE</Text>
          <Text style={styles.cardTitle}>{item.titulo}</Text>
          <Text style={styles.cardText}>{item.resumo}</Text>
        </View>
      ))}
    </ScreenContainer>
  );
}
