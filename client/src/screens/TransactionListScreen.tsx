import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Button,
} from 'react-native';
import { fetchWithAuth } from '../services/api';

export default function TransactionListScreen({ navigation }) {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({ status: '', method: '', from: '', to: '' });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchTransactions = async (reset = false) => {
    const params = new URLSearchParams({
      page: reset ? '1' : page.toString(),
      ...filters,
    });

    const data = await fetchWithAuth(`/payments?${params.toString()}`);
    if (reset) {
      setTransactions(data.items);
    } else {
      setTransactions((prev) => [...prev, ...data.items]);
    }
    setHasMore(data.items.length > 0);
  };

  useEffect(() => {
    fetchTransactions(true);
  }, [filters]);

  const handleLoadMore = () => {
    if (hasMore) {
      setPage((prev) => prev + 1);
      fetchTransactions();
    }
  };

  const handleApplyFilters = () => {
    setPage(1);
    fetchTransactions(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>

      {/* Filters */}
      <View style={styles.filters}>
        <TextInput placeholder="Status" value={filters.status} onChangeText={(text) => setFilters((f) => ({ ...f, status: text }))} style={styles.input} />
        <TextInput placeholder="Method" value={filters.method} onChangeText={(text) => setFilters((f) => ({ ...f, method: text }))} style={styles.input} />
        <TextInput placeholder="From (YYYY-MM-DD)" value={filters.from} onChangeText={(text) => setFilters((f) => ({ ...f, from: text }))} style={styles.input} />
        <TextInput placeholder="To (YYYY-MM-DD)" value={filters.to} onChangeText={(text) => setFilters((f) => ({ ...f, to: text }))} style={styles.input} />
        <Button title="Apply Filters" onPress={handleApplyFilters} />
      </View>

      {/* List */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('TransactionDetails', { id: item._id })}>
            <View style={styles.card}>
              <Text>Receiver: {item.receiver}</Text>
              <Text>Amount: ${item.amount}</Text>
              <Text>Status: {item.status}</Text>
              <Text>Method: {item.method}</Text>
            </View>
          </TouchableOpacity>
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  filters: { marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 8,
    padding: 10,
    borderRadius: 5,
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
});
