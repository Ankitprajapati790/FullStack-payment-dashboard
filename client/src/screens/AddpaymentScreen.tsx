import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { fetchWithAuth } from '../services/api';

export default function AddPaymentScreen({ navigation }) {
  const [form, setForm] = useState({
    amount: '',
    receiver: '',
    status: 'success',
    method: 'credit_card',
  });

  const handleChange = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async () => {
    try {
      await fetchWithAuth('/payments', 'POST', {
        ...form,
        amount: parseFloat(form.amount),
      });
      Alert.alert('Success', 'Payment added successfully');
      navigation.navigate('Transactions');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to add payment');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Payment</Text>
      <TextInput
        placeholder="Receiver"
        value={form.receiver}
        onChangeText={(v) => handleChange('receiver', v)}
        style={styles.input}
      />
      <TextInput
        placeholder="Amount"
        keyboardType="numeric"
        value={form.amount}
        onChangeText={(v) => handleChange('amount', v)}
        style={styles.input}
      />
      <TextInput
        placeholder="Status (success/failed/pending)"
        value={form.status}
        onChangeText={(v) => handleChange('status', v)}
        style={styles.input}
      />
      <TextInput
        placeholder="Method (credit_card, paypal, etc)"
        value={form.method}
        onChangeText={(v) => handleChange('method', v)}
        style={styles.input}
      />
      <Button title="Add Payment" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 12,
    borderRadius: 5,
  },
});
