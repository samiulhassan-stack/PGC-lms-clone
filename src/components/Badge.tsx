import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

interface BadgeProps {
  text: string;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium' | 'large';
}

const Badge: React.FC<BadgeProps> = ({
  text,
  variant = 'primary',
  size = 'medium'
}) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'success': return Colors.success;
      case 'warning': return Colors.warning;
      case 'error': return Colors.error;
      case 'info': return Colors.info;
      default: return Colors.primary;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: Spacing.xs,
          paddingVertical: 2,
        };
      case 'large':
        return {
          paddingHorizontal: Spacing.md,
          paddingVertical: Spacing.sm,
        };
      default:
        return {
          paddingHorizontal: Spacing.sm,
          paddingVertical: Spacing.xs,
        };
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'small': return 10;
      case 'large': return 14;
      default: return 12;
    }
  };

  return (
    <View 
      style={[
        styles.badge,
        { backgroundColor: getBackgroundColor() },
        getSizeStyle()
      ]}
    >
      <Text 
        style={[
          styles.text,
          { fontSize: getTextSize() }
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

export default Badge;

const styles = StyleSheet.create({
  badge: {
    borderRadius: Spacing.borderRadiusSmall,
    alignSelf: 'flex-start',
  },

  text: {
    ...Typography.caption,
    color: Colors.white,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});