import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/appStyles';

export const AyahCounterControl = ({
  ayatDihafal,
  jumlahAyat,
  onTambahAyat,
  onKurangAyat,
  onSetSelesaiSemua,
}) => {
  return (
    <View style={styles.counterControlCard}>
      <Text style={styles.sectionCardTitle}>Kontrol Pencapaian Ayat</Text>
      <Text style={styles.sectionCardSubtitle}>
        Sesuaikan jumlah ayat yang sudah berhasil Anda hafalkan dengan lancar
      </Text>

      <View style={styles.counterRow}>
        <TouchableOpacity
          style={[styles.counterRoundBtn, ayatDihafal === 0 && styles.btnDisabled]}
          onPress={onKurangAyat}
          disabled={ayatDihafal === 0}
        >
          <Ionicons name="remove" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.counterNumberBox}>
          <Text style={styles.counterBigNumber}>{ayatDihafal}</Text>
          <Text style={styles.counterTotalLabel}>dari {jumlahAyat} Ayat</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.counterRoundBtn,
            ayatDihafal >= jumlahAyat && styles.btnDisabled,
          ]}
          onPress={onTambahAyat}
          disabled={ayatDihafal >= jumlahAyat}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {ayatDihafal < jumlahAyat && (
        <TouchableOpacity style={styles.btnMarkAllDone} onPress={onSetSelesaiSemua}>
          <Ionicons name="checkmark-done-circle-outline" size={18} color="#065F46" />
          <Text style={styles.btnMarkAllDoneText}>
            Tandai Seluruh Ayat ({jumlahAyat} Ayat) Sudah Dihafal
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
