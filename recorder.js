let vidRecorder;
let chunks = [];

async function startRecording() {
  // 1. Capture current tab (pre-selected, user just confirms)
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { displaySurface: "browser" },
    audio: { suppressLocalAudioPlayback: false },
    preferCurrentTab: true,
  });

  // 2. Create recorder
  vidRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });

  // 3. Collect data chunks
  vidRecorder.ondataavailable = (e) => chunks.push(e.data);

  // 4. On stop → upload
  vidRecorder.onstop = async () => {
    const blob = new Blob(chunks, { type: "video/webm" });
    const formData = new FormData();
    formData.append("video", blob, "recording.webm");

    await fetch("http://localhost:3000/upload", { method: "POST", body: formData });
    chunks = [];
  };

  vidRecorder.start(1000); // collect a chunk every 1s
}

function stopRecording() {
  vidRecorder.stop();
}