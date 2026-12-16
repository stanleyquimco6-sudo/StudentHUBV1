import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useColorScheme,
  TouchableOpacity,
  Text,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { Button } from '../../components/Button';
import { InputField } from '../../components/InputField';
import { LoadingIndicator } from '../../components/LoadingIndicator';
import { useAuth } from '../../context/AuthContext';

/**
 * Login Screen
 * Allows users to sign in with email and password
 */
export default function LoginScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { login, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setErrors({});
      await login(email, password);
      // Navigation is handled by the auth flow in the root layout
      router.replace('/' as any);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      Alert.alert('Login Error', errorMessage);
      setErrors({ submit: errorMessage });
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingVertical: Spacing.screenPaddingVertical,
    },
    headerContainer: {
      alignItems: 'center',
      marginBottom: Spacing.xxxl,
    },
    logo: {
      width: 80,
      height: 80,
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: Spacing.lg,
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    logoText: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: Colors.white,
    },
    title: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
    },
    formContainer: {
      marginBottom: Spacing.xxxl,
    },
    inputGroup: {
      marginBottom: Spacing.lg,
    },
    label: {
      fontSize: FontSize.sm,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.sm,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    inputWrapper: {
      position: 'relative',
    },
    input: {
      paddingRight: Spacing.xl + 12,
    },
    passwordToggle: {
      position: 'absolute',
      right: Spacing.md,
      top: Spacing.sm,
      paddingHorizontal: Spacing.sm,
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
    },
    errorText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      marginTop: Spacing.xs,
      fontWeight: '500',
    },
    loginButton: {
      marginBottom: Spacing.lg,
      height: 48,
    },
    divider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: Spacing.xl,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
    },
    dividerText: {
      marginHorizontal: Spacing.md,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontSize: FontSize.sm,
    },
    linkContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: Spacing.lg,
    },
    linkText: {
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontSize: FontSize.base,
    },
    linkHighlight: {
      color: Colors.primary,
      fontWeight: '600',
      marginLeft: Spacing.xs,
    },
    forgotPasswordLink: {
      alignItems: 'flex-end',
      marginBottom: Spacing.lg,
    },
    forgotPasswordText: {
      color: Colors.primary,
      fontSize: FontSize.sm,
      fontWeight: '600',
    },
    errorAlert: {
      backgroundColor: Colors.danger + '15',
      borderLeftWidth: 4,
      borderLeftColor: Colors.danger,
      padding: Spacing.md,
      borderRadius: BorderRadius.md,
      marginBottom: Spacing.lg,
    },
    errorAlertText: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      fontWeight: '500',
    },
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>SH</Text>
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in with your email and password{'\n'}to access your learning dashboard</Text>
        </View>

        {/* Error Alert */}
        {errors.submit && (
          <View style={styles.errorAlert}>
            <Text style={styles.errorAlertText}>{errors.submit}</Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="student@university.edu"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors({ ...errors, email: '' });
                  }
                }}
                editable={!isLoading}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <View style={styles.passwordToggle}>
                <MaterialIcons
                  name="email"
                  size={18}
                  color={Colors.primary}
                />
              </View>
            </View>
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors({ ...errors, password: '' });
                  }
                }}
                editable={!isLoading}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
              >
                <MaterialIcons
                  name={showPassword ? 'visibility' : 'visibility-off'}
                  size={18}
                  color={Colors.primary}
                />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
          </View>

          {/* Forgot Password Link */}
          <View style={styles.forgotPasswordLink}>
            <TouchableOpacity>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          {isLoading ? (
            <LoadingIndicator size="large" color={Colors.primary} />
          ) : (
            <Button
              style={styles.loginButton}
              onPress={handleLogin}
              title="Sign In"
              variant="primary"
              size="medium"
            />
          )}
        </View>

        {/* Sign Up Link */}
        <View style={styles.linkContainer}>
          <Text style={styles.linkText}>Don&apos;t have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/auth/register')}>
            <Text style={styles.linkHighlight}>Create one</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
