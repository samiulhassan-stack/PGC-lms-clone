import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';

const SettingsScreen = ({ navigation }: any) => {
  const [notifications, setNotifications]     = useState(true);
  const [emailNotifs,   setEmailNotifs]         = useState(true);
  const [pushNotifs,    setPushNotifs]           = useState(true);
  const [darkMode,      setDarkMode]             = useState(false);
  const [autoSync,      setAutoSync]             = useState(true);
  const [biometric,     setBiometric]            = useState(false);

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );

  const RowItem = ({
    icon, label, subtitle, onPress, showArrow = true, right,
  }: {
    icon: string; label: string; subtitle?: string;
    onPress?: () => void; showArrow?: boolean; right?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={styles.rowItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.75 : 1}
      disabled={!onPress}
    >
      <View style={styles.rowIcon}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowLabel}>{label}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      {right ?? (showArrow && onPress && <Text style={styles.chevron}>›</Text>)}
    </TouchableOpacity>
  );

  const ToggleRow = ({ icon, label, subtitle, value, onValueChange }: {
    icon: string; label: string; subtitle?: string;
    value: boolean; onValueChange: (v: boolean) => void;
  }) => (
    <RowItem
      icon={icon} label={label} subtitle={subtitle}
      showArrow={false}
      right={
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: '#DDD', true: '#0A4FA380' }}
          thumbColor={value ? '#0A4FA3' : '#AAA'}
        />
      }
    />
  );

  const handleLogout = () =>
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => Alert.alert('Logged out') },
    ]);

  const handleClearCache = () =>
    Alert.alert('Clear Cache', 'Clear all cached data?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', onPress: () => Alert.alert('✅', 'Cache cleared!') },
    ]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your preferences</Text>
      </View>

      {/* Profile Card */}
      <TouchableOpacity style={styles.profileCard} activeOpacity={0.85}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>HA</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Hassan Ali</Text>
          <Text style={styles.profileEmail}>hassan.ali@pgc.edu.pk</Text>
          <Text style={styles.profileRole}>Student  •  BSCS Semester 6</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>

      <Section title="ACCOUNT">
        <RowItem icon="✏️" label="Edit Profile"       onPress={() => Alert.alert('Edit Profile')} />
        <RowItem icon="🔒" label="Change Password"    onPress={() => Alert.alert('Change Password')} />
        <RowItem icon="🛡️" label="Privacy & Security" onPress={() => Alert.alert('Privacy')} />
      </Section>

      <Section title="NOTIFICATIONS">
        <ToggleRow icon="🔔" label="All Notifications"  subtitle="Master notification toggle"  value={notifications} onValueChange={setNotifications} />
        <ToggleRow icon="📧" label="Email Alerts"        subtitle="Receive email updates"        value={emailNotifs}   onValueChange={setEmailNotifs} />
        <ToggleRow icon="📱" label="Push Notifications"  subtitle="In-app push alerts"           value={pushNotifs}    onValueChange={setPushNotifs} />
      </Section>

      <Section title="APPEARANCE & BEHAVIOUR">
        <ToggleRow icon="🌙" label="Dark Mode"   subtitle="Switch to dark theme"     value={darkMode}  onValueChange={setDarkMode} />
        <ToggleRow icon="🔄" label="Auto Sync"   subtitle="Sync data automatically"  value={autoSync}  onValueChange={setAutoSync} />
        <ToggleRow icon="👆" label="Biometric Login" subtitle="Fingerprint / Face ID"  value={biometric} onValueChange={setBiometric} />
        <RowItem icon="🌐" label="Language" subtitle="English" onPress={() => Alert.alert('Language', 'Urdu / English support coming soon')} />
      </Section>

      <Section title="ACADEMIC">
        <RowItem icon="📅" label="Academic Calendar"    onPress={() => Alert.alert('Calendar')} />
        <RowItem icon="📄" label="Download Documents"   subtitle="Transcripts, certificates" onPress={() => Alert.alert('Documents')} />
        <RowItem icon="💳" label="Fee Management"       onPress={() => navigation?.navigate('Fee')} />
        <RowItem icon="📚" label="Library"              onPress={() => navigation?.navigate('Library')} />
      </Section>

      <Section title="DATA & STORAGE">
        <RowItem icon="🗑️" label="Clear Cache"   subtitle="Free up storage"       onPress={handleClearCache} />
        <RowItem icon="💾" label="Storage Usage" subtitle="App uses ~45 MB"        onPress={() => Alert.alert('Storage', 'App data: 45.2 MB\nCache: 12.8 MB')} />
        <RowItem icon="☁️" label="Backup Data"   subtitle="Cloud backup options"   onPress={() => Alert.alert('Backup')} />
      </Section>

      <Section title="SUPPORT & ABOUT">
        <RowItem icon="❓" label="Help & Support"    onPress={() => Alert.alert('Help')} />
        <RowItem icon="⭐" label="Rate the App"       onPress={() => Alert.alert('Rate', 'Thank you for your support!')} />
        <RowItem icon="📋" label="Terms & Conditions" onPress={() => Alert.alert('Terms')} />
        <RowItem icon="🔐" label="Privacy Policy"     onPress={() => Alert.alert('Privacy Policy')} />
        <RowItem icon="ℹ️" label="About"              subtitle="Version 1.0.0" onPress={() => Alert.alert('About', 'Punjab College LMS\nVersion 1.0.0\n© 2026 Punjab College')} />
      </Section>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
        <Text style={styles.logoutIcon}>🚪</Text>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { marginTop: 40, marginBottom: 16, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0A4FA3', marginHorizontal: 20, borderRadius: 18, padding: 18, marginBottom: 20, elevation: 4, shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  profileAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  profileAvatarText: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: 'bold', color: '#FFF', marginBottom: 2 },
  profileEmail: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
  profileRole: { fontSize: 11, color: 'rgba(255,255,255,0.65)' },

  section: { marginBottom: 20, paddingHorizontal: 20 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#999', letterSpacing: 1, marginBottom: 8, paddingLeft: 4 },
  sectionCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },

  rowItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  rowIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F0F4FF', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  rowIconText: { fontSize: 18 },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: 15, color: '#333', fontWeight: '500' },
  rowSubtitle: { fontSize: 12, color: '#999', marginTop: 1 },
  chevron: { fontSize: 24, color: '#BDBDBD' },

  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 20, backgroundColor: '#FFF', borderRadius: 16, paddingVertical: 16, borderWidth: 2, borderColor: '#F44336', gap: 8 },
  logoutIcon: { fontSize: 22 },
  logoutText: { fontSize: 16, fontWeight: '700', color: '#F44336' },
});