import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../data/exercises';

interface HumanAnatomySvgProps {
  view: 'front' | 'back';
  selectedMuscle: MuscleGroupId | null;
  onSelectMuscle: (id: MuscleGroupId) => void;
}

/**
 * Interactive anatomical human body SVG with front and back views.
 * Every muscle group is independently clickable and visually highlights on selection.
 */
export function HumanAnatomySvg({
  view,
  selectedMuscle,
  onSelectMuscle,
}: HumanAnatomySvgProps) {
  const fillFor = (id: MuscleGroupId) => {
    const isSelected = selectedMuscle === id;
    const accent = MUSCLE_GROUPS[id].accentColor;
    return {
      fill: isSelected ? accent : '#1E293B',
      fillOpacity: isSelected ? 0.92 : 0.88,
      stroke: isSelected ? '#F8FAFC' : accent,
      strokeWidth: isSelected ? 2.2 : 1.3,
    };
  };

  return (
    <View style={styles.wrapper}>
      <Svg width="100%" height="100%" viewBox="0 0 260 510">
        <Defs>
          <LinearGradient id="bodyBase" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#162033" />
            <Stop offset="100%" stopColor="#0D1422" />
          </LinearGradient>
        </Defs>

        {/* Subtle anatomical grid lines */}
        <Line x1="130" y1="14" x2="130" y2="498" stroke="#1E293B" strokeDasharray="4 4" strokeWidth="1" />
        <Line x1="20" y1="135" x2="240" y2="135" stroke="#162033" strokeWidth="1" />
        <Line x1="20" y1="255" x2="240" y2="255" stroke="#162033" strokeWidth="1" />
        <Line x1="20" y1="380" x2="240" y2="380" stroke="#162033" strokeWidth="1" />

        {/* Base Human Body Silhouette */}
        <G>
          {/* Head & Jaw */}
          <Path
            d="M130 16 C145 16 154 27 153 43 C152 57 143 69 130 70 C117 69 108 57 107 43 C106 27 115 16 130 16 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {/* Neck */}
          <Path
            d="M117 66 L115 84 L145 84 L143 66 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.3"
          />
          {/* Main Torso & Pelvis Base */}
          <Path
            d="M92 88 C108 82 152 82 168 88 L184 104 L173 164 L164 218 L171 258 L130 272 L89 258 L96 218 L87 164 L76 104 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.5"
          />
          {/* Left & Right Arms Base */}
          <Path
            d="M78 96 L56 122 L45 182 L32 238 L26 266 L36 272 L49 242 L66 186 L79 134 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.3"
          />
          <Path
            d="M182 96 L204 122 L215 182 L228 238 L234 266 L224 272 L211 242 L194 186 L181 134 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.3"
          />
          {/* Hands */}
          <Circle cx="30" cy="272" r="7" fill="#162033" stroke="#334155" strokeWidth="1.2" />
          <Circle cx="230" cy="272" r="7" fill="#162033" stroke="#334155" strokeWidth="1.2" />
          {/* Legs Base */}
          <Path
            d="M89 256 L82 340 L87 405 L84 474 L76 492 L98 494 L104 472 L112 405 L121 335 L128 272 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.4"
          />
          <Path
            d="M171 256 L178 340 L173 405 L176 474 L184 492 L162 494 L156 472 L148 405 L139 335 L132 272 Z"
            fill="url(#bodyBase)"
            stroke="#334155"
            strokeWidth="1.4"
          />
        </G>

        {view === 'front' ? (
          <G>
            {/* SHOULDERS (Front & Lateral Deltoids) */}
            <G onPress={() => onSelectMuscle('shoulders')}>
              <Path
                d="M90 88 C74 92 62 106 60 124 C67 128 76 123 82 114 C87 106 90 96 90 88 Z"
                {...fillFor('shoulders')}
              />
              <Path
                d="M170 88 C186 92 198 106 200 124 C193 128 184 123 178 114 C173 106 170 96 170 88 Z"
                {...fillFor('shoulders')}
              />
            </G>

            {/* CHEST (Pectoralis Major) */}
            <G onPress={() => onSelectMuscle('chest')}>
              <Path
                d="M91 95 C103 93 118 96 128 104 L128 139 C116 144 96 142 86 132 C82 121 84 104 91 95 Z"
                {...fillFor('chest')}
              />
              <Path
                d="M169 95 C157 93 142 96 132 104 L132 139 C144 144 164 142 174 132 C178 121 176 104 169 95 Z"
                {...fillFor('chest')}
              />
              {/* Pectoral fiber lines */}
              <Line x1="94" y1="114" x2="124" y2="118" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
              <Line x1="166" y1="114" x2="136" y2="118" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
              <SvgText x="130" y="122" fill="#F8FAFC" fontSize="8" fontWeight="700" textAnchor="middle" opacity="0.75">
                CHEST
              </SvgText>
            </G>

            {/* BICEPS */}
            <G onPress={() => onSelectMuscle('biceps')}>
              <Path
                d="M62 127 C55 142 52 162 56 177 C63 179 71 170 76 154 C79 142 75 130 62 127 Z"
                {...fillFor('biceps')}
              />
              <Path
                d="M198 127 C205 142 208 162 204 177 C197 179 189 170 184 154 C181 142 185 130 198 127 Z"
                {...fillFor('biceps')}
              />
            </G>

            {/* FOREARMS */}
            <G onPress={() => onSelectMuscle('forearms')}>
              <Path
                d="M52 184 C43 200 37 224 34 247 L44 250 C52 232 59 208 62 188 Z"
                {...fillFor('forearms')}
              />
              <Path
                d="M208 184 C217 200 223 224 226 247 L216 250 C208 232 201 208 198 188 Z"
                {...fillFor('forearms')}
              />
            </G>

            {/* ABS (6-pack Rectus Abdominis) */}
            <G onPress={() => onSelectMuscle('abs')}>
              <Rect x="111" y="145" width="17" height="19" rx="5" {...fillFor('abs')} />
              <Rect x="132" y="145" width="17" height="19" rx="5" {...fillFor('abs')} />
              <Rect x="111" y="168" width="17" height="20" rx="5" {...fillFor('abs')} />
              <Rect x="132" y="168" width="17" height="20" rx="5" {...fillFor('abs')} />
              <Rect x="112" y="192" width="16" height="21" rx="5" {...fillFor('abs')} />
              <Rect x="132" y="192" width="16" height="21" rx="5" {...fillFor('abs')} />
              <Path
                d="M113 217 L129 217 L129 249 L118 242 Z"
                {...fillFor('abs')}
              />
              <Path
                d="M147 217 L131 217 L131 249 L142 242 Z"
                {...fillFor('abs')}
              />
              <SvgText x="130" y="182" fill="#F8FAFC" fontSize="8" fontWeight="700" textAnchor="middle" opacity="0.75">
                ABS
              </SvgText>
            </G>

            {/* OBLIQUES */}
            <G onPress={() => onSelectMuscle('obliques')}>
              <Path
                d="M89 144 C98 148 106 164 106 186 C106 205 101 224 94 234 C87 214 85 178 89 144 Z"
                {...fillFor('obliques')}
              />
              <Path
                d="M171 144 C162 148 154 164 154 186 C154 205 159 224 166 234 C173 214 175 178 171 144 Z"
                {...fillFor('obliques')}
              />
            </G>

            {/* QUADRICEPS */}
            <G onPress={() => onSelectMuscle('quads')}>
              <Path
                d="M91 264 C105 268 118 282 121 312 C122 338 113 368 103 374 C92 368 85 338 85 304 C85 284 87 271 91 264 Z"
                {...fillFor('quads')}
              />
              <Path
                d="M169 264 C155 268 142 282 139 312 C138 338 147 368 157 374 C168 368 175 338 175 304 C175 284 173 271 169 264 Z"
                {...fillFor('quads')}
              />
              {/* Vastus separation lines */}
              <Line x1="103" y1="286" x2="103" y2="362" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
              <Line x1="157" y1="286" x2="157" y2="362" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
              <SvgText x="103" y="324" fill="#F8FAFC" fontSize="7.5" fontWeight="700" textAnchor="middle" opacity="0.75">
                QUAD
              </SvgText>
              <SvgText x="157" y="324" fill="#F8FAFC" fontSize="7.5" fontWeight="700" textAnchor="middle" opacity="0.75">
                QUAD
              </SvgText>
            </G>

            {/* CALVES (Front Lower Leg) */}
            <G onPress={() => onSelectMuscle('calves')}>
              <Path
                d="M88 394 C97 390 107 396 109 415 C110 436 102 456 95 466 C87 456 83 432 85 410 Z"
                {...fillFor('calves')}
              />
              <Path
                d="M172 394 C163 390 153 396 151 415 C150 436 158 456 165 466 C173 456 177 432 175 410 Z"
                {...fillFor('calves')}
              />
            </G>
          </G>
        ) : (
          <G>
            {/* TRAPS (Upper & Mid Trapezius) */}
            <G onPress={() => onSelectMuscle('traps')}>
              <Path
                d="M118 72 L130 68 L142 72 L162 92 L130 144 L98 92 Z"
                {...fillFor('traps')}
              />
              <SvgText x="130" y="106" fill="#F8FAFC" fontSize="7.5" fontWeight="700" textAnchor="middle" opacity="0.75">
                TRAPS
              </SvgText>
            </G>

            {/* REAR DELTOIDS (Shoulders) */}
            <G onPress={() => onSelectMuscle('shoulders')}>
              <Path
                d="M93 90 C75 94 63 108 61 124 C69 127 78 122 85 112 Z"
                {...fillFor('shoulders')}
              />
              <Path
                d="M167 90 C185 94 197 108 199 124 C191 127 182 122 175 112 Z"
                {...fillFor('shoulders')}
              />
            </G>

            {/* LATS & UPPER BACK */}
            <G onPress={() => onSelectMuscle('lats')}>
              <Path
                d="M88 120 C102 122 118 134 127 152 L127 192 C110 186 96 168 86 144 Z"
                {...fillFor('lats')}
              />
              <Path
                d="M172 120 C158 122 142 134 133 152 L133 192 C150 186 164 168 174 144 Z"
                {...fillFor('lats')}
              />
            </G>

            {/* TRICEPS */}
            <G onPress={() => onSelectMuscle('triceps')}>
              <Path
                d="M62 127 C54 143 52 164 56 180 C64 180 73 170 76 152 C78 140 73 130 62 127 Z"
                {...fillFor('triceps')}
              />
              <Path
                d="M198 127 C206 143 208 164 204 180 C196 180 187 170 184 152 C182 140 187 130 198 127 Z"
                {...fillFor('triceps')}
              />
            </G>

            {/* FOREARMS (also tappable from back) */}
            <G onPress={() => onSelectMuscle('forearms')}>
              <Path
                d="M52 184 C43 200 37 224 34 247 L44 250 C52 232 59 208 62 188 Z"
                {...fillFor('forearms')}
              />
              <Path
                d="M208 184 C217 200 223 224 226 247 L216 250 C208 232 201 208 198 188 Z"
                {...fillFor('forearms')}
              />
            </G>

            {/* LOWER BACK (Erector Spinae) */}
            <G onPress={() => onSelectMuscle('lower_back')}>
              <Path
                d="M113 182 L127 192 L127 228 L108 222 Z"
                {...fillFor('lower_back')}
              />
              <Path
                d="M147 182 L133 192 L133 228 L152 222 Z"
                {...fillFor('lower_back')}
              />
            </G>

            {/* GLUTES */}
            <G onPress={() => onSelectMuscle('glutes')}>
              <Path
                d="M93 226 C106 226 122 232 128 244 L128 274 C112 280 94 272 89 256 C87 244 89 233 93 226 Z"
                {...fillFor('glutes')}
              />
              <Path
                d="M167 226 C154 226 138 232 132 244 L132 274 C148 280 166 272 171 256 C173 244 171 233 167 226 Z"
                {...fillFor('glutes')}
              />
              <SvgText x="108" y="256" fill="#F8FAFC" fontSize="7.5" fontWeight="700" textAnchor="middle" opacity="0.75">
                GLUTE
              </SvgText>
              <SvgText x="152" y="256" fill="#F8FAFC" fontSize="7.5" fontWeight="700" textAnchor="middle" opacity="0.75">
                GLUTE
              </SvgText>
            </G>

            {/* HAMSTRINGS */}
            <G onPress={() => onSelectMuscle('hamstrings')}>
              <Path
                d="M90 278 C105 282 119 282 124 282 L114 370 C100 372 88 358 86 330 C85 308 86 290 90 278 Z"
                {...fillFor('hamstrings')}
              />
              <Path
                d="M170 278 C155 282 141 282 136 282 L146 370 C160 372 172 358 174 330 C175 308 174 290 170 278 Z"
                {...fillFor('hamstrings')}
              />
            </G>

            {/* CALVES (Back Gastrocnemius) */}
            <G onPress={() => onSelectMuscle('calves')}>
              <Path
                d="M87 390 C97 386 108 394 111 412 C112 436 102 458 95 468 C86 458 82 432 84 408 Z"
                {...fillFor('calves')}
              />
              <Path
                d="M173 390 C163 386 152 394 149 412 C148 436 158 458 165 468 C174 458 178 432 176 408 Z"
                {...fillFor('calves')}
              />
              <Line x1="97" y1="396" x2="97" y2="432" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
              <Line x1="163" y1="396" x2="163" y2="432" stroke="#0F172A" strokeOpacity="0.45" strokeWidth="1.2" />
            </G>
          </G>
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
