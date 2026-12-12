import React from 'react';
import {
  Image as RNImage,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';

interface ExerciseModalProps {
  muscleId: MuscleGroupId | null;
  onClose: () => void;
}

/**
 * Bottom-sheet / modal displaying exercises for the selected muscle group.
 * Each exercise card features a looping animated GIF demonstration above
 * its form description and coaching cues.
 */
export function ExerciseModal({ muscleId, onClose }: ExerciseModalProps) {
  if (!muscleId) {
    return null;
  }

  const group = MUSCLE_GROUPS[muscleId];

  return (
    <Modal
      visible={Boolean(muscleId)}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropTouch} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerTextWrap}>
              <View style={styles.badgeRow}>
                <View style={[styles.dot, { backgroundColor: group.accentColor }]} />
                <Text style={[styles.anatomicalLabel, { color: group.accentColor }]}>
                  {group.anatomicalName.toUpperCase()}
                </Text>
              </View>
              <Text style={styles.title}>{group.name} Exercises</Text>
              <Text style={styles.summary}>{group.summary}</Text>
            </View>
            <Pressable
              onPress={onClose}
              style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
              accessibilityLabel="Close exercise list"
            >
              <Text style={styles.closeBtnText}>✕</Text>
            </Pressable>
          </View>

          {/* Exercise List */}
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {group.exercises.map((ex, index) => (
              <View key={ex.id} style={styles.card}>
                {/* Card Top Meta */}
                <View style={styles.cardHeader}>
                  <View style={styles.titleCluster}>
                    <Text style={[styles.indexPill, { borderColor: group.accentColor, color: group.accentColor }]}>
                      0{index + 1}
                    </Text>
                    <View style={styles.nameCol}>
                      <Text style={styles.exerciseName}>{ex.name}</Text>
                      <Text style={styles.exerciseMeta}>
                        {ex.equipment} • {ex.setsReps}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.diffBadge}>
                    <Text style={styles.diffText}>{ex.difficulty}</Text>
                  </View>
                </View>

                {/* Small Animated GIF Demonstration */}
                <View style={styles.gifContainer}>
                  {Platform.OS === 'web' ? (
                    <RNImage
                      source={ex.gif}
                      style={styles.gifImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <ExpoImage
                      source={ex.gif}
                      style={styles.gifImage}
                      contentFit="contain"
                      autoplay
                    />
                  )}
                  <View style={styles.gifTag}>
                    <View style={[styles.liveDot, { backgroundColor: group.accentColor }]} />
                    <Text style={styles.gifTagText}>FORM DEMO</Text>
                  </View>
                </View>

                {/* Description Below GIF */}
                <Text style={styles.description}>{ex.description}</Text>

                {/* Key Form Cues */}
                <View style={styles.cuesRow}>
                  {ex.cues.map((cue) => (
                    <View key={cue} style={styles.cueChip}>
                      <Text style={styles.cueText}>✓ {cue}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.76)',
    justifyContent: 'flex-end',
  },
  backdropTouch: {
    flex: 1,
  },
  sheet: {
    maxHeight: '86%',
    backgroundColor: '#0B1120',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 1,
    borderColor: '#1E293B',
    paddingTop: 10,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#334155',
    alignSelf: 'center',
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 12,
  },
  headerTextWrap: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  anatomicalLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  summary: {
    fontSize: 13,
    lineHeight: 18,
    color: '#94A3B8',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  closeBtnText: {
    color: '#E2E8F0',
    fontSize: 15,
    fontWeight: '700',
  },
  list: {
    flexGrow: 0,
  },
  listContent: {
    gap: 14,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  titleCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  indexPill: {
    fontSize: 12,
    fontWeight: '800',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  nameCol: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  exerciseMeta: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  diffBadge: {
    backgroundColor: '#1E293B',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  diffText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  gifContainer: {
    alignSelf: 'center',
    width: 156,
    height: 156,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  gifImage: {
    width: 140,
    height: 140,
  },
  gifTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.86)',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  gifTagText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#E2E8F0',
    letterSpacing: 0.7,
  },
  description: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#E2E8F0',
    marginBottom: 10,
  },
  cuesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  cueChip: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  cueText: {
    fontSize: 11.5,
    color: '#93C5FD',
    fontWeight: '500',
  },
});
