/* Turncore dan Streetcrown dalam bahasa Indonesia (terjemahan; versi Prancis yang berlaku). */
const SUP = 'https://deepfortgames.com/support/';
const G = 'https://support.google.com/googleplay/answer/2479637', A = 'https://reportaproblem.apple.com';
export default {
  tcPrivacy: {
    title: 'Kebijakan privasi Turncore', updated: 'Terakhir diperbarui: 11 Desember 2026',
    s: [
      ['Siapa kami?', [`Turncore adalah game yang diterbitkan oleh Deepfort Games ({{SOCIETE}}). Pengendali data: Deepfort Games. Untuk pertanyaan apa pun: ${SUP} atau {{EMAIL}}.`]],
      ['Intinya', [
        '• Tanpa akun dan pendaftaran. Deepfort Games tidak punya server untuk game ini dan tidak menerima data pribadi apa pun, kecuali kamu menulis kepada kami.',
        '• Kemajuan dan pengaturanmu tetap di perangkatmu.',
        '• Game ini tidak menampilkan iklan dan tidak memakai alat statistik atau pelacakan apa pun.',
        '• Pembelian melalui App Store atau Google Play: kami tidak pernah melihat data pembayaranmu.']],
      ['Data yang disimpan di perangkatmu', [
        'Game menyimpan di perangkatmu: level pemainmu, roda gigi dan permatamu, rekor-rekormu, apa yang sudah kamu buka (Bengkel, Buku Catatan, lencana, Tiket), permainan yang sedang berjalan, pengaturanmu (bahasa, suara, musik, hemat baterai), dan daftar pembelian yang sudah diterima. Data ini tidak dikirim kepada kami.',
        'Data ini terhapus jika kamu mencopot game atau menghapus datanya; kamu juga bisa mengatur ulang semuanya di Pengaturan › Akun › Hapus kemajuan. Jika cadangan perangkatmu (iCloud atau cadangan Android) aktif, data ini bisa ikut tercadang; cadangan itu dikelola Apple atau Google, bukan kami.']],
      ['Iklan dan statistik', [
        'Saat ini Turncore tidak menampilkan iklan, tidak memuat alat pengukuran pemirsa, dan tidak memakai ID iklan perangkatmu.',
        'Jika suatu hari kami menambahkan iklan atau statistik, kebijakan ini akan diperbarui lebih dulu, nama penyedianya akan disebutkan di sini, dan game akan meminta persetujuanmu bila hukum mewajibkannya.']],
      ['Pembelian dalam game', [
        'Permata, “Tanpa iklan”, Paket pemula, dan Tiket emas dibayar melalui sistem pembelian dalam aplikasi App Store (Apple) atau Google Play (Google), sesuai kebijakan privasi mereka. Deepfort Games tidak menerima namamu, emailmu, atau data pembayaranmu. Game hanya menerima, di perangkatmu, apa yang diperlukan untuk memberikan konten yang dibeli (ID produk dan pesanan). “Pulihkan pembelian” menanyakan ke App Store atau Google Play. Untuk pengembalian dana, hubungi toko tempat kamu membayar.']],
      ['Jika kamu menulis kepada kami', [
        `Jika kamu menghubungi kami (formulir “Bantuan dan kontak” di ${SUP} atau email), kami menerima alamat emailmu, pesanmu, dan, jika kamu datang dari game, nama game, versinya, dan jenis perangkatmu (iPhone, iPad, atau Android). Formulir dikirim melalui layanan Web3Forms (https://web3forms.com), yang meneruskan pesan kepada kami lewat email. Kami memakai informasi ini hanya untuk membalasmu (dasar: kepentingan sah kami untuk menangani permintaanmu) dan menyimpannya paling lama 3 tahun setelah komunikasi terakhir kita.`]],
      ['Yang tidak kami lakukan', [
        '• Tanpa akun, tanpa obrolan antarpemain, tanpa lokasi.',
        '• Tanpa akses ke kontak, foto, file, mikrofon, atau kameramu.',
        '• Tidak ada penjualan atau penyewaan data.']],
      ['Usia', ['Turncore ditujukan untuk pemain berusia 13 tahun ke atas; game ini tidak dirancang untuk anak di bawah 13 tahun. Anak di bawah umur harus meminta izin orang tua sebelum membeli apa pun.']],
      ['Dasar hukum, masa simpan, dan transfer', ['Data yang disimpan di perangkatmu diperlukan agar game berjalan (menyimpan kemajuanmu) dan tetap di sana selama game terpasang atau sampai kamu menghapusnya. Pengiriman dan pemulihan pembelian diperlukan untuk memberimu apa yang sudah kamu beli. Apple, Google, dan Web3Forms dapat memproses data di luar Uni Eropa, sesuai aturan mereka sendiri dan dengan perlindungan yang diatur hukum Eropa.']],
      ['Hak-hakmu', [`Kamu bisa meminta akses ke datamu, perbaikan, penghapusan, atau menolak penggunaannya. Karena Deepfort Games tidak menyimpan data game apa pun tentang dirimu, cara termudah adalah memakai Pengaturan › Akun › Hapus kemajuan di dalam game. Kamu juga bisa menulis kepada kami lewat ${SUP} atau ke {{EMAIL}} dan, di Prancis, mengadu ke CNIL (https://www.cnil.fr).`]],
      ['Perubahan', ['Jika kebijakan ini berubah, tanggal di bagian atas halaman diperbarui; perubahan penting diumumkan di dalam game.']],
    ],
  },
  tcFaq: { faq: 'Pertanyaan umum', q: [
    ['Kapan Turncore dirilis?', ['Game ini sedang dibuat. Tanggal rilis akan diumumkan di halaman ini dan di halaman game: https://deepfortgames.com/turncore/']],
    ['Di perangkat apa saja bisa dimainkan?', ['Turncore akan dirilis di iPhone dan iPad (App Store) serta Android (Google Play). Dimainkan dalam mode lanskap.']],
    ['Saya sudah membayar tapi belum menerima pembelian', [
      '1. Periksa koneksi internetmu, lalu tutup game sepenuhnya dan buka lagi.',
      '2. Buka Pengaturan › Akun › Pulihkan pembelian.',
      '3. Pastikan kamu masuk dengan akun Google atau Apple yang sama seperti saat membeli.',
      '4. Jika tidak ada perubahan, tulis kepada kami lewat formulir di bawah dan sebutkan nomor pesanan dari tanda terima di email (Google Play: diawali GPA.; atau nomor pesanan Apple).',
      `Pembayaran dan pengembalian dana ditangani Google dan Apple, bukan kami. Google Play: ${G} · App Store: ${A}`]],
    ['Bagaimana cara memulihkan pembelian?', [
      'Buka Pengaturan › Akun › Pulihkan pembelian (tombolnya juga ada di bawah Toko), dalam keadaan masuk ke akun Google atau Apple yang dipakai untuk membeli. “Tanpa iklan” dan Paket pemula kembali gratis, di perangkat yang sama atau yang baru.',
      'Permata dan Tiket emas langsung terpakai saat dibeli: tidak bisa dipulihkan.',
      'Pembelian di Android tidak bisa dipulihkan di iPhone atau iPad, begitu pula sebaliknya: setiap toko menyimpan pembeliannya sendiri.']],
    ['Kemajuan saya hilang', [
      'Turncore tidak punya akun: permainanmu hanya disimpan di perangkatmu. Kami tidak punya salinannya dan tidak bisa memulihkannya.',
      'Data terhapus jika kamu mencopot game, menghapus datanya, atau memakai Pengaturan › Akun › Hapus kemajuan.',
      'Agar tetap ada saat ganti perangkat, aktifkan cadangan perangkat (cadangan Google di Android, iCloud di iPhone dan iPad) lalu pulihkan di perangkat baru: tergantung perangkatnya, data game ikut pindah.',
      'Pembelian “Tanpa iklan” dan Paket pemula selalu bisa dipulihkan (lihat pertanyaan sebelumnya).']],
    ['Data apa yang dipakai game ini?', ['Tidak ada data yang keluar dari perangkatmu: tanpa akun, tanpa iklan, tanpa statistik. Semuanya dijelaskan dalam kebijakan privasi: https://deepfortgames.com/turncore/confidentialite/']],
    ['Saya ingin mencoba game sebelum rilis', ['Tulis kepada kami lewat formulir di bawah dan sebutkan perangkatmu (iPhone, iPad, atau Android). Kami akan menghubungimu saat versi uji coba siap.']],
  ] },
  scPrivacy: {
    title: 'Kebijakan privasi Streetcrown', updated: 'Terakhir diperbarui: 11 Desember 2026',
    s: [
      ['Siapa kami?', [`Streetcrown adalah game yang diterbitkan oleh Deepfort Games ({{SOCIETE}}). Pengendali data: Deepfort Games. Untuk pertanyaan apa pun: ${SUP} atau {{EMAIL}}.`]],
      ['Intinya', [
        '• Tanpa akun dan pendaftaran. Deepfort Games tidak punya server untuk game ini dan tidak menerima data pribadi apa pun, kecuali kamu menulis kepada kami.',
        '• Kemajuan, profil, dan pengaturanmu tetap di ponselmu.',
        '• Game ini tidak menampilkan iklan, tidak memakai alat statistik atau pelacakan, dan tidak menghubungi server pihak ketiga: gambar, video, teks, dan font sudah ada di dalam aplikasi.',
        '• Pembelian yang mungkin ada melalui App Store atau Google Play: kami tidak pernah melihat data pembayaranmu.']],
      ['Data yang disimpan di ponselmu', [
        'Game menyimpan di perangkatmu: profil pemainmu (nama panggilan pilihanmu, karakter awal, waktu bermain), riwayat kehidupanmu (arah, karakter, skor, kekayaan yang dicapai, tanggal), pencapaianmu, permainan yang sedang berjalan, dan pengaturanmu (musik, efek, getar, notifikasi, bahasa, pilihan privasi). Data ini tidak dikirim kepada kami.',
        'Kamu bisa mengunduh atau menghapusnya kapan saja di Opsi › Dataku. Data ini juga terhapus jika kamu mencopot game atau menghapus datanya. Jika cadangan ponselmu (iCloud atau cadangan Android) aktif, data ini bisa ikut tercadang; cadangan itu dikelola Apple atau Google, bukan kami. Nama panggilan tetap di ponselmu: sebaiknya jangan memakai nama aslimu.']],
      ['Iklan dan statistik', [
        'Saat ini Streetcrown tidak menampilkan iklan, tidak memuat alat pengukuran pemirsa, dan tidak memakai ID iklan ponselmu. Tombol “Statistik” dan “Iklan” di Opsi › Persetujuan nonaktif secara bawaan dan tidak mengirim apa pun.',
        'Jika suatu hari kami menambahkan iklan atau statistik, kebijakan ini akan diperbarui lebih dulu, nama penyedianya akan disebutkan di sini, dan game akan meminta persetujuanmu sebelum mengumpulkan data apa pun.']],
      ['Pembelian dalam game', ['Jika game menawarkan konten berbayar, pembayarannya melalui sistem pembelian dalam aplikasi App Store (Apple) atau Google Play (Google), sesuai kebijakan privasi mereka. Deepfort Games tidak menerima namamu, emailmu, atau data pembayaranmu. Game hanya menerima, di ponselmu, apa yang diperlukan untuk memberikan konten yang dibeli (ID produk dan pesanan). “Pulihkan pembelianku” menanyakan ke App Store atau Google Play. Untuk pengembalian dana, hubungi toko tempat kamu membayar.']],
      ['Jika kamu menulis kepada kami', [`Jika kamu menghubungi kami (formulir “Bantuan dan kontak” di ${SUP} atau email), kami menerima alamat emailmu, pesanmu, dan, jika kamu datang dari game, nama game, versinya, dan jenis ponselmu (iPhone atau Android). Formulir dikirim melalui layanan Web3Forms (https://web3forms.com), yang meneruskan pesan kepada kami lewat email. Kami memakai informasi ini hanya untuk membalasmu (dasar: kepentingan sah kami untuk menangani permintaanmu) dan menyimpannya paling lama 3 tahun setelah komunikasi terakhir kita.`]],
      ['Yang tidak kami lakukan', [
        '• Tanpa akun, tanpa obrolan antarpemain, tanpa lokasi.',
        '• Tanpa akses ke kontak, foto, file, mikrofon, atau kameramu.',
        '• Tidak ada penjualan atau penyewaan data.']],
      ['Usia', ['Streetcrown mengangkat tema dewasa (kemiskinan, uang, kekerasan ringan). Game ini ditujukan untuk remaja dan dewasa dan tidak dirancang untuk anak di bawah 13 tahun. Anak di bawah umur harus meminta izin orang tua sebelum membeli apa pun.']],
      ['Dasar hukum, masa simpan, dan transfer', ['Data yang disimpan di ponselmu diperlukan agar game berjalan (menyimpan kemajuanmu) dan tetap di sana selama game terpasang atau sampai kamu menghapusnya. Pengiriman dan pemulihan pembelian diperlukan untuk memberimu apa yang sudah kamu beli. Apple, Google, dan Web3Forms dapat memproses data di luar Uni Eropa, sesuai aturan mereka sendiri dan dengan perlindungan yang diatur hukum Eropa.']],
      ['Hak-hakmu', [`Kamu bisa meminta akses ke datamu, perbaikan, penghapusan, atau menolak penggunaannya. Karena Deepfort Games tidak menyimpan data game apa pun tentang dirimu, cara termudah adalah memakai Opsi › Dataku di dalam game. Kamu juga bisa menulis kepada kami lewat ${SUP} atau ke {{EMAIL}} dan, di Prancis, mengadu ke CNIL (https://www.cnil.fr).`]],
      ['Perubahan', ['Jika kebijakan ini berubah, tanggal di bagian atas halaman diperbarui; perubahan penting diumumkan di dalam game.']],
    ],
  },
  scFaq: { faq: 'Pertanyaan umum', q: [
    ['Kapan Streetcrown dirilis?', ['Game ini sedang dibuat. Tanggal rilis akan diumumkan di halaman ini dan di halaman game: https://deepfortgames.com/streetcrown/']],
    ['Di ponsel apa saja bisa dimainkan?', ['Streetcrown akan dirilis di iPhone (App Store) dan Android (Google Play). Dimainkan dalam mode potret, dengan satu tangan.']],
    ['Game ini tentang apa?', ['Kamu memerankan seseorang yang kehilangan segalanya, tidur di jalan, dan memulai dari nol. Setiap adegan berakhir dengan pilihan: keputusanmu mengubah uang, kesehatan, reputasi, dan kelanjutan kisahmu.']],
    ['Saya sudah membayar tapi belum menerima pembelian', [
      '1. Periksa koneksi internetmu, lalu tutup game sepenuhnya dan buka lagi.',
      '2. Buka Opsi › Pulihkan pembelianku.',
      '3. Pastikan kamu masuk dengan akun Google atau Apple yang sama seperti saat membeli.',
      '4. Jika tidak ada perubahan, tulis kepada kami lewat formulir di bawah dan sebutkan nomor pesanan dari tanda terima di email (Google Play: diawali GPA.; atau nomor pesanan Apple).',
      `Toko dalam game belum dibuka. Saat dibuka nanti, pembayaran dan pengembalian dana akan ditangani Google dan Apple, bukan kami. Google Play: ${G} · App Store: ${A}`]],
    ['Bagaimana cara memulihkan pembelian?', [
      'Buka Opsi › Pulihkan pembelianku, dalam keadaan masuk ke akun Google atau Apple yang dipakai untuk membeli. Konten yang dibeli untuk selamanya kembali gratis, di ponsel yang sama atau yang baru.',
      'Pembelian di Android tidak bisa dipulihkan di iPhone, begitu pula sebaliknya: setiap toko menyimpan pembeliannya sendiri.']],
    ['Kemajuan saya hilang', [
      'Streetcrown tidak punya akun: permainanmu hanya disimpan di ponselmu. Kami tidak punya salinannya dan tidak bisa memulihkannya.',
      'Data terhapus jika kamu mencopot game, menghapus datanya, atau memakai Opsi › Dataku › Hapus data dan kemajuanku.',
      'Agar tetap ada saat ganti ponsel, aktifkan cadangan (cadangan Google di Android, iCloud di iPhone) lalu pulihkan di ponsel baru. Opsi › Dataku › Unduh dataku juga memberimu salinan.']],
    ['Bagaimana cara mengubah pilihan data saya?', ['Di Opsi › Kelola persetujuanku. Game ini tidak menampilkan iklan dan tidak mengirim statistik: semuanya dijelaskan dalam kebijakan privasi: https://deepfortgames.com/streetcrown/confidentialite/']],
    ['Saya ingin mencoba game sebelum rilis', ['Tulis kepada kami lewat formulir di bawah dan sebutkan ponselmu (iPhone atau Android). Kami akan menghubungimu saat versi uji coba siap.']],
  ] },
};
