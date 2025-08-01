// Fungsi untuk menampilkan pesan selamat datang
function sayHello() {
    alert("Halo, selamat datang di website saya!");
}


// Fungsi untuk mengganti mode gelap-terang
const toggleModeButton = document.getElementById("toggle-mode");
if (toggleModeButton) { // Pastikan elemen dengan ID "toggle-mode" ada
    toggleModeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
}


// Ensure the DOM is fully loaded before attaching event listeners
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contact-form");

    // Check if the form element exists
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent the default form submission

            // Create a FormData object from the form
            let formData = new FormData(contactForm);

            // Use fetch to send the form data to the server
            fetch("save_message.php", {
                method: "POST",
                body: formData
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok.");
                }
                return response.text();
            })
            .then(data => {
                console.log(data);
                alert(data); // Show the server's response
            })
            .catch(error => {
                console.error("Error:", error);
                alert("An error occurred while submitting the form.");
            });
        });
    } else {
        console.error("Form element not found.");
    }
});
