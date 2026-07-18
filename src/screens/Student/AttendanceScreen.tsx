import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const COURSES = [
  { id: '1', name: 'React Native Development', code: 'CS-401', teacher: 'Dr. Ali Ahmad',   total: 24, attended: 22, color: '#0A4FA3' },
  { id: '2', name: 'Database Systems',          code: 'CS-301', teacher: 'Prof. Hamza',     total: 22, attended: 21, color: '#4CAF50' },
  { id: '3', name: 'Software Engineering',       code: 'CS-302', teacher: 'Dr. Ali Ahmad',   total: 20, attended: 14, color: '#9C27B0' },
  { id: '4', name: 'Data Structures',            code: 'CS-201', teacher: 'Prof. Hamza',     total: 26, attended: 14, color: '#FF9800' },
];

const AttendanceScreen = () => {
  const [period, setPeriod] = useState<'current' | 'previous'>('current');

  const overall = Math.round(
    COURSES.reduce((sum, c) => sum + (c.attended / c.total) * 100, 0) / COURSES.length,
  );

  const getStatus = (pct: number) =>
    pct >= 75 ? 'good' : pct >= 65 ? 'warning' : 'critical';

  const statusColor = (pct: number) => {
    const s = getStatus(pct);
    return s === 'good' ? '#4CAF50' : s === 'warning' ? '#FF9800' : '#F44336';
  };

  const statusLabel = (pct: number) => {
    const s = getStatus(pct);
    return s === 'good' ? '✅ Good' : s === 'warning' ? '⚠️ At Risk' : '🚨 Critical';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Attendance</Text>
        <Text style={styles.subtitle}>Semester-wise attendance overview</Text>
      </View>

      {/* Overall Card */}
      <View style={[styles.overallCard, { backgroundColor: overall >= 75 ? '#0A4FA3' : '#F44336' }]}>
        <View>
          <Text style={styles.overallLabel}>Overall Attendance</Text>
          <Text style={styles.overallPct}>{overall}%</Text>
          <Text style={styles.overallStatus}>
            {overall >= 75 ? '✅ In Good Standing' : '🚨 Below Minimum (75%)'}
          </Text>
        </View>
        <View style={styles.overallRight}>
          {[
            { lbl: 'Good',     count: COURSES.filter(c => getStatus((c.attended / c.total) * 100) === 'good').length,     color: '#FFF' },
            { lbl: 'At Risk',  count: COURSES.filter(c => getStatus((c.attended / c.total) * 100) === 'warning').length,  color: '#FFF' },
            { lbl: 'Critical', count: COURSES.filter(c => getStatus((c.attended / c.total) * 100) === 'critical').length, color: '#FFE082' },
          ].map((s, i) => (
            <View key={i} style={styles.overallStat}>
              <Text style={[styles.overallStatVal, { color: s.color }]}>{s.count}</Text>
              <Text style={styles.overallStatLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Period Selector */}
      <View style={styles.periodRow}>
        {(['current', 'previous'] as const).map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodBtn, period === p && styles.periodBtnActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
              {p === 'current' ? '📅 Current Semester' : '📁 Previous Semester'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Course Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Course-wise Attendance</Text>

        {COURSES.map(c => {
          const pct = Math.round((c.attended / c.total) * 100);
          const sc  = statusColor(pct);
          const sl  = statusLabel(pct);
          return (
            <View key={c.id} style={[styles.courseCard, { borderLeftColor: c.color }]}>
              <View style={styles.courseHeader}>
                <View style={styles.courseInfo}>
                  <Text style={styles.courseName}>{c.name}</Text>
                  <Text style={styles.courseTeacher}>{c.code}  •  {c.teacher}</Text>
                </View>
                <View style={[styles.pctBadge, { backgroundColor: sc }]}>
                  <Text style={styles.pctText}>{pct}%</Text>
                </View>
              </View>

              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${pct}%`, backgroundColor: sc }]} />
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={[styles.statVal, { color: '#4CAF50' }]}>{c.attended}</Text>
                  <Text style={styles.statLbl}>Present</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statVal, { color: '#F44336' }]}>{c.total - c.attended}</Text>
                  <Text style={styles.statLbl}>Absent</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statVal}>{c.total}</Text>
                  <Text style={styles.statLbl}>Total</Text>
                </View>
                <View style={[styles.statusTag, { backgroundColor: sc + '20' }]}>
                  <Text style={[styles.statusTagText, { color: sc }]}>{sl}</Text>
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

export default AttendanceScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#666' },

  overallCard: { borderRadius: 20, padding: 22, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, elevation: 4, shadowColor: '#0A4FA3', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8 },
  overallLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 4 },
  overallPct: { color: '#FFF', fontSize: 48, fontWeight: 'bold', lineHeight: 52 },
  overallStatus: { color: 'rgba(255,255,255,0.9)', fontSize: 13, marginTop: 4 },
  overallRight: { alignItems: 'flex-end', gap: 8 },
  overallStat: { alignItems: 'center' },
  overallStatVal: { fontSize: 20, fontWeight: 'bold' },
  overallStatLbl: { color: 'rgba(255,255,255,0.7)', fontSize: 10 },

  periodRow: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  periodBtn: { flex: 1, paddingVertical: 11, borderRadius: 12, alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E0E0E0' },
  periodBtnActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  periodText: { fontSize: 13, color: '#888', fontWeight: '600' },
  periodTextActive: { color: '#FFF' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 14 },
  courseCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 12, elevation: 2, borderLeftWidth: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  courseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  courseInfo: { flex: 1, marginRight: 12 },
  courseName: { fontSize: 15, fontWeight: '700', color: '#333', marginBottom: 2 },
  courseTeacher: { fontSize: 13, color: '#888' },
  pctBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  pctText: { fontSize: 14, color: '#FFF', fontWeight: '800' },
  progressBar: { height: 6, backgroundColor: '#EEE', borderRadius: 3, marginBottom: 12 },
  progressFill: { height: 6, borderRadius: 3 },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  statLbl: { fontSize: 11, color: '#888', marginTop: 2 },
  statusTag: { marginLeft: 'auto', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusTagText: { fontSize: 12, fontWeight: '700' },
});