import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/appStyles';

const APP_LOGO = require('../../assets/logo.png');

export const NotificationPopupBanner = ({
  notification,
  onDismiss,
  onOpenSchedule,
}) => {
  if (!notification) return null;

  return (
    <View style={styles.notifPopupWrapper}>
      <View style={styles.notifPopupCard}>
        <View style={styles.notifTopRow}>
          <Image source={APP_LOGO} style={styles.notifLogoImg} />
          <View style={{ flex: 1 }}>
            <View style={styles.notifBadgeHeader}>
              <Text style={styles.notifAppLabel}>
                TAHFIZHQU • NOTIFIKASI PENGINGAT AKTIF
              </Text>
              <Text style={styles.notifTimeTag}>{notification.waktu}</Text>
            </View>
            <Text style={styles.notifMainTitle}>{notification.judul}</Text>
            <Text style={styles.notifTargetText}>
              Target: {notification.target}
            </Text>
          </View>
        </View>

        <View style={styles.notifActionRow}>
          <TouchableOpacity style={styles.notifBtnDismiss} onPress={onDismiss}>
            <Text style={styles.notifBtnDismissText}>Tutup</Text>
          </TouchableOpacity>
          {onOpenSchedule && (
            <TouchableOpacity
              style={styles.notifBtnOpen}
              onPress={onOpenSchedule}
            >
              <Ionicons name="checkmark-circle" size={14} color="#FFFFFF" />
              <Text style={styles.notifBtnOpenText}>Siap Murojaah</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};
