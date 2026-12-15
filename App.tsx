import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { HumanAnatomyImage } from './src/components/HumanAnatomyImage';
import { ExerciseModal } from './src/components/ExerciseModal';
import { BACK_MUSCLES, FRONT_MUSCLES, MUSCLE_GROUPS, type MuscleGroupId } from './src/data/exercises';

const ACCENT = '#C6F36A';

function MainScreen() {
  const [bodyView, setBodyView] = useState<'front' | 'back'>('front');
  const [showZones, setShowZones] = useState(true);
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroupId | null>(null);
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleGroupId | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const activeMuscles = bodyView === 'front' ? FRONT_MUSCLES : BACK_MUSCLES;
  const activeInfo = hoveredMuscle ? MUSCLE_GROUPS[hoveredMuscle] : selectedMuscle ? MUSCLE_GROUPS[selectedMuscle] : null;
  const changeBodyView = (view: 'front' | 'back') => {
    setBodyView(view);
    setSelectedMuscle(null);
    setHoveredMuscle(null);
  };
  const handleSelectMuscle = (id: MuscleGroupId) => {
    setSelectedMuscle(id);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View style={styles.brandLockup}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>M</Text></View>
          <Text style={styles.kicker}>MUSCLE ATLAS</Text>
        </View>
        <View style={styles.toggleWrap} accessibilityRole="tablist">
          {(['front', 'back'] as const).map((view) => (
            <Pressable key={view} accessibilityRole="tab" accessibilityState={{ selected: bodyView === view }}
              onPress={() => changeBodyView(view)} style={[styles.toggleBtn, bodyView === view && styles.toggleBtnActive]}>
              <Text style={[styles.toggleText, bodyView === view && styles.toggleTextActive]}>
                {view === 'front' ? 'Front' : 'Back'}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.intro}>
        <Text style={styles.title}>Train with intention.</Text>
        <Text style={styles.subtitle}>Choose a muscle to explore focused exercises and form guidance.</Text>
      </View>

      <View style={styles.anatomyCard}>
        <View style={styles.cardTopRow}>
          <View style={styles.statusCluster}>
            <View style={[styles.liveDot, { backgroundColor: activeInfo?.accentColor ?? ACCENT }]} />
            <View style={styles.statusTextWrap}>
              <Text style={styles.eyebrow}>{activeInfo ? 'SELECTED MUSCLE' : 'EXPLORE MUSCLE GROUPS'}</Text>
              <Text numberOfLines={1} style={styles.viewTag}>
                {activeInfo ? `${activeInfo.name} · ${activeInfo.anatomicalName}` : bodyView === 'front' ? 'Anterior view' : 'Posterior view'}
              </Text>
            </View>
          </View>
          <Pressable accessibilityRole="switch" accessibilityLabel="Show muscle zones"
            accessibilityState={{ checked: showZones }} onPress={() => setShowZones((prev) => !prev)}
            style={({ pressed }) => [styles.modePill, showZones && styles.modePillActive, pressed && styles.pressed]}>
            <View style={[styles.switchDot, showZones && styles.switchDotActive]} />
            <Text style={[styles.modePillText, showZones && styles.modePillTextActive]}>{showZones ? 'Zones' : 'Clean'}</Text>
          </Pressable>
        </View>

        <View style={styles.stageBox}>
          <HumanAnatomyImage view={bodyView} selectedMuscle={selectedMuscle} showZones={showZones}
            onSelectMuscle={handleSelectMuscle} onHoverMuscle={setHoveredMuscle} />
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.footerIndicator} />
          <Text style={styles.footerHint}>Tap a highlighted area to see exercises</Text>
          <Text style={styles.tapIcon}>↗</Text>
        </View>
      </View>

      <View style={styles.quickBarWrap}>
        <View style={styles.quickHeader}>
          <View>
            <Text style={styles.quickLabel}>QUICK SELECT</Text>
            <Text style={styles.quickSubLabel}>Explore {bodyView === 'front' ? 'anterior' : 'posterior'} muscles</Text>
          </View>
          <Text style={styles.countLabel}>{activeMuscles.length} GROUPS</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillRow}>
          {activeMuscles.map((id) => {
            const info = MUSCLE_GROUPS[id];
            const isSelected = selectedMuscle === id;
            return (
              <Pressable key={id} accessibilityRole="button"
                accessibilityLabel={`${info.name}, ${info.exercises.length} exercises`}
                onPress={() => handleSelectMuscle(id)}
                style={({ pressed }) => [styles.musclePill,
                  isSelected && { borderColor: info.accentColor, backgroundColor: '#20271C' },
                  pressed && styles.pressed]}>
                <View style={[styles.pillDot, { backgroundColor: info.accentColor }]} />
                <Text style={styles.pillText}>{info.name}</Text>
                <Text style={styles.pillCount}>{info.exercises.length}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ExerciseModal muscleId={modalVisible ? selectedMuscle : null} onClose={() => setModalVisible(false)} />
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><MainScreen /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0B0D0B', paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingBottom: 18, gap: 10 },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandMark: { width: 28, height: 28, borderRadius: 9, backgroundColor: ACCENT, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: '#15190F', fontSize: 16, fontWeight: '900' },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: '#E5E9DF' },
  toggleWrap: { flexDirection: 'row', backgroundColor: '#171A16', borderRadius: 13, borderWidth: 1, borderColor: '#292E26', padding: 3 },
  toggleBtn: { minWidth: 54, alignItems: 'center', paddingHorizontal: 11, paddingVertical: 8, borderRadius: 10 },
  toggleBtnActive: { backgroundColor: ACCENT },
  toggleText: { fontSize: 12, fontWeight: '700', color: '#92988D' },
  toggleTextActive: { color: '#15190F' },
  intro: { paddingBottom: 18 },
  title: { fontSize: 27, lineHeight: 33, fontWeight: '800', color: '#F3F4EF', letterSpacing: -0.8 },
  subtitle: { fontSize: 13, lineHeight: 19, color: '#9A9F95', marginTop: 5, maxWidth: 330 },
  anatomyCard: { flex: 1, minHeight: 230, backgroundColor: '#111410', borderRadius: 26, borderWidth: 1, borderColor: '#262B23', paddingHorizontal: 15, paddingTop: 15, paddingBottom: 12, marginBottom: 19 },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 10 },
  statusCluster: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  statusTextWrap: { flex: 1 },
  liveDot: { width: 9, height: 9, borderRadius: 5 },
  eyebrow: { fontSize: 9, fontWeight: '800', letterSpacing: 1.2, color: '#777D71', marginBottom: 3 },
  viewTag: { fontSize: 13, fontWeight: '700', color: '#E9ECE4', flexShrink: 1 },
  modePill: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 7, borderRadius: 999, borderWidth: 1, borderColor: '#343A30', backgroundColor: '#1B1F19', paddingHorizontal: 11 },
  modePillActive: { borderColor: '#566A38', backgroundColor: '#252D1D' },
  switchDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#73796D' },
  switchDotActive: { backgroundColor: ACCENT },
  modePillText: { fontSize: 11, fontWeight: '700', color: '#A5AA9F' },
  modePillTextActive: { color: ACCENT },
  stageBox: { flex: 1, width: '100%' },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#252A22' },
  footerIndicator: { width: 5, height: 5, borderRadius: 3, backgroundColor: ACCENT },
  footerHint: { flex: 1, fontSize: 11, color: '#8D9387' },
  tapIcon: { fontSize: 16, color: '#B9C0B2', fontWeight: '600' },
  quickBarWrap: { paddingBottom: 8 },
  quickHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  quickLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.3, color: ACCENT },
  quickSubLabel: { fontSize: 12, color: '#858B80', marginTop: 3, textTransform: 'capitalize' },
  countLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 1, color: '#777D72' },
  pillRow: { gap: 9, paddingRight: 8, paddingBottom: 5 },
  musclePill: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#171A16', borderWidth: 1, borderColor: '#292E26', borderRadius: 15, paddingHorizontal: 13, paddingVertical: 9 },
  pressed: { opacity: 0.72 },
  pillDot: { width: 8, height: 8, borderRadius: 4 },
  pillText: { fontSize: 13, fontWeight: '700', color: '#F0F2EC' },
  pillCount: { minWidth: 20, textAlign: 'center', fontSize: 10, fontWeight: '800', color: '#A9B09F', backgroundColor: '#292E26', overflow: 'hidden', borderRadius: 7, paddingHorizontal: 5, paddingVertical: 3 },
});
