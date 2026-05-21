import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import NoticiasScreen from './screens/NoticiasScreen';
import JogosScreen from './screens/JogosScreen';
import TabelaScreen from './screens/TabelaScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        initialRouteName="Noticias"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#0f172a',
          tabBarInactiveTintColor: '#64748b',
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Noticias: 'newspaper-outline',
              Jogos: 'football-outline',
              Tabela: 'trophy-outline',
            };

            return <Ionicons name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Noticias" component={NoticiasScreen} options={{ title: 'Notícias' }} />
        <Tab.Screen name="Jogos" component={JogosScreen} options={{ title: 'Jogos' }} />
        <Tab.Screen name="Tabela" component={TabelaScreen} options={{ title: 'Tabela' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#f8fafc',
    height: 72,
    paddingBottom: 10,
    paddingTop: 8,
    borderTopWidth: 0,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
});
