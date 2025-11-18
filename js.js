    
        //  kode ini untuk memastikan semua kode di dalamnya baru dieksekusi setelah seluruh elemen HTML selesai dimuat. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  elemen dengan id "display" untuk menampilkan angka yang ditekan dan menampilkan hasil kalkulasi dari angka tersebut 
            // elemen dengan id "statusImage", digunakan untuk menampilkan gambar status apakah berhasil atau error 
            // semua elemen dengan kelas "btn-calc", biasanya tombol angka atau operasi pada kalkulator.
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Tiga baris ini menyimpan tautan hasil gambar untuk tiga kondisi tampilan:
            // imgNormal: gambar default saat kalkulator dalam keadaan normal.
            // imgSuccess: gambar biru yang muncul saat operasi berhasil.
            // imgError: gambar merah yang muncul saat ada kesalahan. 
            const imgNormal = 'https://placehold.co/400x85/2E8B57/FFFFFF?text=JOYKO 6';
            const imgSuccess = 'https://placehold.co/400x85/1E90FF/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x85/DC2626/FFFFFF?text=Error!';

            /**
              Fungsinya untuk mengubah gambar status kalkulator sesuai kondisi: Kalau state = "success", gambar berubah jadi biru (berhasil). Kalau state = "error", gambar berubah jadi merah (error). Kalau tidak keduanya, gambar kembali ke tampilan normal. 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Menghapus semua isi di kolom tampilan kalkulator (display). Lalu memanggil changeImage('normal') agar gambar kembali ke tampilan awal. 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Menghapus semua isi di kolom tampilan kalkulator (display). Lalu memanggil changeImage('normal') agar gambar kembali ke tampilan awal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar ke tampilan awal
            }

            /**
              Menghapus satu karakter terakhir dari isi kalkulator. Misalnya dari “123” jadi “12”. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Menambahkan angka atau simbol yang ditekan ke kolom tampilan. Misalnya tombol “5” ditekan, maka angka 5 ditulis di layar kalkulator. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              kode ini untuk menghitung hasil angka 
             */
            function calculateResult() {
                //  Mengecek apakah layar kosong. Jika iya, tampilkan pesan "Kosong!" dan ubah tulisan jadi error. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  setelah 1,5 detik tampilan "error" akan hilang
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  menangani proses hitung bilangan % jadi bentuk desimal 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  ini digunakan untuk mengganti bentuk dari % jadi angka biasa
                    ); 
                    
                    //  Memastikan hasil hitung valid 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jika ya, tampilkan hasil dan ubah tulisan jadi sukses. 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  jika terjadi kesalahan, tampilkan “Error”, ubah tulisan jadi error, lalu hapus otomatis setelah 1,5 detik. 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Memberi perintah pada semua tombol kalkulator saat diklik
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  kode untuk memberi perintah kepada button DEL, C, dan == 
                    switch(value) {
                        case 'C':
                            //  hapus semua angka di layar 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  hapus angka yang terakhir ditekan satu per satu yang ada di layar 
                            deleteLastChar();
                            break;
                        case '=':
                            //  untuk menjalankan perintah hasil dari perhitungan
                            calculateResult();
                            break;
                        default:
                            //  menampilkan hasil, jika hasil benar maka akan menampilkan tulisa sukses dan jika salah akan menampilkan error, lalu layar akan terhapus 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Membuat kalkulator bisa dikontrol dengan keyboard. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult(); // untuk menghitung
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar(); // untuk menghapus satu per satu
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay(); // untuk hapus semua
                    e.preventDefault();
                }
            });

        });
    