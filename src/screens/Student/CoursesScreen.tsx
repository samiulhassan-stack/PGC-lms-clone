import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const CoursesScreen = () => {
  const [selectedSemester, setSelectedSemester] = useState(null);

  const courses = [
    {
      id: '1',
      name: 'React Native Development',
      code: 'CS-401',
      teacher: 'Dr. Ali Ahmad',
      creditHours: 3,
      semester: 6,
      progress: 70
    },
    {
      id: '2',
      name: 'Database Systems',
      code: 'CS-301',
      teacher: 'Prof. Hamza Sheikh',
      creditHours: 4,
      semester: 6,
      progress: 90
    },
    {
      id: '3',
      name: 'Software Engineering',
      code: 'CS-302',
      teacher: 'Dr. Ali Ahmad',
      creditHours: 3,
      semester: 6,
      progress: 65
    },
    {
      id: '4',
      name: 'Data Structures & Algorithms',
      code: 'CS-201',
      teacher: 'Prof. Hamza Sheikh',
      creditHours: 4,
      semester: 6,
      progress: 85
    }
  ];

  const CourseCard = ({ course }) => (
    <View style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <View style={styles.courseInfo}>
          <Text style={styles.courseName}>{course.name}</Text>
          <Text style={styles.courseCode}>{course.code} • {course.teacher}</Text>
          <Text style={styles.creditHours}>{course.creditHours} Credit Hours</Text>
        </View>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>{course.progress}%</Text>
        </View>
      </View>
      
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${course.progress}%` }]} />
      </View>
      <Text style={styles.progressLabel}>Progress</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Courses</Text>
        <Text style={styles.subtitle}>{courses.length} enrolled courses</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>Search courses or teachers...</Text>
      </View>

      {/* Semester Filter */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterChip, selectedSemester === null && styles.filterChipActive]}
          onPress={() => setSelectedSemester(null)}
        >
          <Text style={[styles.filterText, selectedSemester === null && styles.filterTextActive]}>
            All
          </Text>
        </TouchableOpacity>
        
        {[6, 5, 4].map(sem => (
          <TouchableOpacity
            key={sem}
            style={[styles.filterChip, selectedSemester === sem && styles.filterChipActive]}
            onPress={() => setSelectedSemester(sem)}
          >
            <Text style={[styles.filterText, selectedSemester === sem && styles.filterTextActive]}>
              Sem {sem}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Courses List */}
      <ScrollView style={styles.coursesList} showsVerticalScrollIndicator={false}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default CoursesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 40,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0A4FA3',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    opacity: 0.6,
  },

  searchPlaceholder: {
    fontSize: 16,
    color: '#999',
  },

  filterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },

  filterChipActive: {
    backgroundColor: '#0A4FA3',
    borderColor: '#0A4FA3',
  },

  filterText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },

  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  coursesList: {
    flex: 1,
  },

  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },

  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },

  courseInfo: {
    flex: 1,
    marginRight: 16,
  },

  courseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  courseCode: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },

  creditHours: {
    fontSize: 12,
    color: '#0A4FA3',
    fontWeight: '500',
  },

  progressContainer: {
    backgroundColor: '#E8F1FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  progressText: {
    fontSize: 12,
    color: '#0A4FA3',
    fontWeight: '600',
  },

  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 8,
  },

  progressFill: {
    height: 6,
    backgroundColor: '#0A4FA3',
    borderRadius: 3,
  },

  progressLabel: {
    fontSize: 12,
    color: '#666',
  },

  bottomSpacer: {
    height: 40,
  },
});