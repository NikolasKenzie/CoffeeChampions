$(function() {
    $("#order-note").on('keyup', function() {
        let noteLength = $(this).val().length
        
        $(".char-counter").text(`${noteLength}/100`)
    })
    $("#order-note").on('keydown', function() {
        let noteLength = $(this).val().length
        
        $(".char-counter").text(`${noteLength}/100`)
    })

    $(".quantity-btn").on("click", function() {
    let quantityElement = $(this).siblings(".item-quantity");
    let count = parseInt(quantityElement.text());

    if ($(this).text().trim() === "+") {
        count++;
    } else if ($(this).text().trim() === "-") {
        if (count > 1) {
            count--;
        }
    }


    quantityElement.text(count);


    });
    $("#payment").on("change", function() {
    let paymentMethod = $(this).val();

    if (paymentMethod === "cash") {
        $("#paymentInfo").text("Please pay at the counter.");
    } else if (paymentMethod === "qris") {
        $("#paymentInfo").text("QRIS payment instructions will be provided.");
    } else if (paymentMethod === "ewallet") {
        $("#paymentInfo").text("E-Wallet payment instructions will be provided.");
    } else if (paymentMethod === "bank") {
        $("#paymentInfo").text("Bank transfer instructions will be provided.");
    }
    });

    $(".checkout-button").on("click", function() {
        alert("Proceed to Checkout")
        window.location.href = 'index.html'
    })

})