import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getWorkers, deleteWorker } from '../services/api';

interface Worker {
  _id: string;
  name: string;
  phone: string;
  role: string;
}

interface WorkerListProps {
  navigation: any;
}

const WorkerList: React.FC<WorkerListProps> = ({ navigation }) => {
  const [workers, setWorkers] = useState<Worker[]>([]);

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const response = await getWorkers();
      setWorkers(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch workers');
    }
  };

  const handleDelete = async (id: string) => {
    Alert.alert('Delete Worker', 'Are you sure?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            await deleteWorker(id);
            fetchWorkers();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete worker');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Worker }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.phone} - {item.role}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => navigation.navigate('WorkerForm', { worker: item })}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item._id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('WorkerForm')}>
        <Text style={styles.addButtonText}>Add Worker</Text>
      </TouchableOpacity>
      <FlatList
        data={workers}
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
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  edit: {
    color: '#007bff',
  },
  delete: {
    color: '#dc3545',
  },
});

export default WorkerList;