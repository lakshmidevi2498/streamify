import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ButtonScreen from './Screens/ButtonScreen';

export default function App() {
  return (
    <ButtonScreen />
    // <View style={styles.container}>
    //   <Text>Open up App.js to start working on your app!</Text>
    //   <StatusBar style="auto" />
    // </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


// import React, { useState, useEffect, useRef } from "react";
// import {
//   View,
//   StyleSheet,
//   Alert,
//   TouchableOpacity,
//   Text,
//   ScrollView,
//   SafeAreaView,
//   Platform,
//   StatusBar,
//   Modal,
//   PermissionsAndroid,
//   ActivityIndicator
// } from "react-native";
// import { Video } from "expo-av";
// import * as ImagePicker from "expo-image-picker";
// import { Camera } from "expo-camera";
// import { supabase } from "../supabase";
// import { Ionicons } from '@expo/vector-icons';
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { launchCameraAsync, useCameraPermissions, PermissionStatus } from "expo-image-picker";
// import * as FileSystem from 'expo-file-system';
// import ModalComponent from "../ModalComponent";

// const ButtonScreen = () => {
//   const [videoUris, setVideoUris] = useState([]);
//   const [isLive, setIsLive] = useState(false);
//   const [hasPermission, setHasPermission] = useState(null);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const [modalFileName, setModalFileName] = useState(null);
//   const [videoProgress, setVideoProgress] = useState({});
//   const [loadingProgress, setLoadingProgress] = useState(true);
//   const [isPositionSet, setIsPositionSet] = useState(false);
//   const [cameraPermissionInfo, requestPermission] = useCameraPermissions();
//   const [recordedVideo, setRecordedVideo] = useState(null);
//   const [recordedModalVisible, setRecordedModalVisible] = useState(false);
//   const recordedVideoRef = useRef(null);
//   const [loading,setLoading] = useState(false)
//   const MAX_VIDEO_SIZE_MB = 50; 
// const MAX_VIDEO_SIZE_BYTES = MAX_VIDEO_SIZE_MB * 1024 * 1024;


//   const videoRefs = useRef([]);
//   const modalVideoRef = useRef(null);

//   useEffect(() => {
//     (async () => {
//       const { status } = await Camera.requestCameraPermissionsAsync();
//       setHasPermission(status === "granted");
//       await loadAllVideoProgress();
//       await fetchVideos();
//     })();
//   }, []);
//   useEffect(() => {
//     setIsPositionSet(false);
//   }, [selectedVideo, modalFileName]);

//   const pickVideo = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//       allowsEditing: false,
//     });

//     if (!result.canceled) {
//       const uri = result.assets[0].uri;
//       console.log("Picked video URI:", uri);
//       setIsLive(false);
//       setLoading(true)
//       await uploadToSupabase(uri);
//     }
//   };

//   const uploadToSupabase = async (uri) => {
//     try {
//       const fileInfo = await FileSystem.getInfoAsync(uri);
//     if (!fileInfo.exists) {
//       Alert.alert("File Error", "Video file not found.");
//       return;
//     }

//     if (fileInfo.size > MAX_VIDEO_SIZE_BYTES) {
//       Alert.alert(
//         "File Too Large",
//         `Please upload a video smaller than ${MAX_VIDEO_SIZE_MB} MB.`
//       );
//         setLoading(false)
//       return;
//     }
//       const fileName = `video_${Date.now()}.mp4`;

//       const formData = new FormData();
//       formData.append("file", { uri, name: fileName, type: "video/mp4" });

//       const { data, error } = await supabase.storage
//         .from("videoStream")
//         .upload(fileName, formData, {
//           contentType: "video/mp4",
//           upsert: false,
//         });

//       if (error) {
//         Alert.alert("Upload Failed", error.message);
//           setLoading(false)
//       } else {
//         Alert.alert("Upload Success", `Video stored: ${data.path}`);
//         setLoading(false)
//         fetchVideos();
//         loadAllVideoProgress();
//       }
//     } catch (err) {
//        setLoading(false)
//       console.error("Upload error:", err);
//       Alert.alert("Upload Error", err.message);
//     }
//   };


//   const fetchVideos = async () => {
//     try {
//       const { data, error } = await supabase.storage.from("videoStream").list("", { limit: 100 });
//       if (error) return console.error("Error fetching videos:", error.message);
//       if (!data || data.length === 0) return;

//       const filteredFiles = data.filter(file => file.name !== ".emptyFolderPlaceholder");
//       const urls = filteredFiles.map(file => ({
//         fileName: file.name,
//         url: supabase.storage.from("videoStream").getPublicUrl(file.name).data.publicUrl
//       }));
//       setVideoUris(urls);
//     } catch (err) {
//       console.error("Unexpected error fetching videos:", err.message);
//     }
//   };

//   const loadAllVideoProgress = async () => {
//     try {
//       const keys = await AsyncStorage.getAllKeys();
//       const videoKeys = keys.filter(key => key.startsWith("progress_"));
//       const stores = await AsyncStorage.multiGet(videoKeys);

//       const progressMap = {};
//       stores.forEach(([key, value]) => {
//         if (value) {
//           const progress = JSON.parse(value);
//           progressMap[progress.fileName] = progress;
//           console.log(`Loaded from storage: ${key} =>`, progress);
//         }
//       });

//       setVideoProgress(progressMap);
//     } catch (err) {
//       console.error("Error loading video progress:", err);
//     } finally {
//       setLoadingProgress(false);
//     }
//   };

//   const handlePlaybackStatusUpdate = async (status, fileName) => {
//     if (!status.isLoaded) return;

//     const watchedTime = status.positionMillis / 1000;
//     const totalTime = status.durationMillis / 1000;
//     if (totalTime <= 0) return;

//     const percentage = Math.min((watchedTime / totalTime) * 100, 100);

//     setVideoProgress(prev => ({
//       ...prev,
//       [fileName]: { fileName, watchedTime, percentage }
//     }));

//     try {
//       const progressObj = { fileName, watchedTime, percentage };
//       await AsyncStorage.setItem(`progress_${fileName}`, JSON.stringify(progressObj));
//       console.log("Saved progress for", fileName, ":", progressObj);
//     } catch (err) {
//       console.error("Error saving video progress:", err);
//     }
//   };



//   const verifyPermission = async () => {

//     if (Platform.OS === "android") {
//       const granted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
//       if (granted) {
//         return true;
//       }
//       const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
//       if (result === PermissionsAndroid.RESULTS.GRANTED) {
//         return true;
//       }
//       Alert.alert("Camera Permission Denied", "You need to allow camera access to take a selfie."); return false;
//     } else {
//       if (cameraPermissionInfo?.status === PermissionStatus.GRANTED) {
//         return true;
//       }
//       if (cameraPermissionInfo?.status === PermissionStatus.UNDETERMINED) {
//         const permissionResponse = await requestPermission(); return permissionResponse.granted;
//       }
//       if (cameraPermissionInfo?.status === PermissionStatus.DENIED) {
//         Alert.alert("Camera Permission Denied", "You need to allow camera access to take a selfie.");
//         return false;
//       }
//       return false;
//     }
//   }

//   const recordVideo = async () => {
//     const hasPermission = await verifyPermission();
//     if (!hasPermission) return;

//     try {
//       const video = await launchCameraAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         videoMaxDuration: 60,
//         allowsEditing: false,
//         quality: ImagePicker.UIImagePickerControllerQualityType.High,
//       });

//       if (!video.canceled && video.assets?.[0]?.uri) {
//         const uri = video.assets[0].uri;

//         setRecordedVideo(uri);
//         setRecordedModalVisible(true);

//         await AsyncStorage.setItem("recordedVideo", uri);
//         console.log("Recorded video saved:", uri);
//       }

//     } catch (error) {
//       console.error("Error recording video:", error);
//       Alert.alert("Error", "Something went wrong while recording the video. Please try again.");
//     }
//   };


//   const IconButton = ({ iconName, title, onPress, backgroundColor, disabled }) => (
//     <TouchableOpacity
//       style={[styles.iconButton, { backgroundColor: disabled ? 'gray' : backgroundColor, padding: 8, borderRadius: 8, borderWidth: 1, borderColor: 'white' }]}
//       onPress={disabled ? null : onPress}
//       activeOpacity={disabled ? 1 : 0.7}
//       disabled={disabled}
//     >
//       <View style={{ flexDirection: 'row', gap: 1, alignItems: 'center' }}>
//         <Ionicons name={iconName} size={24} color="white" style={{ marginRight: 8 }} />
//         <Text style={{ color: 'white', fontWeight: 'bold', fontFamily: 'monospace' }}>{title}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   if(loading){
//     return(<ActivityIndicator size="large" color="#000000" style={{flex:1, justifyContent:'center', alignItems:'center'}} />)
//   }

//   return (
//     <View style={styles.container}>
//       <SafeAreaView style={styles.safeArea}>
//         <ScrollView contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
//           <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20, marginBottom: 10 }}>
//             <Text style={{ color: "#333", fontSize: 24, fontWeight: "bold", textAlign: 'center', fontFamily: 'monospace' }}>
//               🎥 Your Stream
//             </Text>
//           </View>

//           <View style={styles.buttonRow}>
//             <IconButton iconName="cloud-upload-outline" title="Upload Video" onPress={pickVideo} backgroundColor="#007bff" />
//             <IconButton iconName="videocam-outline" title="Go Live" onPress={recordVideo} backgroundColor="#28a745" disabled={!hasPermission} />
//           </View>

//           <View style={{ padding: 16 }}>
//             {!loadingProgress && videoUris.length > 0 && !isLive &&
//               [...videoUris].reverse().map(({ fileName, url }, index) => {
//                 const progress = videoProgress[fileName] || { watchedTime: 0, percentage: 0 };
//                 const percentage = Number(progress.percentage) || 0;

//                 return (
//                   <View key={fileName} style={{ marginBottom: 16, borderRadius: 12, borderWidth: 1, borderColor: "gray", }}>
//                     <TouchableOpacity onPress={() => { setSelectedVideo(url); setModalFileName(fileName); setModalVisible(true); }}>
//                       <Video
//                         ref={(ref) => (videoRefs.current[index] = ref)}
//                         source={{ uri: url }}
//                         style={{ width: "100%", height: 200, }}
//                         useNativeControls
//                         resizeMode="contain"
//                         shouldPlay={false}
//                       />

//                     </TouchableOpacity>
//                   {percentage>0 &&   <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 8, width: "90%", gap:2,justifyContent:'center' ,margin:'auto'}}>
//   <View style={{ width: "80%", }}>
//     <View style={{ height: 6, width: "100%", backgroundColor: "#eee", borderRadius: 3, marginTop: 8 }}>
//       <View 
//         style={{ 
//           height: 6, 
//           width: `${Math.min(percentage, 100)}%`, // ✅ cap at 100%
//           backgroundColor: "#007bff", 
//           borderRadius: 3 
//         }} 
//       />
//     </View>
//   </View>

//  <View style={{ width: "20%", alignItems: "flex-end" }}>
//     <Text style={{ fontSize: 12, color: "#333", marginVertical: 6, fontWeight: 'bold' }}>
//   {Math.round(Math.min(percentage, 100))}%
// </Text>
//   </View>
// </View>}


//                   </View>
//                 );
//               })
//             }
//           </View>

//           {isLive && hasPermission && <Camera style={{ width: "100%", height: 300 }} type={Camera.Constants.Type.front} />}
//         </ScrollView>
//       </SafeAreaView>

//       {/* <Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
//         <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
//           <TouchableOpacity style={{ padding: 16, alignSelf: "flex-end" }} onPress={() => setModalVisible(false)}>
//             <Ionicons name="close" size={32} color="white" />
//           </TouchableOpacity>

//           {selectedVideo && modalFileName && (
//             <Video
//               ref={modalVideoRef}
//               source={{ uri: selectedVideo }}
//               style={{ flex: 1 }}
//               useNativeControls
//               resizeMode="contain"
//               shouldPlay={false}
//               onPlaybackStatusUpdate={(status) =>
//                 handlePlaybackStatusUpdate(status, modalFileName)
//               }
//               onLoad={async (status) => {
//                 console.log("Video loaded, seeking to saved position...");

//                 try {
//                   const progress = videoProgress[modalFileName] || { watchedTime: 0, percentage: 0 };
//                   console.log("Progress on load:", progress);

//                   const percentage = Number(progress.percentage) || 0;
//                   console.log("Percentage on load:", percentage);

//                   if (percentage > 0 && status?.durationMillis && modalVideoRef.current) {
//                     const position = (percentage / 100) * status.durationMillis;
//                     await modalVideoRef.current.setPositionAsync(position);
//                     console.log(`Seeked to ${percentage.toFixed(2)}% (${position / 1000}s)`);
//                   }
//                 } catch (error) {
//                   console.error("Error seeking to saved position:", error);
//                 }

//                 if (modalVideoRef.current) {
//                   await modalVideoRef.current.playAsync();
//                 }
//               }}
//             />
//           )}

//         </SafeAreaView>
//       </Modal> */}
//       <ModalComponent selectedVideo ={selectedVideo} modalVisible ={modalVisible} setModalVisible ={setModalVisible} modalFileName ={modalFileName} modalVideoRef ={modalVideoRef} 
//       handlePlaybackStatusUpdate ={handlePlaybackStatusUpdate} videoProgress ={videoProgress} />

//     <Modal
//         visible={recordedModalVisible}
//         animationType="slide"
//         onRequestClose={() => setRecordedModalVisible(false)}
//       >
//         <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
//           <TouchableOpacity
//             style={{ padding: 16, alignSelf: "flex-end" }}
//             onPress={() => setRecordedModalVisible(false)}
//           >
//             <Ionicons name="close" size={32} color="white" />
//           </TouchableOpacity>
         
//          {recordedVideo && (
//             <Video
//               ref={recordedVideoRef}
//               source={{ uri: recordedVideo }}
//               style={{ flex: 1 }}
//               useNativeControls
//               resizeMode="contain"
//               shouldPlay
//             />
//           )}

//           <TouchableOpacity
//             style={{
//               backgroundColor: "#28a745",
//               padding: 14,
//               borderRadius: 8,
//               margin: 16,
//               alignItems: "center",
//             }}
//             onPress={async () => {
//               await uploadToSupabase(recordedVideo);
//               setRecordedModalVisible(false)
//             }}
//           >
//             <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
//               Post in your Stream
//             </Text>
//           </TouchableOpacity> 
//         </SafeAreaView>
//       </Modal>
//       {/* bd208c5d-77d8-473e-a91b-79078c25ea61 */}
//       {/* N+unX+j3F09SLhXBRbqTN/bRllXAtLR+XKZtOz9Xv4wANqnPuBG9xsV+sk+YtPZBytNaO2Gk/UF */}
//        {/* <ModalComponent recordedVideo ={recordedVideo} recordedVideoRef ={recordedVideoRef}
//     uploadToSupabase ={uploadToSupabase} setRecordedModalVisible ={setRecordedModalVisible} modalVisible={recordedModalVisible}/> */}





//     </View>
//   );
// };

// export default ButtonScreen;

// const styles = StyleSheet.create({
//   safeArea: {
//     backgroundColor: "#fff",
//     paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
//     paddingHorizontal: 16,
//   },
//   container: { justifyContent: "center" },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 12,
//   },
//   iconButton: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   }
// });