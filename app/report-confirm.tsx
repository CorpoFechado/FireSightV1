import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS, FONTS } from '../constants/theme';

const TIMELINE = [
  { label: 'Report Submitted', status: 'done', time: 'Just now' },
  { label: 'Pending Verification', status: 'current', time: 'In progress' },
  { label: 'BFP Dispatched', status: 'pending', time: '—' },
  { label: 'Incident Resolved', status: 'pending', time: '—' },
];

export default function ReportConfirmScreen() {
  const { ref } = useLocalSearchParams<{ ref: string }>();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark-circle" size={48} color="#fff" />
      </View>
      <Text style={styles.title}>Report Submitted!</Text>
      <Text style={styles.subtitle}>BFP Lian has received your fire report and will verify it shortly.</Text>

      <View style={styles.refCard}>
        <Text style={styles.refLabel}>REFERENCE NUMBER</Text>
        <Text style={styles.refNumber}>{ref}</Text>
        <Text style={styles.refNote}>Screenshot or note this number to track your report status.</Text>
      </View>

      <View style={styles.timeline}>
        {TIMELINE.map((t, i) => (
          <View key={t.label} style={styles.timelineRow}>
            <View style={styles.timelineIconCol}>
              <View
                style={[
                  styles.timelineDot,
                  { backgroundColor: t.status === 'done' ? COLORS.success : t.status === 'current' ? COLORS.warning : '#E2E8F0' },
                ]}
              >
                {t.status === 'done' && <Ionicons name="checkmark" size={12} color="#fff" />}
                {t.status === 'current' && <Ionicons name="time" size={12} color="#fff" />}
              </View>
              {i < TIMELINE.length - 1 && (
                <View style={[styles.timelineLine, { backgroundColor: t.status === 'done' ? COLORS.success : '#E2E8F0' }]} />
              )}
            </View>
            <View style={styles.timelineTextRow}>
              <Text style={[styles.timelineLabel, t.status === 'pending' && { color: COLORS.textFaint }]}>{t.label}</Text>
              <Text style={styles.timelineTime}>{t.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.homeButton} onPress={() => router.replace('/(tabs)/home')}>
        <Text style={styles.homeButtonText}>Go Back to Home</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  iconCircle: { width: 96, height: 96, borderRadius: 48, backgroundColor: COLORS.success, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontFamily: FONTS.poppins.extrabold, color: COLORS.navy, marginBottom: 6 },
  subtitle: { fontSize: 13, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, textAlign: 'center', marginBottom: 20 },
  refCard: { width: '100%', padding: 20, borderRadius: 18, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.1)', marginBottom: 24 },
  refLabel: { fontSize: 11, fontFamily: FONTS.inter.semibold, color: COLORS.textMuted, marginBottom: 4 },
  refNumber: { fontSize: 24, fontFamily: FONTS.poppins.black, color: COLORS.navy },
  refNote: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 10 },
  timeline: { width: '100%', marginBottom: 28 },
  timelineRow: { flexDirection: 'row', gap: 14 },
  timelineIconCol: { width: 24, alignItems: 'center' },
  timelineDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  timelineLine: { width: 2, flex: 1, minHeight: 24, marginTop: 2 },
  timelineTextRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 20 },
  timelineLabel: { fontSize: 14, fontFamily: FONTS.inter.medium, color: COLORS.navy },
  timelineTime: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
  homeButton: { width: '100%', backgroundColor: COLORS.navy, borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  homeButtonText: { color: '#fff', fontSize: 15, fontFamily: FONTS.poppins.bold },
});