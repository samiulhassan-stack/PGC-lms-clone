import { TextStyle } from 'react-native';
import { Colors } from './colors';

export const Typography = {
  // Headings
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    color: Colors.textPrimary,
    lineHeight: 40,
  } as TextStyle,
  
  h2: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: Colors.textPrimary,
    lineHeight: 36,
  } as TextStyle,
  
  h3: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: Colors.textPrimary,
    lineHeight: 32,
  } as TextStyle,
  
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    lineHeight: 28,
  } as TextStyle,
  
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    lineHeight: 24,
  } as TextStyle,
  
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
    lineHeight: 22,
  } as TextStyle,
  
  // Body Text
  body1: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    color: Colors.textPrimary,
    lineHeight: 24,
  } as TextStyle,
  
  body2: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    color: Colors.textPrimary,
    lineHeight: 20,
  } as TextStyle,
  
  // Subtitles
  subtitle1: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: Colors.textPrimary,
    lineHeight: 24,
  } as TextStyle,
  
  subtitle2: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
    lineHeight: 20,
  } as TextStyle,
  
  // Captions and Labels
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    color: Colors.textSecondary,
    lineHeight: 16,
  } as TextStyle,
  
  overline: {
    fontSize: 10,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
    lineHeight: 16,
    textTransform: 'uppercase' as const,
    letterSpacing: 1.5,
  } as TextStyle,
  
  // Button Text
  button: {
    fontSize: 14,
    fontWeight: '600' as const,
    textTransform: 'uppercase' as const,
    letterSpacing: 1.25,
  } as TextStyle,
  
  // Special Text
  label: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: Colors.textSecondary,
    textTransform: 'uppercase' as const,
    letterSpacing: 1,
  } as TextStyle,
};