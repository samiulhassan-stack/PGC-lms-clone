import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const EXAMS = [
  { id: '1', subject: 'React Native Development', code: 'CS-401', type: 'Mid-Term', date: '2026-07-15', time: '09:00 AM', room: 'CS-Hall-A', seat: 'A-12', totalMarks: 50, color: '#0A4FA3' },
  { id: '2', subject: 'Database Systems',          code: 'CS-301', type: 'Mid-Term', date: '2026-07-17', time: '10:00 AM', room: 'CS-Hall-B', seat: 'B-07', totalMarks: 50, color: '#4CAF50' },
  { id: '3', subject: 'Software Engineering',       code: 'CS-302', type: 'Mid-Term', date: '2026-07-19', time: '02:00 PM', room: 'Room-201', seat: 'C-03', totalMarks: 50, color: '#9C27B0' },
  { id: '4', subject: 'Data Structures',            code: 'CS-201', type: 'Mid-Term', date: '2026-07-22', time: '09:00 AM', room: 'CS-Hall-A', seat: 'A-15', totalMarks: 50, color: '#FF9800' },
  { id: '5', subject: 'React Native Development',  code: 'CS-401', type: 'Final',    date: '2026-08-15', time: '09:00 AM', room: 'CS-Hall-A', seat: 'A-12', totalMarks: 100, color: '#0A4FA3' },
  { id: '6', subject: 'Database Systems',           code: 'CS-301', type: 'Final',    date: '2026-08-18', time: '10:00 AM', room: 'CS-Hall-B', seat: 'B-07', totalMarks: 100, color: '#4CAF50' },
];

const ExamScheduleScreen = () => {
  const [filter, setFilter] = useState<'All' | 'Mid-Term' | 'Final'>('All');

  const today = Date.now();

  const countdown = (dateStr: string) => {
    const d = Math.ceil((new Date(dateStr).getTime() - today) / 86400000);
    if (d < 0)  return { label: 'Completed', color: '#9E9E9E' };
    if (d === 0) return { label: 'Today!',   color: '#F44336' };
    if (d <= 3)  return { label: `${d} days`,  color: '#FF9800' };
    return             { label: `${d} days`,  color: '#4CAF50' };
  };

  const filtered = EXAMS.filter(e => filter === 'All' || e.type === filter)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const upcoming  = EXAMS.filter(e => new Date(e.date).getTime() >= today).length;
  const completed = EXAMS.length - upcoming;

  const nextExam = filtered.find(e => new Date(e.date).getTime() >= today);
  const nextDays = nextExam ? Math.ceil((new Date(nextExam.date).getTime() - today) / 86400000) : null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Exam Schedule</Text>
        <Text style={styles.subtitle}>Semester exam timetable</Text>
      </View>

      {/* Countdown Banner */}
      {nextExam && (
        <View style={[styles.countdownBanner, { backgroundColor: nextDays! <= 3 ? '#F44336' : '#0A4FA3' }]}>
          <View>
            <Text style={styles.countdownLabel}>Next Exam</Text>
            <Text style={styles.countdownSubject}>{nextExam.subject}</Text>
            <Text style={styles.countdownDate}>{nextExam.date}  •  {nextExam.time}</Text>
          </View>
          <View style={styles.countdownBox}>
            <Text style={styles.countdownDays}>{nextDays}</Text>
            <Text style={styles.countdownUnit}>days</Text>
          </View>
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { borderTopColor: '#0A4FA3' }]}>
          <Text style={styles.statIcon}>📝</Text>
          <Text style={[styles.statVal, { color: '#0A4FA3' }]}>{EXAMS.length}</Text>
          <Text style={styles.statLbl}>Total</Text>
        </View>
        <View style={[styles.statCard, { borderTopColor: '#FF9800' }]}>
          <Text style={styles.statIcon}>⏳</Text>
          <Text style={[styles.statVal, { color: '#FF9800' }]}>{upcoming}</Text>
          <Text style={styles.statLbl}>Upcoming</Text>
        </View>
        <View style={[styles.statCard, { borderTopColor: '#4CAF50' }]}>
          <Text style={styles.statIcon}>✅</Text>
          <Text style={[styles.statVal, { color: '#4CAF50' }]}>{completed}</Text>
          <Text style={styles.statLbl}>Done</Text>
        </View>
      </View>

      {/* Filter */}
      <View style={styles.filterRow}>
        {(['All', 'Mid-Term', 'Final'] as const).map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Exam Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map(exam => {
          const cd = countdown(exam.date);
          const isDone = new Date(exam.date).getTime() < today;
          return (
            <View key={exam.id} style={[styles.examCard, { borderLeftColor: exam.color, opacity: isDone ? 0.6 : 1 }]}>
              <View style={styles.examHeader}>
                <View style={[styles.codeTag, { backgroundColor: exam.color + '15' }]}>
                  <Text style={[styles.codeText, { color: exam.color }]}>{exam.code}</Text>
                </View>
                <View style={styles.examTypeBadge}>
                  <Text style={styles.examTypeText}>{exam.type}</Text>
                </View>
                <View style={[styles.cdBadge, { backgroundColor: cd.color + '20' }]}>
                  <Text style={[styles.cdText, { color: cd.color }]}>{cd.label}</Text>
                </View>
              </View>

              <Text style={styles.examSubject}>{exam.subject}</Text>

              <View style={styles.examDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>📅</Text>
                  <Text style={styles.detailText}>{exam.date}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>⏰</Text>
                  <Text style={styles.detailText}>{exam.time}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>🏫</Text>
                  <Text style={styles.detailText}>{exam.room}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>💺</Text>
                  <Text style={styles.detailText}>Seat {exam.seat}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>📊</Text>
                  <Text style={styles.detailText}>{exam.totalMarks} marks</Text>
                </View>
              </View>
            </View>
          );
        })}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default ExamScheduleScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  countdownBanner: {
    borderRadius: 20, padding: 22, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 16, elevation: 4,
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8,
  },
  countdownLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginBottom: 4 },
  countdownSubject: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  countdownDate: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  countdownBox: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 16, padding: 14 },
  countdownDays: { color: '#FFF', fontSize: 32, fontWeight: 'bold' },
  countdownUnit: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  statCard: {
    flex: 1, backgroundColor: '#FFF', borderRadius: 14, padding: 14,
    alignItems: 'center', marginHorizontal: 4, borderTopWidth: 4,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statVal: { fontSize: 22, fontWeight: 'bold', marginBottom: 2 },
  statLbl: { fontSize: 11, color: '#888' },

  filterRow: { flexDirection: 'row', marginBottom: 14 },
  filterBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center',
    backgroundColor: '#FFF', marginRight: 6, borderWidth: 1, borderColor: '#E0E0E0',
  },
  filterBtnActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  filterText: { fontSize: 13, color: '#888', fontWeight: '600' },
  filterTextActive: { color: '#FFF' },

  examCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18,
    marginBottom: 12, elevation: 2, borderLeftWidth: 5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07, shadowRadius: 2,
  },
  examHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  codeTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  codeText: { fontSize: 12, fontWeight: '700' },
  examTypeBadge: { backgroundColor: '#F5F5F5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  examTypeText: { fontSize: 11, color: '#666', fontWeight: '600' },
  cdBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, marginLeft: 'auto' },
  cdText: { fontSize: 11, fontWeight: '700' },
  examSubject: { fontSize: 17, fontWeight: 'bold', color: '#222', marginBottom: 12 },
  examDetails: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  detailIcon: { fontSize: 14 },
  detailText: { fontSize: 13, color: '#555' },
});