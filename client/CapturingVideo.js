import React from "react";
import { View, StyleSheet } from "react-native";
import { NodeCameraView } from "react-native-nodemediaclient";

export default function LiveStreamScreen() {
  return (
    <View style={styles.container}>
      <NodeCameraView
        style={styles.camera}
        ref={(vb) => { this.vb = vb }}
        outputUrl={"rtmp://rtmp.livepeer.com/live/STREAM_KEY_HERE"}
        camera={{ cameraId: 1, cameraFrontMirror: true }}
        audio={{ bitrate: 32000, profile: 1, samplerate: 44100 }}
        video={{ preset: 1, bitrate: 400000, profile: 1, fps: 30, videoFrontMirror: true }}
        autopreview={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
});
