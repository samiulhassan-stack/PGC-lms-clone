import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const STUDENT = {
  name: 'Hassan Ali',
  initials: 'HA',
  email: 'hassan.ali@pgc.edu.pk',
  rollNumber: 'PGC-CS-2023-001',
  semester: 6,
  batch: '2021-2025',
  department: 'Computer Science',
  program: 'BS Computer Science',
  cgpa: 3.78,
  attendance: 92,
  phone: '+92 300 1234567',
  address: 'Lahore, Punjab, Pakistan',
  parentName: 'Ali Khan',
  parentContact: '+92 300 7654321',
  enrolledCourses: 6,
  completedCourses: 24,
};

const ProfileScreen = ({ navigation }: any) => {

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const InfoRow = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
    <View style={styles.infoRow}>
      <View style={styles.infoIconWrap}><Text style={styles.infoIcon}>{icon}</Text></View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  const ActionRow = ({ icon, label, onPress, danger = false }: {
    icon: string; label: string; onPress: () => void; danger?: boolean;
  }) => (
    <TouchableOpacity style={styles.actionRow} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.actionIconWrap, { backgroundColor: danger ? '#FEECEC' : '#F0F4FF' }]}>
        <Text style={styles.actionIcon}>{icon}</Text>
      </View>
      <Text style={[styles.actionLabel, danger && { color: '#F44336' }]}>{label}</Text>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ── Profile Header ── */}
      <View style={styles.headerBg}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{STUDENT.initials}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => Alert.alert('Edit Photo')}>
            <Text style={styles.editBtnText}>✏️</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.studentName}>{STUDENT.name}</Text>
        <Text style={styles.studentRole}>STUDENT  •  {STUDENT.department}</Text>
        <Text style={styles.studentEmail}>{STUDENT.email}</Text>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          {[
            { icon: '⭐', val: STUDENT.cgpa.toString(),        lbl: 'CGPA' },
            { icon: '📅', val: `${STUDENT.attendance}%`,       lbl: 'Attendance' },
            { icon: '📚', val: STUDENT.enrolledCourses.toString(), lbl: 'Courses' },
            { icon: '✅', val: STUDENT.completedCourses.toString(), lbl: 'Completed' },
          ].map((s, i) => (
            <View key={i} style={styles.quickStat}>
              <Text style={styles.quickStatIcon}>{s.icon}</Text>
              <Text style={styles.quickStatVal}>{s.val}</Text>
              <Text style={styles.quickStatLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ── Academic Info ── */}
      <Section title="Academic Information">
        <InfoRow icon="🎓" label="Roll Number"  value={STUDENT.rollNumber} />
        <InfoRow icon="📚" label="Program"       value={STUDENT.program} />
        <InfoRow icon="🏫" label="Department"    value={STUDENT.department} />
        <InfoRow icon="📅" label="Batch"         value={STUDENT.batch} />
        <InfoRow icon="🔢" label="Semester"      value={`Semester ${STUDENT.semester}`} />
      </Section>

      {/* ── Personal Info ── */}
      <Section title="Personal Information">
        <InfoRow icon="📱" label="Phone"          value={STUDENT.phone} />
        <InfoRow icon="📍" label="Address"        value={STUDENT.address} />
        <InfoRow icon="👨" label="Parent / Guardian" value={STUDENT.parentName} />
        <InfoRow icon="☎️" label="Parent Contact"  value={STUDENT.parentContact} />
      </Section>

      {/* ── Quick Links ── */}
      <Section title="Quick Links">
        <ActionRow icon="📊" label="View Results"     onPress={() => navigation.navigate('Results')} />
        <ActionRow icon="📅" label="Attendance"       onPress={() => navigation.navigate('Attendance')} />
        <ActionRow icon="💳" label="Fee Management"   onPress={() => navigation.navigate('Fee')} />
        <ActionRow icon="📚" label="Library"          onPress={() => navigation.navigate('Library')} />
        <ActionRow icon="⚙️" label="Settings"         onPress={() => navigation.navigate('Settings')} />
      </Section>

      {/* ── Account ── */}
      <Section title="Account">
        <ActionRow icon="✏️" label="Edit Profile"    onPress={() => Alert.alert('Edit Profile')} />
        <ActionRow icon="🔒" label="Change Password" onPress={() => Alert.alert('Change Password')} />
        <ActionRow icon="🚪" label="Logout"          onPress={() =>
          Alert.alert('Logout', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: () => Alert.alert('Logged out') },
          ])
        } danger />
      </Section>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },

  headerBg: {
    backgroundColor: '#0A4FA3', alignItems: 'center',
    paddingTop: 50, paddingBottom: 30,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
    marginBottom: 20, elevation: 4,
    shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  avatarWrap: { position: 'relative', marginBottom: 14 },
  avatar: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 4, borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarText: { fontSize: 34, fontWeight: 'bold', color: '#FFF' },
  editBtn: {
    position: 'absolute', bottom: 0, right: -4,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#FF6B35', alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FFF',
  },
  editBtnText: { fontSize: 14 },
  studentName: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  studentRole: { fontSize: 12, color: 'rgba(255,255,255,0.8)', letterSpacing: 1, fontWeight: '600', marginBottom: 4 },
  studentEmail: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 },
  quickStats: {
    flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16, paddingVertical: 16, paddingHorizontal: 12,
    width: '90%', justifyContent: 'space-around',
  },
  quickStat: { alignItems: 'center' },
  quickStatIcon: { fontSize: 20, marginBottom: 4 },
  quickStatVal: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 2 },
  quickStatLbl: { fontSize: 10, color: 'rgba(255,255,255,0.75)' },

  section: {
    backgroundColor: '#FFF', marginHorizontal: 20, marginBottom: 16,
    borderRadius: 18, overflow: 'hidden', elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 13, fontWeight: '700', color: '#999', letterSpacing: 0.8,
    paddingHorizontal: 18, paddingTop: 18, paddingBottom: 10,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
    textTransform: 'uppercase',
  },

  infoRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F8F8F8',
  },
  infoIconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F0F4FF', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  infoIcon: { fontSize: 18 },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 11, color: '#999', marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600', color: '#333' },

  actionRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F8F8F8',
  },
  actionIconWrap: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  actionIcon: { fontSize: 18 },
  actionLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#333' },
  chevron: { fontSize: 22, color: '#BDBDBD' },
});