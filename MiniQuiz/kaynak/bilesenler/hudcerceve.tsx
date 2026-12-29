import React, { ReactNode, useState } from 'react';
import { LayoutChangeEvent, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Line, Polygon } from 'react-native-svg';

import { colors } from '../sabitler/tema';

interface HudFrameProps {
  children?: ReactNode;
  color?: string;
  fill?: string;
  cut?: number; // kesik köşenin boyu
  strokeWidth?: number;
  accent?: boolean; // üst kenardaki kısa çizgi
  style?: StyleProp<ViewStyle>;
}

// Sol üst ve sağ alt köşesi kesik neon çerçeve. Boyutu onLayout ile alıp arkaya SVG çiziyor.
export function HudFrame({
  children,
  color = colors.cyan,
  fill = colors.panel,
  cut = 14,
  strokeWidth = 2,
  accent = false,
  style,
}: HudFrameProps) {
  const [size, setSize] = useState({ w: 0, h: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize((s) => (s.w === width && s.h === height ? s : { w: width, h: height }));
  };

  const { w, h } = size;
  const pad = strokeWidth; // parıltı kenardan taşıp kesilmesin
  const points = [
    [pad + cut, pad],
    [w - pad, pad],
    [w - pad, h - pad - cut],
    [w - pad - cut, h - pad],
    [pad, h - pad],
    [pad, pad + cut],
  ]
    .map((p) => p.join(','))
    .join(' ');

  return (
    <View style={style} onLayout={onLayout}>
      {w > 0 && (
        <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
          <Polygon points={points} fill={fill} stroke={color} strokeOpacity={0.25} strokeWidth={strokeWidth * 4} />
          <Polygon points={points} fill="none" stroke={color} strokeWidth={strokeWidth} />
          {accent && (
            <Line
              x1={w * 0.3}
              y1={pad + 5}
              x2={w * 0.7}
              y2={pad + 5}
              stroke={color}
              strokeWidth={3}
              strokeLinecap="round"
              strokeOpacity={0.8}
            />
          )}
        </Svg>
      )}
      {children}
    </View>
  );
}
