
<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>স্মার্ট কৃষক সেবা</title>
<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 15px;
  background: #f0f8f0;
}
header {
  background: green;
  color: white;
  text-align: center;
  padding: 20px;
  border-radius: 10px;
}
.container {
  background: white;
  padding: 15px;
  margin-top: 15px;
  border-radius: 10px;
}
input, button {
  width: 100%;
  padding: 12px;
  margin: 8px 0;
  box-sizing: border-box;
}
button {
  background: green;
  color: white;
  border: none;
  border-radius: 5px;
}
.crop {
  background: #e8f5e9;
  padding: 10px;
  margin: 10px 0;
  border-radius: 8px;
}
</style>
</head>
<body>

<header>
<h2>স্মার্ট কৃষক সেবা</h2>
<p>কৃষক ও ব্যবসায়ীদের ডিজিটাল বাজার</p>
</header>

<div class="container">
<h3>ফসল আপলোড করুন</h3>

<input type="text" id="name" placeholder="ফসলের নাম">
<input type="number" id="price" placeholder="ফসলের দাম">
<input type="number" id="quantity" placeholder="পরিমাণ">
<input type="text" id="district" placeholder="জেলার নাম">
<input type="text" id="upazila" placeholder="উপজেলার নাম">
<input type="file" id="photo" accept="image/*">

<button onclick="uploadCrop()">ফসল আপলোড করুন</button>
</div>

<div class="container">
<h3>প্রকাশিত ফসলসমূহ</h3>
<div id="cropList"></div>
</div>

<script>
function uploadCrop() {
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let quantity = document.getElementById("quantity").value;
  let district = document.getElementById("district").value;
  let upazila = document.getElementById("upazila").value;

  if (!name || !price || !quantity || !district || !upazila) {
    alert("সব তথ্য পূরণ করুন");
    return;
  }

  let crop = document.createElement("div");
  crop.className = "crop";
  crop.innerHTML =
    "<h3>" + name + "</h3>" +
    "<p>দাম: " + price + " টাকা</p>" +
    "<p>পরিমাণ: " + quantity + "</p>" +
    "<p>জেলা: " + district + "</p>" +
    "<p>উপজেলা: " + upazila + "</p>";

  document.getElementById("cropList").prepend(crop);

  alert("ফসল আপলোড হয়েছে");

  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("district").value = "";
  document.getElementById("upazila").value = "";
}
</script>

</body>
</html>

