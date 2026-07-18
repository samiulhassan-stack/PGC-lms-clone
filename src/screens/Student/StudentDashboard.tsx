import React, { useState } from 'react';
import {
  ScrollView, View, Text, StyleSheet,
  TouchableOpacity, RefreshControl,
} from 'react-native';

const STUDENT = {
  name: 'Hassan Ali',
  rollNumber: 'PGC-CS-2023-001',
  semester: 6,
  batch: '2021-2025',
  department: 'Computer Science',
  cgpa: 3.78,
  attendance: 92,
};

const StudentDashboard = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const hour = new Date().getHours();
  const greet =
    hour < 12 ? 'Good Morning ☀️' : hour < 17 ? 'Good Afternoon 🌤️' : 'Good Evening 🌙';

  const stats = [
    { icon: '📅', label: 'Attendance', value: `${STUDENT.attendance}%`, color: '#4CAF50', nav: 'Attendance' },
    { icon: '⭐', label: 'CGPA',       value: STUDENT.cgpa.toString(),  color: '#0A4FA3', nav: 'Results'    },
    { icon: '📚', label: 'Courses',    value: '06',                      color: '#9C27B0', nav: 'Courses'    },
    { icon: '📝', label: 'Assignments',value: '03',                      color: '#FF9800', nav: 'Assignments' },
  ];

  const quickActions = [
    { icon: '📚', label: 'Courses',      nav: 'Courses',      bg: '#E8F1FF' },
    { icon: '📝', label: 'Assignments',  nav: 'Assignments',  bg: '#FFF3E0' },
    { icon: '📅', label: 'Attendance',   nav: 'Attendance',   bg: '#E8F5E8' },
    { icon: '📊', label: 'Results',      nav: 'Results',      bg: '#F3E5F5' },
    { icon: '📢', label: 'Notices',      nav: 'Notices',      bg: '#FCE4EC' },
    { icon: '🗓️', label: 'Timetable',    nav: 'Timetable',    bg: '#E1F5FE' },
    { icon: '💳', label: 'Fee',          nav: 'Fee',          bg: '#FFF8E1' },
    { icon: '📚', label: 'Library',      nav: 'Library',      bg: '#F1F8E9' },
    { icon: '📋', label: 'Exam Schedule',nav: 'ExamSchedule', bg: '#EDE7F6' },
  ];

  const courses = [
    { name: 'React Native Development', teacher: 'Dr. Ali Ahmad',    progress: 70, color: '#0A4FA3' },
    { name: 'Database Systems',         teacher: 'Prof. Hamza Sheikh', progress: 90, color: '#4CAF50' },
    { name: 'Software Engineering',     teacher: 'Dr. Ali Ahmad',    progress: 55, color: '#9C27B0' },
  ];

  const notices = [
    { icon: '📝', type: 'exam',    title: 'Mid-Term Schedule Released', time: '2 hrs ago',   color: '#FF9800' },
    { icon: '🎉', type: 'event',   title: 'Annual Sports Day — Register Now', time: 'Yesterday', color: '#4CAF50' },
    { icon: '📢', type: 'general', title: 'Library Closed July 10–15', time: '2 days ago',  color: '#0A4FA3' },
  ];

  const nextExam = { subject: 'React Native Dev', date: '2026-07-15', days: 7 };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.greeting}>{greet}</Text>
          <Text style={styles.name}>{STUDENT.name}</Text>
          <Text style={styles.meta}>{STUDENT.department}  •  Sem {STUDENT.semester}</Text>
        </View>
        <TouchableOpacity
          style={styles.avatar}
          onPress={() => navigation.navigate('Profile')}
          activeOpacity={0.8}
        >
          <Text style={styles.avatarText}>HA</Text>
          <View style={styles.onlineDot} />
        </TouchableOpacity>
      </View>

      {/* ── Exam Countdown Banner ── */}
      <TouchableOpacity
        style={styles.examBanner}
        onPress={() => navigation.navigate('ExamSchedule')}
        activeOpacity={0.85}
      >
        <View>
          <Text style={styles.examBannerLabel}>⏳ Next Exam</Text>
          <Text style={styles.examBannerSubject}>{nextExam.subject}</Text>
          <Text style={styles.examBannerDate}>{nextExam.date}</Text>
        </View>
        <View style={styles.examCountBox}>
          <Text style={styles.examCountDays}>{nextExam.days}</Text>
          <Text style={styles.examCountUnit}>days</Text>
        </View>
      </TouchableOpacity>

      {/* ── Stats ── */}
      <View style={styles.statsGrid}>
        {stats.map((s, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.statCard, { borderTopColor: s.color }]}
            onPress={() => navigation.navigate(s.nav)}
            activeOpacity={0.8}
          >
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Quick Actions ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Access</Text>
      </View>
      <View style={styles.quickGrid}>
        {quickActions.map((a, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.quickCard, { backgroundColor: a.bg }]}
            onPress={() => navigation.navigate(a.nav)}
            activeOpacity={0.8}
          >
            <Text style={styles.quickIcon}>{a.icon}</Text>
            <Text style={styles.quickLabel}>{a.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── My Courses ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Courses</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Courses')}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      {courses.map((c, i) => (
        <View key={i} style={[styles.courseCard, { borderLeftColor: c.color }]}>
          <View style={styles.courseTop}>
            <Text style={styles.courseName}>{c.name}</Text>
            <Text style={[styles.coursePct, { color: c.color }]}>{c.progress}%</Text>
          </View>
          <Text style={styles.courseTeacher}>👨‍🏫 {c.teacher}</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${c.progress}%`, backgroundColor: c.color }]} />
          </View>
        </View>
      ))}

      {/* ── Recent Notices ── */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Notices</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Notices')}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.noticesCard}>
        {notices.map((n, i) => (
          <View key={i} style={[styles.noticeRow, i < notices.length - 1 && styles.noticeBorder]}>
            <View style={[styles.noticeIconWrap, { backgroundColor: n.color + '20' }]}>
              <Text style={styles.noticeIcon}>{n.icon}</Text>
            </View>
            <View style={styles.noticeContent}>
              <Text style={styles.noticeTitle}>{n.title}</Text>
              <Text style={styles.noticeTime}>{n.time}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default StudentDashboard;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  greeting: { fontSize: 16, color: '#666', marginBottom: 4 },
  name: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 2 },
  meta: { fontSize: 13, color: '#999' },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#0A4FA3', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#E8F1FF' },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  onlineDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, backgroundColor: '#4CAF50', borderWidth: 2, borderColor: '#FFF' },

  examBanner: { backgroundColor: '#0A4FA3', borderRadius: 18, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, elevation: 4, shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  examBannerLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4 },
  examBannerSubject: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginBottom: 2 },
  examBannerDate: { color: 'rgba(255,255,255,0.75)', fontSize: 12 },
  examCountBox: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 14, padding: 14, alignItems: 'center' },
  examCountDays: { color: '#FFF', fontSize: 30, fontWeight: 'bold' },
  examCountUnit: { color: 'rgba(255,255,255,0.8)', fontSize: 11 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  statCard: { width: '47%', backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 16, alignItems: 'center', borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 3 },
  statIcon: { fontSize: 28, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 13, color: '#666' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, marginTop: 4 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#222' },
  seeAll: { fontSize: 14, color: '#0A4FA3', fontWeight: '600' },

  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  quickCard: { width: '30%', borderRadius: 14, padding: 16, alignItems: 'center', marginBottom: 12, elevation: 1 },
  quickIcon: { fontSize: 26, marginBottom: 6 },
  quickLabel: { fontSize: 11, color: '#333', fontWeight: '500', textAlign: 'center' },

  courseCard: { backgroundColor: '#FFF', borderRadius: 14, padding: 16, marginBottom: 12, elevation: 2, borderLeftWidth: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  courseTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  courseName: { fontSize: 15, fontWeight: '700', color: '#333', flex: 1, marginRight: 8 },
  coursePct: { fontSize: 14, fontWeight: '700' },
  courseTeacher: { fontSize: 13, color: '#888', marginBottom: 10 },
  progressBar: { height: 6, backgroundColor: '#EEE', borderRadius: 3 },
  progressFill: { height: 6, borderRadius: 3 },

  noticesCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 3 },
  noticeRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  noticeBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  noticeIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  noticeIcon: { fontSize: 20 },
  noticeContent: { flex: 1 },
  noticeTitle: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 2 },
  noticeTime: { fontSize: 12, color: '#999' },
});