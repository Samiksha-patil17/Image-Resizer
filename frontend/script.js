const uploadAPI = "https://p25w8yqy8h.execute-api.ap-south-1.amazonaws.com/upload";
const downloadAPI = "https://p25w8yqy8h.execute-api.ap-south-1.amazonaws.com/download";

const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("previewImage");
const resized = document.getElementById("resizedImage");
const status = document.getElementById("status");
const downloadBtn = document.getElementById("downloadBtn");

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];

    if (!file) return;

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
});

async function uploadImage() {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please select an image.");
        return;
    }

    try {

        status.innerHTML = "Uploading Image...";

        // Get Upload URL
        const response = await fetch(uploadAPI, {
            method: "POST"
        });

        let data = await response.json();

        // Support both HTTP API and Lambda Proxy response
        if (data.body) {
            data = JSON.parse(data.body);
        }

        // Upload image to S3
        const uploadResponse = await fetch(data.uploadUrl, {
            method: "PUT",
            headers: {
                "Content-Type": file.type
            },
            body: file
        });

        if (!uploadResponse.ok) {
            throw new Error("Upload to S3 failed.");
        }

        status.innerHTML = "✅ Uploaded Successfully to S3";

        // Wait for Lambda to resize image
        status.innerHTML = "🔄 Resizing Image...";

        await new Promise(resolve => setTimeout(resolve, 3000));

        // Get download URL
        const response2 = await fetch(downloadAPI + "?file=" + data.fileName);

        let downloadData = await response2.json();

        if (downloadData.body) {
            downloadData = JSON.parse(downloadData.body);
        }
        
       console.log("Download URL:", downloadData.downloadUrl);

resized.onload = () => {
    console.log("✅ Image loaded successfully");
    status.innerHTML = "✅ Resize Completed";
};

resized.onerror = () => {
    console.log("❌ Image failed to load");
    console.log(downloadData.downloadUrl);
    status.innerHTML = "❌ Unable to display image";
};

// Prevent browser cache
resized.src = downloadData.downloadUrl + "&t=" + Date.now();
resized.style.display = "block";

downloadBtn.href = downloadData.downloadUrl;
    } catch (error) {

        console.error(error);

        status.innerHTML = "❌ " + error.message;

    }

}