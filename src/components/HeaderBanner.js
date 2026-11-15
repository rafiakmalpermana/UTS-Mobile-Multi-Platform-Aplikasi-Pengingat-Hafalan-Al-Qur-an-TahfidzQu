import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/appStyles';

const APP_LOGO = require('../../assets/logo.png');

export const HeaderBanner = ({
  namaUser,
  pengingatBerikutnya,
  waktuSekarang,
  onOpenJadwal,
}) => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.headerTopRow}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={styles.greetingSub}>Assalamu’alaikum Warahmatullah,</Text>
          <Text style={styles.greetingTitle}>{namaUser}</Text>
          <Text style={styles.clockText}>Waktu Lokal: {waktuSekarang}</Text>
        </View>
        <Image source={APP_LOGO} style={styles.logoBannerImg} />
      </View>

      <TouchableOpacity
        style={styles.reminderAlertBox}
        onPress={onOpenJadwal}
        activeOpacity={0.85}
      >
        <View style={styles.reminderIconCircle}>
          <Ionicons name="notifications" size={20} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1, marginHorizontal: 10 }}>
          <Text style={styles.reminderAlertLabel}>PENGINGAT HAFALAN AKTIF</Text>
          <Text style={styles.reminderAlertTitle}>
            {pengingatBerikutnya
              ? `${pengingatBerikutnya.judul} • ${pengingatBerikutnya.waktu}`
              : 'Belum ada jadwal pengingat aktif'}
          </Text>
          {pengingatBerikutnya && (
            <Text style={styles.reminderAlertSub}>{pengingatBerikutnya.target}</Text>
          )}
        </View>
        <Ionicons name="chevron-forward" size={20} color="#A7F3D0" />
      </TouchableOpacity>
    </View>
  );
};