import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

interface CourseCardProps {
  course: string;
  teacher: string;
  progress: number;
  onPress?: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course, 
  teacher, 
  progress,
  onPress
}) => {
  const Component = onPress ? TouchableOpacity : View;
  
  return (
    <Component 
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.courseInfo}>
          <Text style={styles.course}>{course}</Text>
          <Text style={styles.teacher}>{teacher}</Text>
        </View>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>{progress}%</Text>
        </View>
      </View>

      <View style={styles.progressSection}>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              {width: `${progress}%`},
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>Progress</Text>
      </View>
    </Component>
  );
};

export default CourseCard;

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

  courseInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },

  course: {
    ...Typography.subtitle1,
    marginBottom: Spacing.xs,
  },

  teacher: {
    ...Typography.body2,
    color: Colors.textSecondary,
  },

  progressContainer: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: Spacing.borderRadiusSmall,
  },

  progressText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },

  progressSection: {
    marginTop: Spacing.xs,
  },

  progressBackground: {
    height: 6,
    backgroundColor: Colors.gray200,
    borderRadius: 3,
    marginBottom: Spacing.xs,
  },

  progressFill: {
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },

  progressLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});