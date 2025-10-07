const cloudName = "dqdzbq8ro";  
const uploadPreset = "my_preset";  

async function uploadImageAndSend() {
  const fileInput = document.getElementById("imageInput");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select an image first!");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (!data.secure_url) {
      alert("Upload failed!");
      return;
    }

    const imageUrl = data.secure_url;

    // Show preview
    const preview = document.getElementById("preview");
    preview.src = imageUrl;
    preview.style.display = "block";
    alert("✅ Image uploaded successfully!");

    // Now open WhatsApp with image link
    openWhatsAppWithImage(imageUrl);

  } catch (error) {
    console.error("Upload failed:", error);
    alert("Error uploading image");
  }
}

function openWhatsAppWithImage(imageUrl) {
  const phoneNumber = "923258828885"; 
  const message = `Salam sir, I uploaded a sample image. Here is the link: ${imageUrl}`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappURL, "_blank");
}
