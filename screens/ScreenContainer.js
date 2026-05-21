import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ScreenContainer({ title, subtitle, children }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>{title}</Text>
          <Text style={styles.heroSubtitle}>{subtitle}</Text>
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#e5efe7',
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 120,
  },
  hero: {
    backgroundColor: '#14532d',
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  heroTitle: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#dcfce7',
    fontSize: 15,
    lineHeight: 22,
  },
});
