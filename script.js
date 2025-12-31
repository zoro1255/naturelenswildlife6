const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const result = document.getElementById("result");

let mode = "easy";

// Start camera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => video.srcObject = stream);

// Mode buttons
document.getElementById("easy").onclick = () => mode = "easy";
document.getElementById("advanced").onclick = () => mode = "advanced";

// Capture image
document.getElementById("capture").onclick = async () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);

  const image = canvas.toDataURL("image/jpeg");

  result.innerHTML = "🔍 Identifying species...";

  const response = await fetch("/api/identify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image, mode })
  });

  const data = await response.json();

  result.innerHTML = `
    <h2>${data.common}</h2>
    <p><b>Scientific:</b> ${data.scientific}</p>
    <p>${mode === "easy" ? data.easy : data.advanced}</p>
    <p>🧠 Confidence: ${data.confidence}</p>
    <p>🔗 Source: ${data.source}</p>
  `;
};
