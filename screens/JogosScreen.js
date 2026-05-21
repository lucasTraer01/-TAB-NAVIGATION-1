import { Text, View } from 'react-native';
import ScreenContainer from './ScreenContainer';
import styles from './screenStyles';

const proximosJogos = [
  { confronto: 'Aurora FC x Vila Norte', horario: 'Sabado - 16:00', estadio: 'Arena Central' },
  { confronto: 'Lago Azul x Aurora FC', horario: 'Quarta - 20:30', estadio: 'Estadio das Aguas' },
  { confronto: 'Aurora FC x Estrela do Sul', horario: 'Domingo - 18:00', estadio: 'Arena Central' },
];

export default function JogosScreen() {
  return (
    <ScreenContainer
      title="Proximas Partidas"
      subtitle="Acompanhe a agenda do time e nao perca nenhum jogo importante."
    >
      {proximosJogos.map((jogo) => (
        <View key={`${jogo.confronto}-${jogo.horario}`} style={styles.card}>
          <Text style={styles.cardTitle}>{jogo.confronto}</Text>
          <Text style={styles.cardText}>{jogo.horario}</Text>
          <Text style={styles.cardHighlight}>{jogo.estadio}</Text>
        </View>
      ))}
    </ScreenContainer>
  );
}
