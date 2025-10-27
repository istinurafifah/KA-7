//mencari nilai minimum menggunakan algoritma Greedy

let data = [8, 10, 5, 12, 20];  //data angka

let min = data[0]; //nilai awal minimum


for (let i = 1; i < data.length; i++) {
    if (data[i] < min) { 
        min = data[i]; // mengambil nilai lebih kecil
    } // Program membandingkan dan menyimpan angka yang paling kecil tiap kali menemukan nilai yang lebih kecil
}

// Menampilkan hasil
console.log(`Nilai minimum dari data [${data}] adalah: ${min}`);

// Output: Nilai minimum dari data [25,10,5,12,50] adalah: 5
