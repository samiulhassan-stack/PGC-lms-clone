import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const TeacherProfileScreen = ({ navigation }: any) => {
  const teacher = {
    name: 'Dr. Ali Ahmad',
    employeeId: 'PGC-T-001',
    department: 'Computer Science',
    qualification: 'PhD Computer Science',
    specialization: 'Mobile & Web Development',
    experience: 12,
    email: 'ali.ahmad@pgc.edu.pk',
    phone: '+92 300 1111111',
    address: 'Lahore, Punjab, Pakistan',
    joinDate: 'August 2014',
    subjects: ['React Native', 'Mobile App Dev', 'Software Engineering', 'Web Technologies'],
    officeHours: 'Mon, Wed, Fri  11:00 AM – 01:00 PM',
    officeRoom: 'CS Block, Room 305',
    publications: 8,
    students: 120,
    courses: 4,
    rating: 4.8,
  };

  const Section = ({ title, children }: any) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const InfoRow = ({ icon, label, value }: any) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DA</Text>
          </View>
          <View style={styles.badgeWrap}>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {teacher.rating}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.teacherName}>{teacher.name}</Text>
        <Text style={styles.teacherRole}>TEACHER  •  {teacher.department}</Text>
        <Text style={styles.teacherEmail}>{teacher.email}</Text>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          {[
            { label: 'Students', value: teacher.students, icon: '👨‍🎓', color: '#0A4FA3' },
            { label: 'Courses',  value: teacher.courses,  icon: '📚',   color: '#4CAF50' },
            { label: 'Exp. Yrs', value: teacher.experience, icon: '⭐', color: '#9C27B0' },
            { label: 'Papers',   value: teacher.publications, icon: '📄', color: '#FF9800' },
          ].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statItemIcon}>{s.icon}</Text>
              <Text style={[styles.statItemValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statItemLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Professional Info */}
      <Section title="Professional Information">
        <InfoRow icon="🏫" label="Employee ID"     value={teacher.employeeId} />
        <InfoRow icon="🎓" label="Qualification"   value={teacher.qualification} />
        <InfoRow icon="💡" label="Specialization"  value={teacher.specialization} />
        <InfoRow icon="📅" label="Joined"          value={teacher.joinDate} />
        <InfoRow icon="⭐" label="Experience"      value={`${teacher.experience} Years`} />
      </Section>

      {/* Subjects */}
      <Section title="Subjects Taught">
        <View style={styles.subjectsWrap}>
          {teacher.subjects.map((subj, i) => (
            <View key={i} style={styles.subjectTag}>
              <Text style={styles.subjectTagText}>{subj}</Text>
            </View>
          ))}
        </View>
      </Section>

      {/* Contact & Office */}
      <Section title="Contact & Office">
        <InfoRow icon="📱" label="Phone"        value={teacher.phone} />
        <InfoRow icon="📍" label="Address"      value={teacher.address} />
        <InfoRow icon="🏫" label="Office Room"  value={teacher.officeRoom} />
        <InfoRow icon="🕐" label="Office Hours" value={teacher.officeHours} />
      </Section>

      {/* Actions */}
      <Section title="Account">
        {[
          { icon: '✏️', label: 'Edit Profile' },
          { icon: '🔒', label: 'Change Password' },
          { icon: '🔔', label: 'Notifications' },
          { icon: '⚙️', label: 'Settings', screen: 'TeacherSettings' },
        ].map((action, i) => (
          <TouchableOpacity
            key={i}
            style={styles.actionRow}
            onPress={() =>
              action.screen
                ? navigation.navigate(action.screen)
                : Alert.alert(action.label, `${action.label} coming soon!`)
            }
            activeOpacity={0.8}
          >
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={styles.actionLabel}>{action.label}</Text>
            <Text style={styles.actionArrow}>›</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() =>
            Alert.alert('Logout', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Logout', style: 'destructive', onPress: () => {} },
            ])
          }
          activeOpacity={0.8}
        >
          <Text style={styles.logoutText}>🚪  Logout</Text>
        </TouchableOpacity>
      </Section>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default TeacherProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },

  header: {
    alignItems: 'center', paddingVertical: 40, backgroundColor: '#FFF',
    marginBottom: 20,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28,
    elevation: 4, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  avatarWrap: { position: 'relative', marginBottom: 16 },
  avatar: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: '#0A4FA3',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 4, borderColor: '#E8F1FF',
  },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#FFF' },
  badgeWrap: { position: 'absolute', bottom: 0, right: -4 },
  ratingBadge: { backgroundColor: '#FFF3E0', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, borderWidth: 1, borderColor: '#FF9800' },
  ratingText: { fontSize: 12, color: '#FF9800', fontWeight: '700' },

  teacherName: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  teacherRole: { fontSize: 12, color: '#0A4FA3', fontWeight: '700', letterSpacing: 1, marginBottom: 4 },
  teacherEmail: { fontSize: 14, color: '#888', marginBottom: 20 },

  quickStats: {
    flexDirection: 'row', width: '90%',
    justifyContent: 'space-around', backgroundColor: '#F5F7FB',
    borderRadius: 16, paddingVertical: 16,
  },
  statItem: { alignItems: 'center' },
  statItemIcon: { fontSize: 22, marginBottom: 4 },
  statItemValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 2 },
  statItemLabel: { fontSize: 11, color: '#888' },

  section: {
    backgroundColor: '#FFF', marginHorizontal: 20, marginBottom: 16,
    borderRadius: 16, overflow: 'hidden',
    elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 16, fontWeight: 'bold', color: '#333',
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
  },

  infoRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
  },
  infoIcon: { fontSize: 22, marginRight: 14, width: 28, textAlign: 'center' },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 12, color: '#999', marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600', color: '#333' },

  subjectsWrap: { flexDirection: 'row', flexWrap: 'wrap', padding: 16, gap: 8 },
  subjectTag: {
    backgroundColor: '#E8F1FF', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
  },
  subjectTagText: { fontSize: 13, color: '#0A4FA3', fontWeight: '600' },

  actionRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#F5F5F5',
  },
  actionIcon: { fontSize: 22, marginRight: 14, width: 28, textAlign: 'center' },
  actionLabel: { flex: 1, fontSize: 16, color: '#333', fontWeight: '500' },
  actionArrow: { fontSize: 24, color: '#BDBDBD' },
  logoutBtn: {
    backgroundColor: '#FFF0F0', marginHorizontal: 20, marginVertical: 16,
    borderRadius: 12, paddingVertical: 14, alignItems: 'center',
    borderWidth: 1, borderColor: '#F44336',
  },
  logoutText: { fontSize: 16, color: '#F44336', fontWeight: '700' },
});