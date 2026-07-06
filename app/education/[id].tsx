import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS, FONTS } from '../../constants/theme';
import { EDU_TOPICS } from '../../constants/mockData';

export default function EduDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const topic = EDU_TOPICS.find((t) => t.id === id) ?? EDU_TOPICS[0];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={['#1D3557', '#12253D']} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{topic.title}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.heroBox, { backgroundColor: `${topic.color}15` }]}>
          <Ionicons name={topic.icon as any} size={72} color={topic.color} />
        </View>

        <Text style={[styles.eyebrow, { color: topic.color }]}>{topic.sub.toUpperCase()}</Text>
        <Text style={styles.title}>{topic.title}</Text>

        <View style={{ gap: 12 }}>
          {topic.detail.map((tip, i) => (
            <View key={i} style={styles.tipCard}>
              <View style={[styles.tipNumber, { backgroundColor: topic.color }]}>
                <Text style={styles.tipNumberText}>{i + 1}</Text>
              </View>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sourceCard}>
          <View style={styles.sourceHeader}>
            <Ionicons name="information-circle" size={14} color={COLORS.warning} />
            <Text style={styles.sourceLabel}>Source</Text>
          </View>
          <Text style={styles.sourceText}>Bureau of Fire Protection — Philippines · Fire Safety Guidelines 2024</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  backButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 16, fontFamily: FONTS.poppins.bold, color: '#fff' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  heroBox: { width: '100%', height: 160, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  eyebrow: { fontSize: 12, fontFamily: FONTS.inter.semibold, marginBottom: 4 },
  title: { fontSize: 22, fontFamily: FONTS.poppins.extrabold, color: COLORS.navy, marginBottom: 16 },
  tipCard: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 18, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)' },
  tipNumber: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  tipNumberText: { color: '#fff', fontSize: 12, fontFamily: FONTS.inter.bold },
  tipText: { flex: 1, fontSize: 14, fontFamily: FONTS.inter.regular, color: COLORS.navy, lineHeight: 20 },
  sourceCard: { marginTop: 20, padding: 16, borderRadius: 18, backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA' },
  sourceHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  sourceLabel: { fontSize: 12, fontFamily: FONTS.inter.bold, color: '#92400E' },
  sourceText: { fontSize: 12, fontFamily: FONTS.inter.regular, color: '#92400E', lineHeight: 17 },
});