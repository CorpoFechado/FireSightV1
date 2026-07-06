import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../constants/theme';
import { INCIDENTS } from '../constants/mockData';
import Badge from '../components/Badge';

export default function MyReportsScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={20} color="#fff" />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>My Reports</Text>
              <Text style={styles.headerSubtitle}>{INCIDENTS.length} submitted · Track your reports</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {INCIDENTS.map((inc) => (
          <TouchableOpacity
            key={inc.id}
            style={styles.card}
            onPress={() => router.push(`../reports/${inc.id}`)}
            activeOpacity={0.85}
          >
            <View style={styles.cardTopRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardType}>{inc.type}</Text>
                <Text style={styles.cardMeta}>
                  {inc.id} · {inc.barangay}
                </Text>
              </View>
              <Badge status={inc.status} />
            </View>
            <Text style={styles.cardDescription} numberOfLines={2}>
              {inc.description}
            </Text>
            <View style={styles.cardDateRow}>
              <Ionicons name="time-outline" size={11} color={COLORS.textFaint} />
              <Text style={styles.cardDateText}>{inc.date}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  backButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontFamily: FONTS.poppins.bold, color: '#fff' },
  headerSubtitle: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 1 },
  scrollContent: { padding: 20, gap: 12, paddingBottom: 40 },
  card: { padding: 16, borderRadius: 18, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)' },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginBottom: 8 },
  cardType: { fontSize: 14, fontFamily: FONTS.poppins.bold, color: COLORS.navy },
  cardMeta: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 2 },
  cardDescription: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, lineHeight: 17, marginBottom: 8 },
  cardDateRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  cardDateText: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
});