import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';
import { ALERTS_DATA } from '../../constants/mockData';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.greeting}>Good afternoon,</Text>
              <Text style={styles.userName}>Maria Santos 👋</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" size={11} color={COLORS.warning} />
                <Text style={styles.locationText}>Poblacion, Lian, Batangas</Text>
              </View>
            </View>
            <View>
              <LinearGradient colors={GRADIENTS.fire} style={styles.avatar}>
                <Text style={styles.avatarText}>MS</Text>
              </LinearGradient>
              <View style={styles.notifDot} />
            </View>
          </View>

          <View style={styles.heatBanner}>
            <Ionicons name="warning" size={14} color={COLORS.warning} />
            <Text style={styles.heatText}>Heat Index: 42°C — High fire risk today</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={() => router.push('../report')} activeOpacity={0.9}>
          <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.reportCta}>
            <View style={{ flex: 1 }}>
              <View style={styles.ctaBadgeRow}>
                <View style={styles.ctaIconBox}>
                  <Ionicons name="flame" size={14} color="#fff" />
                </View>
                <Text style={styles.ctaBadgeText}>EMERGENCY ACTION</Text>
              </View>
              <Text style={styles.ctaTitle}>Report Fire Incident</Text>
              <Text style={styles.ctaSubtitle}>Submit to BFP Lian instantly with GPS + photo</Text>
            </View>
            <View style={styles.ctaArrowCircle}>
              <Ionicons name="chevron-forward" size={28} color="#fff" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            {[
              { icon: 'book', label: 'Safety Tips', color: COLORS.success, bg: '#F0FDFA', route: '/education' as const },
              { icon: 'call', label: 'Emergency Contacts', color: COLORS.navy, bg: '#EEF4FF', route: '/contacts' as const },
              { icon: 'location', label: 'Risk Map', color: '#F77F00', bg: '#FFF8F0', route: '/(tabs)/map' as const },
            ].map((item) => (
              <TouchableOpacity key={item.label} style={styles.quickCard} onPress={() => router.push(item.route)}>
                <View style={[styles.quickIconBox, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon as any} size={22} color={item.color} />
                </View>
                <Text style={styles.quickLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.myReportsRow} onPress={() => router.push('../myreports')}>
          <View style={styles.myReportsLeft}>
            <View style={styles.myReportsIconBox}>
              <Ionicons name="document-text" size={18} color={COLORS.navy} />
            </View>
            <View>
              <Text style={styles.myReportsTitle}>My Reports</Text>
              <Text style={styles.myReportsSub}>4 total · 1 pending verification</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textFaint} />
        </TouchableOpacity>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Latest Alerts</Text>
            <TouchableOpacity onPress={() => router.push('../(tabs)/alerts')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={{ gap: 12 }}>
            {ALERTS_DATA.slice(0, 2).map((a) => (
              <View key={a.id} style={[styles.alertCard, a.severity === 'critical' && styles.alertCardCritical]}>
                <View
                  style={[
                    styles.alertIconBox,
                    {
                      backgroundColor:
                        a.severity === 'critical' ? '#FFF1F2' : a.severity === 'warning' ? '#FFF7ED' : '#EEF4FF',
                    },
                  ]}
                >
                  <Ionicons
                    name="warning"
                    size={18}
                    color={a.severity === 'critical' ? COLORS.fireRedStart : a.severity === 'warning' ? COLORS.warning : '#457B9D'}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.alertTopRow}>
                    <Text style={styles.alertTitle}>{a.title}</Text>
                    <Text style={styles.alertTime}>{a.time}</Text>
                  </View>
                  <Text style={styles.alertMessage} numberOfLines={2}>
                    {a.message}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.announcement}>
          <View style={styles.announcementHeader}>
            <Ionicons name="shield-checkmark" size={14} color={COLORS.warning} />
            <Text style={styles.announcementLabel}>BFP ANNOUNCEMENT</Text>
          </View>
          <Text style={styles.announcementTitle}>Fire Safety Inspection Campaign</Text>
          <Text style={styles.announcementBody}>
            BFP inspectors will visit barangay establishments throughout July 2024. Coordinate with your barangay
            captain.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 20, paddingTop: 8 },
  greeting: { fontSize: 12, fontFamily: FONTS.inter.medium, color: 'rgba(255,255,255,0.6)' },
  userName: { fontSize: 20, fontFamily: FONTS.poppins.bold, color: '#fff', marginTop: 2 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  locationText: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: FONTS.poppins.bold, fontSize: 14 },
  notifDot: {
    position: 'absolute', top: -1, right: -1, width: 14, height: 14, borderRadius: 7,
    backgroundColor: '#EF4444', borderWidth: 2, borderColor: '#fff',
  },
  heatBanner: {
    marginTop: 16, marginHorizontal: 20, marginBottom: 4, paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(244,162,97,0.2)', borderWidth: 1, borderColor: 'rgba(244,162,97,0.35)',
  },
  heatText: { fontSize: 12, fontFamily: FONTS.inter.medium, color: COLORS.warning },
  scrollContent: { padding: 20, gap: 16, paddingBottom: 40 },
  reportCta: { borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ctaBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  ctaIconBox: { width: 24, height: 24, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  ctaBadgeText: { fontSize: 11, fontFamily: FONTS.inter.semibold, color: 'rgba(255,255,255,0.8)' },
  ctaTitle: { fontSize: 20, fontFamily: FONTS.poppins.extrabold, color: '#fff' },
  ctaSubtitle: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  ctaArrowCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  section: { gap: 0 },
  sectionTitle: { fontSize: 14, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 12 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  seeAll: { fontSize: 12, fontFamily: FONTS.inter.medium, color: COLORS.fireRedStart },
  quickGrid: { flexDirection: 'row', gap: 12 },
  quickCard: {
    flex: 1, alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 18,
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)',
  },
  quickIconBox: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 11, fontFamily: FONTS.inter.semibold, color: COLORS.navy, textAlign: 'center' },
  myReportsRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14,
    borderRadius: 18, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)',
  },
  myReportsLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  myReportsIconBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#EEF4FF', alignItems: 'center', justifyContent: 'center' },
  myReportsTitle: { fontSize: 14, fontFamily: FONTS.inter.semibold, color: COLORS.navy },
  myReportsSub: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 1 },
  alertCard: {
    flexDirection: 'row', gap: 12, padding: 16, borderRadius: 18,
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.07)',
  },
  alertCardCritical: { borderWidth: 1.5, borderColor: COLORS.fireRedStart },
  alertIconBox: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  alertTopRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  alertTitle: { flex: 1, fontSize: 14, fontFamily: FONTS.inter.semibold, color: COLORS.navy },
  alertTime: { fontSize: 11, color: COLORS.textFaint, fontFamily: FONTS.inter.regular },
  alertMessage: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 4, lineHeight: 17 },
  announcement: { padding: 16, borderRadius: 18, backgroundColor: COLORS.navy },
  announcementHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  announcementLabel: { fontSize: 11, fontFamily: FONTS.inter.semibold, color: COLORS.warning },
  announcementTitle: { fontSize: 14, fontFamily: FONTS.poppins.semibold, color: '#fff' },
  announcementBody: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 4, lineHeight: 17 },
});