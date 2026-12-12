
$(document).ready(function () {

    // Hide error messages initially
    $(".error").hide();
    $("#formStatus").hide();

    // Function to show error
    function showError(input, message) {
        input.addClass("invalid").removeClass("valid");
        input.next(".error").text(message).stop(true, true).fadeIn();
    }

    // Function to clear error
    function clearError(input) {
        input.removeClass("invalid");
        input.next(".error").stop(true, true).fadeOut();
    }

    // Function to validate each field
    function validateField(input) {
        let value = input.val().trim();
        let message = "";

        if (value === "") {
            message = "This field is required.";
        } else if (input.attr("id") === "contactName" && value.length < 3) {
            message = "Name must contain at least 3 characters.";
        } else if (input.attr("id") === "contactEmail" &&
            !input[0].checkValidity()) {
            message = "Please enter a valid email address.";
        } else if (input.attr("id") === "contactMessage" &&
            value.length < 10) {
            message = "Message must contain at least 10 characters.";
        }

        if (message !== "") {
            showError(input, message);
            return false;
        }

        clearError(input);
        input.addClass("valid");
        return true;
    }

    // FOCUS EVENT
    $("#contactForm input, #contactForm textarea, #contactForm select")
        .focus(function () {
            $(this).css("background-color", "#2b1c10");
        });

    // BLUR EVENT
    $("#contactForm input, #contactForm textarea, #contactForm select")
        .blur(function () {
            $(this).css("background-color", "#180e06");
            validateField($(this));
        });

    // KEYUP EVENT: Character counter
    $("#contactMessage").keyup(function () {
        let length = $(this).val().length;

        $("#messageCounter").text(length + "/300 characters");

        if (length > 300) {
            $("#messageCounter").css("color", "#ff5555");
        } else {
            $("#messageCounter").css("color", "#e7c896");
        }
    });

    // CHANGE EVENT: Topic selection
    $("#contactTopic").change(function () {
        let topic = $(this).val();
        let hint = "";

        if (topic === "General Inquiry") {
            hint = "Ask us anything about CoffeeChampions.";
        } else if (topic === "Menu Information") {
            hint = "Tell us which coffee or menu item you want to know about.";
        } else if (topic === "Order Problem") {
            hint = "Please include your order details in the message.";
        } else if (topic === "Other") {
            hint = "Please explain your question clearly.";
        } else {
            hint = "Please select a topic.";
        }

        $("#topicHint").text(hint);
        validateField($(this));
    });

    // CLICK EVENT: Clear form
    $("#clearBtn").click(function () {
        $("#contactForm")[0].reset();

        $("#contactForm input, #contactForm textarea, #contactForm select")
            .removeClass("invalid valid")
            .css("background-color", "#180e06");

        $(".error").stop(true, true).fadeOut();

        $("#messageCounter")
            .text("0/300 characters")
            .css("color", "#e7c896");

        $("#topicHint").text("Please select a topic.");

        $("#formStatus")
            .removeClass("success failure")
            .stop(true, true)
            .slideUp();
    });

    // SUBMIT EVENT
    $("#contactForm").submit(function (event) {

        event.preventDefault();

        let nameInput = $("#contactName");
        let emailInput = $("#contactEmail");
        let topicInput = $("#contactTopic");
        let messageInput = $("#contactMessage");

        let isValid = true;

        if (!validateField(nameInput)) {
            isValid = false;
        }

        if (!validateField(emailInput)) {
            isValid = false;
        }

        if (!validateField(topicInput)) {
            isValid = false;
        }

        if (!validateField(messageInput)) {
            isValid = false;
        }

        if (!isValid) {
            $("#formStatus")
                .removeClass("success")
                .addClass("failure")
                .text("Please correct the errors before sending.")
                .stop(true, true)
                .slideDown();

            return;
        }

        // Collect form data
        let contactData = {
            name: nameInput.val().trim(),
            email: emailInput.val().trim(),
            topic: topicInput.val(),
            message: messageInput.val().trim(),
            date: new Date().toLocaleString()
        };

        // Save messages in browser localStorage
        let messages = JSON.parse(
            localStorage.getItem("coffeeContactMessages") || "[]"
        );

        messages.push(contactData);

        localStorage.setItem(
            "coffeeContactMessages",
            JSON.stringify(messages)
        );

        // Show success message
        $("#formStatus")
            .removeClass("failure")
            .addClass("success")
            .text("Thank you! Your message has been sent successfully.")
            .stop(true, true)
            .slideDown();

        // Clear form after successful submission
        $("#contactForm")[0].reset();

        $("#contactForm input, #contactForm textarea, #contactForm select")
            .removeClass("invalid valid");

        $(".error").hide();

        $("#messageCounter").text("0/300 characters");
        $("#topicHint").text("Please select a topic.");

    });

});
