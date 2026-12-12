import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { WebView, type WebViewMessageEvent, type WebViewProps } from 'react-native-webview';
import type { MuscleGroupId } from '../data/exercises';
import {
  buildAnatomyScene,
  type AnatomySceneController,
  type CameraPreset,
} from '../three/buildAnatomyScene';
import { ANATOMY_WEBVIEW_HTML } from '../three/anatomyWebViewHtml';
import { HumanAnatomySvg } from './HumanAnatomySvg';

const NativeWebView = WebView as unknown as React.ComponentType<
  WebViewProps & { ref?: React.Ref<{ injectJavaScript: (script: string) => void }> }
>;

interface HumanAnatomy3DProps {
  cameraPreset: CameraPreset;
  selectedMuscle: MuscleGroupId | null;
  colorCoded: boolean;
  onSelectMuscle: (id: MuscleGroupId) => void;
  onHoverMuscle?: (id: MuscleGroupId | null) => void;
}

/**
 * Interactive 3D human body anatomy viewer.
 * Uses local bundled Three.js WebGL on Web and hardware-accelerated WebView Three.js
 * (with automatic offline SVG fallback) on Android/iOS.
 */
export function HumanAnatomy3D({
  cameraPreset,
  selectedMuscle,
  colorCoded,
  onSelectMuscle,
  onHoverMuscle,
}: HumanAnatomy3DProps) {
  const webContainerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<AnatomySceneController | null>(null);
  const webViewRef = useRef<{ injectJavaScript: (script: string) => void } | null>(null);
  const onSelectRef = useRef(onSelectMuscle);
  const onHoverRef = useRef(onHoverMuscle);

  const [nativeReady, setNativeReady] = useState(false);
  const [nativeFailed, setNativeFailed] = useState(false);

  onSelectRef.current = onSelectMuscle;
  onHoverRef.current = onHoverMuscle;

  // Web: mount local Three.js scene directly into DOM node
  useEffect(() => {
    if (Platform.OS !== 'web' || !webContainerRef.current) return;
    const controller = buildAnatomyScene(webContainerRef.current, {
      onSelectMuscle: (id) => onSelectRef.current(id),
      onHoverMuscle: (id) => onHoverRef.current?.(id),
    });
    controllerRef.current = controller;
    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Sync camera preset, selection & color-code mode (Web)
  useEffect(() => {
    if (Platform.OS === 'web') {
      controllerRef.current?.setSelectedMuscle(selectedMuscle);
    } else if (nativeReady) {
      webViewRef.current?.injectJavaScript(
        `window.__setSelectedMuscle(${JSON.stringify(selectedMuscle)}); true;`
      );
    }
  }, [selectedMuscle, nativeReady]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      controllerRef.current?.setCameraPreset(cameraPreset);
    } else if (nativeReady) {
      webViewRef.current?.injectJavaScript(
        `window.__setCameraPreset(${JSON.stringify(cameraPreset)}); true;`
      );
    }
  }, [cameraPreset, nativeReady]);

  useEffect(() => {
    if (Platform.OS === 'web') {
      controllerRef.current?.setColorCoded(colorCoded);
    } else if (nativeReady) {
      webViewRef.current?.injectJavaScript(
        `window.__setColorCoded(${JSON.stringify(colorCoded)}); true;`
      );
    }
  }, [colorCoded, nativeReady]);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <div
          ref={webContainerRef}
          style={{
            width: '100%',
            height: '100%',
            touchAction: 'none',
          }}
        />
      </View>
    );
  }

  // Offline / WebGL error fallback to vector SVG
  if (nativeFailed) {
    return (
      <HumanAnatomySvg
        view={cameraPreset === 'back' ? 'back' : 'front'}
        selectedMuscle={selectedMuscle}
        onSelectMuscle={onSelectMuscle}
      />
    );
  }

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'ready') {
        setNativeReady(true);
      } else if (msg.type === 'select' && msg.id) {
        onSelectRef.current(msg.id as MuscleGroupId);
      } else if (msg.type === 'error') {
        setNativeFailed(true);
      }
    } catch {
      // ignore malformed messages
    }
  };

  return (
    <View style={styles.container}>
      <NativeWebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: ANATOMY_WEBVIEW_HTML }}
        onMessage={handleMessage}
        onError={() => setNativeFailed(true)}
        style={styles.webview}
        scrollEnabled={false}
        bounces={false}
        javaScriptEnabled
        domStorageEnabled
      />
      {!nativeReady && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="small" color="#F97316" />
          <Text style={styles.loadingText}>Loading 3D Human Anatomy...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: 16,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#090D16',
    gap: 8,
  },
  loadingText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
});
