import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { fetchWithAuth } from '../services/api';

export default function TransactionDetailsScreen({ route }) {
  const { id } = route.params;
  const [transaction, setTransaction] = useState(null);

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const data = await fetchWithAuth(`/payments/${id}`);
        setTransaction(data);
      } catch (err) {
        console.error('Failed to load transaction:', err);
      }
    };

    fetchTransaction();
  }, []);

  if (!transaction) {
    return <ActivityIndicator style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaction Details</Text>
      <Text>Receiver: {transaction.receiver}</Text>
      <Text>Amount: ${transaction.amount}</Text>
      <Text>Status: {transaction.status}</Text>
      <Text>Method: {transaction.method}</Text>
      <Text>Date: {new Date(transaction.createdAt).toLocaleString()}</Text>
      <Text>ID: {transaction._id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
});
