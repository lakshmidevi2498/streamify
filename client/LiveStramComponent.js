import React from "react";
import { View, StyleSheet } from "react-native";
import Video from "react-native-video";

export default function LiveStreamPlayer() {
  return (
    <View style={styles.container}>
      <Video
        source={{ uri: "https://livepeercdn.studio/hls/19571my8e17mmcol/index.m3u8" }}
        style={styles.video}
        controls
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  video: { width: "100%", height: "100%" },
});
