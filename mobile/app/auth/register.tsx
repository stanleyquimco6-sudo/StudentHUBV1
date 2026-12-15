import React, { useState, useEffect } from 'react';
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
import { DebugInfo } from '../../components/DebugInfo';
import { useAuth } from '../../context/AuthContext';
import { testBackendConnectivity } from '../../utils/networkTest';

/**
 * Register Screen
 * Allows new users to create an account
 */
export default function RegisterScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { register, isLoading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [backendStatus, setBackendStatus] = useState<string | null>(null);

  // Test backend connectivity on screen load
  useEffect(() => {
    const checkBackendConnection = async () => {
      try {
        console.log('📋 Checking backend connection on register screen load...');
        const result = await testBackendConnectivity();
        
        if (result.reachable) {
          setBackendStatus('✅ Backend connected');
          console.log('Backend connection successful:', result);
        } else {
          setBackendStatus(`⚠️ Backend unreachable: ${result.error}`);
          console.log('Backend connection failed:', result);
        }
      } catch (error) {
        console.error('Error checking backend:', error);
        setBackendStatus('❓ Could not check backend connection');
      }
    };

    checkBackendConnection();
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the Terms and Conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setErrors({});
      await register(name, email, password, confirmPassword);
      // Navigation is handled by the auth flow
      router.replace('/' as any);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      Alert.alert('Registration Error', errorMessage);
      setErrors({ submit: errorMessage });
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollView: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingVertical: Spacing.screenPaddingVertical,
    },
    headerContainer: {
      alignItems: 'center',
      marginBottom: Spacing.xxl,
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
      marginBottom: Spacing.xxl,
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
    iconContainer: {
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
    termsContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginVertical: Spacing.lg,
      paddingHorizontal: Spacing.sm,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: BorderRadius.sm,
      borderWidth: 2,
      borderColor: errors.terms ? Colors.danger : Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: Spacing.md,
      marginTop: 2,
    },
    checkboxChecked: {
      backgroundColor: Colors.primary,
    },
    termsText: {
      flex: 1,
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.text : Colors.text,
      lineHeight: 20,
    },
    termsLink: {
      color: Colors.primary,
      fontWeight: '600',
    },
    termsError: {
      color: Colors.danger,
      fontSize: FontSize.sm,
      marginTop: Spacing.sm,
    },
    registerButton: {
      marginTop: Spacing.lg,
      marginBottom: Spacing.lg,
      height: 48,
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
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Debug Info */}
        <DebugInfo />

        {/* Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>SH</Text>
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join StudentHub to get started</Text>
        </View>

        {/* Error Alert */}
        {errors.submit && (
          <View style={styles.errorAlert}>
            <Text style={styles.errorAlertText}>{errors.submit}</Text>
          </View>
        )}

        {/* Backend Status */}
        {backendStatus && (
          <View style={[
            styles.errorAlert,
            backendStatus.startsWith('✅') ? { backgroundColor: Colors.success + '15', borderLeftColor: Colors.success } : {}
          ]}>
            <Text style={[
              styles.errorAlertText,
              backendStatus.startsWith('✅') ? { color: Colors.success } : {}
            ]}>
              {backendStatus}
            </Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Full Name Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="John Doe"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) {
                    setErrors({ ...errors, name: '' });
                  }
                }}
                editable={!isLoading}
                autoCapitalize="words"
              />
              <View style={styles.iconContainer}>
                <MaterialIcons name="person" size={18} color={Colors.primary} />
              </View>
            </View>
            {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
          </View>

          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="your@email.com"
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
              <View style={styles.iconContainer}>
                <MaterialIcons name="email" size={18} color={Colors.primary} />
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
                placeholder="Minimum 8 characters"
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
                style={styles.iconContainer}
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

          {/* Confirm Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
              <InputField
                style={styles.input}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword) {
                    setErrors({ ...errors, confirmPassword: '' });
                  }
                }}
                editable={!isLoading}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                style={styles.iconContainer}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <MaterialIcons
                  name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                  size={18}
                  color={Colors.primary}
                />
              </TouchableOpacity>
            </View>
            {errors.confirmPassword && (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            )}
          </View>

          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={[
                styles.checkbox,
                agreedToTerms && styles.checkboxChecked,
              ]}
              onPress={() => {
                setAgreedToTerms(!agreedToTerms);
                if (errors.terms) {
                  setErrors({ ...errors, terms: '' });
                }
              }}
            >
              {agreedToTerms && (
                <MaterialIcons name="check" size={12} color={Colors.white} />
              )}
            </TouchableOpacity>
            <Text style={styles.termsText}>
              I agree to the{' '}
              <Text style={styles.termsLink}>Terms and Conditions</Text> and{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </View>
          {errors.terms && <Text style={styles.termsError}>{errors.terms}</Text>}

          {/* Register Button */}
          {isLoading ? (
            <LoadingIndicator size="large" color={Colors.primary} />
          ) : (
            <Button
              style={styles.registerButton}
              onPress={handleRegister}
              title="Create Account"
              variant="primary"
              size="medium"
            />
          )}
        </View>

        {/* Sign In Link */}
        <View style={styles.linkContainer}>
          <Text style={styles.linkText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/auth/login')}>
            <Text style={styles.linkHighlight}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
