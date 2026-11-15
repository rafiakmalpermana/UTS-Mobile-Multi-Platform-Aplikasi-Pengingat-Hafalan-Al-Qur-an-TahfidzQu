import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from '../navigation/StackNavigator';
import { AyahCounterControl } from '../components/AyahCounterControl';
import { SurahFormModal } from '../components/SurahFormModal';
import { getStatusHafalan } from '../data/initialData';
import { styles } from '../styles/appStyles';

export const DetailSurahScreen = ({
  route,
  navigation,
  surahList,
  onUpdateSurahAyat,
  onQuickMurojaah,
  onUpdateCatatanSurah,
  onSaveSurah,
  onDeleteSurah,
}) => {
  const { surahId } = route.params || {};
  const surah = surahList.find((item) => item.id === surahId) || surahList[0];

  const [tikrarCount, setTikrarCount] = useState(0);
  const [catatanLokal, setCatatanLokal] = useState(surah ? surah.catatan : '');
  const [editModalVisible, setEditModalVisible] = useState(false);

  useEffect(() => {
    if (surah) {
      setCatatanLokal(surah.catatan);
    }
  }, [surah]);

  if (!surah) {
    return (
      <View style={styles.centerContainer}>
        <Text>Data surah tidak ditemukan.</Text>
      </View>
    );
  }

  const status = getStatusHafalan(surah.ayatDihafal, surah.jumlahAyat);
  const persen = Math.round((surah.ayatDihafal / surah.jumlahAyat) * 100);

  const handleSimpanCatatan = () => {
    onUpdateCatatanSurah(surah.id, catatanLokal);
    Alert.alert('Tersimpan', 'Catatan evaluasi tajwid & hafalan berhasil diperbarui.');
  };

  const handleDeleteCurrentSurah = () => {
    Alert.alert(
      'Hapus Surah',
      `Yakin ingin menghapus QS. ${surah.namaLatin} dari daftar hafalan?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => {
            onDeleteSurah(surah.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.detailScrollContainer}>
        <View style={styles.detailHeroCard}>
          <Text style={styles.detailArabBig}>{surah.namaArab}</Text>
          <Text style={styles.detailLatinBig}>
            QS. {surah.namaLatin} (Surah ke-{surah.nomor})
          </Text>
          <Text style={styles.detailSubInfo}>
            Arti: "{surah.arti}" • Juz {surah.juz} • {surah.jumlahAyat} Ayat
          </Text>

          <View style={styles.detailBadgeStatus}>
            <Text style={styles.detailBadgeStatusText}>
              Status: {status} ({persen}%)
            </Text>
          </View>

          <View style={styles.detailCrudBtnRow}>
            <TouchableOpacity
              style={styles.btnDetailEdit}
              onPress={() => setEditModalVisible(true)}
            >
              <Ionicons name="create-outline" size={16} color="#065F46" />
              <Text style={styles.btnDetailEditText}>Edit Surah</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnDetailDelete}
              onPress={handleDeleteCurrentSurah}
            >
              <Ionicons name="trash-outline" size={16} color="#DC2626" />
              <Text style={styles.btnDetailDeleteText}>Hapus Surah</Text>
            </TouchableOpacity>
          </View>
        </View>

        <AyahCounterControl
          ayatDihafal={surah.ayatDihafal}
          jumlahAyat={surah.jumlahAyat}
          onTambahAyat={() =>
            onUpdateSurahAyat(surah.id, Math.min(surah.jumlahAyat, surah.ayatDihafal + 1))
          }
          onKurangAyat={() =>
            onUpdateSurahAyat(surah.id, Math.max(0, surah.ayatDihafal - 1))
          }
          onSetSelesaiSemua={() => onUpdateSurahAyat(surah.id, surah.jumlahAyat)}
        />

        <View style={styles.counterControlCard}>
          <Text style={styles.sectionCardTitle}>
            Penghitung Tikrar (Ulangan Lisan)
          </Text>
          <Text style={styles.sectionCardSubtitle}>
            Gunakan tombol di bawah saat mengulang bacaan ayat 10–20 kali agar hafalan kuat (mutqin).
          </Text>

          <View style={styles.tikrarBox}>
            <Text style={styles.tikrarCountValue}>{tikrarCount}x</Text>
            <Text style={styles.tikrarLabel}>Ulangan Sesi Ini</Text>
          </View>

          <View style={styles.tikrarBtnRow}>
            <TouchableOpacity
              style={styles.btnResetTikrar}
              onPress={() => setTikrarCount(0)}
            >
              <Ionicons name="refresh" size={18} color="#4B5563" />
              <Text style={styles.btnResetTikrarText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btnTambahTikrar}
              onPress={() => setTikrarCount((prev) => prev + 1)}
            >
              <Ionicons name="finger-print-outline" size={20} color="#FFFFFF" />
              <Text style={styles.btnTambahTikrarText}>Tambah Tikrar (+1)</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.btnSelesaiMurojaahDetail}
            onPress={() => {
              onQuickMurojaah(surah.id);
              Alert.alert(
                'Alhamdulillah!',
                `Sesi murojaah QS. ${surah.namaLatin} tercatat. Total murojaah: ${
                  surah.jumlahMurojaah + 1
                } kali.`
              );
            }}
          >
            <Ionicons name="checkmark-done-circle" size={20} color="#FFFFFF" />
            <Text style={styles.btnSelesaiMurojaahText}>
              Catat Selesai Sesi Murojaah ({surah.jumlahMurojaah}x)
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.counterControlCard}>
          <Text style={styles.sectionCardTitle}>Catatan Tajwid & Evaluasi Ayat</Text>
          <TextInput
            style={styles.textAreaCatatan}
            multiline
            numberOfLines={3}
            value={catatanLokal}
            onChangeText={setCatatanLokal}
            placeholder="Tulis catatan ayat yang sering lupa atau hukum tajwid..."
          />
          <TouchableOpacity
            style={styles.btnSimpanCatatan}
            onPress={handleSimpanCatatan}
          >
            <Ionicons name="save-outline" size={18} color="#FFFFFF" />
            <Text style={styles.btnSimpanCatatanText}>Simpan Catatan Evaluasi</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <SurahFormModal
        visible={editModalVisible}
        initialSurah={surah}
        onClose={() => setEditModalVisible(false)}
        onSubmitSurah={onSaveSurah}
      />
    </SafeAreaView>
  );
};
