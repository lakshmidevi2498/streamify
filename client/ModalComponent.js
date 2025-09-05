import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import React from 'react'
import { Modal, SafeAreaView, TouchableOpacity } from 'react-native';

const ModalComponent = ({selectedVideo,modalVisible,setModalVisible,modalFileName,modalVideoRef,handlePlaybackStatusUpdate,videoProgress}) => {
  return (
<Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
          <TouchableOpacity style={{ padding: 16, alignSelf: "flex-end" }} onPress={() => setModalVisible(false)}>
            <Ionicons name="close" size={32} color="white" />
          </TouchableOpacity>

          {selectedVideo && modalFileName && (
            <Video
              ref={modalVideoRef}
              source={{ uri: selectedVideo }}
              style={{ flex: 1 }}
              useNativeControls
              resizeMode="contain"
              shouldPlay={false}
              onPlaybackStatusUpdate={(status) =>
                handlePlaybackStatusUpdate(status, modalFileName)
              }
              onLoad={async (status) => {
                console.log("Video loaded, seeking to saved position...");

                try {
                  const progress = videoProgress[modalFileName] || { watchedTime: 0, percentage: 0 };
                  console.log("Progress on load:", progress);

                  const percentage = Number(progress.percentage) || 0;
                  console.log("Percentage on load:", percentage);

                  if (percentage > 0 && status?.durationMillis && modalVideoRef.current) {
                    const position = (percentage / 100) * status.durationMillis;
                    await modalVideoRef.current.setPositionAsync(position);
                    console.log(`Seeked to ${percentage.toFixed(2)}% (${position / 1000}s)`);
                  }
                } catch (error) {
                  console.error("Error seeking to saved position:", error);
                }

                if (modalVideoRef.current) {
                  await modalVideoRef.current.playAsync();
                }
              }}
            />
          )}

        </SafeAreaView>
      </Modal>
  )
}

export default ModalComponent