import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

interface QuickAccessCardProps {
  icon: string;
  title: string;
  onPress?: () => void;
  backgroundColor?: string;
}

const QuickAccessCard: React.FC<QuickAccessCardProps> = ({
  icon,
  title,
  onPress,
  backgroundColor = Colors.white
}) => {
  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

export default QuickAccessCard;

const styles = StyleSheet.create({
  card: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: Spacing.borderRadiusLarge,
    padding: Spacing.md,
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
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },

  icon: {
    fontSize: 24,
  },

  title: {
    ...Typography.caption,
    textAlign: 'center',
    color: Colors.textPrimary,
    fontWeight: '500',
  },
});