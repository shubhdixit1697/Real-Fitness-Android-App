import React, { useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';

const FRONT_IMAGE = require('../../assets/anatomy-front.jpg');
const BACK_IMAGE = require('../../assets/anatomy-back.jpg');

interface HumanAnatomyImageProps {
  view: 'front' | 'back';
  selectedMuscle: MuscleGroupId | null;
  showZones: boolean;
  onSelectMuscle: (id: MuscleGroupId) => void;
  onHoverMuscle?: (id: MuscleGroupId | null) => void;
}

interface MuscleHotspot {
  id: MuscleGroupId;
  paths: string[];
}

const FRONT_HOTSPOTS: MuscleHotspot[] = [
  {
    id: 'shoulders',
    paths: [
      'M 148 53 C 136 55 130 64 132 76 L 144 74 C 147 67 149 59 148 53 Z',
      'M 212 53 C 224 55 230 64 228 76 L 216 74 C 213 67 211 59 212 53 Z',
    ],
  },
  {
    id: 'chest',
    paths: [
      'M 149 55 C 160 54 173 57 179 62 L 179 81 C 168 83 154 81 146 75 C 145 67 146 60 149 55 Z',
      'M 211 55 C 200 54 187 57 181 62 L 181 81 C 192 83 206 81 214 75 C 215 67 214 60 211 55 Z',
    ],
  },
  {
    id: 'biceps',
    paths: [
      'M 131 74 L 107 95 L 116 105 L 143 82 Z',
      'M 229 74 L 253 95 L 244 105 L 217 82 Z',
    ],
  },
  {
    id: 'forearms',
    paths: [
      'M 106 96 L 74 118 L 83 128 L 115 106 Z',
      'M 254 96 L 286 118 L 277 128 L 245 106 Z',
    ],
  },
  {
    id: 'abs',
    paths: [
      'M 164 83 L 196 83 L 194 128 L 180 140 L 166 128 Z',
    ],
  },
  {
    id: 'obliques',
    paths: [
      'M 147 84 L 163 85 L 164 129 L 152 126 C 147 112 146 98 147 84 Z',
      'M 213 84 L 197 85 L 196 129 L 208 126 C 213 112 214 98 213 84 Z',
    ],
  },
  {
    id: 'quads',
    paths: [
      'M 150 135 C 160 138 171 145 174 162 L 170 202 L 152 202 C 145 182 145 154 150 135 Z',
      'M 210 135 C 200 138 189 145 186 162 L 190 202 L 208 202 C 215 182 215 154 210 135 Z',
    ],
  },
  {
    id: 'calves',
    paths: [
      'M 151 214 L 169 214 L 167 239 L 150 239 Z',
      'M 191 214 L 209 214 L 210 239 L 193 239 Z',
    ],
  },
];

const BACK_HOTSPOTS: MuscleHotspot[] = [
  {
    id: 'traps',
    paths: [
      'M 171 42 L 189 42 L 204 53 L 180 84 L 156 53 Z',
    ],
  },
  {
    id: 'shoulders',
    paths: [
      'M 156 52 C 146 53 144 62 147 71 L 158 68 Z',
      'M 204 52 C 214 53 216 62 213 71 L 202 68 Z',
    ],
  },
  {
    id: 'lats',
    paths: [
      'M 158 64 L 178 82 L 176 104 L 160 99 C 155 86 155 74 158 64 Z',
      'M 202 64 L 182 82 L 184 104 L 200 99 C 205 86 205 74 202 64 Z',
    ],
  },
  {
    id: 'triceps',
    paths: [
      'M 147 68 L 138 92 L 147 96 L 156 72 Z',
      'M 213 68 L 222 92 L 213 96 L 204 72 Z',
    ],
  },
  {
    id: 'forearms',
    paths: [
      'M 138 92 L 128 118 L 137 121 L 147 96 Z',
      'M 222 92 L 232 118 L 223 121 L 213 96 Z',
    ],
  },
  {
    id: 'lower_back',
    paths: [
      'M 164 98 L 196 98 L 194 120 L 166 120 Z',
    ],
  },
  {
    id: 'glutes',
    paths: [
      'M 160 116 C 170 115 178 120 179 128 L 177 140 C 166 141 158 135 158 126 Z',
      'M 200 116 C 190 115 182 120 181 128 L 183 140 C 194 141 202 135 202 126 Z',
    ],
  },
  {
    id: 'hamstrings',
    paths: [
      'M 157 139 L 176 141 L 174 176 L 158 176 Z',
      'M 184 141 L 203 139 L 202 176 L 186 176 Z',
    ],
  },
  {
    id: 'calves',
    paths: [
      'M 159 180 L 174 180 L 172 218 L 160 218 Z',
      'M 186 180 L 201 180 L 200 218 L 188 218 Z',
    ],
  },
];

const ASPECT = 360 / 240;

/**
 * Renders the user-provided photo-realistic anatomy artwork (front & back)
 * with pixel-aligned clickable SVG muscle-group hotspots overlaid on top.
 */
export function HumanAnatomyImage({
  view,
  selectedMuscle,
  showZones,
  onSelectMuscle,
  onHoverMuscle,
}: HumanAnatomyImageProps) {
  const [box, setBox] = useState({ width: 360, height: 240 });
  const [hoveredId, setHoveredId] = useState<MuscleGroupId | null>(null);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width <= 0 || height <= 0) return;

    // Fit 3:2 image inside available container while preserving exact alignment
    if (width / height > ASPECT) {
      setBox({ width: height * ASPECT, height });
    } else {
      setBox({ width, height: width / ASPECT });
    }
  };

  const hotspots = view === 'front' ? FRONT_HOTSPOTS : BACK_HOTSPOTS;

  return (
    <View style={styles.outer} onLayout={onLayout}>
      <View style={[styles.frame, { width: box.width, height: box.height }]}>
        <Image
          source={view === 'front' ? FRONT_IMAGE : BACK_IMAGE}
          style={styles.image}
          resizeMode="contain"
        />
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 360 240"
          style={styles.overlay}
        >
          {hotspots.map((spot) => {
            const isSelected = selectedMuscle === spot.id;
            const isHovered = hoveredId === spot.id;
            const accent = MUSCLE_GROUPS[spot.id].accentColor;

            const fillOpacity = isSelected
              ? 0.36
              : isHovered
                ? 0.28
                : showZones
                  ? 0.14
                  : 0.01;

            const strokeOpacity = isSelected
              ? 0.95
              : isHovered
                ? 0.85
                : showZones
                  ? 0.65
                  : 0;

            return (
              <G
                key={`${view}-${spot.id}`}
                onPress={() => onSelectMuscle(spot.id)}
                onPressIn={() => {
                  setHoveredId(spot.id);
                  onHoverMuscle?.(spot.id);
                }}
                onPressOut={() => {
                  setHoveredId(null);
                  onHoverMuscle?.(null);
                }}
              >
                {spot.paths.map((d, idx) => (
                  <Path
                    key={idx}
                    d={d}
                    fill={accent}
                    fillOpacity={fillOpacity}
                    stroke={isSelected ? '#F8FAFC' : accent}
                    strokeOpacity={strokeOpacity}
                    strokeWidth={isSelected ? 1.8 : 1.1}
                  />
                ))}
              </G>
            );
          })}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#050C17',
    borderRadius: 16,
    overflow: 'hidden',
  },
  frame: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
