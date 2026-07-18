import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const AssignmentsScreen = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');

  const assignments = [
    {
      id: '1',
      title: 'Mobile App UI Design',
      description: 'Design and implement a complete UI for a mobile application using React Native components',
      courseName: 'React Native Development',
      dueDate: '2026-07-15',
      totalMarks: 100,
      status: 'pending'
    },
    {
      id: '2',
      title: 'Database Schema Design',
      description: 'Create a normalized database schema for an e-commerce application',
      courseName: 'Database Systems',
      dueDate: '2026-07-12',
      totalMarks: 80,
      status: 'submitted',
      marks: 72,
      feedback: 'Good work! Minor improvements needed in normalization.'
    },
    {
      id: '3',
      title: 'SDLC Documentation',
      description: 'Prepare complete software development lifecycle documentation for a given project',
      courseName: 'Software Engineering',
      dueDate: '2026-07-20',
      totalMarks: 120,
      status: 'pending'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FF9800';
      case 'submitted': return '#2196F3';
      case 'graded': return '#4CAF50';
      default: return '#BDBDBD';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'submitted': return '✅';
      case 'graded': return '📊';
      default: return '📝';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due Today';
    if (diffDays === 1) return 'Due Tomorrow';
    return `Due in ${diffDays} days`;
  };

  const getDueDateColor = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return '#F44336';
    if (diffDays <= 1) return '#FF9800';
    return '#666';
  };

  const AssignmentCard = ({ assignment }) => (
    <View style={styles.assignmentCard}>
      <View style={styles.assignmentHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.assignmentTitle}>{assignment.title}</Text>
          <Text style={styles.courseName}>{assignment.courseName}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) + '20' }]}>
          <Text style={styles.statusIcon}>{getStatusIcon(assignment.status)}</Text>
          <Text style={[styles.statusText, { color: getStatusColor(assignment.status) }]}>
            {assignment.status}
          </Text>
        </View>
      </View>
      
      <Text style={styles.description}>{assignment.description}</Text>
      
      <View style={styles.assignmentFooter}>
        <View style={styles.marksContainer}>
          <Text style={styles.marksLabel}>Total Marks:</Text>
          <Text style={styles.marksValue}>{assignment.totalMarks}</Text>
        </View>
        <Text style={[styles.dueDate, { color: getDueDateColor(assignment.dueDate) }]}>
          {formatDate(assignment.dueDate)}
        </Text>
      </View>
      
      {assignment.status === 'submitted' && assignment.marks && (
        <View style={styles.gradeContainer}>
          <Text style={styles.gradeText}>
            Grade: {assignment.marks}/{assignment.totalMarks}
            {assignment.feedback && ' • Feedback available'}
          </Text>
        </View>
      )}
    </View>
  );

  const statusCounts = {
    all: assignments.length,
    pending: assignments.filter(a => a.status === 'pending').length,
    submitted: assignments.filter(a => a.status === 'submitted').length,
    graded: assignments.filter(a => a.status === 'graded').length,
  };

  const filteredAssignments = selectedStatus === 'all' 
    ? assignments 
    : assignments.filter(a => a.status === selectedStatus);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Assignments</Text>
        <Text style={styles.subtitle}>{filteredAssignments.length} assignments</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>Search assignments...</Text>
      </View>

      {/* Status Filter */}
      <View style={styles.filterContainer}>
        {Object.entries(statusCounts).map(([status, count]) => (
          <TouchableOpacity
            key={status}
            style={[styles.filterChip, selectedStatus === status && styles.filterChipActive]}
            onPress={() => setSelectedStatus(status)}
          >
            <Text style={[styles.filterText, selectedStatus === status && styles.filterTextActive]}>
              {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)} ({count})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Assignments List */}
      <ScrollView style={styles.assignmentsList} showsVerticalScrollIndicator={false}>
        {filteredAssignments.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

export default AssignmentsScreen;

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
    flexWrap: 'wrap',
    marginBottom: 20,
  },

  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    marginBottom: 8,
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

  assignmentsList: {
    flex: 1,
  },

  assignmentCard: {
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

  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  titleContainer: {
    flex: 1,
    marginRight: 16,
  },

  assignmentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },

  courseName: {
    fontSize: 12,
    color: '#0A4FA3',
    fontWeight: '500',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  statusIcon: {
    fontSize: 12,
    marginRight: 4,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },

  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },

  assignmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  marksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  marksLabel: {
    fontSize: 12,
    color: '#666',
    marginRight: 4,
  },

  marksValue: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },

  dueDate: {
    fontSize: 12,
    fontWeight: '500',
  },

  gradeContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },

  gradeText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },

  bottomSpacer: {
    height: 40,
  },
});