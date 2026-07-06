import { Tabs, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, GRADIENTS, FONTS } from '../../constants/theme';

function ReportTabButton({ onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.reportWrap} activeOpacity={0.85}>
      <LinearGradient colors={GRADIENTS.fire} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.reportCircle}>
        <Ionicons name="flame" size={24} color="#fff" />
      </LinearGradient>
      <Text style={styles.reportLabel}>Report</Text>
    </TouchableOpacity>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.fireRedStart,
        tabBarInactiveTintColor: COLORS.textFaint,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: { fontFamily: FONTS.inter.medium, fontSize: 10 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color, size }) => <Ionicons name="location" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="report-tab"
        options={{
          title: 'Report',
          tabBarIcon: () => null,
          tabBarLabel: () => null,
          tabBarButton: (props) => <ReportTabButton {...props} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push('../report');
          },
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color, size }) => <Ionicons name="notifications" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 78,
    paddingTop: 6,
    borderTopColor: 'rgba(29,53,87,0.1)',
  },
  reportWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -26,
  },
  reportCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
  },
  reportLabel: {
    fontSize: 10,
    fontFamily: FONTS.inter.semibold,
    color: COLORS.fireRedStart,
    marginTop: 4,
  },
});