import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  avatar?: string;
  onAvatarPress?: () => void;
  showAvatar?: boolean;
  rightComponent?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({
  title = 'Good Morning 👋',
  subtitle = 'Hassan Ali',
  avatar,
  onAvatarPress,
  showAvatar = true,
  rightComponent
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.greeting}>{title}</Text>
        <Text style={styles.name}>{subtitle}</Text>
      </View>
      
      <View style={styles.rightSection}>
        {rightComponent}
        {showAvatar && (
          <TouchableOpacity 
            style={styles.avatarContainer}
            onPress={onAvatarPress}
            activeOpacity={0.8}
          >
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                  {subtitle.split(' ').map(n => n[0]).join('').toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },

  textContainer: {
    flex: 1,
  },

  greeting: {
    ...Typography.body1,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },

  name: {
    ...Typography.h2,
    color: Colors.primary,
  },

  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarContainer: {
    marginLeft: Spacing.md,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.primary,
  },

  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    ...Typography.body2,
    color: Colors.white,
    fontWeight: 'bold',
  },
});