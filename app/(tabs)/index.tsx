import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function App() {
  const [employees, setEmployees] = useState([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  
  const handleAddEmployee = () => {
    if (!name.trim() || !email.trim() || !department.trim()) {
      Alert.alert('Missing Fields', 'Please fill out all fields before adding an employee.');
      return;
    }

    const newEmployee = {
      id: Date.now().toString(), 
      name: name,
      email: email,
      department: department,
    };

    setEmployees([...employees, newEmployee]);

    setName('');
    setEmail('');
    setDepartment('');
  };

  const handleDeleteEmployee = (id) => {
    const updatedEmployees = employees.filter((employee) => employee.id !== id);
    setEmployees(updatedEmployees);
  };

  
  const renderEmployeeRow = ({ item }) => (
    <View style={styles.tableRow}>
      <Text style={[styles.cell, styles.flex2]}>{item.name}</Text>
      <Text style={[styles.cell, styles.flex3]} numberOfLines={1}>{item.email}</Text>
      <Text style={[styles.cell, styles.flex1]}>{item.department}</Text>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => handleDeleteEmployee(item.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.header}>Employee Management</Text>

      {/* Step 1: Input Form */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Employee Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Department"
          value={department}
          onChangeText={setDepartment}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddEmployee}>
          <Text style={styles.addButtonText}>Add Employee</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.subHeader}>Employee Directory</Text>
        
        <View style={styles.tableHeader}>
          <Text style={[styles.headerCell, styles.flex2]}>Name</Text>
          <Text style={[styles.headerCell, styles.flex3]}>Email</Text>
          <Text style={[styles.headerCell, styles.flex1]}>Dept</Text>
          <Text style={[styles.headerCell, styles.actionCell]}>Action</Text>
        </View>

        <FlatList
          data={employees}
          keyExtractor={(item) => item.id}
          renderItem={renderEmployeeRow}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No employees found. Add one above!</Text>
          }
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  addButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
    marginBottom: 10,
  },
  headerCell: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#555',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cell: {
    fontSize: 12,
    color: '#333',
    paddingRight: 5,
  },
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  flex3: { flex: 3 },
  actionCell: {
    width: 60,
    textAlign: 'center',
  },
  deleteButton: {
    backgroundColor: '#DC3545',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 4,
    width: 60,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777',
    fontStyle: 'italic',
  }
});