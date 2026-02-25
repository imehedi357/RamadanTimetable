/**
 * Geometric Islamic pattern as subtle SVG background.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Polygon, G, Defs, Pattern, Rect } from 'react-native-svg';
import { Colors } from '../theme/colors';

interface IslamicPatternProps {
  opacity?: number;
}

export function IslamicPattern({ opacity = 0.08 }: IslamicPatternProps) {
  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      <Svg width="100%" height="100%" opacity={opacity}>
        <Defs>
          <Pattern
            id="islamic"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            {/* 8-pointed star */}
            <G fill="none" stroke={Colors.accent} strokeWidth="0.8">
              {/* Outer octagon */}
              <Polygon
                points="40,5 55,15 70,15 75,30 70,45 55,55 40,65 25,55 10,45 5,30 10,15 25,15"
                strokeWidth="0.6"
              />
              {/* Inner 4-pointed star cross */}
              <Path d="M40,10 L50,30 L40,50 L30,30 Z" />
              <Path d="M10,40 L30,30 L50,40 L30,50 Z" />
              {/* Small diamonds at corners */}
              <Path d="M5,5 L15,15 M65,5 L75,15 M5,65 L15,75 M65,65 L75,75" strokeWidth="0.4" />
            </G>
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#islamic)" />
      </Svg>
    </View>
  );
}
