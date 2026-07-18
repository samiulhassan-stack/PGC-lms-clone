import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Switch, Alert,
} from 'react-native';

const AdminSettingsScreen = () => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [emailAlerts,     setEmailAlerts]     = useState(true);
  const [smsAlerts,       setSmsAlerts]       = useState(false);
  const [autoBackup,      setAutoBackup]      = useState(true);
  const [registrationOpen,setRegistrationOpen]= useState(true);
  const [feePortalOpen,   setFeePortalOpen]   = useState(true);

  const admin = {
    name: 'Admin User',
    email: 'admin@pgc.edu.pk',
    role: 'System Administrator',
    lastLogin: 'Today, 09:15 AM',
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );

  const ToggleRow = ({
    icon, label, subtitle, value, onValueChange, danger = false,
  }: {
    icon: string; label: string; subtitle?: string;
    value: boolean; onValueChange: (v: boolean) => void; danger?: boolean;
  }) => (
    <View style={styles.row}>
      <View style={[styles.rowIcon, { backgroundColor: danger ? '#FEECEC' : '#F0F4FF' }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, danger && { color: '#F44336' }]}>{label}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#DDD', true: danger ? '#F4433680' : '#7B1FA280' }}
        thumbColor={value ? (danger ? '#F44336' : '#7B1FA2') : '#AAA'}
      />
    </View>
  );

  const ActionRow = ({ icon, label, subtitle, onPress, danger = false }: {
    icon: string; label: string; subtitle?: string;
    onPress: () => void; danger?: boolean;
  }) => (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.rowIcon, { backgroundColor: danger ? '#FEECEC' : '#F0F4FF' }]}>
        <Text style={styles.rowIconText}>{icon}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, danger && { color: '#F44336' }]}>{label}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Admin Settings</Text>
        <Text style={styles.subtitle}>System configuration</Text>
      </View>

      {/* Admin Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>AD</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{admin.name}</Text>
          <Text style={styles.profileEmail}>{admin.email}</Text>
          <Text style={styles.profileRole}>{admin.role}</Text>
          <Text style={styles.profileLastLogin}>Last login: {admin.lastLogin}</Text>
        </View>
      </View>

      {/* System Controls */}
      <Section title="SYSTEM CONTROLS">
        <ToggleRow
          icon="🔧" label="Maintenance Mode"
          subtitle="Disable student & teacher access"
          value={maintenanceMode} onValueChange={v => {
            setMaintenanceMode(v);
            if (v) Alert.alert('⚠️ Maintenance Mode', 'All portals will be inaccessible to users.');
          }}
          danger
        />
        <ToggleRow
          icon="📝" label="Student Registration"
          subtitle="Allow new student enrollments"
          value={registrationOpen} onValueChange={setRegistrationOpen}
        />
        <ToggleRow
          icon="💳" label="Fee Payment Portal"
          subtitle="Online fee submission"
          value={feePortalOpen} onValueChange={setFeePortalOpen}
        />
      </Section>

      {/* Notifications */}
      <Section title="NOTIFICATIONS">
        <ToggleRow icon="📧" label="Email Alerts" subtitle="System event notifications" value={emailAlerts} onValueChange={setEmailAlerts} />
        <ToggleRow icon="📱" label="SMS Alerts"   subtitle="Critical alerts via SMS"     value={smsAlerts}   onValueChange={setSmsAlerts} />
      </Section>

      {/* Data & Backup */}
      <Section title="DATA & BACKUP">
        <ToggleRow icon="☁️" label="Auto Backup"   subtitle="Daily database backup"  value={autoBackup} onValueChange={setAutoBackup} />
        <ActionRow icon="💾" label="Manual Backup"  subtitle="Backup now"             onPress={() => Alert.alert('Backup', 'Creating backup… This may take a few minutes.')} />
        <ActionRow icon="📥" label="Restore Data"   subtitle="Restore from backup"    onPress={() => Alert.alert('Restore', 'Select a backup file to restore.')} />
        <ActionRow icon="🗑️" label="Clear Cache"    subtitle="Free up server storage" onPress={() => Alert.alert('Clear Cache', 'Server cache cleared!')} />
      </Section>

      {/* Academic Configuration */}
      <Section title="ACADEMIC CONFIGURATION">
        <ActionRow icon="📅" label="Semester Management"    subtitle="Set active semester"         onPress={() => Alert.alert('Semesters', 'Semester management coming soon')} />
        <ActionRow icon="🏫" label="Department Management"  subtitle="Add or edit departments"     onPress={() => Alert.alert('Departments', 'Department management coming soon')} />
        <ActionRow icon="📋" label="Exam Scheduling"        subtitle="Set examination dates"       onPress={() => Alert.alert('Exams', 'Exam scheduling coming soon')} />
        <ActionRow icon="🎓" label="Grading Scale"          subtitle="Configure GPA scale"        onPress={() => Alert.alert('Grading', 'Grading scale configuration coming soon')} />
      </Section>

      {/* Security */}
      <Section title="SECURITY">
        <ActionRow icon="🔑" label="Change Password"          onPress={() => Alert.alert('Change Password')} />
        <ActionRow icon="🛡️" label="Two-Factor Authentication" subtitle="Currently disabled" onPress={() => Alert.alert('2FA', '2FA setup coming soon')} />
        <ActionRow icon="📋" label="Activity Logs"            subtitle="View system audit trail" onPress={() => Alert.alert('Logs', 'Activity logs coming soon')} />
        <ActionRow icon="👥" label="Manage Admin Users"       subtitle="Add or remove admins"    onPress={() => Alert.alert('Admins', 'Admin user management coming soon')} />
      </Section>

      {/* Support & About */}
      <Section title="SUPPORT & ABOUT">
        <ActionRow icon="❓" label="Help Center"        onPress={() => Alert.alert('Help')} />
        <ActionRow icon="🔄" label="Check for Updates"  subtitle="Version 1.0.0"         onPress={() => Alert.alert('Updates', 'You are on the latest version!')} />
        <ActionRow icon="📊" label="System Status"      subtitle="All systems operational" onPress={() => Alert.alert('Status', '✅ All systems operational')} />
        <ActionRow icon="ℹ️" label="About"              subtitle="Punjab College LMS v1.0" onPress={() => Alert.alert('About', 'Punjab College LMS\nVersion 1.0.0\n© 2026')} />
      </Section>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => Alert.alert('Logout', 'Are you sure?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Logout', style: 'destructive', onPress: () => {} },
        ])}
        activeOpacity={0.85}
      >
        <Text style={styles.logoutIcon}>🚪</Text>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default AdminSettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { marginTop: 40, marginBottom: 16, paddingHorizontal: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#7B1FA2', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },

  profileCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#7B1FA2',
    marginHorizontal: 20, borderRadius: 18, padding: 18, marginBottom: 20,
    elevation: 4, shadowColor: '#7B1FA2', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  profileAvatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  profileAvatarText: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: 'bold', color: '#FFF', marginBottom: 2 },
  profileEmail: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
  profileRole: { fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 1 },
  profileLastLogin: { fontSize: 10, color: 'rgba(255,255,255,0.5)' },

  section: { marginBottom: 20, paddingHorizontal: 20 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#999', letterSpacing: 1, marginBottom: 8, paddingLeft: 4 },
  sectionCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },

  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F8F8F8' },
  rowIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  rowIconText: { fontSize: 18 },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: 15, color: '#333', fontWeight: '500' },
  rowSubtitle: { fontSize: 12, color: '#999', marginTop: 1 },
  chevron: { fontSize: 24, color: '#BDBDBD' },

  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 20, backgroundColor: '#FFF', borderRadius: 16,
    paddingVertical: 16, borderWidth: 2, borderColor: '#F44336', gap: 8,
  },
  logoutIcon: { fontSize: 22 },
  logoutText: { fontSize: 16, fontWeight: '700', color: '#F44336' },
});