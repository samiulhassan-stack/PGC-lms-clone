import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const TeacherCoursesScreen = ({ navigation }: any) => {
  const courses = [
    {
      id: '1', name: 'React Native Development', code: 'CS-401',
      classes: ['BSCS-6A', 'BSCS-6B'], creditHours: 3,
      enrolled: 58, schedule: 'Mon / Wed / Fri  9:00 AM', room: 'CS-Lab-1',
      progress: 70, color: '#0A4FA3',
    },
    {
      id: '2', name: 'Software Engineering', code: 'CS-302',
      classes: ['BSCS-6B'], creditHours: 3,
      enrolled: 45, schedule: 'Mon / Wed  2:00 PM', room: 'Room-201',
      progress: 55, color: '#4CAF50',
    },
    {
      id: '3', name: 'Mobile App Development', code: 'CS-450',
      classes: ['BSCS-8A'], creditHours: 4,
      enrolled: 30, schedule: 'Tue / Thu  10:00 AM', room: 'CS-Lab-3',
      progress: 40, color: '#9C27B0',
    },
    {
      id: '4', name: 'Web Technologies', code: 'CS-350',
      classes: ['BSCS-5A', 'BSCS-5B'], creditHours: 3,
      enrolled: 72, schedule: 'Sat  8:00 AM', room: 'Room-102',
      progress: 85, color: '#FF9800',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Courses</Text>
        <Text style={styles.subtitle}>{courses.length} assigned courses</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {courses.map(course => (
          <View key={course.id} style={[styles.card, { borderLeftColor: course.color }]}>
            <View style={styles.cardTop}>
              <View style={[styles.codeTag, { backgroundColor: course.color + '15' }]}>
                <Text style={[styles.codeText, { color: course.color }]}>{course.code}</Text>
              </View>
              <Text style={styles.creditText}>{course.creditHours} Cr. Hrs</Text>
            </View>

            <Text style={styles.courseName}>{course.name}</Text>

            <View style={styles.classRow}>
              {course.classes.map((cls, i) => (
                <View key={i} style={styles.classBadge}>
                  <Text style={styles.classBadgeText}>{cls}</Text>
                </View>
              ))}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>👥 {course.enrolled} students</Text>
              <Text style={styles.infoText}>⏰ {course.schedule}</Text>
            </View>
            <Text style={styles.infoText}>🏫 {course.room}</Text>

            <View style={styles.progressSection}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${course.progress}%`, backgroundColor: course.color }]} />
              </View>
              <Text style={styles.progressLabel}>Course Progress: {course.progress}%</Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionBtn, { backgroundColor: course.color }]}
                onPress={() => navigation.navigate('TeacherAttendance')}>
                <Text style={styles.actionBtnText}>📋 Attendance</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionBtnOutline, { borderColor: course.color }]}
                onPress={() => navigation.navigate('TeacherStudents')}>
                <Text style={[styles.actionBtnOutlineText, { color: course.color }]}>👥 Students</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default TeacherCoursesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB', paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0A4FA3', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#666' },

  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 20,
    marginBottom: 16, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 3,
    borderLeftWidth: 5,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  codeTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  codeText: { fontSize: 12, fontWeight: '700' },
  creditText: { fontSize: 12, color: '#999', fontWeight: '500' },

  courseName: { fontSize: 18, fontWeight: 'bold', color: '#222', marginBottom: 10 },

  classRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  classBadge: {
    backgroundColor: '#F0F4FF', paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 8, marginRight: 6, marginBottom: 4,
  },
  classBadgeText: { fontSize: 12, color: '#0A4FA3', fontWeight: '600' },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  infoText: { fontSize: 13, color: '#666', marginBottom: 4 },

  progressSection: { marginTop: 12 },
  progressBar: { height: 6, backgroundColor: '#EEE', borderRadius: 3, marginBottom: 6 },
  progressFill: { height: 6, borderRadius: 3 },
  progressLabel: { fontSize: 12, color: '#888' },

  actionRow: { flexDirection: 'row', marginTop: 16, gap: 10 },
  actionBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  actionBtnText: { fontSize: 13, color: '#FFF', fontWeight: '700' },
  actionBtnOutline: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center', borderWidth: 2, backgroundColor: '#FFF' },
  actionBtnOutlineText: { fontSize: 13, fontWeight: '700' },
});