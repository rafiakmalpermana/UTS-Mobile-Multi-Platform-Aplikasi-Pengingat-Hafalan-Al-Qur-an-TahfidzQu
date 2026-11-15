import React, { useMemo } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { SafeAreaView } from '../navigation/StackNavigator';
import { styles } from '../styles/appStyles';

const APP_LOGO = require('../../assets/logo.png');

export const StatistikScreen = ({ surahList, reminders, targetHarian }) => {
  const stats = useMemo(() => {
    const totalAyatDihafal = surahList.reduce((acc, s) => acc + s.ayatDihafal, 0);
    const totalAyatSemua = surahList.reduce((acc, s) => acc + s.jumlahAyat, 0);
    const totalMurojaah = surahList.reduce((acc, s) => acc + s.jumlahMurojaah, 0);
    const sudahHafal = surahList.filter((s) => s.ayatDihafal >= s.jumlahAyat).length;
    const sedangDihafal = surahList.filter(
      (s) => s.ayatDihafal > 0 && s.ayatDihafal < s.jumlahAyat
    ).length;
    const belumHafal = surahList.filter((s) => s.ayatDihafal === 0).length;
    const sisaAyat = Math.max(0, totalAyatSemua - totalAyatDihafal);
    const estimasiHariSelesai =
      targetHarian > 0 ? Math.ceil(sisaAyat / targetHarian) : 0;

    return {
      totalAyatDihafal,
      totalAyatSemua,
      totalMurojaah,
      sudahHafal,
      sedangDihafal,
      belumHafal,
      sisaAyat,
      estimasiHariSelesai,
      jadwalAktif: reminders.filter((r) => r.aktif).length,
    };
  }, [surahList, reminders, targetHarian]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.detailScrollContainer}>
        <View style={styles.detailHeroCard}>
          <Image source={APP_LOGO} style={styles.detailLogoHero} />
          <Text style={styles.detailLatinBig}>Laporan Capaian TahfizhQu</Text>
          <Text style={styles.detailSubInfo}>
            Rafi Akmal Permana • NIM 2430511065 • TI 5B UMMI
          </Text>
        </View>

        <View style={styles.statsGridContainer}>
          <View style={styles.statCardItem}>
            <Text style={styles.statBigVal}>{stats.sudahHafal}</Text>
            <Text style={styles.statLabelText}>Surah Selesai (Mutqin)</Text>
          </View>
          <View style={styles.statCardItem}>
            <Text style={styles.statBigVal}>{stats.sedangDihafal}</Text>
            <Text style={styles.statLabelText}>Surah Sedang Dihafal</Text>
          </View>
          <View style={styles.statCardItem}>
            <Text style={styles.statBigVal}>{stats.totalMurojaah}x</Text>
            <Text style={styles.statLabelText}>Total Sesi Murojaah</Text>
          </View>
          <View style={styles.statCardItem}>
            <Text style={styles.statBigVal}>{stats.estimasiHariSelesai} Hari</Text>
            <Text style={styles.statLabelText}>Estimasi Tuntas Target</Text>
          </View>
        </View>

        <View style={styles.counterControlCard}>
          <Text style={styles.sectionCardTitle}>Rincian Progres per Surah</Text>
          {surahList.map((s) => {
            const p = Math.round((s.ayatDihafal / s.jumlahAyat) * 100);
            return (
              <View key={s.id} style={styles.statSurahRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.statSurahName}>
                    {s.nomor}. QS. {s.namaLatin} ({s.ayatDihafal}/{s.jumlahAyat} Ayat)
                  </Text>
                  <View style={styles.miniProgressBg}>
                    <View style={[styles.miniProgressFill, { width: `${p}%` }]} />
                  </View>
                </View>
                <Text style={styles.statSurahPercent}>{p}%</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
