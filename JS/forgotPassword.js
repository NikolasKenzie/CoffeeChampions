
$(function() {

    
    let correctCode = "123456";

    
    $("#forgotForm").on("submit", function(event) {
        event.preventDefault();

        let email = $("#email").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $(".error-msg-email").text("Enter valid email!")
            $(".error-msg-email").css({
                "color": "red",
                
            })
            return;
        }

        
        $("#emailStep").hide();
        $("#verificationStep").show();
    });


    
    $("#verificationForm").on("submit", function(event) {
        event.preventDefault();

        let enteredCode = $("#verificationCode").val().trim();

        if (enteredCode === correctCode) {

            alert("Success! Your email has been verified.");

            window.location.href = "login.html";

        } else {

            $(".error-msg-verifCode").text("Invalid verification code!")
            $(".error-msg-verifCode").css({
                "color": "red"
            })
            $("#verificationCode").val("");
        }
    });


    $("#backToEmail").on("click", function(event) {
        event.preventDefault();

        $("#verificationStep").hide();
        $("#emailStep").show();
    });


    // function for number only
    $("#verificationCode").on("input", function() {
        this.value = this.value.replace(/\D/g, "").slice(0, 6);
    });

});
