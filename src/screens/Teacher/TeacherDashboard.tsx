import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';

const TeacherDashboard = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);

  const teacher = {
    name: 'Dr. Ali Ahmad',
    employeeId: 'PGC-T-001',
    department: 'Computer Science',
    qualification: 'PhD Computer Science',
    experience: 12,
    email: 'ali.ahmad@pgc.edu.pk',
    phone: '+92 300 1111111',
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const stats = [
    { icon: '📚', label: 'My Courses',      value: '4',   color: '#0A4FA3' },
    { icon: '👨‍🎓', label: 'Total Students',  value: '120', color: '#4CAF50' },
    { icon: '📝', label: 'Assignments',      value: '08',  color: '#FF9800' },
    { icon: '📅', label: 'Today Classes',    value: '03',  color: '#9C27B0' },
  ];

  const quickActions = [
    { icon: '📋', label: 'Mark Attendance', screen: 'TeacherAttendance',    color: '#E8F5E8' },
    { icon: '📝', label: 'Assignments',     screen: 'TeacherAssignments',   color: '#FFF3E0' },
    { icon: '📊', label: 'Post Results',    screen: 'TeacherResults',       color: '#E3F2FD' },
    { icon: '👨‍🎓', label: 'My Students',   screen: 'TeacherStudents',       color: '#F3E5F5' },
    { icon: '📚', label: 'My Courses',      screen: 'TeacherCourses',       color: '#E8F1FF' },
    { icon: '📢', label: 'Announcements',   screen: 'TeacherAnnouncements', color: '#FCE4EC' },
  ];

  const todayClasses = [
    { time: '09:00 AM', subject: 'React Native Development', room: 'CS-Lab-1', class: 'BSCS-6A', type: 'Lecture' },
    { time: '11:00 AM', subject: 'React Native Development', room: 'CS-Lab-2', class: 'BSCS-6A', type: 'Lab' },
    { time: '02:00 PM', subject: 'Software Engineering',     room: 'Room-201', class: 'BSCS-6B', type: 'Lecture' },
  ];

  const recentActivity = [
    { icon: '✅', text: 'Attendance marked for React Native — BSCS-6A', time: '2 hrs ago' },
    { icon: '📝', text: 'Assignment "UI Design" posted',                 time: 'Yesterday' },
    { icon: '📊', text: 'Mid-term results uploaded for DB Systems',      time: '2 days ago' },
  ];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>Good Morning 👋</Text>
          <Text style={styles.teacherName}>{teacher.name}</Text>
          <Text style={styles.teacherInfo}>{teacher.department}</Text>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('TeacherProfile')}
        >
          <Text style={styles.avatarText}>DA</Text>
          <View style={styles.onlineDot} />
        </TouchableOpacity>
      </View>

      {/* ── Info Banner ── */}
      <View style={styles.infoBanner}>
        <View style={styles.bannerItem}>
          <Text style={styles.bannerIcon}>🏫</Text>
          <Text style={styles.bannerText}>{teacher.employeeId}</Text>
        </View>
        <View style={styles.bannerDivider} />
        <View style={styles.bannerItem}>
          <Text style={styles.bannerIcon}>🎓</Text>
          <Text style={styles.bannerText}>{teacher.qualification}</Text>
        </View>
        <View style={styles.bannerDivider} />
        <View style={styles.bannerItem}>
          <Text style={styles.bannerIcon}>⭐</Text>
          <Text style={styles.bannerText}>{teacher.experience} Yrs Exp</Text>
        </View>
      </View>

      {/* ── Stats ── */}
      <View style={styles.statsGrid}>
        {stats.map((stat, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: stat.color }]}>
            <Text style={styles.statIcon}>{stat.icon}</Text>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* ── Quick Actions ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>
      <View style={styles.quickGrid}>
        {quickActions.map((action, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.quickCard, { backgroundColor: action.color }]}
            onPress={() => navigation.navigate(action.screen)}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>{action.icon}</Text>
            <Text style={styles.quickLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Today's Classes ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Classes</Text>
        <TouchableOpacity onPress={() => navigation.navigate('TeacherTimetable')}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {todayClasses.map((cls, i) => (
        <View key={i} style={styles.classCard}>
          <View style={styles.timeBox}>
            <Text style={styles.classTime}>{cls.time}</Text>
            <View style={[
              styles.typeBadge,
              { backgroundColor: cls.type === 'Lab' ? '#E8F5E8' : '#E8F1FF' }
            ]}>
              <Text style={[
                styles.typeText,
                { color: cls.type === 'Lab' ? '#4CAF50' : '#0A4FA3' }
              ]}>
                {cls.type}
              </Text>
            </View>
          </View>
          <View style={styles.classInfo}>
            <Text style={styles.subjectName}>{cls.subject}</Text>
            <Text style={styles.classDetail}>🏫 {cls.room}  •  👥 {cls.class}</Text>
          </View>
          <TouchableOpacity
            style={styles.markBtn}
            onPress={() => navigation.navigate('TeacherAttendance')}
          >
            <Text style={styles.markBtnText}>Mark</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* ── Recent Activity ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
      </View>
      <View style={styles.activityCard}>
        {recentActivity.map((item, i) => (
          <View key={i} style={[styles.activityItem, i < recentActivity.length - 1 && styles.activityBorder]}>
            <Text style={styles.activityIcon}>{item.icon}</Text>
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>{item.text}</Text>
              <Text style={styles.activityTime}>{item.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default TeacherDashboard;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },

  /* Header */
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: 40, marginBottom: 20,
  },
  headerLeft: { flex: 1 },
  greeting: { fontSize: 16, color: '#666', marginBottom: 4 },
  teacherName: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 2 },
  teacherInfo: { fontSize: 14, color: '#999' },
  avatar: {
    width: 52, height: 52, borderRadius: 26,
    backgroundColor: '#0A4FA3', alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: '#E8F1FF',
  },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  onlineDot: {
    position: 'absolute', bottom: 2, right: 2,
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: '#4CAF50', borderWidth: 2, borderColor: '#FFF',
  },

  /* Banner */
  infoBanner: {
    flexDirection: 'row', backgroundColor: '#FFF',
    borderRadius: 16, padding: 16, marginBottom: 20,
    elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3,
  },
  bannerItem: { flex: 1, alignItems: 'center' },
  bannerIcon: { fontSize: 20, marginBottom: 4 },
  bannerText: { fontSize: 11, color: '#555', fontWeight: '500', textAlign: 'center' },
  bannerDivider: { width: 1, backgroundColor: '#EEE', marginHorizontal: 8 },

  /* Stats */
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  statCard: {
    width: '47%', backgroundColor: '#FFF', borderRadius: 16,
    padding: 20, marginBottom: 16, alignItems: 'center',
    elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3,
    borderTopWidth: 4,
  },
  statIcon: { fontSize: 28, marginBottom: 10 },
  statValue: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#666', textAlign: 'center' },

  /* Section header */
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: 8, marginBottom: 16,
  },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#222' },
  seeAll: { fontSize: 14, color: '#0A4FA3', fontWeight: '600' },

  /* Quick actions */
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  quickCard: {
    width: '30%', borderRadius: 16, padding: 16,
    alignItems: 'center', marginBottom: 16,
    elevation: 1, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2,
  },
  quickIcon: { fontSize: 28, marginBottom: 8 },
  quickLabel: { fontSize: 12, color: '#333', fontWeight: '500', textAlign: 'center' },

  /* Today's Classes */
  classCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', borderRadius: 16, padding: 16,
    marginBottom: 12, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 3,
    borderLeftWidth: 4, borderLeftColor: '#0A4FA3',
  },
  timeBox: { marginRight: 14, alignItems: 'center', minWidth: 70 },
  classTime: { fontSize: 13, fontWeight: '700', color: '#0A4FA3', marginBottom: 6 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  typeText: { fontSize: 11, fontWeight: '600' },
  classInfo: { flex: 1 },
  subjectName: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 4 },
  classDetail: { fontSize: 12, color: '#888' },
  markBtn: {
    backgroundColor: '#0A4FA3', paddingHorizontal: 14,
    paddingVertical: 8, borderRadius: 10,
  },
  markBtnText: { fontSize: 12, color: '#FFF', fontWeight: '700' },

  /* Activity */
  activityCard: {
    backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden',
    elevation: 2, shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 3,
    marginBottom: 16,
  },
  activityItem: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  activityBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  activityIcon: { fontSize: 24, marginRight: 14 },
  activityContent: { flex: 1 },
  activityText: { fontSize: 14, color: '#333', marginBottom: 2 },
  activityTime: { fontSize: 12, color: '#999' },
});