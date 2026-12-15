# StudentHub React Native - Developer Quick Reference

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on Android (Expo Go)
npm run android

# Run linting
npm run lint

# TypeScript check
npx tsc --noEmit
```

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout with AuthProvider |
| `app/(app)/_layout.tsx` | App layout with drawer navigation |
| `context/AuthContext.tsx` | Global authentication state |
| `services/` | API service layer |
| `constants/colors.ts` | Color palette |
| `constants/spacing.ts` | Spacing & typography system |
| `components/` | Reusable UI components |

## 🎨 Using the Design System

### Colors
```tsx
import { Colors } from '../constants';

<View style={{ backgroundColor: Colors.primary }}>
  <Text style={{ color: Colors.text }}>Text</Text>
</View>
```

### Spacing
```tsx
import { Spacing, BorderRadius, FontSize, Shadows } from '../constants';

<View style={{
  padding: Spacing.lg,
  borderRadius: BorderRadius.md,
  ...Shadows.md
}}>
  <Text style={{ fontSize: FontSize.base }}>Content</Text>
</View>
```

### Components
```tsx
import { Button, Card, InputField } from '../components';

<Card>
  <InputField 
    placeholder="Email" 
    value={email}
    onChangeText={setEmail}
  />
  <Button 
    title="Submit" 
    variant="primary"
    onPress={handleSubmit}
  />
</Card>
```

## 🔐 Authentication

### Using useAuth Hook
```tsx
import { useAuth } from '../context/AuthContext';

export default function MyScreen() {
  const { user, isLoading, login, logout } = useAuth();

  return (
    <>
      <Text>Welcome, {user?.name}</Text>
      <Button title="Logout" onPress={logout} />
    </>
  );
}
```

### Login Flow
```tsx
const handleLogin = async (email, password) => {
  try {
    await login(email, password);
    // Navigation happens automatically via isSignedIn check
  } catch (error) {
    Alert.alert('Login Failed', error.message);
  }
};
```

## 📡 API Calls

### Using Services
```tsx
import { taskService } from '../services';

// Get all tasks
const tasks = await taskService.getTasks();

// Create a task
await taskService.createTask({
  title: 'Study Math',
  description: 'Chapter 5',
  priority: 'high',
  status: 'pending'
});

// Update a task
await taskService.updateTask(taskId, { status: 'completed' });

// Delete a task
await taskService.deleteTask(taskId);
```

### Available Services
- `authService` - Login, register, logout, getCurrentUser
- `dashboardService` - Get dashboard statistics
- `taskService` - Task CRUD operations
- `noteService` - Note CRUD operations
- `gradeService` - Grade CRUD and statistics
- `studyPlanService` - Study plan CRUD

## 🧩 Creating a New Component

```tsx
import React from 'react';
import { StyleSheet, View, Text, useColorScheme } from 'react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const styles = StyleSheet.create({
    container: {
      backgroundColor: isDark ? Colors.dark.surface : Colors.surface,
      padding: Spacing.lg,
      borderRadius: BorderRadius.md,
      ...Shadows.md,
    },
    text: {
      color: isDark ? Colors.dark.text : Colors.text,
      fontSize: 16,
    },
  });

  return (
    <View style={styles.container} onTouchEnd={onPress}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

// Export in components/index.ts
export { MyComponent } from './MyComponent';
```

## 📱 Responsive Design

### Mobile-First Approach
```tsx
import { Dimensions, useWindowDimensions } from 'react-native';

export default function ResponsiveScreen() {
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 400;

  return (
    <View style={{
      paddingHorizontal: isSmallScreen ? Spacing.md : Spacing.lg,
      paddingVertical: isSmallScreen ? Spacing.md : Spacing.xl,
    }}>
      {/* Content */}
    </View>
  );
}
```

## 🌙 Dark Mode Support

All components automatically support dark mode:
```tsx
const colorScheme = useColorScheme(); // 'light' | 'dark' | null
const isDark = colorScheme === 'dark';

const backgroundColor = isDark ? Colors.dark.surface : Colors.surface;
const textColor = isDark ? Colors.dark.text : Colors.text;
```

## 🔄 Data Fetching Patterns

### With Loading State
```tsx
import { useState, useEffect } from 'react';
import { taskService } from '../services';
import { LoadingIndicator, EmptyState, Card } from '../components';

export default function TasksScreen() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingIndicator />;
  if (error) return <Text style={{ color: Colors.danger }}>{error}</Text>;
  if (tasks.length === 0) return <EmptyState 
    icon="checklist" 
    title="No Tasks" 
    message="Create your first task"
  />;

  return (
    <FlatList
      data={tasks}
      renderItem={({ item }) => <Card><Text>{item.title}</Text></Card>}
      keyExtractor={(item) => item.id.toString()}
    />
  );
}
```

## 🧪 Testing Components

### Mock Data
Use `constants/mockData.ts` for testing:
```tsx
import { mockTasks } from '../constants/mockData';

