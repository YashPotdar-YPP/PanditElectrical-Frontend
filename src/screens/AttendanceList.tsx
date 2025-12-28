import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getAttendance, deleteAttendance } from '../services/api';

interface Attendance {
  _id: string;
  worker: { name: string };
  site: { name: string };
  date: string;
  status: string;
}

interface AttendanceListProps {
  navigation: any;
}

const AttendanceList: React.FC<AttendanceListProps> = ({ navigation }) => {
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await getAttendance();
      setAttendance(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch attendance');
    }
  };

  const handleDelete = async (id: string) => {
    Alert.alert('Delete Attendance', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteAttendance(id);
            fetchAttendance();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete attendance');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Attendance }) => (
    <View style={styles.item}>
      <Text style={styles.worker}>{item.worker.name}</Text>
      <Text>{item.site.name} - {item.date} - {item.status}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleDelete(item._id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('MarkAttendance')}>
        <Text style={styles.addButtonText}>Mark Attendance</Text>
      </TouchableOpacity>
      <FlatList
        data={attendance}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  addButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  worker: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  delete: {
    color: '#dc3545',
  },
});

export default AttendanceList;