import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { fetchWithAuth } from '../services/api';
import { LineChart } from 'react-native-chart-kit';

export default function DashboardScreen() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await fetchWithAuth('/payments/stats');
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats:', err);
      }
    };

    loadStats();
  }, []);

  if (!stats) {
    return <Text style={styles.loading}>Loading metrics...</Text>;
  }

  const chartWidth = Dimensions.get('window').width - 40;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.card}>
        <Text>Total Payments Today: {stats.todayPayments}</Text>
        <Text>This Week: {stats.weekPayments}</Text>
        <Text>Total Revenue: ${stats.totalRevenue}</Text>
        <Text>Failed Transactions: {stats.failedTransactions}</Text>
      </View>

      <Text style={styles.chartTitle}>Revenue Last 7 Days</Text>
      <LineChart
        data={{
          labels: stats.revenue.labels,
          datasets: [{ data: stats.revenue.values }],
        }}
        width={chartWidth}
        height={220}
        yAxisLabel="$"
        chartConfig={{
          backgroundGradientFrom: '#f1f1f1',
          backgroundGradientTo: '#e0e0e0',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(0, 128, 255, ${opacity})`,
          labelColor: () => '#333',
        }}
        bezier
        style={styles.chart}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fafafa',
    marginBottom: 20,
    elevation: 2,
  },
  chartTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  chart: { borderRadius: 10 },
  loading: { flex: 1, justifyContent: 'center', textAlign: 'center', paddingTop: 40 },
});
