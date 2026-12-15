import React, { useState } from 'react';
import {
  Image,
  LayoutChangeEvent,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { G, Path } from 'react-native-svg';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';
import { BACK_ANATOMY_IMAGE, FRONT_ANATOMY_IMAGE } from '../data/anatomyImages';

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
      'M 575 482 C 523 486 481 527 486 590 C 501 620 545 630 582 603 L 633 549 C 621 515 601 493 575 482 Z',
      'M 1177 482 C 1229 486 1271 527 1266 590 C 1251 620 1207 630 1170 603 L 1119 549 C 1131 515 1151 493 1177 482 Z',
    ],
  },
  {
    id: 'chest',
    paths: [
      'M 624 514 C 685 490 795 501 865 548 L 861 738 C 784 766 671 740 610 682 C 592 625 597 557 624 514 Z',
      'M 1128 514 C 1067 490 957 501 887 548 L 891 738 C 968 766 1081 740 1142 682 C 1160 625 1155 557 1128 514 Z',
    ],
  },
  {
    id: 'biceps',
    paths: [
      'M 511 615 C 476 667 466 738 480 803 C 493 831 528 830 554 794 C 579 752 600 683 577 643 C 559 621 534 613 511 615 Z',
      'M 1241 615 C 1276 667 1286 738 1272 803 C 1259 831 1224 830 1198 794 C 1173 752 1152 683 1175 643 C 1193 621 1218 613 1241 615 Z',
    ],
  },
  {
    id: 'forearms',
    paths: [
      'M 479 793 C 451 852 414 918 366 1006 L 322 1111 C 334 1144 366 1147 391 1112 L 477 968 C 513 901 535 841 529 813 Z',
      'M 1273 793 C 1301 852 1338 918 1386 1006 L 1430 1111 C 1418 1144 1386 1147 1361 1112 L 1275 968 C 1239 901 1217 841 1223 813 Z',
    ],
  },
  {
    id: 'abs',
    paths: [
      'M 707 744 C 762 758 824 761 876 758 C 928 761 990 758 1045 744 L 1034 1110 C 997 1160 934 1184 876 1181 C 818 1184 755 1160 718 1110 Z',
    ],
  },
  {
    id: 'obliques',
    paths: [
      'M 603 748 C 641 748 681 760 712 784 L 719 1082 C 685 1110 652 1119 623 1099 C 599 1018 587 864 603 748 Z',
      'M 1149 748 C 1111 748 1071 760 1040 784 L 1033 1082 C 1067 1110 1100 1119 1129 1099 C 1153 1018 1165 864 1149 748 Z',
    ],
  },
  {
    id: 'quads',
    paths: [
      'M 656 1281 C 713 1289 807 1293 866 1286 L 859 1618 C 820 1663 741 1675 687 1638 C 660 1540 644 1406 656 1281 Z',
      'M 1096 1281 C 1039 1289 945 1293 886 1286 L 893 1618 C 932 1663 1011 1675 1065 1638 C 1092 1540 1108 1406 1096 1281 Z',
    ],
  },
  {
    id: 'calves',
    paths: [
      'M 661 1742 C 702 1722 756 1728 787 1761 L 774 2045 C 755 2120 720 2182 683 2192 C 658 2144 640 2045 642 1930 Z',
      'M 1091 1742 C 1050 1722 996 1728 965 1761 L 978 2045 C 997 2120 1032 2182 1069 2192 C 1094 2144 1112 2045 1110 1930 Z',
    ],
  },
];

