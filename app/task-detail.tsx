import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    deleteTask,
    getTaskById,
    Task,
    updateTask,
} from '../lib/database';

type TaskStatus = 'pending' | 'completed';

export default function TaskDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState<TaskStatus>('pending');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const taskData = await getTaskById(parseInt(id));
      setTask(taskData);
      if (taskData) {
        setEditTitle(taskData.title);
        setEditDescription(taskData.description);
        setEditStatus(taskData.status);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load task details');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async () => {
    if (!editTitle.trim()) {
      Alert.alert('Error', 'Task title cannot be empty');
      return;
    }

    if (!task) return;

    setSaving(true);
    try {
      const success = await updateTask(
        task.id,
        editTitle,
        editDescription,
        editStatus
      );

      if (success) {
        Alert.alert('Success', 'Task updated successfully', [
          {
            text: 'OK',
            onPress: () => {
              setIsEditing(false);
              loadTask();
            },
          },
        ]);
      } else {
        Alert.alert('Error', 'Failed to update task');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = () => {
    if (!task) return;

    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            const success = await deleteTask(task.id);
            if (success) {
              Alert.alert('Success', 'Task deleted successfully', [
                {
                  text: 'OK',
                  onPress: () => router.back(),
                },
              ]);
            } else {
              Alert.alert('Error', 'Failed to delete task');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const toggleEditStatus = () => {
    setEditStatus(editStatus === 'pending' ? 'completed' : 'pending');
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!task) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Task not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (isEditing) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.form}>
            {/* Title Input */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Task Title *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter task title"
                placeholderTextColor="#999"
                value={editTitle}
                onChangeText={setEditTitle}
                editable={!saving}
              />
            </View>

            {/* Description Input */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter task description"
                placeholderTextColor="#999"
                value={editDescription}
                onChangeText={setEditDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                editable={!saving}
              />
            </View>

            {/* Status Selection */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Status</Text>
              <TouchableOpacity
                style={[
                  styles.statusButton,
                  {
                    backgroundColor:
                      editStatus === 'pending' ? '#FFC107' : '#4CAF50',
                  },
                ]}
                onPress={toggleEditStatus}
                disabled={saving}
              >
                <MaterialIcons
                  name={editStatus === 'completed' ? 'check-circle' : 'schedule'}
                  size={20}
                  color="#fff"
                />
                <Text style={styles.statusButtonText}>
                  {editStatus.charAt(0).toUpperCase() + editStatus.slice(1)}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={() => {
                  setIsEditing(false);
                  setEditTitle(task.title);
                  setEditDescription(task.description);
                  setEditStatus(task.status);
                }}
                disabled={saving}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleUpdateTask}
                disabled={saving}
              >
                <Text style={styles.saveButtonText}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >

      {/* Task Details Card */}
      <View style={styles.detailsCard}>
        {/* Task ID */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Task ID</Text>
          <Text style={styles.detailValue}>{task.id}</Text>
        </View>

        {/* Title */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Title</Text>
          <Text style={styles.detailValue}>{task.title}</Text>
        </View>

        {/* Description */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Description</Text>
          <Text style={styles.detailValue}>
            {task.description || 'No description provided'}
          </Text>
        </View>

        {/* Status */}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Status</Text>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  task.status === 'completed' ? '#00C89622' : '#F59E0B22',
              },
            ]}
          >
            <Text style={[styles.statusBadgeText, { color: task.status === 'completed' ? '#00C896' : '#F59E0B' }]}>
              {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
            </Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => setIsEditing(true)}
        >
          <MaterialIcons name="edit" size={20} color="#000" />
          <Text style={[styles.actionButtonText, { color: '#000' }]}>Edit Task</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={handleDeleteTask}
        >
          <MaterialIcons name="delete" size={20} color="#FF4444" />
          <Text style={[styles.actionButtonText, { color: '#FF4444' }]}>Delete Task</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0A0A0A' },
  errorText: { fontSize: 18, color: '#555', marginBottom: 16 },
  backButton: {
    backgroundColor: '#00C896',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  backButtonText: { color: '#000', fontSize: 16, fontWeight: '700' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: '#fff' },
  detailsCard: {
    backgroundColor: '#151515',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  detailRow: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E1E',
  },
  detailRow_last: { borderBottomWidth: 0, marginBottom: 0, paddingBottom: 0 },
  detailLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#555',
    marginBottom: 8,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  detailValue: { fontSize: 16, color: '#fff', fontWeight: '500' },
  statusBadge: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 10, alignSelf: 'flex-start' },
  statusBadgeText: { fontSize: 13, fontWeight: '700' },
  actionButtons: { gap: 12 },
  actionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  editButton: { backgroundColor: '#00C896' },
  deleteButton: { backgroundColor: '#1A1A1A', borderWidth: 1, borderColor: '#FF4444' },
  actionButtonText: { fontSize: 16, fontWeight: '700' },
  form: {
    backgroundColor: '#151515',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  formGroup: { marginBottom: 20 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#555',
    marginBottom: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: '#2A2A2A',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#0D0D0D',
  },
  textArea: { height: 120 },
  statusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  statusButtonText: { color: '#000', fontSize: 16, fontWeight: '700' },
  buttonContainer: { flexDirection: 'row', gap: 12, marginTop: 24 },
  button: { flex: 1, paddingVertical: 16, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  cancelButton: { backgroundColor: '#1A1A1A', borderWidth: 1, borderColor: '#2A2A2A' },
  saveButton: { backgroundColor: '#00C896' },
  cancelButtonText: { fontSize: 16, fontWeight: '700', color: '#666' },
  saveButtonText: { fontSize: 16, fontWeight: '700', color: '#000' },
});
