import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform, Alert } from "react-native";
import { Video } from "expo-av"; // updated import
import axios from "axios";
import LiveCameraStream  from './LiveCamera'

export default function ButtonScreen() {
  const [loading, setLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamData, setStreamData] = useState(null);

  // Automatically get backend URL
  const getBackendURL = () => {
    return "http://192.168.1.16:5000"; // physical devrice, replace with your PC IP
  };

  // Create a new stream
  const handleGoLive = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${getBackendURL()}/create-stream`, {
        streamName: "expo-live-stream",
      });
      setStreamData(response.data);
      Alert.alert("Success", "Stream created successfully!");
    } catch (err) {
      console.error("Stream creation failed:", err.response?.data || err.message);
      Alert.alert("Error", "Failed to create stream. Check backend & API key & network!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Button to create stream */}
      {!streamData && (
        <TouchableOpacity
          style={styles.button}
          onPress={handleGoLive}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Creating Stream..." : "Go Live"}</Text>
        </TouchableOpacity>
      )}

      {/* Show stream details */}
      {streamData && !isStreaming && (
        <View style={{ marginTop: 20, alignItems: "center" }}>
          <Text style={{ fontWeight: "600" }}>Stream Created ✅</Text>
          <Text>RTMP URL: rtmp://rtmp.livepeer.com/live</Text>
          <Text>Stream Key: {streamData.streamKey}</Text>

          <TouchableOpacity
            style={[styles.button, { marginTop: 15 }]}
            onPress={() => setIsStreaming(true)}
          >
            <Text style={styles.buttonText}>Start Broadcasting & Play</Text>
          </TouchableOpacity>
        </View>
      )}
      {streamData && (
        <LiveCameraStream streamKey={streamData.streamKey} />
      )}

      {/* Show live stream using expo-av */}
      {isStreaming && streamData && (
        <View style={{ marginTop: 20, width: "100%", height: 300 }}>
          <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 10 }}>🚀 Live Stream</Text>
          <Video
            source={{ uri: `https://cdn.livepeer.com/hls/${streamData.playbackId}/index.m3u8` }}
            style={{ flex: 1, width: "100%" }}
            useNativeControls
            resizeMode="contain"
            shouldPlay
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    margin: 10,
    borderRadius: 10,
    width: 250,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
