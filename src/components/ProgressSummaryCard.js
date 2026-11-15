import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/appStyles';

export const ProgressSummaryCard = ({
  totalAyatDihafal,
  totalAyatSemua,
  surahSelesai,
  totalSurah,
  targetHarian,
  capaianHariIni,
  onEditTarget,
  onOpenStatistik,
}) => {
  const persentaseTotal =
    totalAyatSemua > 0 ? Math.round((totalAyatDihafal / totalAyatSemua) * 100) : 0;
  const persentaseHarian =
    targetHarian > 0 ? Math.min(100, Math.round((capaianHariIni / targetHarian) * 100)) : 0;

  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryHeaderRow}>
        <View>
          <Text style={styles.summaryTitle}>Progres Tahfizh & Murojaah</Text>
          <Text style={styles.summarySubtitle}>
            {surahSelesai} dari {totalSurah} Surah Mutqin ({persentaseTotal}%)
          </Text>
        </View>
        <TouchableOpacity style={styles.btnStatistikMini} onPress={onOpenStatistik}>
          <Ionicons name="bar-chart-outline" size={16} color="#065F46" />
          <Text style={styles.btnStatistikMiniText}>Statistik</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${persentaseTotal}%` }]} />
      </View>

      <View style={styles.metricsGrid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{totalAyatDihafal}</Text>
          <Text style={styles.metricLabel}>Total Ayat Dihafal</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>
            {capaianHariIni}/{targetHarian}
          </Text>
          <Text style={styles.metricLabel}>Target Ayat Hari Ini ({persentaseHarian}%)</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricBox}>
          <TouchableOpacity style={styles.btnUbahTarget} onPress={onEditTarget}>
            <Ionicons name="create-outline" size={16} color="#FFFFFF" />
            <Text style={styles.btnUbahTargetText}>Ubah Target</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
