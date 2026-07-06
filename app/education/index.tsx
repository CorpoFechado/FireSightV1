import { ScrollView, View, Text, TouchableOpacity, BackHandler, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, FONTS } from '../../constants/theme';
import { EDU_TOPICS } from '../../constants/mockData';

export default function EducationScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={['#1D3557', '#12253D']} style={styles.header}>
    <SafeAreaView edges={['top']}>
        <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color="#fff" />
        </TouchableOpacity>
        <View>
            <Text style={styles.headerTitle}>Fire Safety Education</Text>
            <Text style={styles.headerSubtitle}>Learn, prepare, and stay safe</Text>
        </View>
        </View>
    </SafeAreaView>
    </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {EDU_TOPICS.map((topic) => (
            <TouchableOpacity
              key={topic.id}
              style={styles.card}
              onPress={() => router.push(`../education/${topic.id}`)}
              activeOpacity={0.85}
            >
              <View style={[styles.iconBox, { backgroundColor: `${topic.color}15` }]}>
                <Ionicons name={topic.icon as any} size={24} color={topic.color} />
              </View>
              <Text style={styles.cardTitle}>{topic.title}</Text>
              <Text style={styles.cardSub}>{topic.sub}</Text>
              <View style={styles.readRow}>
                <Ionicons name="time-outline" size={11} color={COLORS.textFaint} />
                <Text style={styles.readText}>{topic.reads}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <LinearGradient colors={['#2A9D8F', '#21867A']} style={styles.quizCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.quizTitle}>Fire Safety Quiz</Text>
            <Text style={styles.quizSub}>Test your knowledge and earn your safety badge</Text>
            <TouchableOpacity style={styles.quizButton}>
              <Text style={styles.quizButtonText}>Start Quiz →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.quizEmoji}>🏅</Text>
        </LinearGradient>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerTitle: { fontSize: 20, fontFamily: FONTS.poppins.bold, color: '#fff'},
  headerSubtitle: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)'},
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  backButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: {
    width: '47%', padding: 16, borderRadius: 18, backgroundColor: COLORS.card,
    borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)',
  },
  iconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 13, fontFamily: FONTS.poppins.bold, color: COLORS.navy, lineHeight: 17, marginBottom: 4 },
  cardSub: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, lineHeight: 15, marginBottom: 8 },
  readRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readText: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
  quizCard: { marginTop: 16, padding: 16, borderRadius: 18, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  quizTitle: { fontSize: 14, fontFamily: FONTS.poppins.bold, color: '#fff' },
  quizSub: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.7)', marginTop: 4, marginBottom: 12 },
  quizButton: { alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)' },
  quizButtonText: { color: '#fff', fontSize: 12, fontFamily: FONTS.inter.semibold },
  quizEmoji: { fontSize: 32 },
});