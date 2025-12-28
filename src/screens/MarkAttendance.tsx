import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { markAttendance, getWorkers, getSites } from '../services/api';

interface Worker {
  _id: string;
  name: string;
}

interface Site {
  _id: string;
  name: string;
}

interface MarkAttendanceProps {
  navigation: any;
}

const MarkAttendance: React.FC<MarkAttendanceProps> = ({ navigation }) => {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [selectedWorker, setSelectedWorker] = useState('');
  const [selectedSite, setSelectedSite] = useState('');
  const [status, setStatus] = useState('Present');

  useEffect(() => {
    fetchWorkers();
    fetchSites();
  }, []);

  const fetchWorkers = async () => {
    try {
      const response = await getWorkers();
      setWorkers(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch workers');
    }
  };

  const fetchSites = async () => {
    try {
      const response = await getSites();
      setSites(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch sites');
    }
  };

  const handleMark = async () => {
    if (!selectedWorker || !selectedSite) {
      Alert.alert('Error', 'Please select worker and site');
      return;
    }
    try {
      await markAttendance({
        worker: selectedWorker,
        site: selectedSite,
        date: new Date().toISOString().split('T')[0],
        status,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to mark attendance');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mark Attendance</Text>
      <Text>Worker:</Text>
      <Picker
        selectedValue={selectedWorker}
        onValueChange={(itemValue) => setSelectedWorker(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Select Worker" value="" />
        {workers.map((worker) => (
          <Picker.Item key={worker._id} label={worker.name} value={worker._id} />
        ))}
      </Picker>
      <Text>Site:</Text>
      <Picker
        selectedValue={selectedSite}
        onValueChange={(itemValue) => setSelectedSite(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Select Site" value="" />
        {sites.map((site) => (
          <Picker.Item key={site._id} label={site.name} value={site._id} />
        ))}
      </Picker>
      <Text>Status:</Text>
      <Picker
        selectedValue={status}
        onValueChange={(itemValue) => setStatus(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Present" value="Present" />
        <Picker.Item label="Absent" value="Absent" />
      </Picker>
      <TouchableOpacity style={styles.saveButton} onPress={handleMark}>
        <Text style={styles.saveButtonText}>Mark Attendance</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  picker: {
    height: 50,
    width: '100%',
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default MarkAttendance;