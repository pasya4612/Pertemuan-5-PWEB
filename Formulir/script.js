document.getElementById("regForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    const nama   = document.getElementById("nama").value.trim();
    const nim    = document.getElementById("nim").value.trim();
    const matkul = document.getElementById("matkul").value;
    const dosen  = document.getElementById("dosen").value;

    if (!nama || !nim || !matkul || !dosen) {
        alert("Harap isi semua kolom sebelum mengirim!");
        return; 
    }

    alert(
        "Registrasi Berhasil!\n" +
        "Nama: " + nama + "\n" +
        "NIM: " + nim + "\n" +
        "Mata Kuliah: " + matkul + "\n" +
        "Dosen: " + dosen
    );

   
});
