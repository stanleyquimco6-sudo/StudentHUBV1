import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useColorScheme,
  TouchableOpacity,
  Text,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../constants';
import { Card } from '../../components/Card';
import { LoadingIndicator } from '../../components/LoadingIndicator';
import { EmptyState } from '../../components/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { taskService } from '../../services';

/**
 * Dashboard Screen
 * Main hub showing user's statistics and recent activities
 */
export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  });

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      // Fetch tasks from service
      const tasksData = await taskService.getTasks();
      setTasks(tasksData);

      // Calculate statistics
      const total = tasksData.length;
      const completed = tasksData.filter((t: any) => t.is_completed).length;
      const pending = total - completed;

      setStats({
        totalTasks: total,
        completedTasks: completed,
        pendingTasks: pending,
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadDashboardData();
    setIsRefreshing(false);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? Colors.dark.background : Colors.background,
    },
    scrollView: {
      paddingHorizontal: Spacing.screenPaddingHorizontal,
      paddingTop: Spacing.screenPaddingVertical,
    },
    headerSection: {
      marginBottom: Spacing.xxxl,
    },
    welcomeText: {
      fontSize: FontSize.base,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginBottom: Spacing.xs,
    },
    userNameText: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
    },
    sectionTitle: {
      fontSize: FontSize.lg,
      fontWeight: '700',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.md,
      marginTop: Spacing.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginBottom: Spacing.lg,
    },
    statCardWrapper: {
      flex: 1,
    },
    miniStatCard: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    miniStatValue: {
      fontSize: FontSize['2xl'],
      fontWeight: '700',
      color: Colors.primary,
      marginBottom: Spacing.xs,
    },
    miniStatLabel: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      fontWeight: '500',
      textAlign: 'center',
    },
    actionButtonsContainer: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginVertical: Spacing.lg,
    },
    actionButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.primary,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      gap: Spacing.sm,
    },
    actionButtonSecondary: {
      backgroundColor: isDark ? Colors.dark.border : Colors.border,
    },
    actionButtonText: {
      color: Colors.white,
      fontWeight: '600',
      fontSize: FontSize.sm,
    },
    actionButtonTextSecondary: {
      color: isDark ? Colors.dark.text : Colors.text,
    },
    recentTasksContainer: {
      marginVertical: Spacing.lg,
      marginBottom: Spacing.xxxl,
    },
    taskItem: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      borderRadius: BorderRadius.md,
      padding: Spacing.md,
      marginBottom: Spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.md,
      borderWidth: 1,
      borderColor: isDark ? Colors.dark.border : Colors.border,
    },
    taskCheckbox: {
      width: 24,
      height: 24,
      borderRadius: BorderRadius.sm,
      borderWidth: 2,
      borderColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    taskCheckboxCompleted: {
      backgroundColor: Colors.success,
      borderColor: Colors.success,
    },
    taskContent: {
      flex: 1,
    },
    taskTitle: {
      fontSize: FontSize.base,
      fontWeight: '600',
      color: isDark ? Colors.dark.text : Colors.text,
      marginBottom: Spacing.xs,
    },
    taskDescription: {
      fontSize: FontSize.sm,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
    taskDueDate: {
      fontSize: FontSize.xs,
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
      marginTop: Spacing.xs,
    },
    completedTaskText: {
      textDecorationLine: 'line-through',
      color: isDark ? Colors.dark.textSecondary : Colors.textSecondary,
    },
  });

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingIndicator fullScreen size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userNameText}>{user?.name || 'User'}</Text>
        </View>

        {/* Statistics Section */}
        <Text style={styles.sectionTitle}>Your Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCardWrapper}>
            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>{stats.totalTasks}</Text>
              <Text style={styles.miniStatLabel}>Total Tasks</Text>
            </View>
          </View>
          <View style={styles.statCardWrapper}>
            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>{stats.completedTasks}</Text>
              <Text style={styles.miniStatLabel}>Completed</Text>
            </View>
          </View>
          <View style={styles.statCardWrapper}>
            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>{stats.pendingTasks}</Text>
              <Text style={styles.miniStatLabel}>Pending</Text>
            </View>
          </View>
        </View>

        {/* Quick Action Buttons */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/tasks')}
          >
            <MaterialIcons name="add-task" size={18} color={Colors.white} />
            <Text style={styles.actionButtonText}>New Task</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonSecondary]}
            onPress={() => router.push('/notes')}
          >
            <MaterialIcons
              name="note-add"
              size={18}
              color={isDark ? Colors.dark.text : Colors.text}
            />
            <Text
              style={[styles.actionButtonText, styles.actionButtonTextSecondary]}
            >
              New Note
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Tasks Section */}
        <Text style={styles.sectionTitle}>Recent Tasks</Text>
        {tasks.length > 0 ? (
          <View style={styles.recentTasksContainer}>
            {tasks.slice(0, 5).map((task: any) => (
              <TouchableOpacity
                key={task.id}
                style={styles.taskItem}
                onPress={() => router.push(`/tasks`)}
              >
                <View
                  style={[
                    styles.taskCheckbox,
                    task.is_completed && styles.taskCheckboxCompleted,
                  ]}
                >
                  {task.is_completed && (
                    <MaterialIcons name="check" size={14} color={Colors.white} />
                  )}
                </View>
                <View style={styles.taskContent}>
                  <Text
                    style={[
                      styles.taskTitle,
                      task.is_completed && styles.completedTaskText,
                    ]}
                  >
                    {task.title || 'Untitled Task'}
                  </Text>
                  {task.description && (
                    <Text
                      style={[
                        styles.taskDescription,
                        task.is_completed && styles.completedTaskText,
                      ]}
                      numberOfLines={1}
                    >
                      {task.description}
                    </Text>
                  )}
                  {task.due_date && (
                    <Text style={styles.taskDueDate}>
                      Due: {new Date(task.due_date).toLocaleDateString()}
                    </Text>
                  )}
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={20}
                  color={isDark ? Colors.dark.textSecondary : Colors.textSecondary}
                />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Card style={{ marginTop: Spacing.md }}>
            <EmptyState
              icon="task"
              iconColor={Colors.primary}
              title="No tasks yet"
              description="Create your first task to get started"
              actionLabel="Create Task"
              onAction={() => router.push('/tasks')}
            />
          </Card>
        )}
      </ScrollView>
    </View>
  );
}
