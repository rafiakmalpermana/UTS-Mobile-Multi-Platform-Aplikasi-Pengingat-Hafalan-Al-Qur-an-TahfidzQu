import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getStatusHafalan } from '../data/initialData';
import { styles } from '../styles/appStyles';

export const SurahCard = ({
  surah,
  onPressDetail,
  onQuickIncrementAyat,
  onQuickMurojaah,
  onEditSurah,
  onDeleteSurah,
}) => {
  const status = getStatusHafalan(surah.ayatDihafal, surah.jumlahAyat);
  const persen = Math.round((surah.ayatDihafal / surah.jumlahAyat) * 100);

  const badgeColors = {
    'Sudah Hafal': { bg: '#D1FAE5', text: '#065F46', icon: 'checkmark-circle' },
    'Sedang Dihafal': { bg: '#FEF3C7', text: '#92400E', icon: 'time' },
    'Belum Hafal': { bg: '#F3F4F6', text: '#4B5563', icon: 'ellipse-outline' },
  }[status];

  return (
    <TouchableOpacity
      style={styles.surahCard}
      onPress={() => onPressDetail(surah.id)}
      activeOpacity={0.88}
    >
      <View style={styles.surahCardTop}>
        <View style={styles.nomorCircle}>
          <Text style={styles.nomorText}>{surah.nomor}</Text>
        </View>

        <View style={{ flex: 1, marginHorizontal: 10 }}>
          <View style={styles.surahTitleRow}>
            <Text style={styles.surahNamaLatin}>{surah.namaLatin}</Text>
            <Text style={styles.surahNamaArab}>{surah.namaArab}</Text>
          </View>
          <Text style={styles.surahMeta}>
            {surah.arti} • Juz {surah.juz} • {surah.jumlahAyat} Ayat
          </Text>
        </View>

        {/* Tombol CRUD Edit & Hapus Surah */}
        <View style={styles.crudIconRow}>
          <TouchableOpacity
            style={styles.btnCrudIcon}
            onPress={() => onEditSurah(surah)}
          >
            <Ionicons name="create-outline" size={16} color="#065F46" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnCrudIcon}
            onPress={() => onDeleteSurah(surah)}
          >
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.surahProgressSection}>
        <View style={styles.surahProgressRow}>
          <Text style={styles.surahProgressText}>
            Hafal: {surah.ayatDihafal} / {surah.jumlahAyat} Ayat ({persen}%)
          </Text>
          <View style={[styles.statusBadge, { backgroundColor: badgeColors.bg }]}>
            <Ionicons name={badgeColors.icon} size={13} color={badgeColors.text} />
            <Text style={[styles.statusBadgeText, { color: badgeColors.text }]}>
              {status}
            </Text>
          </View>
        </View>
        <View style={styles.miniProgressBg}>
          <View style={[styles.miniProgressFill, { width: `${persen}%` }]} />
        </View>
      </View>

      <View style={styles.surahCardFooter}>
        <View style={styles.murojaahInfoRow}>
          <Ionicons name="repeat" size={15} color="#047857" />
          <Text style={styles.murojaahCountText}>
            Murojaah: {surah.jumlahMurojaah}x ({surah.terakhirDibaca})
          </Text>
        </View>

        <View style={styles.quickActionRow}>
          {surah.ayatDihafal < surah.jumlahAyat && (
            <TouchableOpacity
              style={styles.btnQuickAddAyat}
              onPress={() => onQuickIncrementAyat(surah.id)}
            >
              <Ionicons name="add-circle-outline" size={15} color="#065F46" />
              <Text style={styles.btnQuickAddText}>+1 Ayat</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.btnQuickMurojaah}
            onPress={() => onQuickMurojaah(surah.id)}
          >
            <Ionicons name="checkmark-done" size={15} color="#FFFFFF" />
            <Text style={styles.btnQuickMurojaahText}>Murojaah</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
