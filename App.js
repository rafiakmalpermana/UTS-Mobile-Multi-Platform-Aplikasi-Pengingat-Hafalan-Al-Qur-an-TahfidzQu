import React, { useState, useEffect, useCallback, useRef } from 'react';
import { StatusBar, Vibration } from 'react-native';
import {
  SafeAreaProvider,
  NavigationContainer,
  createNativeStackNavigator,
} from './src/navigation/StackNavigator';
import {
  INITIAL_SURAH_DATA,
  INITIAL_REMINDERS,
  normalizeTimeHHMM,
} from './src/data/initialData';
import { NotificationPopupBanner } from './src/components/NotificationPopupBanner';
import { HomeScreen } from './src/screens/HomeScreen';
import { DetailSurahScreen } from './src/screens/DetailSurahScreen';
import { JadwalPengingatScreen } from './src/screens/JadwalPengingatScreen';
import { StatistikScreen } from './src/screens/StatistikScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  // State Utama (Lifted State untuk dikirim via Props ke halaman & komponen anak)
  const [surahList, setSurahList] = useState(INITIAL_SURAH_DATA);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);
  const [targetHarian, setTargetHarian] = useState(10);
  const [capaianHariIni, setCapaianHariIni] = useState(4);
  const [activeNotification, setActiveNotification] = useState(null);

  // Menyimpan riwayat jadwal yang sudah berbunyi pada menit berjalan agar tidak berulang di menit yang sama
  const triggeredLogRef = useRef({});

  // Fungsi memunculkan notifikasi banner + getaran perangkat
  const triggerReminderNotification = useCallback((reminderItem) => {
    if (!reminderItem) return;
    try {
      Vibration.vibrate([0, 450, 180, 450]);
    } catch (e) {
      // Abaikan jika perangkat tidak mendukung getar
    }
    setActiveNotification({
      id: reminderItem.id,
      judul: reminderItem.judul,
      waktu: reminderItem.waktu,
      target: reminderItem.target,
    });
  }, []);

  // PENJADWAL OTOMATIS PRESISI 1 DETIK (1000ms):
  // Memeriksa setiap detik apakah jam sistem saat ini (HH:MM) sama dengan waktu pengingat yang aktif.
  // Begitu jam sistem menyentuh waktu yang disetting, notifikasi otomatis muncul!
  useEffect(() => {
    const checkScheduleEverySecond = () => {
      const now = new Date();
      const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const dateKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}_${currentHHMM}`;

      reminders.forEach((r) => {
        if (!r.aktif) return;
        const scheduledHHMM = normalizeTimeHHMM(r.waktu);
        if (scheduledHHMM && scheduledHHMM === currentHHMM) {
          const uniqueTriggerKey = `${r.id}_${dateKey}`;
          if (!triggeredLogRef.current[uniqueTriggerKey]) {
            triggeredLogRef.current[uniqueTriggerKey] = true;
            triggerReminderNotification(r);
          }
        }
      });
    };

    checkScheduleEverySecond();
    const intervalId = setInterval(checkScheduleEverySecond, 1000);
    return () => clearInterval(intervalId);
  }, [reminders, triggerReminderNotification]);

  // ============================================================================
  // HANDLER CRUD SURAH AL-QUR'AN (CREATE, UPDATE, DELETE)
  // ============================================================================
  const handleSaveSurah = useCallback((surahData) => {
    setSurahList((prevList) => {
      const exists = prevList.some((item) => item.id === surahData.id);
      if (exists) {
        return prevList.map((item) =>
          item.id === surahData.id ? { ...item, ...surahData } : item
        );
      }
      return [surahData, ...prevList];
    });
  }, []);

  const handleDeleteSurah = useCallback((surahId) => {
    setSurahList((prevList) => prevList.filter((item) => item.id !== surahId));
  }, []);

  const handleQuickIncrementAyat = useCallback((surahId) => {
    setSurahList((prevList) =>
      prevList.map((item) => {
        if (item.id === surahId && item.ayatDihafal < item.jumlahAyat) {
          return {
            ...item,
            ayatDihafal: item.ayatDihafal + 1,
            terakhirDibaca: 'Baru saja',
          };
        }
        return item;
      })
    );
    setCapaianHariIni((prev) => prev + 1);
  }, []);

  const handleUpdateSurahAyat = useCallback((surahId, jumlahBaru) => {
    setSurahList((prevList) =>
      prevList.map((item) =>
        item.id === surahId
          ? { ...item, ayatDihafal: jumlahBaru, terakhirDibaca: 'Baru saja' }
          : item
      )
    );
  }, []);

  const handleQuickMurojaah = useCallback((surahId) => {
    setSurahList((prevList) =>
      prevList.map((item) =>
        item.id === surahId
          ? {
              ...item,
              jumlahMurojaah: item.jumlahMurojaah + 1,
              terakhirDibaca: 'Hari ini',
            }
          : item
      )
    );
  }, []);

  const handleUpdateCatatanSurah = useCallback((surahId, catatanBaru) => {
    setSurahList((prevList) =>
      prevList.map((item) =>
        item.id === surahId ? { ...item, catatan: catatanBaru } : item
      )
    );
  }, []);

  // ============================================================================
  // HANDLER JADWAL PENGINGAT (MUNCUL OTOMATIS SAAT WAKTUNYA TIBA)
  // ============================================================================
  const handleToggleReminder = useCallback((reminderId) => {
    setReminders((prev) =>
      prev.map((r) => {
        if (r.id === reminderId) {
          const nextState = !r.aktif;
          // Reset log jika diaktifkan ulang agar bisa berbunyi lagi jika masih di menit yang sama
          if (nextState) {
            Object.keys(triggeredLogRef.current).forEach((k) => {
              if (k.startsWith(`${r.id}_`)) {
                delete triggeredLogRef.current[k];
              }
            });
          }
          return { ...r, aktif: nextState };
        }
        return r;
      })
    );
  }, []);

  const handleAddReminder = useCallback(({ judul, waktu, target }) => {
    const itemBaru = {
      id: `r_${Date.now()}`,
      judul,
      waktu,
      target,
      aktif: true,
      ikon: 'notifications-outline',
    };
    // Disimpan ke daftar jadwal aktif; penjadwal useEffect (1 detik) akan otomatis
    // memunculkan notifikasi tepat ketika jam sistem menyentuh waktu yang disetting!
    setReminders((prev) => [itemBaru, ...prev]);
  }, []);

  const handleDeleteReminder = useCallback((reminderId) => {
    setReminders((prev) => prev.filter((r) => r.id !== reminderId));
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#065F46" />

      {/* Popup Notifikasi Melayang (Muncul Otomatis Saat Jam Pengingat Tiba) */}
      <NotificationPopupBanner
        notification={activeNotification}
        onDismiss={() => setActiveNotification(null)}
        onOpenSchedule={() => setActiveNotification(null)}
      />

      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#065F46' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '700' },
          }}
        >
          <Stack.Screen
            name="Home"
            options={{ title: "TahfizhQu • Pengingat Hafalan Qur'an" }}
          >
            {(props) => (
              <HomeScreen
                {...props}
                surahList={surahList}
                reminders={reminders}
                targetHarian={targetHarian}
                capaianHariIni={capaianHariIni}
                onQuickIncrementAyat={handleQuickIncrementAyat}
                onQuickMurojaah={handleQuickMurojaah}
                onUpdateTargetHarian={setTargetHarian}
                onSaveSurah={handleSaveSurah}
                onDeleteSurah={handleDeleteSurah}
                onTriggerNotification={triggerReminderNotification}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="DetailSurah"
            options={{ title: 'Detail Hafalan & Tikrar Surah' }}
          >
            {(props) => (
              <DetailSurahScreen
                {...props}
                surahList={surahList}
                onUpdateSurahAyat={handleUpdateSurahAyat}
                onQuickMurojaah={handleQuickMurojaah}
                onUpdateCatatanSurah={handleUpdateCatatanSurah}
                onSaveSurah={handleSaveSurah}
                onDeleteSurah={handleDeleteSurah}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="JadwalPengingat"
            options={{ title: 'Jadwal Pengingat Murojaah' }}
          >
            {(props) => (
              <JadwalPengingatScreen
                {...props}
                reminders={reminders}
                onToggleReminder={handleToggleReminder}
                onAddReminder={handleAddReminder}
                onDeleteReminder={handleDeleteReminder}
                onTriggerNotification={triggerReminderNotification}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="Statistik"
            options={{ title: 'Evaluasi & Statistik Hafalan' }}
          >
            {(props) => (
              <StatistikScreen
                {...props}
                surahList={surahList}
                reminders={reminders}
                targetHarian={targetHarian}
                capaianHariIni={capaianHariIni}
              />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
