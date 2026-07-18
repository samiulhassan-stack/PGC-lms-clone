import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Alert,
} from 'react-native';

const AdminReportsScreen = () => {
  const [selPeriod, setSelPeriod] = useState('Spring 2026');

  const periods = ['Spring 2026', 'Fall 2025', 'Spring 2025'];

  const overview = {
    totalStudents: 2480, newEnrollments: 312, graduates: 280,
    totalTeachers: 124, avgAttendance: 84, avgCGPA: 3.12,
    feeCollected: 3750000, feeTarget: 5000000,
    passRate: 91,
  };

  const deptStats = [
    { dept: 'Computer Science',  students: 480, teachers: 22, avgCGPA: 3.35, attendance: 87, color: '#0A4FA3' },
    { dept: 'Business Admin',    students: 620, teachers: 28, avgCGPA: 3.10, attendance: 82, color: '#4CAF50' },
    { dept: 'Pre-Engineering',   students: 340, teachers: 18, avgCGPA: 2.98, attendance: 85, color: '#FF9800' },
    { dept: 'Pre-Medical',       students: 290, teachers: 15, avgCGPA: 3.45, attendance: 90, color: '#F44336' },
    { dept: 'Commerce',          students: 410, teachers: 20, avgCGPA: 3.05, attendance: 80, color: '#9C27B0' },
  ];

  const topStudents = [
    { rank: 1, name: 'Fatima Khan',   dept: 'CS',  cgpa: 3.98 },
    { rank: 2, name: 'Nadia Hussain', dept: 'PM',  cgpa: 3.92 },
    { rank: 3, name: 'Hassan Ali',    dept: 'CS',  cgpa: 3.85 },
    { rank: 4, name: 'Sara Malik',    dept: 'CS',  cgpa: 3.80 },
    { rank: 5, name: 'Dr. Ayesha T.', dept: 'BA',  cgpa: 3.72 },
  ];

  const feePct = Math.round((overview.feeCollected / overview.feeTarget) * 100);

  const fmt = (n: number) => n >= 1000000
    ? `Rs. ${(n / 1000000).toFixed(2)}M`
    : `Rs. ${n.toLocaleString()}`;

  const handleExport = (type: string) =>
    Alert.alert('Export Report', `Generating ${type} report… PDF will be downloaded.`);

  const MetricCard = ({ icon, label, value, sub, color }: {
    icon: string; label: string; value: string; sub?: string; color: string;
  }) => (
    <View style={[styles.metricCard, { borderTopColor: color }]}>
      <Text style={styles.metricIcon}>{icon}</Text>
      <Text style={[styles.metricValue, { color }]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
      {sub && <Text style={styles.metricSub}>{sub}</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Reports</Text>
          <Text style={styles.subtitle}>Academic & Administrative Analytics</Text>
        </View>
        <TouchableOpacity
          style={styles.exportBtn}
          onPress={() => handleExport('Full')}
        >
          <Text style={styles.exportBtnText}>📤 Export</Text>
        </TouchableOpacity>
      </View>

      {/* Period Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.periodScroll}>
        {periods.map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodChip, selPeriod === p && styles.periodChipActive]}
            onPress={() => setSelPeriod(p)}
          >
            <Text style={[styles.periodChipText, selPeriod === p && styles.periodChipTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Key Metrics Grid */}
        <Text style={styles.sectionTitle}>Key Metrics — {selPeriod}</Text>
        <View style={styles.metricsGrid}>
          <MetricCard icon="👨‍🎓" label="Total Students"  value={overview.totalStudents.toLocaleString()} sub={`+${overview.newEnrollments} new`} color="#0A4FA3" />
          <MetricCard icon="👨‍🏫" label="Teachers"        value={overview.totalTeachers.toString()} color="#4CAF50" />
          <MetricCard icon="📅" label="Avg Attendance"  value={`${overview.avgAttendance}%`} color="#FF9800" />
          <MetricCard icon="⭐" label="Avg CGPA"        value={overview.avgCGPA.toString()} color="#9C27B0" />
          <MetricCard icon="✅" label="Pass Rate"       value={`${overview.passRate}%`} color="#4CAF50" />
          <MetricCard icon="🎓" label="Graduates"       value={overview.graduates.toString()} color="#0A4FA3" />
        </View>

        {/* Fee Collection */}
        <Text style={styles.sectionTitle}>Fee Collection</Text>
        <View style={styles.feeCard}>
          <View style={styles.feeTopRow}>
            <View>
              <Text style={styles.feeLabel}>Collected</Text>
              <Text style={styles.feeCollected}>{fmt(overview.feeCollected)}</Text>
            </View>
            <View style={styles.feePctCircle}>
              <Text style={styles.feePctText}>{feePct}%</Text>
              <Text style={styles.feePctSub}>of target</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.feeLabel}>Target</Text>
              <Text style={styles.feeTarget}>{fmt(overview.feeTarget)}</Text>
            </View>
          </View>
          <View style={styles.feeBar}>
            <View style={[styles.feeBarFill, { width: `${feePct}%` }]} />
          </View>
          <Text style={styles.feePending}>
            Pending: {fmt(overview.feeTarget - overview.feeCollected)}
          </Text>
        </View>

        {/* Department Performance */}
        <Text style={styles.sectionTitle}>Department Performance</Text>
        {deptStats.map((dept, i) => (
          <View key={i} style={[styles.deptCard, { borderLeftColor: dept.color }]}>
            <View style={styles.deptHeader}>
              <View style={[styles.deptDot, { backgroundColor: dept.color }]} />
              <Text style={styles.deptName}>{dept.dept}</Text>
              <Text style={styles.deptStudents}>{dept.students} students</Text>
            </View>
            <View style={styles.deptMetrics}>
              <View style={styles.deptMetric}>
                <Text style={styles.deptMetricVal}>{dept.teachers}</Text>
                <Text style={styles.deptMetricLbl}>Teachers</Text>
              </View>
              <View style={styles.deptMetric}>
                <Text style={[styles.deptMetricVal, { color: '#0A4FA3' }]}>{dept.avgCGPA}</Text>
                <Text style={styles.deptMetricLbl}>Avg CGPA</Text>
              </View>
              <View style={styles.deptMetric}>
                <Text style={[styles.deptMetricVal, { color: dept.attendance >= 85 ? '#4CAF50' : '#FF9800' }]}>
                  {dept.attendance}%
                </Text>
                <Text style={styles.deptMetricLbl}>Attendance</Text>
              </View>
            </View>
            <View style={styles.attendanceBar}>
              <View style={[styles.attendanceBarFill, { width: `${dept.attendance}%`, backgroundColor: dept.color }]} />
            </View>
          </View>
        ))}

        {/* Top Students */}
        <Text style={styles.sectionTitle}>Top Performing Students</Text>
        <View style={styles.topStudentsCard}>
          {topStudents.map((s, i) => (
            <View key={i} style={[styles.topRow, i < topStudents.length - 1 && styles.topRowBorder]}>
              <View style={[styles.rankBadge, i === 0 && styles.rankGold, i === 1 && styles.rankSilver, i === 2 && styles.rankBronze]}>
                <Text style={styles.rankText}>#{s.rank}</Text>
              </View>
              <Text style={styles.topName}>{s.name}</Text>
              <Text style={styles.topDept}>{s.dept}</Text>
              <Text style={styles.topCGPA}>⭐ {s.cgpa}</Text>
            </View>
          ))}
        </View>

        {/* Export Options */}
        <Text style={styles.sectionTitle}>Export Reports</Text>
        <View style={styles.exportGrid}>
          {[
            { lbl: 'Academic Report',  icon: '📊', color: '#0A4FA3' },
            { lbl: 'Fee Report',       icon: '💳', color: '#4CAF50' },
            { lbl: 'Attendance Report',icon: '📅', color: '#FF9800' },
            { lbl: 'Result Sheet',     icon: '📋', color: '#9C27B0' },
          ].map((e, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.exportCard, { borderColor: e.color + '40' }]}
              onPress={() => handleExport(e.lbl)}
              activeOpacity={0.8}
            >
              <Text style={styles.exportCardIcon}>{e.icon}</Text>
              <Text style={[styles.exportCardText, { color: e.color }]}>{e.lbl}</Text>
              <Text style={styles.exportCardSub}>Download PDF</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default AdminReportsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#7B1FA2', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },
  exportBtn: { backgroundColor: '#7B1FA2', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  exportBtnText: { color: '#FFF', fontWeight: '800', fontSize: 13 },

  periodScroll: { marginBottom: 16 },
  periodChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD' },
  periodChipActive: { backgroundColor: '#7B1FA2', borderColor: '#7B1FA2' },
  periodChipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  periodChipTextActive: { color: '#FFF', fontWeight: '700' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 14, marginTop: 4 },

  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  metricCard: { width: '30%', backgroundColor: '#FFF', borderRadius: 14, padding: 14, marginBottom: 14, alignItems: 'center', borderTopWidth: 4, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  metricIcon: { fontSize: 24, marginBottom: 6 },
  metricValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  metricLabel: { fontSize: 11, color: '#888', textAlign: 'center' },
  metricSub: { fontSize: 10, color: '#4CAF50', marginTop: 2, fontWeight: '600' },

  feeCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  feeTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  feeLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
  feeCollected: { fontSize: 20, fontWeight: 'bold', color: '#0A4FA3' },
  feePctCircle: { backgroundColor: '#F3E5F5', borderRadius: 40, width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  feePctText: { fontSize: 22, fontWeight: 'bold', color: '#7B1FA2' },
  feePctSub: { fontSize: 10, color: '#7B1FA2' },
  feeTarget: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  feeBar: { height: 8, backgroundColor: '#EEE', borderRadius: 4, marginBottom: 8 },
  feeBarFill: { height: 8, backgroundColor: '#0A4FA3', borderRadius: 4 },
  feePending: { fontSize: 13, color: '#F44336', fontWeight: '500' },

  deptCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 12, elevation: 2, borderLeftWidth: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  deptHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  deptDot: { width: 12, height: 12, borderRadius: 6, marginRight: 10 },
  deptName: { flex: 1, fontSize: 15, fontWeight: '700', color: '#333' },
  deptStudents: { fontSize: 13, color: '#888' },
  deptMetrics: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  deptMetric: { alignItems: 'center' },
  deptMetricVal: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 2 },
  deptMetricLbl: { fontSize: 11, color: '#888' },
  attendanceBar: { height: 4, backgroundColor: '#EEE', borderRadius: 2 },
  attendanceBarFill: { height: 4, borderRadius: 2 },

  topStudentsCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07, shadowRadius: 2 },
  topRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  topRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  rankBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#EEE', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  rankGold: { backgroundColor: '#FFD700' },
  rankSilver: { backgroundColor: '#C0C0C0' },
  rankBronze: { backgroundColor: '#CD7F32' },
  rankText: { fontSize: 12, fontWeight: '800', color: '#FFF' },
  topName: { flex: 1, fontSize: 15, fontWeight: '600', color: '#333' },
  topDept: { fontSize: 12, color: '#888', marginRight: 12 },
  topCGPA: { fontSize: 14, fontWeight: '700', color: '#FF9800' },

  exportGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 },
  exportCard: { width: '47%', backgroundColor: '#FFF', borderRadius: 16, padding: 18, alignItems: 'center', marginBottom: 14, borderWidth: 1.5, elevation: 1 },
  exportCardIcon: { fontSize: 32, marginBottom: 8 },
  exportCardText: { fontSize: 14, fontWeight: '700', marginBottom: 4, textAlign: 'center' },
  exportCardSub: { fontSize: 11, color: '#888' },
});