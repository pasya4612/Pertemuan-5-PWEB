const dataMerk = {
    Desktop: ["Windows", "Linux", "Mac"],
    Laptop: ["MacBook", "Acer", "MSI", "Asus ROG"],
    Smartphone: ["Samsung", "iPhone", "Xiaomi", "Oppo"]
};

const produk = document.getElementById("produk");
const merk   = document.getElementById("merk");

produk.addEventListener("change", function () {
    merk.innerHTML = '<option value="">-- Pilih Merk --</option>';

    const pilihan = produk.value;
    if (dataMerk[pilihan]) {
        dataMerk[pilihan].forEach(function (item) {
            const opt = document.createElement("option");
            opt.value = item;
            opt.textContent = item;
            merk.appendChild(opt);
        });
    }
});
