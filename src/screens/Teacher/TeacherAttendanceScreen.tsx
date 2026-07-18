import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

const TeacherAttendanceScreen = () => {
  const [selectedCourse, setSelectedCourse] = useState('CS-401');
  const [selectedClass, setSelectedClass] = useState('BSCS-6A');
  const [attendance, setAttendance] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const courses = [
    { code: 'CS-401', name: 'React Native Dev', classes: ['BSCS-6A', 'BSCS-6B'] },
    { code: 'CS-302', name: 'Software Engineering', classes: ['BSCS-6B'] },
    { code: 'CS-450', name: 'Mobile App Dev', classes: ['BSCS-8A'] },
  ];

  const students = [
    { id: '1', name: 'Hassan Ali',     roll: 'PGC-CS-001' },
    { id: '2', name: 'Fatima Khan',    roll: 'PGC-CS-002' },
    { id: '3', name: 'Ahmed Raza',     roll: 'PGC-CS-003' },
    { id: '4', name: 'Sara Malik',     roll: 'PGC-CS-004' },
    { id: '5', name: 'Omar Farooq',    roll: 'PGC-CS-005' },
    { id: '6', name: 'Ayesha Tariq',   roll: 'PGC-CS-006' },
    { id: '7', name: 'Bilal Chaudhry', roll: 'PGC-CS-007' },
    { id: '8', name: 'Nadia Hussain',  roll: 'PGC-CS-008' },
  ];

  const mark = (id: string, status: string) => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const markAll = (status: string) => {
    const all: { [key: string]: string } = {};
    students.forEach(s => { all[s.id] = status; });
    setAttendance(all);
  };

  const handleSubmit = () => {
    const unmarked = students.filter(s => !attendance[s.id]);
    if (unmarked.length > 0) {
      Alert.alert('Incomplete', `${unmarked.length} students not marked. Mark all first.`);
      return;
    }
    const present = Object.values(attendance).filter(v => v === 'present').length;
    Alert.alert('Success ✅', `Attendance saved!\nPresent: ${present}/${students.length}`, [
      { text: 'OK', onPress: () => setSubmitted(true) }
    ]);
  };

  const present = Object.values(attendance).filter(v => v === 'present').length;
  const absent  = Object.values(attendance).filter(v => v === 'absent').length;
  const late    = Object.values(attendance).filter(v => v === 'late').length;

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mark Attendance</Text>
        <Text style={styles.subtitle}>{today}</Text>
      </View>

      {/* Course Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
        {courses.map(c => (
          <TouchableOpacity
            key={c.code}
            style={[styles.chip, selectedCourse === c.code && styles.chipActive]}
            onPress={() => setSelectedCourse(c.code)}
          >
            <Text style={[styles.chipText, selectedCourse === c.code && styles.chipTextActive]}>
              {c.code}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Class Selector */}
      <View style={styles.classRow}>
        {(courses.find(c => c.code === selectedCourse)?.classes || []).map(cls => (
          <TouchableOpacity
            key={cls}
            style={[styles.classChip, selectedClass === cls && styles.classChipActive]}
            onPress={() => setSelectedClass(cls)}
          >
            <Text style={[styles.classChipText, selectedClass === cls && styles.classChipTextActive]}>
              {cls}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Bar */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: '#4CAF50' }]}>{present}</Text>
          <Text style={styles.summaryLabel}>Present</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: '#F44336' }]}>{absent}</Text>
          <Text style={styles.summaryLabel}>Absent</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: '#FF9800' }]}>{late}</Text>
          <Text style={styles.summaryLabel}>Late</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: '#9E9E9E' }]}>
            {students.length - present - absent - late}
          </Text>
          <Text style={styles.summaryLabel}>Unmarked</Text>
        </View>
      </View>

      {/* Mark All Buttons */}
      <View style={styles.markAllRow}>
        <Text style={styles.markAllLabel}>Mark All:</Text>
        <TouchableOpacity style={[styles.markAllBtn, { backgroundColor: '#E8F5E8' }]} onPress={() => markAll('present')}>
          <Text style={[styles.markAllText, { color: '#4CAF50' }]}>✅ Present</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.markAllBtn, { backgroundColor: '#FEECEC' }]} onPress={() => markAll('absent')}>
          <Text style={[styles.markAllText, { color: '#F44336' }]}>❌ Absent</Text>
        </TouchableOpacity>
      </View>

      {/* Student List */}
      <ScrollView style={styles.studentList} showsVerticalScrollIndicator={false}>
        {students.map((student, i) => {
          const status = attendance[student.id];
          return (
            <View key={student.id} style={styles.studentRow}>
              <View style={styles.studentInfo}>
                <View style={styles.indexCircle}>
                  <Text style={styles.indexText}>{i + 1}</Text>
                </View>
                <View>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentRoll}>{student.roll}</Text>
                </View>
              </View>

              <View style={styles.statusBtns}>
                {['present', 'absent', 'late'].map(s => (
                  <TouchableOpacity
                    key={s}
                    style={[
                      styles.statusBtn,
                      status === s && s === 'present' && styles.statusBtnPresent,
                      status === s && s === 'absent'  && styles.statusBtnAbsent,
                      status === s && s === 'late'    && styles.statusBtnLate,
                    ]}
                    onPress={() => mark(student.id, s)}
                  >
                    <Text style={styles.statusBtnText}>
                      {s === 'present' ? 'P' : s === 'absent' ? 'A' : 'L'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Submit Button */}
      {!submitted && (
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.8}>
          <Text style={styles.submitText}>✅ Submit Attendance</Text>
        </TouchableOpacity>
      )}
      {submitted && (
        <View style={styles.submittedBanner}>
          <Text style={styles.submittedText}>✅ Attendance Submitted Successfully!</Text>
        </View>
      )}
    </View>
  );
};

export default TeacherAttendanceScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },

  chipScroll: { marginBottom: 12 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  chipActive: { backgroundColor: '#0A4FA3', borderColor: '#0A4FA3' },
  chipText: { fontSize: 13, color: '#666', fontWeight: '500' },
  chipTextActive: { color: '#FFF', fontWeight: '700' },

  classRow: { flexDirection: 'row', marginBottom: 16 },
  classChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, marginRight: 8,
    backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD',
  },
  classChipActive: { backgroundColor: '#E8F1FF', borderColor: '#0A4FA3' },
  classChipText: { fontSize: 13, color: '#666' },
  classChipTextActive: { color: '#0A4FA3', fontWeight: '700' },

  summaryBar: {
    flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 14,
    padding: 14, marginBottom: 14, justifyContent: 'space-around',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 2,
  },
  summaryItem: { alignItems: 'center' },
  summaryValue: { fontSize: 22, fontWeight: 'bold' },
  summaryLabel: { fontSize: 12, color: '#888', marginTop: 2 },

  markAllRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  markAllLabel: { fontSize: 14, color: '#555', fontWeight: '600', marginRight: 10 },
  markAllBtn: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10, marginRight: 8,
  },
  markAllText: { fontSize: 13, fontWeight: '700' },

  studentList: { flex: 1 },
  studentRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFF', borderRadius: 14, padding: 14, marginBottom: 10,
    elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 2,
  },
  studentInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  indexCircle: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: '#E8F1FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  indexText: { fontSize: 14, fontWeight: '700', color: '#0A4FA3' },
  studentName: { fontSize: 15, fontWeight: '600', color: '#333' },
  studentRoll: { fontSize: 12, color: '#888', marginTop: 2 },

  statusBtns: { flexDirection: 'row', gap: 6 },
  statusBtn: {
    width: 34, height: 34, borderRadius: 8, borderWidth: 1.5,
    borderColor: '#DDD', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#F9F9F9',
  },
  statusBtnPresent: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  statusBtnAbsent:  { backgroundColor: '#F44336', borderColor: '#F44336' },
  statusBtnLate:    { backgroundColor: '#FF9800', borderColor: '#FF9800' },
  statusBtnText: { fontSize: 13, fontWeight: '800', color: '#FFF' },

  submitBtn: {
    backgroundColor: '#0A4FA3', borderRadius: 16, paddingVertical: 16,
    alignItems: 'center', marginBottom: 20, elevation: 4,
  },
  submitText: { fontSize: 16, color: '#FFF', fontWeight: '800' },

  submittedBanner: {
    backgroundColor: '#E8F5E8', borderRadius: 16, paddingVertical: 16,
    alignItems: 'center', marginBottom: 20,
  },
  submittedText: { fontSize: 15, color: '#4CAF50', fontWeight: '700' },
});