import React, { useRef, useState } from 'react';
import { View, Button, StyleSheet, Platform } from 'react-native';
import NodeCameraView from 'react-native-nodemediaclient';

export default function LiveCameraStream({ streamKey }) {
  const cameraRef = useRef(null);
  const [isStreaming, setIsStreaming] = useState(false);

  const RTMP_URL = 'rtmp://rtmp.livepeer.com/live';

  const startStreaming = () => {
    cameraRef.current.start();
    setIsStreaming(true);
  };

  const stopStreaming = () => {
    cameraRef.current.stop();
    setIsStreaming(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <NodeCameraView
        style={{ flex: 1 }}
        ref={cameraRef}
        outputUrl={`${RTMP_URL}/${streamKey}`}
        camera={{ cameraId: 1, cameraFrontMirror: true }}
        audio={{ bitrate: 32000, profile: 1, samplerate: 44100 }}
        video={{ preset: 1, bitrate: 400000, profile: 1, fps: 30, videoFrontMirror: true }}
        autopreview={true}
      />

      <View style={styles.buttons}>
        {!isStreaming ? (
          <Button title="Start Streaming" onPress={startStreaming} />
        ) : (
          <Button title="Stop Streaming" onPress={stopStreaming} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: { position: 'absolute', bottom: 20, left: 0, right: 0, alignItems: 'center' },
});
