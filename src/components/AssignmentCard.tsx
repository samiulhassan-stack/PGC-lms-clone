import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';
import { Assignment } from '../types';

interface AssignmentCardProps {
  assignment: Assignment;
  onPress?: () => void;
}

const AssignmentCard: React.FC<AssignmentCardProps> = ({ assignment, onPress }) => {
  const getStatusColor = (status: Assignment['status']) => {
    switch (status) {
      case 'pending': return Colors.warning;
      case 'submitted': return Colors.info;
      case 'graded': return Colors.success;
      default: return Colors.gray400;
    }
  };

  const getStatusIcon = (status: Assignment['status']) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'submitted': return '✅';
      case 'graded': return '📊';
      default: return '📝';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return 'Overdue';
    } else if (diffDays === 0) {
      return 'Due Today';
    } else if (diffDays === 1) {
      return 'Due Tomorrow';
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  const getDueDateColor = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return Colors.error;
    if (diffDays <= 1) return Colors.warning;
    return Colors.textSecondary;
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1}>{assignment.title}</Text>
          <Text style={styles.course}>{assignment.courseName}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(assignment.status) + '20' }]}>
          <Text style={styles.statusIcon}>{getStatusIcon(assignment.status)}</Text>
          <Text style={[styles.statusText, { color: getStatusColor(assignment.status) }]}>
            {assignment.status}
          </Text>
        </View>
      </View>
      
      <Text style={styles.description} numberOfLines={2}>
        {assignment.description}
      </Text>
      
      <View style={styles.footer}>
        <View style={styles.marksContainer}>
          <Text style={styles.marksLabel}>Total Marks:</Text>
          <Text style={styles.marksValue}>{assignment.totalMarks}</Text>
        </View>
        <View style={styles.dueDateContainer}>
          <Text style={[styles.dueDate, { color: getDueDateColor(assignment.dueDate) }]}>
            {formatDate(assignment.dueDate)}
          </Text>
        </View>
      </View>
      
      {assignment.status === 'graded' && assignment.marks !== undefined && (
        <View style={styles.gradeContainer}>
          <Text style={styles.gradeText}>
            Grade: {assignment.marks}/{assignment.totalMarks} 
            {assignment.feedback && ' • Feedback available'}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default AssignmentCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: Spacing.borderRadiusLarge,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },

  titleContainer: {
    flex: 1,
    marginRight: Spacing.md,
  },

  title: {
    ...Typography.subtitle1,
    marginBottom: Spacing.xs,
  },

  course: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '500',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.borderRadiusSmall,
  },

  statusIcon: {
    fontSize: 12,
    marginRight: Spacing.xs,
  },

  statusText: {
    ...Typography.caption,
    fontWeight: '600',
    textTransform: 'capitalize',
  },

  description: {
    ...Typography.body2,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  marksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  marksLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginRight: Spacing.xs,
  },

  marksValue: {
    ...Typography.caption,
    color: Colors.textPrimary,
    fontWeight: '600',
  },

  dueDateContainer: {
    alignItems: 'flex-end',
  },

  dueDate: {
    ...Typography.caption,
    fontWeight: '500',
  },

  gradeContainer: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },

  gradeText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '500',
  },
});