// In your component
const [tasks, setTasks] = useState(mockTasks);
```

## 📝 TypeScript Usage

### Common Types
```tsx
import { Task, Note, Grade, StudyPlan, User, DashboardStats } from '../types';

// Use in components
const task: Task = {
  id: 1,
  title: 'Study',
  status: 'pending',
  priority: 'high',
  // ... other properties
};
```

### Type-Safe Service Calls
```tsx
const fetchData = async (): Promise<Task[]> => {
  const tasks: Task[] = await taskService.getTasks();
  return tasks;
};
```

## 🐛 Debugging

### Debug Logs
Services include debug logs with emoji indicators:
- 🔐 Authentication events
- ✅ Successful API calls
- ❌ Errors
- ℹ️ Information

Enable in console to see requests:
```
🔐 login: Authenticating user...
✅ API Success: POST /api/login 200
```

### React Native Debugger
```bash
# Install
npm install -g react-native-debugger

# Run
react-native-debugger
```

## 📦 Adding Dependencies

**Important**: Only add dependencies if necessary.

For React Native packages:
```bash
npx expo install <package-name>
```

This ensures SDK compatibility.

## 🚨 Common Issues

### Issue: "Module not found" error
**Solution**: Make sure the import path is relative:
```tsx
// ✅ Correct
import { Button } from '../components';

// ❌ Wrong
import { Button } from 'components';
```

### Issue: Dark mode colors not changing
**Solution**: Always use `useColorScheme()` and Colors.dark:
```tsx
const isDark = useColorScheme() === 'dark';
const bg = isDark ? Colors.dark.surface : Colors.surface;
```

### Issue: API calls failing
**Solution**: Check:
1. Backend is running
2. API_BASE_URL is correct in `utils/api.ts`
3. Token is stored (check Debugger → Redux)
4. Network is reachable

### Issue: Components not updating
**Solution**: Make sure you're using state properly:
```tsx
const [state, setState] = useState(initialValue);
// Not: state = newValue
```

## 🎓 Best Practices

1. **Keep components small** - One responsibility per component
2. **Use TypeScript** - Always type your props and state
3. **DRY principle** - Use reusable components
4. **Error handling** - Always try-catch API calls
5. **Loading states** - Show loading indicators
6. **Empty states** - Handle empty data gracefully
7. **Dark mode** - Test all features in dark mode
8. **Performance** - Use FlatList for long lists, not ScrollView
9. **Accessibility** - Use semantic component names
10. **Documentation** - Add JSDoc comments to functions

## 📚 Useful Links

- [Expo Docs](https://docs.expo.dev)
- [Expo Router](https://docs.expo.dev/router/introduction)
- [React Native Docs](https://reactnative.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Design System Tokens](./constants/)

## 💡 Tips

- **Re-use the design system** - Don't hardcode colors/spacing
- **Check existing components** - Similar UI might already exist
- **Use screens for organization** - Keep app folder structure clean
- **Services for all API** - Don't make axios calls in components
- **Context for global state** - Use context, not Redux initially

---

**Happy coding! 🚀**

For questions about specific features, check the RESTORATION_SUMMARY.md or visit the components that implement them.

