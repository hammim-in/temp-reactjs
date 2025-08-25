import { useEffect, useRef, useState } from "react";

const MyRef = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [currentDeviceId, setCurrentDeviceId] = useState<string | null>(null);

  // Start camera with a specific deviceId
  const startCamera = async (deviceId?: string) => {
    try {
      const constraints: MediaStreamConstraints = {
        video: deviceId ? { deviceId: { exact: deviceId } } : true,
        audio: true,
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      console.error("Error starting camera:", err);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  };

  // Load devices
  useEffect(() => {
    const loadDevices = async () => {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(d => d.kind === "videoinput");
      setDevices(videoDevices);
      if (videoDevices.length > 0) {
        setCurrentDeviceId(videoDevices[0].deviceId); // use first camera by default
        startCamera(videoDevices[0].deviceId);
      }
    };
    loadDevices();
  }, []);

  // Switch camera
  const handleSwitchCamera = () => {
    if (!devices.length) return;
    const currentIndex = devices.findIndex(d => d.deviceId === currentDeviceId);
    const nextIndex = (currentIndex + 1) % devices.length;
    const nextDevice = devices[nextIndex];
    setCurrentDeviceId(nextDevice.deviceId);

    stopCamera();
    startCamera(nextDevice.deviceId);
  };

  return (
    <div>
      <video
        ref={videoRef}
        playsInline
        autoPlay
        style={{ width: "100%", height: "100vh", objectFit: "cover" }}
      />
      <div style={{ position: "absolute", bottom: 20, left: 20, zIndex: 1000 }}>
        <button onClick={handleSwitchCamera}>Switch Camera</button>
        <button onClick={stopCamera} style={{ marginLeft: 10 }}>
          Stop
        </button>
      </div>
    </div>
  );
};

export default MyRef;
