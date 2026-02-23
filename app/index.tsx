import { Feather } from '@expo/vector-icons';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { FlatList } from 'react-native-gesture-handler';
import { AddTaskForm } from '../src/components/AddTaskForm';
import { CalendarView } from '../src/components/CalendarView';
import { TaskCard } from '../src/components/TaskCard';
import { BorderRadius, Colors, Shadows, Spacing } from '../src/constants/theme';
import { useTaskStore } from '../src/store/taskStore';
import { Task } from '../src/types/index';

const getToday = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getYesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
};

// Calculate streak: consecutive days with all tasks completed
const calculateStreak = (tasksByDate: Record<string, Task[]>) => {
  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const tasks = tasksByDate[dateStr];
    if (!tasks || tasks.length === 0) {
      // Skip today if no tasks yet
      if (i === 0) continue;
      break;
    }

    const allComplete = tasks.every((t) => t.progress === 100);
    if (allComplete) {
      streak++;
    } else {
      if (i === 0) continue; // Don't break streak for today's incomplete
      break;
    }
  }

  return streak;
};

export default function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [showForm, setShowForm] = useState(false);

  // Bottom Sheet
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['40%', '90%'], []);

  const tasksByDate = useTaskStore((s) => s.tasksByDate);
  const addTask = useTaskStore((s) => s.addTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const toggleSubtask = useTaskStore((s) => s.toggleSubtask);
  const updateTaskProgress = useTaskStore((s) => s.updateTaskProgress);
  const getIncompleteTasks = useTaskStore((s) => s.getIncompleteTasksForDate);

  const tasks = tasksByDate[selectedDate] || [];
  const completedCount = tasks.filter((t) => t.progress === 100).length;
  const streak = calculateStreak(tasksByDate);

  // Check carry-over on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const yesterday = getYesterday();
      const incomplete = getIncompleteTasks(yesterday);

      if (incomplete.length > 0) {
        Alert.alert(
          "Unfinished Business",
          `You have ${incomplete.length} incomplete tasks from yesterday. Move them to today?`,
          [
            { text: "No", style: "cancel" },
            {
              text: "Yes, move them",
              onPress: () => {
                incomplete.forEach(task => {
                  deleteTask(yesterday, task.id);
                  const newTask: Task = {
                    ...task,
                    date: getToday(),
                    id: Date.now().toString() + Math.random().toString().slice(2, 5)
                  };
                  addTask(getToday(), newTask);
                });
                Alert.alert("Moved!", "Your tasks have been moved to today.");
              }
            }
          ]
        );
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Open sheet on date select
  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    bottomSheetRef.current?.expand();
  };

  const handleAddTask = (task: Task) => {
    addTask(selectedDate, task);
    setShowForm(false);
    bottomSheetRef.current?.expand();
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Gradient Header */}
      <LinearGradient
        colors={[Colors.headerGradientStart, Colors.headerGradientEnd, Colors.background]}
        locations={[0, 0.6, 1]}
        style={styles.headerGradient}
      >
        <View style={styles.appHeader}>
          <View>
            <Text style={styles.greeting}>{getGreeting()} 👋</Text>
            <Text style={styles.appTitle}>StreakMate</Text>
          </View>
          {streak > 0 && (
            <View style={styles.streakBadge}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <Text style={styles.streakNumber}>{streak}</Text>
              <Text style={styles.streakLabel}>day{streak > 1 ? 's' : ''}</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      {/* Calendar */}
      <CalendarView
        selectedDate={selectedDate}
        tasksByDate={tasksByDate}
        onDateSelect={handleDateSelect}
      />

      {/* Summary Cards */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{tasks.length}</Text>
          <Text style={styles.summaryLabel}>Tasks</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryNumber, { color: Colors.success }]}>{completedCount}</Text>
          <Text style={styles.summaryLabel}>Done</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[styles.summaryNumber, { color: Colors.warning }]}>
            {tasks.length - completedCount}
          </Text>
          <Text style={styles.summaryLabel}>Remaining</Text>
        </View>
      </View>

      {/* Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.sheetHandle}
      >
        <BottomSheetView style={styles.sheetContent}>
          {/* Sheet Header */}
          <View style={styles.sheetHeader}>
            <View>
              <Text style={styles.sheetTitle}>
                {selectedDate === getToday() ? "Today's Tasks" : formatDisplayDate(selectedDate)}
              </Text>
              <Text style={styles.sheetSub}>
                {tasks.length} tasks · {completedCount} done
              </Text>
            </View>
            <TouchableOpacity onPress={() => setShowForm(true)} style={styles.addButton}>
              <Feather name="plus" size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Task List */}
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }: { item: Task }) => (
              <TaskCard
                task={item}
                date={selectedDate}
                onToggleSubtask={(taskId: string, subtaskId: string) =>
                  toggleSubtask(selectedDate, taskId, subtaskId)
                }
                onUpdateProgress={(taskId: string, progress: number) =>
                  updateTaskProgress(selectedDate, taskId, progress)
                }
                onDelete={(taskId: string) => deleteTask(selectedDate, taskId)}
              />
            )}
            contentContainerStyle={styles.list}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIcon}>
                  <Feather name="clipboard" size={36} color={Colors.textMuted} />
                </View>
                <Text style={styles.emptyText}>No tasks yet</Text>
                <Text style={styles.emptySubText}>
                  Tap + to add your first task
                </Text>
              </View>
            }
          />
        </BottomSheetView>
      </BottomSheet>

      {/* Add Task Form */}
      {showForm && (
        <AddTaskForm
          date={selectedDate}
          onAdd={handleAddTask}
          onCancel={() => setShowForm(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // Header
  headerGradient: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 8 : 52,
    paddingBottom: 4,
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.large,
    paddingBottom: Spacing.medium,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '400',
    marginBottom: 2,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
  },
  // Streak Badge
  streakBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.medium,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  streakEmoji: {
    fontSize: 18,
  },
  streakNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
  },
  streakLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  // Summary
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.medium,
    gap: Spacing.small,
    marginTop: Spacing.medium,
    marginBottom: Spacing.small,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.medium,
    paddingVertical: Spacing.medium,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Sheet
  sheetBackground: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.large,
  },
  sheetHandle: {
    backgroundColor: Colors.textMuted,
    width: 40,
  },
  sheetContent: {
    flex: 1,
    paddingHorizontal: Spacing.medium,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: Spacing.medium,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    marginBottom: Spacing.medium,
    marginTop: Spacing.small,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  sheetSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
  // List
  list: {
    paddingBottom: 80,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    marginTop: Spacing.large,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  emptySubText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
