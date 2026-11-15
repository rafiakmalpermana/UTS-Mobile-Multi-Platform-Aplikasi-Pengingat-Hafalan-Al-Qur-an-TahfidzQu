import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SURAH_PRESETS } from '../data/initialData';
import { styles } from '../styles/appStyles';

export const SurahFormModal = ({
  visible,
  initialSurah,
  onClose,
  onSubmitSurah,
}) => {
  const isEditMode = Boolean(initialSurah);

  const [nomor, setNomor] = useState('');
  const [namaLatin, setNamaLatin] = useState('');
  const [namaArab, setNamaArab] = useState('');
  const [arti, setArti] = useState('');
  const [jumlahAyat, setJumlahAyat] = useState('');
  const [ayatDihafal, setAyatDihafal] = useState('0');
  const [juz, setJuz] = useState('30');
  const [catatan, setCatatan] = useState('');

  useEffect(() => {
    if (initialSurah) {
      setNomor(String(initialSurah.nomor));
      setNamaLatin(initialSurah.namaLatin);
      setNamaArab(initialSurah.namaArab || 'القرآن');
      setArti(initialSurah.arti);
      setJumlahAyat(String(initialSurah.jumlahAyat));
      setAyatDihafal(String(initialSurah.ayatDihafal));
      setJuz(String(initialSurah.juz));
      setCatatan(initialSurah.catatan || '');
    } else {
      setNomor('');
      setNamaLatin('');
      setNamaArab('');
      setArti('');
      setJumlahAyat('');
      setAyatDihafal('0');
      setJuz('30');
      setCatatan('');
    }
  }, [initialSurah, visible]);

  const handleApplyPreset = (preset) => {
    setNomor(String(preset.nomor));
    setNamaLatin(preset.namaLatin);
    setNamaArab(preset.namaArab);
    setArti(preset.arti);
    setJumlahAyat(String(preset.jumlahAyat));
    setJuz(String(preset.juz));
    setAyatDihafal('0');
    setCatatan(`Target hafalan baru QS. ${preset.namaLatin}.`);
  };

  const handleSave = () => {
    const numNomor = parseInt(nomor, 10);
    const numTotalAyat = parseInt(jumlahAyat, 10);
    const numHafal = parseInt(ayatDihafal || '0', 10);
    const numJuz = parseInt(juz || '30', 10);

    if (!namaLatin.trim() || !arti.trim() || isNaN(numNomor) || isNaN(numTotalAyat) || numTotalAyat <= 0) {
      Alert.alert(
        'Data Belum Lengkap',
        'Mohon isi Nomor Surah, Nama Latin, Arti, dan Jumlah Ayat dengan benar.'
      );
      return;
    }

    const validHafal = Math.max(0, Math.min(numTotalAyat, isNaN(numHafal) ? 0 : numHafal));

    onSubmitSurah({
      id: initialSurah ? initialSurah.id : `s_${Date.now()}`,
      nomor: numNomor,
      namaLatin: namaLatin.trim(),
      namaArab: namaArab.trim() || 'القرآن',
      arti: arti.trim(),
      jumlahAyat: numTotalAyat,
      ayatDihafal: validHafal,
      juz: isNaN(numJuz) ? 30 : numJuz,
      jumlahMurojaah: initialSurah ? initialSurah.jumlahMurojaah : 0,
      terakhirDibaca: initialSurah ? initialSurah.terakhirDibaca : 'Baru ditambahkan',
      catatan: catatan.trim() || 'Belum ada catatan khusus.',
    });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.modalTitle}>
              {isEditMode ? 'Edit Data Surah Al-Qur’an' : 'Tambah Surah Hafalan Baru'}
            </Text>
            <Text style={styles.modalSubtitle}>
              {isEditMode
                ? 'Perbarui informasi surah atau target ayat yang sedang dihafal.'
                : 'Isi data surah secara manual atau pilih preset cepat di bawah:'}
            </Text>

            {!isEditMode && (
              <>
                <Text style={styles.presetRowTitle}>Pilihan Cepat Surah Populer:</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={{ marginBottom: 6 }}
                >
                  {SURAH_PRESETS.map((p) => (
                    <TouchableOpacity
                      key={p.nomor}
                      style={styles.presetChip}
                      onPress={() => handleApplyPreset(p)}
                    >
                      <Text style={styles.presetChipText}>
                        {p.nomor}. {p.namaLatin} ({p.jumlahAyat})
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </>
            )}

            <View style={styles.formRowTwoCols}>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Nomor Surah (1-114)</Text>
                <TextInput
                  style={styles.formInput}
                  keyboardType="numeric"
                  placeholder="Contoh: 36"
                  value={nomor}
                  onChangeText={setNomor}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Juz (1-30)</Text>
                <TextInput
                  style={styles.formInput}
                  keyboardType="numeric"
                  placeholder="Contoh: 22"
                  value={juz}
                  onChangeText={setJuz}
                />
              </View>
            </View>

            <View style={styles.formRowTwoCols}>
              <View style={{ flex: 1.3 }}>
                <Text style={styles.formLabel}>Nama Surah (Latin)</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Contoh: Yasin"
                  value={namaLatin}
                  onChangeText={setNamaLatin}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Kaligrafi Arab</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="Contoh: يس"
                  value={namaArab}
                  onChangeText={setNamaArab}
                />
              </View>
            </View>

            <Text style={styles.formLabel}>Arti Nama Surah</Text>
            <TextInput
              style={styles.formInput}
              placeholder="Contoh: Yasin / Yang Maha Pemurah"
              value={arti}
              onChangeText={setArti}
            />

            <View style={styles.formRowTwoCols}>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Jumlah Total Ayat</Text>
                <TextInput
                  style={styles.formInput}
                  keyboardType="numeric"
                  placeholder="Contoh: 83"
                  value={jumlahAyat}
                  onChangeText={setJumlahAyat}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Ayat Sudah Dihafal</Text>
                <TextInput
                  style={styles.formInput}
                  keyboardType="numeric"
                  placeholder="0"
                  value={ayatDihafal}
                  onChangeText={setAyatDihafal}
                />
              </View>
            </View>

            <Text style={styles.formLabel}>Catatan Evaluasi / Tajwid</Text>
            <TextInput
              style={styles.formInput}
              placeholder="Catatan makhraj atau target setoran..."
              value={catatan}
              onChangeText={setCatatan}
            />

            <View style={styles.modalActionRow}>
              <TouchableOpacity style={styles.btnModalCancel} onPress={onClose}>
                <Text style={styles.btnModalCancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnModalSave} onPress={handleSave}>
                <Text style={styles.btnModalSaveText}>
                  {isEditMode ? 'Simpan Perubahan' : 'Tambah Surah'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