const BACK_HOTSPOTS: MuscleHotspot[] = [
  {
    id: 'traps',
    paths: [
      'M 807 337 C 836 368 855 382 876 394 C 897 382 916 368 945 337 L 1089 494 C 1030 555 967 601 876 672 C 785 601 722 555 663 494 Z',
    ],
  },
  {
    id: 'shoulders',
    paths: [
      'M 593 472 C 533 484 492 529 500 592 C 513 621 557 629 592 601 L 658 535 C 642 505 620 482 593 472 Z',
      'M 1159 472 C 1219 484 1260 529 1252 592 C 1239 621 1195 629 1160 601 L 1094 535 C 1110 505 1132 482 1159 472 Z',
    ],
  },
  {
    id: 'lats',
    paths: [
      'M 675 583 C 731 579 797 604 861 665 L 861 1006 C 803 1021 742 983 705 918 C 675 844 660 692 675 583 Z',
      'M 1077 583 C 1021 579 955 604 891 665 L 891 1006 C 949 1021 1010 983 1047 918 C 1077 844 1092 692 1077 583 Z',
    ],
  },
  {
    id: 'triceps',
    paths: [
      'M 508 610 C 474 657 468 741 482 806 C 495 834 529 834 553 795 C 576 750 592 679 573 642 C 555 620 531 611 508 610 Z',
      'M 1244 610 C 1278 657 1284 741 1270 806 C 1257 834 1223 834 1199 795 C 1176 750 1160 679 1179 642 C 1197 620 1221 611 1244 610 Z',
    ],
  },
  {
    id: 'forearms',
    paths: [
      'M 480 796 C 454 852 418 919 369 1004 L 315 1115 C 329 1147 361 1151 390 1116 L 482 969 C 514 906 535 843 528 812 Z',
      'M 1272 796 C 1298 852 1334 919 1383 1004 L 1437 1115 C 1423 1147 1391 1151 1362 1116 L 1270 969 C 1238 906 1217 843 1224 812 Z',
    ],
  },
  {
    id: 'lower_back',
    paths: [
      'M 754 904 C 794 918 835 926 876 927 C 917 926 958 918 998 904 L 1002 1110 C 967 1140 923 1153 876 1154 C 829 1153 785 1140 750 1110 Z',
    ],
  },
  {
    id: 'glutes',
    paths: [
      'M 644 1128 C 700 1117 814 1127 866 1165 L 865 1414 C 817 1450 730 1458 665 1414 C 634 1332 627 1212 644 1128 Z',
      'M 1108 1128 C 1052 1117 938 1127 886 1165 L 887 1414 C 935 1450 1022 1458 1087 1414 C 1118 1332 1125 1212 1108 1128 Z',
    ],
  },
  {
    id: 'hamstrings',
    paths: [
      'M 663 1430 C 721 1448 807 1450 861 1431 L 850 1748 C 807 1797 732 1808 681 1770 C 656 1671 649 1536 663 1430 Z',
      'M 1089 1430 C 1031 1448 945 1450 891 1431 L 902 1748 C 945 1797 1020 1808 1071 1770 C 1096 1671 1103 1536 1089 1430 Z',
    ],
  },
  {
    id: 'calves',
    paths: [
      'M 668 1797 C 710 1778 759 1785 789 1819 L 777 2074 C 760 2141 726 2190 690 2200 C 664 2151 646 2056 649 1945 Z',
      'M 1084 1797 C 1042 1778 993 1785 963 1819 L 975 2074 C 992 2141 1026 2190 1062 2200 C 1088 2151 1106 2056 1103 1945 Z',
    ],
  },
];

const ASPECT = 1752 / 2336;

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

    // Fit 3:4 portrait image inside available container while preserving exact alignment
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
          source={{ uri: view === 'front' ? FRONT_ANATOMY_IMAGE : BACK_ANATOMY_IMAGE }}
          style={styles.image}
          resizeMode="contain"
        />
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 1752 2336"
          style={styles.overlay}
        >
          {hotspots.map((spot) => {
            const isSelected = selectedMuscle === spot.id;
            const isHovered = hoveredId === spot.id;
            const accent = MUSCLE_GROUPS[spot.id].accentColor;

            const fillOpacity = isSelected
              ? 0.42
              : isHovered
                ? 0.3
                : showZones
                  ? 0.12
                  : 0.01;

            const strokeOpacity = isSelected
              ? 1
              : isHovered
                ? 0.9
                : showZones
                  ? 0.58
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
    backgroundColor: '#080A09',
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
