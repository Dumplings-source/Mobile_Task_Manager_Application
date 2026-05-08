import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { deleteTask, getAllTasks, Task } from '../../lib/database';

export default function TaskListScreen() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    setLoading(true);
    const allTasks = await getAllTasks();
    setTasks(allTasks);
    setLoading(false);
  };

  const handleDelete = (id: number, title: string) => {
    Alert.alert('Delete Task', `Delete "${title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const success = await deleteTask(id);
          if (success) {
            loadTasks();
          } else {
            Alert.alert('Error', 'Failed to delete task');
          }
        },
      },
    ]);
  };

  const renderTaskItem = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => router.push(`/task-detail?id=${item.id}`)}
      activeOpacity={0.8}
    >
      <View style={[styles.statusBar, { backgroundColor: item.status === 'completed' ? '#00C896' : '#F59E0B' }]} />
      <View style={styles.taskBody}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskDescription} numberOfLines={1}>
          {item.description || 'No description'}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'completed' ? '#00C89620' : '#F59E0B20' }]}>
          <Text style={[styles.statusText, { color: item.status === 'completed' ? '#00C896' : '#F59E0B' }]}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id, item.title)}>
        <MaterialIcons name="delete-outline" size={22} color="#444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tasks</Text>
        <Text style={styles.headerSub}>{tasks.length} task{tasks.length !== 1 ? 's' : ''} total</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#00C896" />
        </View>
      ) : tasks.length === 0 ? (
        <View style={styles.center}>
          <MaterialIcons name="assignment" size={60} color="#2A2A2A" />
          <Text style={styles.emptyTitle}>No tasks yet</Text>
          <Text style={styles.emptySub}>Create your first task to get started</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTaskItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => router.push('/(tabs)/add-tasks')}>
        <MaterialIcons name="add" size={28} color="#000" />
      </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0A0A0A' },
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16 },
  headerTitle: { color: '#fff', fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  headerSub: { color: '#555', fontSize: 14, marginTop: 4 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyTitle: { color: '#444', fontSize: 18, fontWeight: '700', marginTop: 16 },
  emptySub: { color: '#333', fontSize: 14, marginTop: 6 },
  list: { paddingHorizontal: 20, paddingBottom: 100 },
  taskCard: {
    backgroundColor: '#151515',
    borderRadius: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  statusBar: { width: 4, alignSelf: 'stretch' },
  taskBody: { flex: 1, padding: 16 },
  taskTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginBottom: 4 },
  taskDescription: { color: '#555', fontSize: 13, marginBottom: 10 },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  statusText: { fontSize: 12, fontWeight: '600' },
  deleteBtn: { padding: 16 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00C896',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00C896',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
});
