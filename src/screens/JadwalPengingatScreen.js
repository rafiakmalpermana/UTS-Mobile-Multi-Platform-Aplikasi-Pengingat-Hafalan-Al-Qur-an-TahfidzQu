import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from '../navigation/StackNavigator';
import { normalizeTimeHHMM, getCountdownStatus } from '../data/initialData';
import { styles } from '../styles/appStyles';

export const JadwalPengingatScreen = ({
  reminders,
  onToggleReminder,
  onAddReminder,
  onDeleteReminder,
  onTriggerNotification,
}) => {
  const [judulBaru, setJudulBaru] = useState('');
  const [waktuBaru, setWaktuBaru] = useState('');
  const [targetBaru, setTargetBaru] = useState('');
  const [nowDate, setNowDate] = useState(new Date());

  // Jam digital real-time per detik agar hitung mundur notifikasi akurat
  useEffect(() => {
    const timer = setInterval(() => {
      setNowDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const jamSekarangLengkap = `${String(nowDate.getHours()).padStart(2, '0')}:${String(
    nowDate.getMinutes()
  ).padStart(2, '0')}:${String(nowDate.getSeconds()).padStart(2, '0')} WIB`;

  // Fungsi bantu isi cepat jam (+1 menit, +2 menit, +5 menit dari jam sekarang)
  const handleSetQuickTimeOffset = (offsetMinutes) => {
    const d = new Date(Date.now() + offsetMinutes * 60000);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    setWaktuBaru(`${hh}:${mm} WIB`);
    if (!judulBaru.trim()) {
      setJudulBaru(`Murojaah Terjadwal (${hh}:${mm})`);
    }
    if (!targetBaru.trim()) {
      setTargetBaru('Ulang 5 Ayat Hafalan & Tikrar');
    }
  };

  const handleTambahJadwal = () => {
    if (!judulBaru.trim() || !waktuBaru.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Mohon isi nama sesi pengingat dan jam pelaksanaan (contoh: 16:00).'
      );
      return;
    }

    const norm = normalizeTimeHHMM(waktuBaru);
    if (!norm) {
      Alert.alert(
        'Format Jam Tidak Valid',
        'Masukkan jam dengan format HH:MM (contoh: 05:00 atau 19:30).'
      );
      return;
    }

    const formattedTime = `${norm} WIB`;
    onAddReminder({
      judul: judulBaru.trim(),
      waktu: formattedTime,
      target: targetBaru.trim() || 'Murojaah 5 Ayat Pilihan',
    });

    setJudulBaru('');
    setWaktuBaru('');
    setTargetBaru('');

    Alert.alert(
      'Jadwal Pengingat Disimpan',
      `Pengingat "${judulBaru.trim()}" telah diaktifkan untuk pukul ${formattedTime}. Notifikasi akan muncul otomatis tepat saat jam mencapai ${norm}!`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.detailScrollContainer}>
        {/* Kartu Jam Digital Real-Time */}
        <View style={styles.infoBannerJadwal}>
          <Ionicons name="time" size={34} color="#065F46" />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.infoBannerTitle}>
              Jam Sistem Saat Ini: {jamSekarangLengkap}
            </Text>
            <Text style={styles.infoBannerDesc}>
              Notifikasi popup & getaran akan muncul secara otomatis tepat pada detik ketika jam sistem menyentuh waktu pengingat yang aktif.
            </Text>
          </View>
        </View>

        {/* Form Tambah Pengingat Baru di Atas agar Mudah Diatur */}
        <View style={styles.counterControlCard}>
          <Text style={styles.sectionCardTitle}>
            Atur & Tambah Jadwal Pengingat Otomatis
          </Text>
          <Text style={styles.sectionCardSubtitle}>
            Ketik jam secara manual (misal 11:05) atau gunakan tombol +1 Menit di bawah untuk menguji kemunculan notifikasi otomatis:
          </Text>

          <Text style={styles.presetRowTitle}>
            Isi Cepat Jam Pengingat (Untuk Tes Otomatis):
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 6 }}
          >
            <TouchableOpacity
              style={styles.presetChip}
              onPress={() => handleSetQuickTimeOffset(1)}
            >
              <Text style={styles.presetChipText}>+1 Menit dari Sekarang</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.presetChip}
              onPress={() => handleSetQuickTimeOffset(2)}
            >
              <Text style={styles.presetChipText}>+2 Menit dari Sekarang</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.presetChip}
              onPress={() => handleSetQuickTimeOffset(5)}
            >
              <Text style={styles.presetChipText}>+5 Menit dari Sekarang</Text>
            </TouchableOpacity>
          </ScrollView>

          <TextInput
            style={styles.formInput}
            placeholder="Nama Sesi (contoh: Murojaah Ba'da Ashar)"
            placeholderTextColor="#9CA3AF"
            value={judulBaru}
            onChangeText={setJudulBaru}
          />
          <TextInput
            style={styles.formInput}
            placeholder="Jam Pengingat Format HH:MM (contoh: 16:00)"
            placeholderTextColor="#9CA3AF"
            value={waktuBaru}
            onChangeText={setWaktuBaru}
          />
          <TextInput
            style={styles.formInput}
            placeholder="Target Bacaan (contoh: Ulang QS. An-Nazi'at 1-20)"
            placeholderTextColor="#9CA3AF"
            value={targetBaru}
            onChangeText={setTargetBaru}
          />
          <TouchableOpacity
            style={[styles.btnSimpanCatatan, { marginTop: 12 }]}
            onPress={handleTambahJadwal}
          >
            <Ionicons name="alarm-outline" size={18} color="#FFFFFF" />
            <Text style={styles.btnSimpanCatatanText}>
              Simpan & Jadwalkan Notifikasi Otomatis
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { marginBottom: 10, marginLeft: 4 }]}>
          Daftar Jadwal Pengingat ({reminders.length})
        </Text>

        {reminders.map((item) => {
          const countdownText = item.aktif
            ? getCountdownStatus(item.waktu, nowDate)
            : 'Pengingat Nonaktif';

          return (
            <View key={item.id} style={styles.reminderItemCard}>
              <View style={styles.reminderItemLeft}>
                <Ionicons
                  name={item.ikon || 'alarm-outline'}
                  size={24}
                  color={item.aktif ? '#065F46' : '#9CA3AF'}
                />
              </View>
              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <Text
                  style={[
                    styles.reminderItemTitle,
                    !item.aktif && { color: '#9CA3AF' },
                  ]}
                >
                  {item.judul}
                </Text>
                <Text style={styles.reminderItemTime}>{item.waktu}</Text>
                <Text style={styles.reminderItemTarget}>Target: {item.target}</Text>
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: '700',
                    color: item.aktif ? '#047857' : '#9CA3AF',
                    marginTop: 4,
                  }}
                >
                  ⏳ {countdownText}
                </Text>

                {item.aktif && (
                  <TouchableOpacity
                    style={styles.btnTestReminderCard}
                    onPress={() => onTriggerNotification(item)}
                  >
                    <Ionicons name="notifications" size={12} color="#065F46" />
                    <Text style={styles.btnTestReminderCardText}>
                      Tes Tampilan Notifikasi
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <Switch
                value={item.aktif}
                onValueChange={() => onToggleReminder(item.id)}
                trackColor={{ false: '#D1D5DB', true: '#6EE7B7' }}
                thumbColor={item.aktif ? '#065F46' : '#9CA3AF'}
              />
              <TouchableOpacity
                style={{ marginLeft: 8, padding: 4 }}
                onPress={() => onDeleteReminder(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color="#EF4444" />
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
