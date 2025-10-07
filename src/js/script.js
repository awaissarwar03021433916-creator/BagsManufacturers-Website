 


function openWhatsApp() {
    const phoneNumber = "923258828885"; 
    const message ="salam sir, I want to start an online business please guide me."
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

function phonecall() {
    const phoneNumber = "923258828885"; 
    const normalNumber = "03258828885";

    if (/Mobi|Android|iPhone/i.test(navigator.userAgent)) {

      window.location.href = `tel:${normalNumber}`;
    } else {
      
      window.open(`https://wa.me/${phoneNumber}`, "_blank");
    }
}

 
(function () {
    emailjs.init("_H8U6Vs3q_kU4c32p"); 
})();

 
//contact form submisison
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault(); 

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
        time: new Date().toLocaleString()
    };

    const serviceID = "service_xxwctng";    
    const templateID = "template_4c6awux";  

    emailjs.send(serviceID, templateID, params)
        .then(res => {
            alert("✅ Message sent successfully!");
            document.getElementById("contact-form").reset(); 
        })
        .catch(err => {
            alert("❌ Failed to send message.");
            console.error("EmailJS Error:", err);
        });
});
//sample form submisison


 

