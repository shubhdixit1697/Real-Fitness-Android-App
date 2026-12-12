import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { HumanAnatomyImage } from './src/components/HumanAnatomyImage';
import { ExerciseModal } from './src/components/ExerciseModal';
import {
  BACK_MUSCLES,
  FRONT_MUSCLES,
  MUSCLE_GROUPS,
  type MuscleGroupId,
} from './src/data/exercises';

function MainScreen() {
  const [bodyView, setBodyView] = useState<'front' | 'back'>('front');
  const [showZones, setShowZones] = useState(true);
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroupId | null>(null);
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleGroupId | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const activeMuscles = bodyView === 'front' ? FRONT_MUSCLES : BACK_MUSCLES;
  const activeInfo = hoveredMuscle
    ? MUSCLE_GROUPS[hoveredMuscle]
    : selectedMuscle
      ? MUSCLE_GROUPS[selectedMuscle]
      : null;

  const handleSelectMuscle = (id: MuscleGroupId) => {
    setSelectedMuscle(id);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar style="light" />

      {/* App Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>GYM & STRENGTH ATLAS</Text>
          <Text style={styles.title}>MuscleAtlas</Text>
        </View>

        {/* Front / Back Anatomy Switcher */}
        <View style={styles.toggleWrap}>
          <Pressable
            onPress={() => setBodyView('front')}
            style={[styles.toggleBtn, bodyView === 'front' && styles.toggleBtnActive]}
          >
            <Text
              style={[
                styles.toggleText,
                bodyView === 'front' && styles.toggleTextActive,
              ]}
            >
              Front
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setBodyView('back')}
            style={[styles.toggleBtn, bodyView === 'back' && styles.toggleBtnActive]}
          >
            <Text
              style={[
                styles.toggleText,
                bodyView === 'back' && styles.toggleTextActive,
              ]}
            >
              Back
            </Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Tap any muscle directly on the body to view exercises, looping GIFs & form cues.
      </Text>

      {/* Interactive Photo-Realistic Anatomy Stage */}
      <View style={styles.anatomyCard}>
        <View style={styles.cardTopRow}>
          <View style={styles.statusCluster}>
            <View
              style={[
                styles.liveDot,
                { backgroundColor: activeInfo ? activeInfo.accentColor : '#38BDF8' },
              ]}
            />
            <Text style={styles.viewTag}>
              {activeInfo
                ? `${activeInfo.name.toUpperCase()} — ${activeInfo.anatomicalName}`
                : bodyView === 'front'
                  ? 'ANTERIOR MUSCLE ANATOMY'
                  : 'POSTERIOR MUSCLE ANATOMY'}
            </Text>
          </View>

          <Pressable
            onPress={() => setShowZones((prev) => !prev)}
            style={({ pressed }) => [
              styles.modePill,
              showZones && styles.modePillActive,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.modePillText, showZones && styles.modePillTextActive]}>
              {showZones ? 'Zones On' : 'Clean View'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.stageBox}>
          <HumanAnatomyImage
            view={bodyView}
            selectedMuscle={selectedMuscle}
            showZones={showZones}
            onSelectMuscle={handleSelectMuscle}
            onHoverMuscle={setHoveredMuscle}
          />
        </View>
      </View>

      {/* Quick-Tap Muscle Group Pills */}
      <View style={styles.quickBarWrap}>
        <Text style={styles.quickLabel}>QUICK SELECT MUSCLE</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillRow}
        >
          {activeMuscles.map((id) => {
            const info = MUSCLE_GROUPS[id];
            const isSelected = selectedMuscle === id;
            return (
              <Pressable
                key={id}
                onPress={() => handleSelectMuscle(id)}
                style={({ pressed }) => [
                  styles.musclePill,
                  isSelected && {
                    borderColor: info.accentColor,
                    backgroundColor: '#1E293B',
                  },
                  pressed && styles.pressed,
                ]}
              >
                <View style={[styles.pillDot, { backgroundColor: info.accentColor }]} />
                <Text style={styles.pillText}>{info.name}</Text>
                <Text style={styles.pillCount}>{info.exercises.length}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Popup Exercise List Modal with Animated GIFs + Descriptions */}
      <ExerciseModal
        muscleId={modalVisible ? selectedMuscle : null}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    marginBottom: 4,
    gap: 8,
  },
  kicker: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#F97316',
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: -0.4,
  },
  toggleWrap: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 3,
  },
  toggleBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 9,
  },
  toggleBtnActive: {
    backgroundColor: '#F97316',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },
  toggleTextActive: {
    color: '#090D16',
  },
  subtitle: {
    fontSize: 12.5,
    lineHeight: 17,
    color: '#94A3B8',
    marginBottom: 10,
  },
  anatomyCard: {
    flex: 1,
    backgroundColor: '#050C17',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: 12,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  statusCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  viewTag: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#E2E8F0',
    flexShrink: 1,
  },
  modePill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#111827',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  modePillActive: {
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
  },
  modePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  modePillTextActive: {
    color: '#38BDF8',
  },
  stageBox: {
    flex: 1,
    width: '100%',
  },
  quickBarWrap: {
    paddingBottom: 8,
  },
  quickLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: '#64748B',
    marginBottom: 8,
  },
  pillRow: {
    gap: 8,
    paddingRight: 8,
  },
  musclePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1E293B',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.75,
  },
  pillDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  pillCount: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    backgroundColor: '#1E293B',
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
});
