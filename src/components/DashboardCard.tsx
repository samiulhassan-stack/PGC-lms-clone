import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

interface DashboardCardProps {
  title: string;
  value: string;
  icon: string;
  color?: string;
  onPress?: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  title, 
  value, 
  icon, 
  color = Colors.primary,
  onPress
}) => {
  const Component = onPress ? TouchableOpacity : View;
  
  return (
    <Component 
      style={[styles.card, { backgroundColor: color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </Component>
  );
};

export default DashboardCard;

const styles = StyleSheet.create({
  card: {
    width: '47%',
    borderRadius: Spacing.borderRadiusLarge,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    elevation: 4,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  icon: {
    fontSize: 32,
    marginBottom: Spacing.md,
  },

  value: {
    ...Typography.h2,
    color: Colors.white,
    marginBottom: Spacing.xs,
  },

  title: {
    ...Typography.body2,
    color: Colors.white,
    opacity: 0.9,
  },
});