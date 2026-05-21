import { Text, View } from 'react-native';
import ScreenContainer from './ScreenContainer';
import styles from './screenStyles';

const tabela = [
  { posicao: '1o', time: 'Aurora FC', pontos: 28 },
  { posicao: '2o', time: 'Vila Norte', pontos: 25 },
  { posicao: '3o', time: 'Estrela do Sul', pontos: 22 },
  { posicao: '4o', time: 'Lago Azul', pontos: 20 },
];

export default function TabelaScreen() {
  return (
    <ScreenContainer
      title="Classificacao"
      subtitle="Situacao atual do campeonato com o Aurora FC brigando no topo."
    >
      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderText, styles.positionColumn]}>Pos</Text>
          <Text style={[styles.tableHeaderText, styles.teamColumn]}>Time</Text>
          <Text style={styles.tableHeaderText}>Pts</Text>
        </View>
        {tabela.map((item, index) => (
          <View
            key={item.time}
            style={[styles.tableRow, index === 0 ? styles.tableRowLeader : null]}
          >
            <Text style={[styles.tableCell, styles.positionColumn]}>{item.posicao}</Text>
            <Text style={[styles.tableCell, styles.teamColumn]}>{item.time}</Text>
            <Text style={styles.tableCell}>{item.pontos}</Text>
          </View>
        ))}
      </View>
    </ScreenContainer>
  );
}
