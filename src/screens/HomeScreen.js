import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from '../navigation/StackNavigator';
import { HeaderBanner } from '../components/HeaderBanner';
import { ProgressSummaryCard } from '../components/ProgressSummaryCard';
import { FilterCategoryBar } from '../components/FilterCategoryBar';
import { SurahCard } from '../components/SurahCard';
import { SurahFormModal } from '../components/SurahFormModal';
import { getStatusHafalan } from '../data/initialData';
import { styles } from '../styles/appStyles';

export const HomeScreen = ({
  navigation,
  surahList,
  reminders,
  targetHarian,
  capaianHariIni,
  onQuickIncrementAyat,
  onQuickMurojaah,
  onUpdateTargetHarian,
  onSaveSurah,
  onDeleteSurah,
  onTriggerNotification,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [modalTargetVisible, setModalTargetVisible] = useState(false);
  const [inputTargetBaru, setInputTargetBaru] = useState(String(targetHarian));
  const [waktuSekarang, setWaktuSekarang] = useState('');

  // State untuk Modal CRUD Tambah / Edit Surah
  const [surahModalVisible, setSurahModalVisible] = useState(false);
  const [editingSurah, setEditingSurah] = useState(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const jam = String(now.getHours()).padStart(2, '0');
      const menit = String(now.getMinutes()).padStart(2, '0');
      setWaktuSekarang(`${jam}:${menit} WIB`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const ringkasan = useMemo(() => {
    const totalAyatDihafal = surahList.reduce((acc, item) => acc + item.ayatDihafal, 0);
    const totalAyatSemua = surahList.reduce((acc, item) => acc + item.jumlahAyat, 0);
    const surahSelesai = surahList.filter(
      (item) => item.ayatDihafal >= item.jumlahAyat
    ).length;
    const pengingatBerikutnya = reminders.find((r) => r.aktif) || null;

    return {
      totalAyatDihafal,
      totalAyatSemua,
      surahSelesai,
      totalSurah: surahList.length,
      pengingatBerikutnya,
    };
  }, [surahList, reminders]);

  const filteredSurahList = useMemo(() => {
    return surahList.filter((surah) => {
      const cocokNama =
        surah.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.arti.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(surah.nomor).includes(searchQuery);
      const status = getStatusHafalan(surah.ayatDihafal, surah.jumlahAyat);
      const cocokKategori =
        selectedCategory === 'Semua' || status === selectedCategory;
      return cocokNama && cocokKategori;
    });
  }, [surahList, searchQuery, selectedCategory]);

  const handleSimpanTarget = () => {
    const angka = parseInt(inputTargetBaru, 10);
    if (isNaN(angka) || angka <= 0) {
      Alert.alert('Input Tidak Valid', 'Masukkan target jumlah ayat harian minimal 1 ayat.');
      return;
    }
    onUpdateTargetHarian(angka);
    setModalTargetVisible(false);
  };

  const handleOpenAddSurah = () => {
    setEditingSurah(null);
    setSurahModalVisible(true);
  };

  const handleOpenEditSurah = (surah) => {
    setEditingSurah(surah);
    setSurahModalVisible(true);
  };

  const handleConfirmDeleteSurah = (surah) => {
    Alert.alert(
      'Hapus Surah',
      `Apakah Anda yakin ingin menghapus QS. ${surah.namaLatin} dari daftar hafalan?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => onDeleteSurah(surah.id),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={filteredSurahList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContentContainer}
        ListHeaderComponent={
          <>
            <HeaderBanner
              namaUser="Rafi Akmal Permana"
              pengingatBerikutnya={ringkasan.pengingatBerikutnya}
              waktuSekarang={waktuSekarang}
              onOpenJadwal={() => navigation.navigate('JadwalPengingat')}
              onTriggerNotifNow={(rem) => onTriggerNotification(rem)}
            />

            <ProgressSummaryCard
              totalAyatDihafal={ringkasan.totalAyatDihafal}
              totalAyatSemua={ringkasan.totalAyatSemua}
              surahSelesai={ringkasan.surahSelesai}
              totalSurah={ringkasan.totalSurah}
              targetHarian={targetHarian}
              capaianHariIni={capaianHariIni}
              onEditTarget={() => {
                setInputTargetBaru(String(targetHarian));
                setModalTargetVisible(true);
              }}
              onOpenStatistik={() => navigation.navigate('Statistik')}
            />

            <View style={styles.navMenuRow}>
              <TouchableOpacity
                style={styles.navMenuCardPrimary}
                onPress={handleOpenAddSurah}
              >
                <Ionicons name="add-circle" size={20} color="#FFFFFF" />
                <Text style={styles.navMenuTextPrimary}>Tambah Surah</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.navMenuCard}
                onPress={() => navigation.navigate('JadwalPengingat')}
              >
                <Ionicons name="alarm-outline" size={20} color="#065F46" />
                <Text style={styles.navMenuText}>Pengingat</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.navMenuCard}
                onPress={() => navigation.navigate('Statistik')}
              >
                <Ionicons name="pie-chart-outline" size={20} color="#065F46" />
                <Text style={styles.navMenuText}>Statistik</Text>
              </TouchableOpacity>
            </View>

            <FilterCategoryBar
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>
                Daftar Surah ({filteredSurahList.length})
              </Text>
              <TouchableOpacity
                style={styles.btnAddSurahHeader}
                onPress={handleOpenAddSurah}
              >
                <Ionicons name="add" size={16} color="#065F46" />
                <Text style={styles.btnAddSurahHeaderText}>Tambah Surat</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <SurahCard
            surah={item}
            onPressDetail={(surahId) =>
              navigation.navigate('DetailSurah', { surahId })
            }
            onQuickIncrementAyat={onQuickIncrementAyat}
            onQuickMurojaah={onQuickMurojaah}
            onEditSurah={handleOpenEditSurah}
            onDeleteSurah={handleConfirmDeleteSurah}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyStateBox}>
            <Ionicons name="document-text-outline" size={40} color="#9CA3AF" />
            <Text style={styles.emptyStateText}>
              Tidak ada surah yang sesuai dengan filter pencarian.
            </Text>
          </View>
        }
      />

      {/* Modal CRUD Tambah / Edit Surah */}
      <SurahFormModal
        visible={surahModalVisible}
        initialSurah={editingSurah}
        onClose={() => setSurahModalVisible(false)}
        onSubmitSurah={onSaveSurah}
      />

      {/* Modal Ubah Target Harian */}
      <Modal
        visible={modalTargetVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalTargetVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Atur Target Hafalan Harian</Text>
            <Text style={styles.modalSubtitle}>
              Tentukan target jumlah ayat yang ingin Anda hafal atau murojaah setiap hari:
            </Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="numeric"
              value={inputTargetBaru}
              onChangeText={setInputTargetBaru}
              placeholder="Contoh: 10"
            />
            <View style={styles.modalActionRow}>
              <TouchableOpacity
                style={styles.btnModalCancel}
                onPress={() => setModalTargetVisible(false)}
              >
                <Text style={styles.btnModalCancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnModalSave}
                onPress={handleSimpanTarget}
              >
                <Text style={styles.btnModalSaveText}>Simpan Target</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
