import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';
import { BARANGAYS, RISK_COLOR } from '../../constants/mockData';

const LIAN_CENTER = { lat: 13.9853, lng: 120.6545 };

function buildMapHTML() {
  const markers = BARANGAYS.map((b) => {
    const color = RISK_COLOR[b.risk];
    return `
      L.circleMarker([${b.lat}, ${b.lng}], {
        radius: 10,
        fillColor: "${color}",
        color: "#fff",
        weight: 2,
        fillOpacity: 0.9
      }).addTo(map).bindPopup(
        "<b>${b.name}</b><br/>Risk: ${b.risk}<br/>Incidents: ${b.incidents}"
      );
    `;
  }).join('\n');

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <style>
          html, body, #map { height: 100%; margin: 0; padding: 0; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script>
          const map = L.map('map', { zoomControl: true }).setView([${LIAN_CENTER.lat}, ${LIAN_CENTER.lng}], 13);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          }).addTo(map);
          ${markers}
        </script>
      </body>
    </html>
  `;
}

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={{ paddingBottom: 4 }}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>Fire Risk Map</Text>
            <Text style={styles.headerSubtitle}>Lian, Batangas · Barangay risk levels</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <View style={{ flex: 1 }}>
        <WebView
          originWhitelist={['*']}
          source={{ html: buildMapHTML() }}
          style={{ flex: 1 }}
          javaScriptEnabled
          domStorageEnabled
        />
      </View>

      <View style={styles.legend}>
        {Object.entries(RISK_COLOR).map(([risk, color]) => (
          <View key={risk} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: color }]} />
            <Text style={styles.legendLabel}>{risk}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  headerRow: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  headerTitle: { fontSize: 18, fontFamily: FONTS.poppins.bold, color: '#fff' },
  headerSubtitle: { fontSize: 12, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  legend: {
    flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, paddingHorizontal: 16,
    backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(29,53,87,0.07)',
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { fontSize: 11, fontFamily: FONTS.inter.medium, color: COLORS.textMuted, textTransform: 'capitalize' },
});