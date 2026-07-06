import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';
import { ALERTS_DATA } from '../../constants/mockData';

const SEV_STYLE: Record<string, { bg: string; border: string; icon: string; label: string }> = {
  critical: { bg: '#FFF1F2', border: '#FECDD3', icon: COLORS.fireRedStart, label: 'CRITICAL' },
  warning: { bg: '#FFF7ED', border: '#FED7AA', icon: COLORS.warning, label: 'WARNING' },
  info: { bg: '#EEF4FF', border: '#BFDBFE', icon: '#457B9D', label: 'INFO' },
};

export default function AlertsScreen() {
  const [featured, ...rest] = ALERTS_DATA;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Alerts & Notices</Text>
            <View style={styles.bellBox}>
              <Ionicons name="notifications" size={18} color="#fff" />
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>2</Text>
              </View>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Featured live alert banner */}
        <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.liveBanner}>
          <View style={styles.liveBadgeRow}>
            <View style={styles.liveDotWrap}>
              <View style={styles.liveDot} />
            </View>
            <Text style={styles.liveLabel}>LIVE · ACTIVE FIRE</Text>
          </View>
          <Text style={styles.liveTitle}>{featured.title}</Text>
          <Text style={styles.liveMessage}>{featured.message}</Text>
          <View style={styles.liveMetaRow}>
            <Ionicons name="time" size={11} color="rgba(255,255,255,0.7)" />
            <Text style={styles.liveMetaText}>
              {featured.time} · {featured.location}
            </Text>
          </View>
        </LinearGradient>

        <View style={{ gap: 12 }}>
          {rest.map((a) => {
            const cfg = SEV_STYLE[a.severity];
            return (
              <View key={a.id} style={[styles.alertCard, { backgroundColor: cfg.bg, borderColor: cfg.border }]}>
                <View style={styles.alertTopRow}>
                  <View style={styles.alertSevRow}>
                    <Ionicons name="warning" size={14} color={cfg.icon} />
                    <Text style={[styles.alertSevLabel, { color: cfg.icon }]}>{cfg.label}</Text>
                  </View>
                  <Text style={styles.alertTime}>{a.time}</Text>
                </View>
                <Text style={styles.alertTitle}>{a.title}</Text>
                <Text style={styles.alertMessage}>{a.message}</Text>
                <View style={styles.alertLocationRow}>
                  <Ionicons name="location" size={11} color={COLORS.textFaint} />
                  <Text style={styles.alertLocationText}>{a.location}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  headerTitle: { fontSize: 20, fontFamily: FONTS.poppins.bold, color: '#fff' },
  bellBox: { width: 32, height: 32, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  bellBadge: {
    position: 'absolute', top: -4, right: -4, width: 16, height: 16, borderRadius: 8,
    backgroundColor: COLORS.fireRedStart, alignItems: 'center', justifyContent: 'center',
  },
  bellBadgeText: { color: '#fff', fontSize: 9, fontFamily: FONTS.inter.bold },
  scrollContent: { padding: 20, gap: 16, paddingBottom: 40 },
  liveBanner: { borderRadius: 18, padding: 16 },
  liveBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  liveDotWrap: { width: 20, height: 20, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' },
  liveLabel: { fontSize: 11, fontFamily: FONTS.inter.bold, color: '#fff' },
  liveTitle: { fontSize: 16, fontFamily: FONTS.poppins.bold, color: '#fff' },
  liveMessage: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.85)', marginTop: 4, lineHeight: 17 },
  liveMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  liveMetaText: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.7)' },
  alertCard: { padding: 16, borderRadius: 18, borderWidth: 1 },
  alertTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  alertSevRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  alertSevLabel: { fontSize: 11, fontFamily: FONTS.inter.bold },
  alertTime: { fontSize: 11, color: COLORS.textFaint, fontFamily: FONTS.inter.regular },
  alertTitle: { fontSize: 14, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 4 },
  alertMessage: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, lineHeight: 17, marginBottom: 8 },
  alertLocationRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  alertLocationText: { fontSize: 11, fontFamily: FONTS.inter.regular, color: COLORS.textFaint },
});