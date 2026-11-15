import React from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/appStyles';

export const FilterCategoryBar = ({
  searchQuery,
  onChangeSearch,
  selectedCategory,
  onSelectCategory,
}) => {
  const categories = ['Semua', 'Sedang Dihafal', 'Sudah Hafal', 'Belum Hafal'];

  return (
    <View style={styles.filterWrapper}>
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color="#6B7280" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari nama surah, nomor, atau arti..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={onChangeSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => onChangeSearch('')}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsScroll}
      >
        {categories.map((kategori) => {
          const aktif = selectedCategory === kategori;
          return (
            <TouchableOpacity
              key={kategori}
              style={[styles.chipButton, aktif && styles.chipButtonActive]}
              onPress={() => onSelectCategory(kategori)}
            >
              <Text style={[styles.chipText, aktif && styles.chipTextActive]}>
                {kategori}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};
