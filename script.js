// Smart Krishok Seba

document.addEventListener("DOMContentLoaded", function () {
    console.log("Smart Krishok Seba App Started");

    const form = document.getElementById("productForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("farmerName").value;
            const crop = document.getElementById("cropName").value;
            const price = document.getElementById("cropPrice").value;

            alert(
                "আপনার ফসলের তথ্য গ্রহণ করা হয়েছে!\n" +
                "কৃষক: " + name + "\n" +
                "ফসল: " + crop + "\n" +
                "দাম: " + price + " টাকা"
            );

            form.reset();
        });
    }
});