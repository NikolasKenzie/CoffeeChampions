$(function() {

    $("#forgotForm").on("submit", function(event) {
        event.preventDefault();

        let email = $("#email").val().trim();

        
        if (email === "") {
            $("#formMessage")
                .text("Please enter your email address.")
                .css("color", "red");

            return;
        }
        
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#formMessage")
                .text("Please enter a valid email address.")
                .css("color", "red");

            return;
        }


        $("#formMessage")
            .text("Password reset instructions have been sent to your email!")
            .css("color", "green");

        $("#email").val("");
    });

});
