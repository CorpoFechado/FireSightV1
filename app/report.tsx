import { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { COLORS, GRADIENTS, FONTS } from '../constants/theme';
import { INCIDENT_TYPES, SEVERITY_LEVELS } from '../constants/mockData';

const LIAN_FALLBACK = { lat: 13.9853, lng: 120.6545 };
const STEP_LABELS = ['GPS Location', 'Camera', 'Incident Details', 'Contact Info', 'Review & Submit'];
const TOTAL_STEPS = 5;

export default function ReportScreen() {
  const [step, setStep] = useState(1);

  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [incidentType, setIncidentType] = useState(INCIDENT_TYPES[0]);
  const [severity, setSeverity] = useState('Large');
  const [description, setDescription] = useState('');
  const [fullName, setFullName] = useState('Maria Santos');
  const [phone, setPhone] = useState('09171234567');
  const [email, setEmail] = useState('maria.santos@gmail.com');

  const progress = (step / TOTAL_STEPS) * 100;

  const handleSubmit = () => {
    const ref = `FR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    router.replace({ pathname: '../report-confirm', params: { ref } });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.navyHeader} style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color="#fff" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>Report Fire Incident</Text>
            <Text style={styles.headerSubtitle}>
              Step {step} of {TOTAL_STEPS} · {STEP_LABELS[step - 1]}
            </Text>
          </View>
          <View style={styles.bfpBadge}>
            <Ionicons name="flame" size={14} color="#F77F00" />
            <Text style={styles.bfpBadgeText}>BFP Lian</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <LinearGradient colors={GRADIENTS.fire} style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </LinearGradient>

      {step === 2 ? (
        <CameraStep photos={photos} setPhotos={setPhotos} location={location} />
      ) : (
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {step === 1 && (
            <LocationStep location={location} setLocation={setLocation} error={locationError} setError={setLocationError} />
          )}
          {step === 3 && (
            <DetailsStep
              incidentType={incidentType}
              setIncidentType={setIncidentType}
              severity={severity}
              setSeverity={setSeverity}
              description={description}
              setDescription={setDescription}
            />
          )}
          {step === 4 && (
            <ContactStep
              fullName={fullName}
              setFullName={setFullName}
              phone={phone}
              setPhone={setPhone}
              email={email}
              setEmail={setEmail}
            />
          )}
          {step === 5 && (
            <ReviewStep
              location={location}
              incidentType={incidentType}
              severity={severity}
              photoCount={photos.length}
              fullName={fullName}
              phone={phone}
            />
          )}
        </ScrollView>
      )}

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backStepButton} onPress={() => setStep((s) => s - 1)}>
            <Text style={styles.backStepText}>Back</Text>
          </TouchableOpacity>
        )}
        {step < TOTAL_STEPS ? (
          <TouchableOpacity
            style={[styles.continueButton, step === 2 && photos.length === 0 && { opacity: 0.35 }]}
            disabled={step === 2 && photos.length === 0}
            onPress={() => setStep((s) => s + 1)}
          >
            <Text style={styles.continueText}>
              {step === 2 ? `Continue with ${photos.length} photo${photos.length !== 1 ? 's' : ''}` : 'Continue'}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleSubmit} activeOpacity={0.9} style={{ flex: 1 }}>
            <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.submitButton}>
              <Ionicons name="send" size={18} color="#fff" />
              <Text style={styles.continueText}>Submit Report</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

// ─── Step 1: GPS Location ───────────────────────────────────────────────────
function LocationStep({
  location,
  setLocation,
  error,
  setError,
}: {
  location: { lat: number; lng: number; address: string } | null;
  setLocation: (l: { lat: number; lng: number; address: string }) => void;
  error: string | null;
  setError: (e: string | null) => void;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Location permission denied. Using default barangay center.');
          setLocation({ ...LIAN_FALLBACK, address: 'Poblacion, Lian, Batangas (default)' });
          setLoading(false);
          return;
        }
        const pos = await Location.getCurrentPositionAsync({});
        const [place] = await Location.reverseGeocodeAsync({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        const address = place
          ? [place.street, place.district || place.subregion, place.city || place.region].filter(Boolean).join(', ')
          : 'Location detected';
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, address });
      } catch {
        setError('Could not detect GPS. Using default barangay center.');
        setLocation({ ...LIAN_FALLBACK, address: 'Poblacion, Lian, Batangas (default)' });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const mapHTML = (lat: number, lng: number) => `
    <!DOCTYPE html><html><head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>html,body,#map{height:100%;margin:0;padding:0;}</style>
    </head><body>
      <div id="map"></div>
      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
      <script>
        const map = L.map('map', { zoomControl:false, attributionControl:false }).setView([${lat}, ${lng}], 16);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
        L.circle([${lat}, ${lng}], { radius: 25, color:'#E63946', fillColor:'#E63946', fillOpacity:0.2 }).addTo(map);
        L.circleMarker([${lat}, ${lng}], { radius:8, color:'#fff', weight:2, fillColor:'#E63946', fillOpacity:1 }).addTo(map);
      </script>
    </body></html>
  `;

  return (
    <View style={{ gap: 16 }}>
      <View>
        <Text style={styles.stepHeading}>Your Current Location</Text>
        <Text style={styles.stepSubtext}>Auto-detected via GPS. This will be attached to your report.</Text>
      </View>

      <View style={styles.mapPreview}>
        {loading ? (
          <View style={styles.mapLoading}>
            <Text style={styles.mapLoadingText}>Detecting location…</Text>
          </View>
        ) : (
          <WebView
            source={{ html: mapHTML(location?.lat ?? LIAN_FALLBACK.lat, location?.lng ?? LIAN_FALLBACK.lng) }}
            style={{ flex: 1 }}
            originWhitelist={['*']}
          />
        )}
      </View>

      {!loading && location && (
        <View style={[styles.infoCard, error ? styles.infoCardWarning : styles.infoCardSuccess]}>
          <Ionicons
            name={error ? 'warning' : 'checkmark-circle'}
            size={18}
            color={error ? COLORS.warning : COLORS.success}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.infoCardTitle, { color: error ? COLORS.warning : COLORS.success }]}>
              {error ? 'Using Default Location' : 'GPS Location Detected'}
            </Text>
            <Text style={styles.infoCardSub}>{location.address}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

// ─── Step 2: Camera ──────────────────────────────────────────────────────────
function CameraStep({
  photos,
  setPhotos,
  location,
}: {
  photos: string[];
  setPhotos: (p: string[]) => void;
  location: { lat: number; lng: number; address: string } | null;
}) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const takePicture = async () => {
    if (photos.length >= 4 || !cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
    if (photo) setPhotos([...photos, photo.uri]);
  };

  if (!permission) return <View style={{ flex: 1, backgroundColor: '#0A0A0A' }} />;

  if (!permission.granted) {
    return (
      <View style={styles.permissionScreen}>
        <Ionicons name="camera-outline" size={40} color={COLORS.textFaint} />
        <Text style={styles.permissionTitle}>Camera access needed</Text>
        <Text style={styles.permissionSub}>FireSight needs your camera to photograph the incident for BFP.</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Access</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const timeStr = clock.toTimeString().slice(0, 8);

  return (
    <View style={{ flex: 1, backgroundColor: '#0A0A0A' }}>
      <View style={{ flex: 1 }}>
        <CameraView ref={cameraRef} style={{ flex: 1 }} facing="back" />

        {/* Corner brackets */}
        <View style={[styles.corner, styles.cornerTL]} />
        <View style={[styles.corner, styles.cornerTR]} />
        <View style={[styles.corner, styles.cornerBL]} />
        <View style={[styles.corner, styles.cornerBR]} />

        {/* Top bar */}
        <View style={styles.camTopBar}>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveBadgeText}>LIVE · BFP VERIFIED</Text>
          </View>
          <View style={styles.clockBadge}>
            <Text style={styles.clockText}>{timeStr}</Text>
          </View>
        </View>

        {/* Geo tag */}
        <View style={styles.geoTagRow}>
          <View style={styles.geoTagBadge}>
            <Ionicons name="location" size={11} color={COLORS.warning} />
            <Text style={styles.geoTagText}>
              {location ? `${location.lat.toFixed(4)}°N ${location.lng.toFixed(4)}°E` : 'Locating…'}
            </Text>
          </View>
        </View>

        {/* Shutter row */}
        <View style={styles.shutterRow}>
          <View style={styles.thumbStrip}>
            {photos.length === 0 ? (
              <View style={styles.thumbEmpty}>
                <Text style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>—</Text>
              </View>
            ) : (
              photos.slice(-3).map((uri, i) => (
                <Image key={i} source={{ uri }} style={styles.thumbImage} />
              ))
            )}
          </View>

          <TouchableOpacity style={styles.shutterButton} onPress={takePicture}>
            <LinearGradient
              colors={photos.length > 0 ? GRADIENTS.fire : ['#E2E8F0', '#E2E8F0']}
              style={styles.shutterInner}
            />
          </TouchableOpacity>

          <View style={styles.photoCountBox}>
            <Text style={styles.photoCountNum}>{photos.length}</Text>
            <Text style={styles.photoCountLabel}>photo{photos.length !== 1 ? 's' : ''}</Text>
          </View>
        </View>
      </View>

      <View style={styles.camCaption}>
        <Ionicons name="shield-checkmark" size={13} color="#457B9D" />
        <Text style={styles.camCaptionText}>Gallery uploads disabled. Photos are auto-timestamped and geotagged.</Text>
      </View>
    </View>
  );
}

// ─── Step 3: Incident Details ───────────────────────────────────────────────
function DetailsStep({ incidentType, setIncidentType, severity, setSeverity, description, setDescription }: any) {
  const [pickerOpen, setPickerOpen] = useState(false);

  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.stepHeading}>Incident Details</Text>

      <View>
        <Text style={styles.label}>Incident Type</Text>
        <TouchableOpacity style={styles.selectInput} onPress={() => setPickerOpen(true)}>
          <Text style={styles.selectText}>{incidentType}</Text>
          <Ionicons name="chevron-down" size={16} color={COLORS.textFaint} />
        </TouchableOpacity>
      </View>

      <View>
        <Text style={styles.label}>Fire Severity</Text>
        <View style={styles.severityRow}>
          {SEVERITY_LEVELS.map(({ label, color }) => {
            const active = severity === label;
            return (
              <TouchableOpacity
                key={label}
                onPress={() => setSeverity(label)}
                style={[
                  styles.severityChip,
                  { backgroundColor: active ? color : `${color}18`, borderColor: active ? 'transparent' : `${color}30` },
                ]}
              >
                <Text style={[styles.severityChipText, { color: active ? '#fff' : color }]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View>
        <Text style={styles.label}>Brief Description</Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={3}
          value={description}
          onChangeText={setDescription}
          placeholder="Describe what you're seeing…"
          placeholderTextColor={COLORS.textFaint}
        />
      </View>

      <View style={styles.warningCard}>
        <Ionicons name="warning" size={14} color={COLORS.warning} />
        <Text style={styles.warningText}>
          Please provide accurate information to help BFP respond effectively. False reports are punishable by law.
        </Text>
      </View>

      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setPickerOpen(false)}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Select Incident Type</Text>
            <FlatList
              data={INCIDENT_TYPES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setIncidentType(item);
                    setPickerOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      incidentType === item && { color: COLORS.fireRedStart, fontFamily: FONTS.inter.semibold },
                    ]}
                  >
                    {item}
                  </Text>
                  {incidentType === item && <Ionicons name="checkmark" size={18} color={COLORS.fireRedStart} />}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

// ─── Step 4: Contact Info ───────────────────────────────────────────────────
function ContactStep({ fullName, setFullName, phone, setPhone, email, setEmail }: any) {
  return (
    <View style={{ gap: 14 }}>
      <View>
        <Text style={styles.stepHeading}>Your Contact Info</Text>
        <Text style={styles.stepSubtext}>BFP may contact you to verify this report.</Text>
      </View>

      <View>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholderTextColor={COLORS.textFaint} />
      </View>
      <View>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor={COLORS.textFaint} />
      </View>
      <View>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={COLORS.textFaint}
        />
      </View>

      <View style={styles.privacyCard}>
        <Text style={styles.privacyText}>
          <Text style={{ fontFamily: FONTS.inter.semibold }}>Privacy Notice: </Text>
          Your contact information is only shared with BFP Lian responders and will not be disclosed publicly.
        </Text>
      </View>
    </View>
  );
}

// ─── Step 5: Review & Submit ────────────────────────────────────────────────
function ReviewStep({ location, incidentType, severity, photoCount, fullName, phone }: any) {
  const rows = [
    { label: 'Location', value: location?.address ?? 'Not detected' },
    { label: 'Incident Type', value: `${incidentType} (${severity})` },
    { label: 'Photos', value: `${photoCount} photo${photoCount !== 1 ? 's' : ''} attached` },
    { label: 'Reporter', value: `${fullName} · ${phone}` },
  ];

  return (
    <View style={{ gap: 12 }}>
      <Text style={styles.stepHeading}>Review Your Report</Text>
      {rows.map((r) => (
        <View key={r.label} style={styles.reviewCard}>
          <Ionicons name="checkmark-circle" size={16} color={COLORS.success} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.reviewLabel}>{r.label}</Text>
            <Text style={styles.reviewValue}>{r.value}</Text>
          </View>
        </View>
      ))}
      <View style={styles.consentCard}>
        <Text style={styles.consentText}>
          By submitting, you confirm that the information provided is accurate and true to the best of your knowledge.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16, fontFamily: FONTS.poppins.bold, color: '#fff' },
  headerSubtitle: { fontSize: 11, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', marginTop: 1 },
  bfpBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bfpBadgeText: { fontSize: 11, fontFamily: FONTS.inter.semibold, color: 'rgba(255,255,255,0.7)' },
  progressTrack: { marginTop: 12, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  body: { padding: 20 },
  stepHeading: { fontSize: 15, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 2 },
  stepSubtext: { fontSize: 13, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 2 },
  mapPreview: { height: 220, borderRadius: 18, overflow: 'hidden', backgroundColor: '#e8f4e8' },
  mapLoading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mapLoadingText: { fontSize: 13, fontFamily: FONTS.inter.medium, color: COLORS.textMuted },
  infoCard: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, borderWidth: 1 },
  infoCardSuccess: { backgroundColor: '#F0FDFA', borderColor: '#B2DFDB' },
  infoCardWarning: { backgroundColor: '#FFF7ED', borderColor: '#FED7AA' },
  infoCardTitle: { fontSize: 13, fontFamily: FONTS.inter.semibold },
  infoCardSub: { fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted, marginTop: 1 },
  label: { fontSize: 12, fontFamily: FONTS.inter.semibold, color: COLORS.textMuted, marginBottom: 6 },
  input: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular },
  selectInput: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  selectText: { fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular },
  severityRow: { flexDirection: 'row', gap: 8 },
  severityChip: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  severityChipText: { fontSize: 12, fontFamily: FONTS.inter.semibold },
  textarea: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular, minHeight: 90, textAlignVertical: 'top' },
  warningCard: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 14, backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA' },
  warningText: { flex: 1, fontSize: 12, fontFamily: FONTS.inter.regular, color: '#92400E' },
  privacyCard: { padding: 14, borderRadius: 16, backgroundColor: '#F0FDFA', borderWidth: 1, borderColor: '#B2DFDB' },
  privacyText: { fontSize: 12, fontFamily: FONTS.inter.regular, color: '#065F46', lineHeight: 17 },
  reviewCard: { flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, backgroundColor: COLORS.card, borderWidth: 1, borderColor: 'rgba(29,53,87,0.08)' },
  reviewLabel: { fontSize: 12, fontFamily: FONTS.inter.semibold, color: COLORS.textMuted },
  reviewValue: { fontSize: 14, fontFamily: FONTS.inter.medium, color: COLORS.navy, marginTop: 2 },
  consentCard: { padding: 14, borderRadius: 16, backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA' },
  consentText: { fontSize: 12, fontFamily: FONTS.inter.regular, color: '#92400E' },
  footer: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(29,53,87,0.08)' },
  backStepButton: { paddingHorizontal: 24, paddingVertical: 16, borderRadius: 16, backgroundColor: COLORS.bg, borderWidth: 1.5, borderColor: 'rgba(29,53,87,0.15)', justifyContent: 'center' },
  backStepText: { fontSize: 14, fontFamily: FONTS.inter.semibold, color: COLORS.navy },
  continueButton: { flex: 1, backgroundColor: COLORS.navy, borderRadius: 16, paddingVertical: 16, alignItems: 'center' },
  continueText: { color: '#fff', fontSize: 15, fontFamily: FONTS.poppins.bold },
  submitButton: { borderRadius: 16, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  // Camera step
  permissionScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, backgroundColor: '#0A0A0A' },
  permissionTitle: { fontSize: 16, fontFamily: FONTS.poppins.semibold, color: '#fff', marginTop: 12 },
  permissionSub: { fontSize: 13, fontFamily: FONTS.inter.regular, color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginTop: 6 },
  permissionButton: { backgroundColor: COLORS.fireRedStart, borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12, marginTop: 20 },
  permissionButtonText: { color: '#fff', fontFamily: FONTS.inter.semibold, fontSize: 14 },
  corner: { position: 'absolute', width: 32, height: 32, borderColor: 'rgba(255,255,255,0.7)' },
  cornerTL: { top: 16, left: 16, borderTopWidth: 2, borderLeftWidth: 2 },
  cornerTR: { top: 16, right: 16, borderTopWidth: 2, borderRightWidth: 2 },
  cornerBL: { bottom: 96, left: 16, borderBottomWidth: 2, borderLeftWidth: 2 },
  cornerBR: { bottom: 96, right: 16, borderBottomWidth: 2, borderRightWidth: 2 },
  camTopBar: { position: 'absolute', top: 12, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)' },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ef4444' },
  liveBadgeText: { color: '#fff', fontSize: 11, fontFamily: FONTS.inter.semibold },
  clockBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)' },
  clockText: { color: '#fff', fontSize: 11, fontFamily: 'monospace' },
  geoTagRow: { position: 'absolute', bottom: 76, left: 0, right: 0, alignItems: 'center' },
  geoTagBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.6)' },
  geoTagText: { color: '#fff', fontSize: 11, fontFamily: FONTS.inter.regular },
  shutterRow: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 24, paddingBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  thumbStrip: { flexDirection: 'row', gap: 8, width: 56 },
  thumbEmpty: { width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  thumbImage: { width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.6)' },
  shutterButton: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 48, height: 48, borderRadius: 24 },
  photoCountBox: { width: 48, alignItems: 'center' },
  photoCountNum: { color: '#fff', fontSize: 20, fontFamily: FONTS.poppins.black },
  photoCountLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontFamily: FONTS.inter.regular },
  camCaption: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: COLORS.bg },
  camCaptionText: { flex: 1, fontSize: 12, fontFamily: FONTS.inter.regular, color: COLORS.textMuted },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: COLORS.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30, maxHeight: 420 },
  modalHandle: { width: 36, height: 4, borderRadius: 2, backgroundColor: COLORS.border, alignSelf: 'center', marginBottom: 12 },
  modalTitle: { fontSize: 15, fontFamily: FONTS.poppins.semibold, color: COLORS.navy, marginBottom: 8 },
  modalOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F1F3F6' },
  modalOptionText: { fontSize: 14, color: COLORS.navy, fontFamily: FONTS.inter.regular },
});