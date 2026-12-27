
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const feedbackForm = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const responseMessage = document.getElementById("responseMessage");


// =====================================
// 2. LOAD SAVED FEEDBACK
// =====================================

let feedbackData = JSON.parse(
    localStorage.getItem("feedbackData") || "[]"
);


// =====================================
// 3. DISPLAY FEEDBACK
// =====================================

function displayFeedback() {

    if (!feedbackList) return;

    feedbackList.innerHTML = "";

    if (feedbackData.length === 0) {
        feedbackList.innerHTML =
            '<p class="text-center">No feedback submitted yet.</p>';
        return;
    }

    feedbackData.forEach(function(feedback) {

        const card = document.createElement("div");
        card.className = "col-md-6";

        const box = document.createElement("div");
        box.className = "p-4 bg-white rounded shadow-sm h-100";

        const name = document.createElement("h5");
        name.textContent = feedback.name;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + "⭐".repeat(feedback.rating);

        const message = document.createElement("p");
        message.textContent = feedback.message;

        box.appendChild(name);
        box.appendChild(rating);
        box.appendChild(message);

        card.appendChild(box);
        feedbackList.appendChild(card);

    });
}


// =====================================
// 4. SUBMIT FEEDBACK
// =====================================

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("userName").value.trim();

        const email = document.getElementById("userEmail").value.trim();

        const rating = Number(document.getElementById("userRating").value);

        const message = document.getElementById("userMessage").value.trim();


        // Check empty fields

        if (!name || !email || !rating || !message) {

            responseMessage.textContent =
                "Please fill in all fields.";

            responseMessage.style.color = "red";

            return;
        }


        // Create feedback object

        const newFeedback = {

            name: name,
            email: email,
            rating: rating,
            message: message

        };


        // Save feedback

        feedbackData.unshift(newFeedback);

        localStorage.setItem(
            "feedbackData",
            JSON.stringify(feedbackData)
        );


        // Show success message

        responseMessage.textContent =
            "Thank you! Your feedback has been submitted successfully 💙";

        responseMessage.style.color = "green";


        // Clear form

        feedbackForm.reset();


        // Display updated feedback

        displayFeedback();

    });

}


// =====================================
// 5. DISPLAY SAVED FEEDBACK ON PAGE LOAD
// =====================================

displayFeedback();

// ======================================
// CONTACT FORM FUNCTIONALITY
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const subject = document.getElementById("contactSubject").value.trim();

        const message = document.getElementById("contactMessage").value.trim();

        const response = document.getElementById("contactResponse");

        if (!name || !email || !subject || !message) {

            response.textContent = "Please fill all fields.";

            response.style.color = "red";

            return;
        }

        const contactData = {
            name: name,
            email: email,
            subject: subject,
            message: message
        };

        let messages = JSON.parse(
            localStorage.getItem("contactMessages") || "[]"
        );

        messages.push(contactData);

        localStorage.setItem(
            "contactMessages",
            JSON.stringify(messages)
        );

        response.textContent =
            "Thank you " + name +
            "! Your message has been saved successfully. 💙";

        response.style.color = "green";

        contactForm.reset();

    });

}
