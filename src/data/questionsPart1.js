export const QUESTIONS_PART_1 = {
  tilawah: {
    1: {
      topic: 'Huruf Hijaiyah & Baris Asas',
      questions: [
        {
          q: 'Berapakah jumlah huruf Hijaiyah asas dalam bacaan Al-Quran?',
          options: ['26 huruf', '28 atau 29 huruf', '32 huruf', '24 huruf'],
          answer: 1,
          explanation: 'Huruf Hijaiyah berjumlah 28 huruf (atau 29 jika mengira Lam Alif لا sebagai huruf berasingan).',
        },
        {
          q: 'Apakah bunyi baris atas (Fathah) bagi huruf بَ?',
          options: ['Bi', 'Bu', 'Ba', 'Ban'],
          answer: 2,
          explanation: 'Baris Fathah (atas) menghasilkan bunyi vokal "a", jadi بَ dibaca "Ba".',
        },
        {
          q: 'Baris bawah dalam bacaan Al-Quran dikenali sebagai apa?',
          options: ['Fathah', 'Kasrah', 'Dammah', 'Sukun'],
          answer: 1,
          explanation: 'Kasrah ialah baris di bawah yang berbunyi "i" seperti بِ (Bi).',
        },
        {
          q: 'Apakah tanda bacaan yang menunjukkan huruf itu berbaris mati?',
          options: ['Syaddah (Sabdu)', 'Tanwin', 'Sukun', 'Mad'],
          answer: 2,
          explanation: 'Tanda Sukun (ْ) menunjukkan huruf tersebut mati dan tidak berbaris.',
        },
        {
          q: 'Huruf manakah yang tidak boleh disambung dengan huruf selepasnya?',
          options: ['ب (Ba)', 'ت (Ta)', 'د (Dal)', 'س (Sin)'],
          answer: 2,
          explanation: 'Huruf د (Dal) termasuk dalam 6 huruf yang tidak boleh disambung dengan huruf selepasnya (ا، د، ذ، ر، ز، و).',
        },
      ],
    },
    2: {
      topic: 'Tanda Tanwin, Sabdu & Mad Asli',
      questions: [
        {
          q: 'Bacaan Tanwin Fathatain (ً) menghasilkan bunyi akhiran apa?',
          options: ['-in', '-un', '-an', '-at'],
          answer: 2,
          explanation: 'Fathatain (dua baris di atas) berbunyi "-an", contohnya بًا dibaca "ban".',
        },
        {
          q: 'Apakah fungsi tanda Syaddah (ّ) atau Sabdu pada sesuatu huruf?',
          options: ['Memanjangkan bacaan 4 harakat', 'Memberatkan atau menggandakan sebutan huruf', 'Mematikan huruf tersebut', 'Menipiskan suara'],
          answer: 1,
          explanation: 'Tanda Syaddah menggabungkan dua huruf yang sama (satu mati, satu berbaris) supaya disebut dengan tekan/ganda.',
        },
        {
          q: 'Berapakah kadar panjang bacaan Mad Asli (Mad Tabi‘i)?',
          options: ['1 harakat', '2 harakat', '4 harakat', '6 harakat'],
          answer: 1,
          explanation: 'Mad Asli dibaca dengan panjang tepat 2 harakat.',
        },
        {
          q: 'Huruf Mad terdiri daripada tiga huruf iaitu:',
          options: ['ا، و، ي', 'ب، ت، ث', 'ن، م، ل', 'ق، ط، ب'],
          answer: 0,
          explanation: 'Tiga huruf Mad ialah Alif (ا) selepas Fathah, Wau (و) selepas Dammah, dan Ya (ي) selepas Kasrah.',
        },
        {
          q: 'Kalimah "قَالَ" mengandungi hukum bacaan apa pada huruf Qaf?',
          options: ['Qalqalah', 'Mad Asli', 'Idgham', 'Ikhfa'],
          answer: 1,
          explanation: 'Huruf Qaf berbaris Fathah bertemu Alif mati tanpa hamzah/sukun selepasnya adalah Mad Asli (2 harakat).',
        },
      ],
    },
    3: {
      topic: 'Hukum Nun Mati & Tanwin (Izhar & Idgham)',
      questions: [
        {
          q: 'Apakah maksud Izhar Halqi?',
          options: ['Memasukkan bunyi ke huruf berikutnya', 'Menjelaskan sebutan Nun Mati tanpa dengung', 'Menukarkan bunyi kepada Mim', 'Menyembunyikan bunyi Nun'],
          answer: 1,
          explanation: 'Izhar Halqi bermaksud menyebut Nun Mati atau Tanwin dengan jelas dan nyata tanpa dengung.',
        },
        {
          q: 'Berapakah bilangan huruf Izhar Halqi?',
          options: ['4 huruf', '5 huruf', '6 huruf', '15 huruf'],
          answer: 2,
          explanation: 'Terdapat 6 huruf Izhar Halqi iaitu ء، هـ، ع، ح، غ، خ.',
        },
        {
          q: 'Huruf-huruf Idgham terhimpun dalam perkataan apa?',
          options: ['يَرْمَلُونَ', 'قُطْبُ جَدٍّ', 'أَبْغِ حَجَّكَ', 'سَأَلْتُمُونِيهَا'],
          answer: 0,
          explanation: 'Enam huruf Idgham dihimpunkan dalam kalimah يَرْمَلُونَ (ي، ر، م، ل، و، ن).',
        },
        {
          q: 'Idgham Ma‘al Ghunnah (dengan dengung) melibatkan huruf apa?',
          options: ['ل dan ر', 'ي، ن، م، و', 'ب sahaja', 'ع dan غ'],
          answer: 1,
          explanation: 'Idgham Ma‘al Ghunnah terdiri daripada 4 huruf yang dihimpunkan dalam يَنْمُو (ي، ن، م، و).',
        },
        {
          q: 'Idgham Bila Ghunnah (tanpa dengung) berlaku apabila Nun Mati bertemu huruf:',
          options: ['م dan ن', 'ل dan ر', 'و dan ي', 'ء dan هـ'],
          answer: 1,
          explanation: 'Apabila Nun Mati atau Tanwin bertemu huruf ل atau ر, ia dibaca Idgham Bila Ghunnah (dimasukkan tanpa dengung).',
        },
      ],
    },
    4: {
      topic: 'Hukum Iqlab, Ikhfa Hakiki & Qalqalah',
      questions: [
        {
          q: 'Apakah satu-satunya huruf bagi hukum Iqlab?',
          options: ['م (Mim)', 'ب (Ba)', 'ن (Nun)', 'ف (Fa)'],
          answer: 1,
          explanation: 'Hukum Iqlab berlaku apabila Nun Mati atau Tanwin bertemu huruf ب (Ba), lalu ditukar menjadi bunyi Mim dengan dengung.',
        },
        {
          q: 'Berapakah jumlah huruf Ikhfa Hakiki?',
          options: ['6 huruf', '10 huruf', '15 huruf', '28 huruf'],
          answer: 2,
          explanation: 'Ikhfa Hakiki mempunyai 15 huruf selain huruf Izhar, Idgham, dan Iqlab.',
        },
        {
          q: 'Huruf Qalqalah (lantunan) dihimpunkan dalam kalimah:',
          options: ['يَنْمُو', 'قُطْبُ جَدٍّ', 'لَمْ يَلِدْ', 'فَصَلِّ'],
          answer: 1,
          explanation: 'Lima huruf Qalqalah ialah ق، ط، ب، ج، د (Qutbu Jaddin).',
        },
        {
          q: 'Qalqalah Sughra berlaku apabila huruf Qalqalah berada di mana?',
          options: ['Di hujung ayat ketika wakaf', 'Di tengah kalimah atau bacaan sambung dengan tanda sukun', 'Di awal surah', 'Selepas huruf Mad'],
          answer: 1,
          explanation: 'Qalqalah Sughra ialah lantunan kecil apabila huruf Qalqalah bertanda sukun di tengah kalimah atau bacaan bersambung.',
        },
        {
          q: 'Apakah cara bacaan Ikhfa Hakiki yang betul?',
          options: ['Jelas tanpa dengung', 'Samar-samar antara Izhar dan Idgham beserta dengung 2 harakat', 'Dimasukkan terus ke huruf selepasnya', 'Dilantunkan dengan kuat'],
          answer: 1,
          explanation: 'Ikhfa Hakiki dibaca secara samar-samar dengan kadar dengung 2 harakat.',
        },
      ],
    },
    5: {
      topic: 'Hukum Mim Mati, Mad Far‘i & Tanda Wakaf (UPKK)',
      questions: [
        {
          q: 'Apakah hukum bacaan apabila Mim Mati (مْ) bertemu dengan huruf Ba (ب)?',
          options: ['Idgham Mithlain', 'Ikhfa Syafawi', 'Izhar Syafawi', 'Iqlab'],
          answer: 1,
          explanation: 'Mim Mati bertemu Ba (ب) dinamakan Ikhfa Syafawi dan dibaca dengan dengung 2 harakat.',
        },
        {
          q: 'Apabila Mim Mati (مْ) bertemu huruf Mim berbaris (مَ), apakah hukumnya?',
          options: ['Izhar Syafawi', 'Idgham Mithlain (Idgham Syafawi)', 'Ikhfa Hakiki', 'Qalqalah Kubra'],
          answer: 1,
          explanation: 'Mim Mati bertemu Mim berbaris ialah Idgham Mithlain (atau Idgham Syafawi) dan dibaca dengung 2 harakat.',
        },
        {
          q: 'Berapakah kadar harakat bagi Mad Wajib Muttasil?',
          options: ['2 harakat', '4 atau 5 harakat', '1 harakat', '3 harakat'],
          answer: 1,
          explanation: 'Mad Wajib Muttasil (huruf Mad bertemu Hamzah dalam satu kalimah) dibaca 4 atau 5 harakat (6 harakat jika wakaf).',
        },
        {
          q: 'Apakah maksud tanda wakaf "مـ" (Wakaf Lazim) dalam mashaf Al-Quran?',
          options: ['Dilarang berhenti', 'Mesti berhenti', 'Lebih baik sambung', 'Harus berhenti atau sambung'],
          answer: 1,
          explanation: 'Tanda مـ (Wakaf Lazim) bermaksud pembaca mesti berhenti supaya maksud ayat tidak berubah.',
        },
        {
          q: 'Apakah maksud tanda wakaf "لا" di dalam ayat Al-Quran?',
          options: ['Berhenti sekejap tanpa bernafas', 'Tidak boleh berhenti (terus sambung)', 'Wajib berhenti', 'Sunat berhenti'],
          answer: 1,
          explanation: 'Tanda لا bermaksud "La Waqfa" — dilarang berhenti pada tempat tersebut.',
        },
      ],
    },
    6: {
      topic: 'Mad Lazim, Bacaan Gharib & Saktah',
      questions: [
        {
          q: 'Berapakah kadar harakat bagi Mad Lazim Kalimi Muthaqqal?',
          options: ['2 harakat', '4 harakat', '6 harakat', '5 harakat'],
          answer: 2,
          explanation: 'Semua jenis Mad Lazim wajib dibaca dengan kadar 6 harakat.',
        },
        {
          q: 'Apakah maksud "Saktah" dalam bacaan Al-Quran?',
          options: ['Berhenti dan menarik nafas panjang', 'Berhenti sejenak tanpa mengambil nafas kemudian menyambung bacaan', 'Mengulang semula ayat', 'Membaca dengan suara perlahan'],
          answer: 1,
          explanation: 'Saktah ialah berhenti sekejap sekadar 2 harakat tanpa memutuskan nafas, lalu meneruskan bacaan.',
        },
        {
          q: 'Di dalam Surah Al-Kahfi ayat 1–2, di manakah berlakunya bacaan Saktah mengikut riwayat Hafs?',
          options: ['Pada kalimah عِوَجَا', 'Pada kalimah قَيِّمًا', 'Pada kalimah الْحَمْدُ', 'Pada kalimah لِلَّهِ'],
          answer: 0,
          explanation: 'Saktah berlaku pada kalimah عِوَجَا ۜ قَيِّمًا dalam Surah Al-Kahfi ayat 1–2.',
        },
        {
          q: 'Apakah hukum bacaan Ra (ر) berbaris Fathah atau Dammah?',
          options: ['Tarqiq (Nipis)', 'Tafkhim (Tebal)', 'Ikhfa', 'Imalah'],
          answer: 1,
          explanation: 'Huruf Ra yang berbaris Fathah atau Dammah wajib dibaca secara Tafkhim (tebal).',
        },
        {
          q: 'Hukum Lam pada lafaz Jalalah (اللَّه) dibaca Tarqiq (nipis) apabila:',
          options: ['Didahului huruf berbaris Fathah', 'Didahului huruf berbaris Dammah', 'Didahului huruf berbaris Kasrah', 'Berada di permulaan ayat'],
          answer: 2,
          explanation: 'Lam Jalalah dibaca nipis (Tarqiq) apabila didahului huruf berbaris Kasrah, seperti بِسْمِ اللَّهِ.',
        },
      ],
    },
  },

  hafazan: {
    1: {
      topic: 'Surah Al-Fatihah, An-Nas & Al-Falaq',
      questions: [
        {
          q: 'Berapakah bilangan ayat dalam Surah Al-Fatihah?',
          options: ['5 ayat', '6 ayat', '7 ayat', '8 ayat'],
          answer: 2,
          explanation: 'Surah Al-Fatihah mempunyai 7 ayat dan merupakan rukun bacaan dalam setiap rakaat solat.',
        },
        {
          q: 'Apakah surah terakhir (ke-114) dalam Al-Quran?',
          options: ['Surah Al-Ikhlas', 'Surah Al-Falaq', 'Surah An-Nas', 'Surah Al-Kauthar'],
          answer: 2,
          explanation: 'Surah An-Nas adalah surah ke-114, iaitu surah terakhir dalam mashaf Al-Quran.',
        },
        {
          q: 'Lengkapkan ayat: "قُلْ أَعُوذُ بِرَبِّ ..." dalam Surah Al-Falaq.',
          options: ['النَّاسِ', 'الْفَلَقِ', 'الْعَالَمِينَ', 'الْبَلَدِ'],
          answer: 1,
          explanation: 'Ayat pertama Surah Al-Falaq ialah قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ.',
        },
        {
          q: 'Apakah maksud "Al-Fatihah"?',
          options: ['Penutup', 'Pembukaan', 'Pertolongan', 'Cahaya'],
          answer: 1,
          explanation: 'Al-Fatihah bermaksud Pembukaan kerana ia membuka susunan surah dalam Al-Quran.',
        },
        {
          q: 'Dalam Surah Al-Fatihah, ayat manakah yang bermaksud "Tunjukkanlah kami jalan yang lurus"?',
          options: ['إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', 'مَالِكِ يَوْمِ الدِّينِ', 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'],
          answer: 1,
          explanation: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ bermaksud "Tunjukkanlah kami jalan yang lurus".',
        },
      ],
    },
    2: {
      topic: 'Surah Al-Ikhlas, Al-Masad & An-Nasr',
      questions: [
        {
          q: 'Apakah maksud ayat pertama Surah Al-Ikhlas: "قُلْ هُوَ اللَّهُ أَحَدٌ"?',
          options: ['Allah tempat bergantung', 'Katakanlah: Dialah Allah Yang Maha Esa', 'Dia tidak beranak', 'Segala puji bagi Allah'],
          answer: 1,
          explanation: 'قُلْ هُوَ اللَّهُ أَحَدٌ bermaksud "Katakanlah (wahai Muhammad): Dialah Allah Yang Maha Esa".',
        },
        {
          q: 'Lengkapkan ayat Surah Al-Ikhlas: "لَمْ يَلِدْ وَلَمْ ..."',
          options: ['يَكُنْ', 'يُولَدْ', 'أَحَدٌ', 'الصَّمَدُ'],
          answer: 1,
          explanation: 'Ayat ke-3 Surah Al-Ikhlas ialah لَمْ يَلِدْ وَلَمْ يُولَدْ (Dia tidak beranak dan tidak pula diperanakkan).',
        },
        {
          q: 'Surah An-Nasr menceritakan tentang kemenangan umat Islam membuka kota mana?',
          options: ['Madinah', 'Makkah', 'Taif', 'Baitulmaqdis'],
          answer: 1,
          explanation: 'Surah An-Nasr diturunkan sempena peristiwa Fathu Makkah (Pembukaan Kota Makkah).',
        },
        {
          q: 'Berapakah bilangan ayat dalam Surah An-Nasr?',
          options: ['3 ayat', '4 ayat', '5 ayat', '6 ayat'],
          answer: 0,
          explanation: 'Surah An-Nasr mengandungi 3 ayat.',
        },
        {
          q: 'Surah Al-Masad (Al-Lahab) menceritakan tentang kebinasaan siapa?',
          options: ['Abu Jahal', 'Abu Lahab dan isterinya', 'Firaun', 'Qarun'],
          answer: 1,
          explanation: 'Surah Al-Masad mengecam Abu Lahab dan isterinya yang memusuhi dakwah Rasulullah SAW.',
        },
      ],
    },
    3: {
      topic: 'Surah Al-Kafirun, Al-Kauthar & Al-Ma‘un',
      questions: [
        {
          q: 'Apakah ayat terakhir dalam Surah Al-Kafirun?',
          options: ['لَكُمْ دِينُكُمْ وَلِيَ دِينِ', 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ'],
          answer: 0,
          explanation: 'Ayat terakhir Surah Al-Kafirun ialah لَكُمْ دِينُكُمْ وَلِيَ دِينِ ("Untukmu agamamu, dan untukkulah agamaku").',
        },
        {
          q: 'Surah manakah yang merupakan surah terpendek dalam Al-Quran?',
          options: ['Surah Al-Ikhlas', 'Surah Al-Asr', 'Surah Al-Kauthar', 'Surah An-Nasr'],
          answer: 2,
          explanation: 'Surah Al-Kauthar ialah surah terpendek dengan hanya 3 ayat yang ringkas.',
        },
        {
          q: 'Apakah perintah Allah dalam ayat kedua Surah Al-Kauthar ("فَصَلِّ لِرَبِّكَ وَانْحَرْ")?',
          options: ['Puasa dan zakat', 'Mendirikan solat dan berkorban', 'Membaca Al-Quran dan zikir', 'Berhijrah dan berjihad'],
          answer: 1,
          explanation: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ bermaksud "Maka dirikanlah solat kerana Tuhanmu dan berkorbanlah".',
        },
        {
          q: 'Dalam Surah Al-Ma‘un, golongan manakah yang disebut sebagai pendusta agama?',
          options: ['Orang yang rajin bersedekah', 'Orang yang mengherdik anak yatim dan tidak menggalakkan memberi makan orang miskin', 'Orang yang menunaikan haji', 'Orang yang menuntut ilmu'],
          answer: 1,
          explanation: 'Surah Al-Ma‘un menegur mereka yang menzalimi anak yatim, enggan membantu fakir miskin, dan lalai dalam solat.',
        },
        {
          q: 'Lengkapkan ayat Surah Al-Ma‘un: "فَوَيْلٌ لِلْمُصَلِّينَ، الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ ..."',
          options: ['سَاهُونَ', 'يُرَاءُونَ', 'مَاعُونَ', 'خَاشِعُونَ'],
          answer: 0,
          explanation: 'Ayat ke-4 dan ke-5 berbunyi: الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ (mereka yang lalai daripada solatnya).',
        },
      ],
    },
    4: {
      topic: 'Surah Quraisy, Al-Fil & Al-Humazah',
      questions: [
        {
          q: 'Apakah maksud "Al-Fil"?',
          options: ['Semut', 'Gajah', 'Lebah', 'Labah-labah'],
          answer: 1,
          explanation: 'Al-Fil bermaksud Gajah, merujuk kepada tentera bergajah Abrahah yang ingin meruntuhkan Kaabah.',
        },
        {
          q: 'Dalam Surah Al-Fil, apakah burung yang Allah utuskan untuk memusnahkan tentera Abrahah?',
          options: ['Burung Hudhud', 'Burung Ababil', 'Burung Merpati', 'Burung Helang'],
          answer: 1,
          explanation: 'Allah mengutuskan burung Ababil (طَيْرًا أَبَابِيلَ) yang membawa batu dari tanah liat terbakar.',
        },
        {
          q: 'Surah Quraisy menyebut tentang dua musim perjalanan dagang kaum Quraisy iaitu:',
          options: ['Musim bunga dan luruh', 'Musim sejuk (Syita’) dan musim panas (Saif)', 'Musim hujan dan kemarau', 'Siang dan malam'],
          answer: 1,
          explanation: 'Ayat ke-2 Surah Quraisy menyebut رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ (perjalanan pada musim sejuk dan musim panas).',
        },
        {
          q: 'Berapakah bilangan ayat dalam Surah Al-Fil?',
          options: ['4 ayat', '5 ayat', '6 ayat', '7 ayat'],
          answer: 1,
          explanation: 'Surah Al-Fil mengandungi 5 ayat.',
        },
        {
          q: 'Surah Al-Humazah memberi amaran keras kepada golongan yang:',
          options: ['Suka mengumpat, mencela dan mengumpul harta dengan tamak', 'Suka bermusafir', 'Suka berpuasa sunat', 'Suka membaca kitab'],
          answer: 0,
          explanation: 'وَيلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ ditujukan kepada pengumpat dan pencela yang megah dengan hartanya.',
        },
      ],
    },
    5: {
      topic: 'Surah Al-Asr, At-Takathur, Al-Qari‘ah & Ad-Duha (UPKK)',
      questions: [
        {
          q: 'Apakah sumpah Allah pada permulaan Surah Al-Asr ("وَالْعَصْرِ")?',
          options: ['Demi matahari', 'Demi masa', 'Demi malam', 'Demi bulan'],
          answer: 1,
          explanation: 'وَالْعَصْرِ bermaksud "Demi masa". Allah mengingatkan manusia berada dalam kerugian kecuali yang beriman dan beramal soleh.',
        },
        {
          q: 'Menurut Surah Al-Asr, apakah 4 ciri orang yang tidak rugi?',
          options: ['Beriman, beramal soleh, berpesan dengan kebenaran dan berpesan dengan kesabaran', 'Kaya, sihat, terkenal dan berkuasa', 'Rajin tidur, makan, bermain dan berehat', 'Membaca, menulis, mengira dan melukis'],
          answer: 0,
          explanation: 'Ayat ke-3 Surah Al-Asr menyebut 4 perkara tersebut sebagai kunci kejayaan dunia dan akhirat.',
        },
        {
          q: 'Apakah tema utama Surah Al-Qari‘ah?',
          options: ['Kisah Nabi Musa', 'Gambaran dahsyatnya hari Kiamat dan timbangan amal', 'Hukum jual beli', 'Adab bermusafir'],
          answer: 1,
          explanation: 'Al-Qari‘ah adalah salah satu nama Hari Kiamat yang menggoncang hati manusia.',
        },
        {
          q: 'Lengkapkan ayat Surah Ad-Duha: "وَالضُّحَىٰ، وَاللَّيْلِ إِذَا ..."',
          options: ['سَجَىٰ', 'يَغْشَىٰ', 'تَجَلَّىٰ', 'قَلَىٰ'],
          answer: 0,
          explanation: 'Ayat ke-1 dan ke-2 Surah Ad-Duha berbunyi: وَالضُّحَىٰ، وَاللَّيْلِ إِذَا سَجَىٰ.',
        },
        {
          q: 'Apakah pesanan Allah dalam tiga ayat terakhir Surah Ad-Duha?',
          options: ['Jangan berkasar terhadap anak yatim, jangan mengherdik peminta sedekah, dan sebutlah nikmat Tuhanmu', 'Jangan keluar rumah waktu malam', 'Jangan makan makanan manis', 'Jangan bercakap dengan orang asing'],
          answer: 0,
          explanation: 'Ayat 9–11 Surah Ad-Duha mengajar kita menyantuni anak yatim, peminta bantuan, dan mensyukuri nikmat Allah.',
        },
      ],
    },
    6: {
      topic: 'Surah Al-Insyirah, At-Tin & Al-Alaq',
      questions: [
        {
          q: 'Apakah maksud ayat "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا" dalam Surah Al-Insyirah?',
          options: ['Sesungguhnya selepas hujan ada pelangi', 'Sesungguhnya bersama kesulitan itu ada kemudahan', 'Sesungguhnya orang sabar disayangi Allah', 'Sesungguhnya ilmu itu cahaya'],
          answer: 1,
          explanation: 'Allah mengulanginya dua kali dalam Surah Al-Insyirah sebagai penenang bahawa setiap kesusahan pasti disertai kemudahan.',
        },
        {
          q: 'Apakah 4 perkara yang Allah bersumpah dengannya pada awal Surah At-Tin?',
          options: ['Matahari, bulan, bintang dan langit', 'Buah Tin, buah Zaitun, Bukit Tursina dan Kota Makkah yang aman', 'Angin, air, api dan tanah', 'Siang, malam, subuh dan senja'],
          answer: 1,
          explanation: 'وَالتِّينِ وَالزَّيْتُونِ، وَطُورِ سِينِينَ، وَهَٰذَا الْبَلَدِ الْأَمِينِ.',
        },
        {
          q: 'Menurut Surah At-Tin ayat 4, Allah menciptakan manusia dalam bentuk yang bagaimana?',
          options: ['Sebaik-baik kejadian (أَحْسَنِ تَقْوِيمٍ)', 'Paling lemah', 'Sama seperti haiwan', 'Tanpa akal'],
          answer: 0,
          explanation: 'لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ bermaksud sebaik-baik bentuk kejadian.',
        },
        {
          q: 'Surah Al-Alaq ayat 1–5 merupakan wahyu yang ke berapa diturunkan kepada Nabi Muhammad SAW?',
          options: ['Wahyu terakhir', 'Wahyu pertama', 'Wahyu kesepuluh', 'Wahyu di Madinah'],
          answer: 1,
          explanation: 'Lima ayat pertama Surah Al-Alaq ("Iqra’...") ialah wahyu pertama yang diturunkan di Gua Hira.',
        },
        {
          q: 'Apakah perintah pertama dalam Surah Al-Alaq ayat 1 ("اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ")?',
          options: ['Tulislah', 'Bacalah', 'Dengarlah', 'Berlarilah'],
          answer: 1,
          explanation: 'اقْرَأْ bermaksud "Bacalah", menunjukkan kepentingan ilmu dalam Islam.',
        },
      ],
    },
  },

  akidah: {
    1: {
      topic: 'Rukun Iman & Mengenal Allah',
      questions: [
        {
          q: 'Berapakah bilangan Rukun Iman yang wajib dipercayai oleh setiap Muslim?',
          options: ['5 perkara', '6 perkara', '4 perkara', '7 perkara'],
          answer: 1,
          explanation: 'Rukun Iman ada 6 perkara bermula dengan beriman kepada Allah dan berakhir dengan Qada’ dan Qadar.',
        },
        {
          q: 'Apakah Rukun Iman yang pertama?',
          options: ['Beriman kepada Malaikat', 'Beriman kepada Allah', 'Beriman kepada Kitab', 'Beriman kepada Rasul'],
          answer: 1,
          explanation: 'Rukun Iman yang pertama ialah beriman kepada Allah SWT.',
        },
        {
          q: 'Siapakah yang mencipta langit, bumi, matahari dan diri kita?',
          options: ['Malaikat', 'Allah SWT', 'Manusia', 'Alam semula jadi'],
          answer: 1,
          explanation: 'Allah SWT adalah Al-Khaliq, Pencipta sekalian alam.',
        },
        {
          q: 'Apakah kalimah Syahadah yang pertama?',
          options: ['Subhanallah', 'Asyhadu alla ilaha illallah', 'Alhamdulillah', 'Allahu Akbar'],
          answer: 1,
          explanation: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ bermaksud "Aku bersaksi bahawa tiada tuhan melainkan Allah".',
        },
        {
          q: 'Beriman kepada Hari Kiamat merupakan Rukun Iman yang ke berapa?',
          options: ['Ketiga', 'Keempat', 'Kelima', 'Keenam'],
          answer: 2,
          explanation: 'Rukun Iman kelima ialah beriman kepada Hari Akhirat (Kiamat).',
        },
      ],
    },
    2: {
      topic: 'Sifat Wajib Bagi Allah & Nama-Nama Allah (Asmaul Husna)',
      questions: [
        {
          q: 'Apakah maksud sifat Allah "Wujud"?',
          options: ['Sedia ada', 'Ada', 'Kekal', 'Berkuasa'],
          answer: 1,
          explanation: 'Wujud bermaksud Allah itu Ada, dan mustahil Allah itu tiada (Adam).',
        },
        {
          q: 'Nama Allah "Ar-Rahman" dan "Ar-Rahim" membawa maksud:',
          options: ['Maha Pengasih dan Maha Penyayang', 'Maha Mendengar dan Maha Melihat', 'Maha Gagah dan Maha Perkasa', 'Maha Kaya'],
          answer: 0,
          explanation: 'Ar-Rahman (Maha Pemurah/Pengasih) dan Ar-Rahim (Maha Penyayang).',
        },
        {
          q: 'Apakah maksud sifat Allah "As-Sami‘"?',
          options: ['Maha Melihat', 'Maha Mendengar', 'Maha Mengetahui', 'Maha Berkata-kata'],
          answer: 1,
          explanation: 'As-Sami‘ bermaksud Allah Maha Mendengar segala suara walaupun bisikan hati.',
        },
        {
          q: 'Berapakah bilangan Asmaul Husna (nama-nama Allah yang indah)?',
          options: ['20 nama', '25 nama', '99 nama', '114 nama'],
          answer: 2,
          explanation: 'Terdapat 99 Asmaul Husna yang disebut dalam hadis sahih.',
        },
        {
          q: 'Apakah maksud sifat wajib bagi Allah "Baqa’"?',
          options: ['Kekal', 'Baharu', 'Berbilang-bilang', 'Lemah'],
          answer: 0,
          explanation: 'Baqa’ bermaksud Allah bersifat Kekal selama-lamanya dan tidak akan binasa.',
        },
      ],
    },
    3: {
      topic: 'Beriman kepada Malaikat & Kitab-Kitab Allah',
      questions: [
        {
          q: 'Malaikat diciptakan oleh Allah daripada apa?',
          options: ['Tanah', 'Api', 'Cahaya (Nur)', 'Air'],
          answer: 2,
          explanation: 'Malaikat diciptakan daripada cahaya (Nur) dan sentiasa taat kepada perintah Allah.',
        },
        {
          q: 'Siapakah malaikat yang bertugas menyampaikan wahyu kepada para nabi dan rasul?',
          options: ['Malaikat Mikail', 'Malaikat Jibril', 'Malaikat Israfil', 'Malaikat Izrail'],
          answer: 1,
          explanation: 'Malaikat Jibril AS bertugas menyampaikan wahyu daripada Allah SWT.',
        },
        {
          q: 'Malaikat Raqib dan Atid bertugas untuk apa?',
          options: ['Menjaga pintu syurga dan neraka', 'Mencatat amalan baik dan amalan buruk manusia', 'Menurunkan hujan', 'Meniup sangkakala'],
          answer: 1,
          explanation: 'Malaikat Raqib mencatat amalan baik, manakala Malaikat Atid mencatat amalan buruk.',
        },
        {
          q: 'Kitab Zabur diturunkan kepada nabi siapa?',
          options: ['Nabi Musa AS', 'Nabi Daud AS', 'Nabi Isa AS', 'Nabi Muhammad SAW'],
          answer: 1,
          explanation: 'Empat kitab utama: Taurat (Musa), Zabur (Daud), Injil (Isa), dan Al-Quran (Muhammad SAW).',
        },
        {
          q: 'Kitab suci terakhir yang memansuhkan kitab-kitab terdahulu dan kekal hingga kiamat ialah:',
          options: ['Taurat', 'Injil', 'Zabur', 'Al-Quran'],
          answer: 3,
          explanation: 'Al-Quran ialah kitab suci terakhir yang terpelihara keasliannya hingga hari kiamat.',
        },
      ],
    },
    4: {
      topic: 'Beriman kepada Rasul & Sifat-Sifat Rasul',
      questions: [
        {
          q: 'Berapakah bilangan Rasul yang wajib diketahui namanya dalam Al-Quran?',
          options: ['10 orang', '25 orang', '313 orang', '124,000 orang'],
          answer: 1,
          explanation: 'Terdapat 25 orang rasul yang wajib diketahui oleh setiap Muslim.',
        },
        {
          q: 'Apakah maksud sifat wajib bagi rasul "Siddiq"?',
          options: ['Amanah', 'Benar', 'Menyampaikan', 'Bijaksana'],
          answer: 1,
          explanation: 'Empat sifat wajib rasul: Siddiq (Benar), Amanah (Dipercayai), Tabligh (Menyampaikan), Fatanah (Bijaksana).',
        },
        {
          q: 'Apakah lawan (sifat mustahil) bagi sifat Tabligh?',
          options: ['Kizib (Dusta)', 'Khianat', 'Kitman (Menyembunyikan)', 'Baladah (Bodoh)'],
          answer: 2,
          explanation: 'Mustahil bagi rasul bersifat Kitman iaitu menyembunyikan wahyu Allah.',
        },
        {
          q: 'Siapakah rasul yang digelar Ulul Azmi?',
          options: ['Nuh, Ibrahim, Musa, Isa dan Muhammad SAW', 'Adam, Idris, Hud, Soleh dan Lut', 'Yusuf, Ayub, Yunus, Daud dan Sulaiman', 'Zakaria, Yahya, Ilyas, Ilyasa dan Zulkifli'],
          answer: 0,
          explanation: '5 Rasul Ulul Azmi yang paling tabah menghadapi ujian ialah Nabi Nuh, Ibrahim, Musa, Isa, dan Muhammad SAW.',
        },
        {
          q: 'Apakah mukjizat terbesar yang dikurniakan kepada Nabi Muhammad SAW?',
          options: ['Tongkat menjadi ular', 'Al-Quran Al-Karim', 'Boleh bercakap dengan haiwan', 'Membelah laut'],
          answer: 1,
          explanation: 'Al-Quran ialah mukjizat agung Nabi Muhammad SAW yang kekal sepanjang zaman.',
        },
      ],
    },
    5: {
      topic: 'Sifat 20, Hari Akhirat & Qada’ dan Qadar (UPKK)',
      questions: [
        {
          q: 'Apakah maksud sifat Allah "Mukhalafatuhu lil Hawadith"?',
          options: ['Berdiri dengan sendiri', 'Berlainan Allah dengan segala perkara baharu (makhluk)', 'Esa pada zat, sifat dan perbuatan', 'Maha Berkuasa'],
          answer: 1,
          explanation: 'Allah SWT tidak sama dengan mana-mana makhluk-Nya dari segi zat, sifat, mahupun perbuatan.',
        },
        {
          q: 'Apakah nama jambatan yang terbentang di atas neraka menuju ke syurga?',
          options: ['Mizan', 'Sirat', 'Mahsyar', 'Barzakh'],
          answer: 1,
          explanation: 'Sirat ialah jambatan yang wajib dilalui oleh semua manusia pada Hari Akhirat.',
        },
        {
          q: 'Alam kubur tempat roh menanti sehingga Hari Kebangkitan dikenali sebagai:',
          options: ['Alam Roh', 'Alam Barzakh', 'Alam Mahsyar', 'Alam Dunia'],
          answer: 1,
          explanation: 'Alam Barzakh ialah alam pemisah antara dunia dan akhirat.',
        },
        {
          q: 'Apakah perbezaan Qada’ dan Qadar?',
          options: ['Qada’ ialah ketentuan Allah sejak azali, Qadar ialah pelaksanaan ketentuan itu pada masanya', 'Kedua-duanya tidak berlaku', 'Qadar ialah doa manusia', 'Qada’ hanya berlaku di syurga'],
          answer: 0,
          explanation: 'Qada’ adalah ketetapan Allah sejak azali, manakala Qadar adalah kejadian yang berlaku tepat menurut ketetapan itu.',
        },
        {
          q: 'Perbuatan menyekutukan Allah dengan sesuatu yang lain dinamakan:',
          options: ['Munafik', 'Syirik', 'Riya’', 'Takabbur'],
          answer: 1,
          explanation: 'Syirik ialah dosa paling besar yang tidak diampunkan jika mati tanpa bertaubat.',
        },
      ],
    },
    6: {
      topic: 'Perkara Membatalkan Iman & Pahala Dosa',
      questions: [
        {
          q: 'Apakah maksud "Murtad"?',
          options: ['Keluar daripada agama Islam sama ada melalui iktikad, perkataan atau perbuatan', 'Meninggalkan solat sunat', 'Lupa membaca bismillah', 'Berbuat baik kepada jiran'],
          answer: 0,
          explanation: 'Murtad ialah keluar dari Islam melalui niat/iktikad, ucapan kufur, atau perbuatan yang jelas mensyirikkan Allah.',
        },
        {
          q: 'Golongan yang menzahirkan keislaman tetapi menyembunyikan kekufuran dalam hati digelar:',
          options: ['Musyrik', 'Munafik', 'Mujahid', 'Muhajirin'],
          answer: 1,
          explanation: 'Munafik Iktikadi berpura-pura beriman di hadapan manusia tetapi kufur di dalam hati.',
        },
        {
          q: 'Apakah syarat taubat nasuha bagi dosa terhadap Allah SWT?',
          options: ['Menyesal, berhenti melakukan dosa serta-merta dan berazam tidak mengulanginya', 'Hanya berdiam diri', 'Menunggu hari raya', 'Membayar denda kepada kawan'],
          answer: 0,
          explanation: 'Taubat memerlukan penyesalan ikhlas, meninggalkan maksiat, dan tekad tidak mengulanginya.',
        },
        {
          q: 'Apakah maksud "Qanaah"?',
          options: ['Sombong dengan harta', 'Berasa cukup dan reda dengan rezeki kurniaan Allah', 'Malas berusaha', 'Putus asa'],
          answer: 1,
          explanation: 'Qanaah ialah sifat bersyukur dan berasa cukup dengan pemberian Allah setelah berusaha.',
        },
        {
          q: 'Apakah hukum mempercayai ramalan nasib melalui tilikan bintang atau bomoh?',
          options: ['Sunat', 'Harus', 'Haram dan boleh merosakkan akidah', 'Makruh'],
          answer: 2,
          explanation: 'Mempercayai tilikan nasib menjejaskan keimanan kepada Qada’ dan Qadar Allah SWT.',
        },
      ],
    },
  },

  ibadah: {
    1: {
      topic: 'Rukun Islam, Bersuci & Istinjak',
      questions: [
        {
          q: 'Berapakah bilangan Rukun Islam?',
          options: ['6 perkara', '5 perkara', '4 perkara', '7 perkara'],
          answer: 1,
          explanation: 'Rukun Islam ada 5: Mengucap dua kalimah syahadah, solat 5 waktu, puasa Ramadan, zakat, dan haji.',
        },
        {
          q: 'Apakah air yang paling utama digunakan untuk bersuci (berwuduk dan mandi wajib)?',
          options: ['Air Sirap', 'Air Mutlak', 'Air Kelapa', 'Air Mustakmal'],
          answer: 1,
          explanation: 'Air Mutlak ialah air yang suci lagi menyucikan seperti air paip, hujan, sungai, laut, dan perigi.',
        },
        {
          q: 'Apakah maksud Istinjak?',
          options: ['Membasuh muka', 'Membersihkan qubul dan dubur selepas membuang air kecil atau besar', 'Membasuh pinggan', 'Menyapu debu di muka'],
          answer: 1,
          explanation: 'Istinjak ialah perbuatan membersihkan tempat keluar najis menggunakan air mutlak atau alat kesat yang suci.',
        },
        {
          q: 'Solat fardu yang wajib ditunaikan sehari semalam ada berapa waktu?',
          options: ['3 waktu', '5 waktu', '7 waktu', '2 waktu'],
          answer: 1,
          explanation: 'Solat fardu sehari semalam terdiri daripada 5 waktu: Subuh, Zohor, Asar, Maghrib dan Isyak.',
        },
        {
          q: 'Berapakah bilangan rakaat bagi Solat Subuh?',
          options: ['2 rakaat', '3 rakaat', '4 rakaat', '1 rakaat'],
          answer: 0,
          explanation: 'Solat Subuh mempunyai 2 rakaat.',
        },
      ],
    },
    2: {
      topic: 'Wuduk & Jenis-Jenis Najis',
      questions: [
        {
          q: 'Berapakah bilangan Rukun Wuduk?',
          options: ['4 perkara', '5 perkara', '6 perkara', '8 perkara'],
          answer: 2,
          explanation: 'Rukun Wuduk ada 6: Niat, basuh muka, basuh kedua tangan hingga siku, sapu kepala, basuh kedua kaki hingga buku lali, dan tertib.',
        },
        {
          q: 'Bilakah waktu berniat wuduk yang sah?',
          options: ['Ketika membasuh kaki', 'Ketika air menyentuh bahagian muka buat pertama kali', 'Selepas selesai berwuduk', 'Sebelum masuk tandas'],
          answer: 1,
          explanation: 'Niat wuduk dilakukan serentak ketika membasuh muka.',
        },
        {
          q: 'Air kencing kanak-kanak lelaki berumur bawah 2 tahun yang hanya minum susu ibu ialah najis apa?',
          options: ['Najis Mughallazah', 'Najis Mutawassitah', 'Najis Mukhaffafah', 'Bukan najis'],
          answer: 2,
          explanation: 'Ia adalah Najis Mukhaffafah (ringan) yang cukup disucikan dengan memercikkan air mutlak selepas mengelapnya.',
        },
        {
          q: 'Bagaimanakah cara menyucikan Najis Mughallazah (anjing dan babi)?',
          options: ['Basuh sekali dengan air biasa', 'Lap dengan tisu kering', 'Basuh 7 kali (1 kali air tanah yang suci dan 6 kali air mutlak)', 'Basuh dengan sabun sahaja'],
          answer: 2,
          explanation: 'Najis Mughallazah wajib disamak/sertu dengan 1 kali air bercampur tanah dan 6 kali air mutlak.',
        },
        {
          q: 'Manakah antara berikut membatalkan wuduk?',
          options: ['Makan makanan manis', 'Kentut (keluar angin dari dubur)', 'Bercakap dengan kawan', 'Berpeluh'],
          answer: 1,
          explanation: 'Keluar sesuatu daripada qubul atau dubur (termasuk kentut) membatalkan wuduk.',
        },
      ],
    },
    3: {
      topic: 'Syarat Sah Solat, Rukun Solat & Tayammum',
      questions: [
        {
          q: 'Apakah yang dimaksudkan dengan "Tertib" dalam Rukun Solat?',
          options: ['Membaca dengan kuat', 'Melakukan setiap rukun mengikut susunan yang betul', 'Memakai pakaian putih', 'Solat di masjid'],
          answer: 1,
          explanation: 'Tertib bermaksud melaksanakan rukun solat mengikut turutan dari Takbiratul Ihram hingga Salam.',
        },
        {
          q: 'Tayammum menggunakan bahan apa untuk menggantikan wuduk ketika tiada air atau uzur?',
          options: ['Air laut', 'Debu tanah yang suci', 'Daun kering', 'Pasir basah'],
          answer: 1,
          explanation: 'Tayammum dilakukan menggunakan debu tanah yang suci untuk disapu pada muka dan kedua tangan.',
        },
        {
          q: 'Berapakah bilangan Rukun Solat?',
          options: ['6 perkara', '10 perkara', '13 perkara', '17 perkara'],
          answer: 2,
          explanation: 'Rukun Solat terdiri daripada 13 perkara (Qalbi, Qauli, dan Fi‘li).',
        },
        {
          q: 'Apakah hukum membaca Surah Al-Fatihah di dalam solat?',
          options: ['Sunat Hai’at', 'Rukun Solat (Wajib)', 'Makruh', 'Harus'],
          answer: 1,
          explanation: 'Membaca Al-Fatihah pada setiap rakaat ialah Rukun Qauli dalam solat.',
        },
        {
          q: 'Apakah batas aurat lelaki ketika menunaikan solat?',
          options: ['Seluruh badan kecuali muka', 'Antara pusat hingga lutut', 'Dari leher hingga kaki', 'Kepala hingga pinggang'],
          answer: 1,
          explanation: 'Aurat lelaki dalam solat ialah antara pusat hingga lutut.',
        },
      ],
    },
    4: {
      topic: 'Solat Berjemaah, Solat Jumaat & Azan',
      questions: [
        {
          q: 'Apakah hukum menunaikan Solat Jumaat bagi lelaki Muslim yang mukallaf dan bermukim?',
          options: ['Sunat Muakkad', 'Fardu Ain', 'Fardu Kifayah', 'Harus'],
          answer: 1,
          explanation: 'Solat Jumaat hukumnya Fardu Ain bagi setiap lelaki Muslim yang cukup syaratnya.',
        },
        {
          q: 'Berapakah bilangan rakaat Solat Fardu Jumaat?',
          options: ['4 rakaat', '2 rakaat (didahului dua khutbah)', '3 rakaat', '1 rakaat'],
          answer: 1,
          explanation: 'Solat Jumaat ditunaikan sebanyak 2 rakaat selepas mendengar dua khutbah.',
        },
        {
          q: 'Apakah gelaran bagi makmum yang sempat membaca Al-Fatihah bersama imam sebelum imam rukuk?',
          options: ['Makmum Masbuq', 'Makmum Muwafiq', 'Imam Muda', 'Bilal'],
          answer: 1,
          explanation: 'Makmum Muwafiq ialah makmum yang sempat bersama imam pada masa yang cukup untuk membaca Al-Fatihah.',
        },
        {
          q: 'Berapa kali ganda pahala solat berjemaah berbanding solat bersendirian menurut hadis?',
          options: ['10 kali ganda', '27 darjat/kali ganda', '5 kali ganda', '50 kali ganda'],
          answer: 1,
          explanation: 'Sabda Nabi SAW: Solat berjemaah lebih afdal daripada solat bersendirian sebanyak 27 darjat.',
        },
        {
          q: 'Dalam Azan Subuh, apakah lafaz tambahan selepas "Hayya ‘alal Falah"?',
          options: ['Allahu Akbar', 'As-Solatu Khairum Minan Naum', 'Qad Qamatis Solah', 'La ilaha illallah'],
          answer: 1,
          explanation: 'Tathwib (الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ — Solat itu lebih baik daripada tidur) dilaungkan dalam azan Subuh.',
        },
      ],
    },
    5: {
      topic: 'Puasa Ramadan, Zakat Fitrah & Solat Jamak/Qasar (UPKK)',
      questions: [
        {
          q: 'Apakah rukun puasa yang wajib dipenuhi?',
          options: ['Sahur dan berbuka', 'Niat pada waktu malam dan menahan diri daripada perkara yang membatalkan puasa dari terbit fajar hingga terbenam matahari', 'Solat Tarawih', 'Membaca Al-Quran'],
          answer: 1,
          explanation: 'Dua rukun puasa ialah berniat di malam hari dan menahan diri daripada perkara yang membatalkan puasa.',
        },
        {
          q: 'Manakah antara berikut TIDAK membatalkan puasa?',
          options: ['Makan dengan sengaja pada waktu siang', 'Muntah dengan sengaja', 'Makan atau minum kerana terlupa', 'Keluar darah haid'],
          answer: 2,
          explanation: 'Makan atau minum kerana benar-benar terlupa tidak membatalkan puasa.',
        },
        {
          q: 'Apakah maksud Solat Qasar?',
          options: ['Menghimpunkan dua solat dalam satu waktu', 'Memendekkan solat 4 rakaat menjadi 2 rakaat ketika bermusafir', 'Solat di atas kenderaan', 'Solat sambil duduk'],
          answer: 1,
          explanation: 'Qasar bermaksud memendekkan solat Zohor, Asar, atau Isyak daripada 4 rakaat kepada 2 rakaat bagi musafir yang layak.',
        },
        {
          q: 'Solat fardu manakah yang BOLEH dijamakkan bersama?',
          options: ['Subuh dengan Zohor', 'Zohor dengan Asar, dan Maghrib dengan Isyak', 'Asar dengan Maghrib', 'Isyak dengan Subuh'],
          answer: 1,
          explanation: 'Hanya pasangan Zohor-Asar dan Maghrib-Isyak yang boleh dijamakkan.',
        },
        {
          q: 'Bilakah waktu wajib menunaikan Zakat Fitrah?',
          options: ['Bulan Syawal selepas solat Aidilfitri', 'Apabila terbenam matahari akhir Ramadan sehingga sebelum Solat Sunat Aidilfitri', 'Sepanjang bulan Zulhijjah', 'Bulan Muharram'],
          answer: 1,
          explanation: 'Waktu wajib zakat fitrah bermula dari terbenam matahari malam raya sehingga sebelum solat Aidilfitri.',
        },
      ],
    },
    6: {
      topic: 'Ibadah Haji, Umrah & Korban',
      questions: [
        {
          q: 'Apakah maksud "Wuquf di Padang Arafah"?',
          options: ['Berlari-lari anak antara Safa dan Marwah', 'Berada di Padang Arafah walaupun seketika bermula gelincir matahari 9 Zulhijjah hingga terbit fajar 10 Zulhijjah', 'Mengelilingi Kaabah 7 kali', 'Melontar Jamrah'],
          answer: 1,
          explanation: 'Wuquf di Arafah adalah rukun haji yang paling utama; tanpa wuquf, haji tidak sah.',
        },
        {
          q: 'Berapa pusingankah ibadah Tawaf mengelilingi Kaabah dilakukan?',
          options: ['3 pusingan', '5 pusingan', '7 pusingan', '9 pusingan'],
          answer: 2,
          explanation: 'Tawaf dilakukan sebanyak 7 pusingan dengan menjadikan Kaabah di sebelah kiri.',
        },
        {
          q: 'Ibadah Sa‘ie dilakukan di antara dua bukit iaitu:',
          options: ['Bukit Uhud dan Bukit Nur', 'Bukit Safa dan Bukit Marwah', 'Bukit Tursina dan Arafah', 'Mina dan Muzdalifah'],
          answer: 1,
          explanation: 'Sa‘ie ialah berjalan ulang-alik 7 kali dari Bukit Safa ke Bukit Marwah.',
        },
        {
          q: 'Bilakah tempoh menyembelih binatang Korban?',
          options: ['1 hingga 3 Syawal', '10 Zulhijjah (selepas solat Aidiladha) hingga terbenam matahari 13 Zulhijjah', 'Sepanjang bulan Ramadan', 'Setiap hari Jumaat'],
          answer: 1,
          explanation: 'Ibadah korban dilaksanakan pada Hari Raya Aidiladha (10 Zulhijjah) dan Hari Tasyrik (11, 12, 13 Zulhijjah).',
        },
        {
          q: 'Berapakah bahagian korban bagi seekor lembu atau unta?',
          options: ['1 bahagian sahaja', '5 bahagian', '7 bahagian', '10 bahagian'],
          answer: 2,
          explanation: 'Seekor lembu, kerbau, atau unta boleh dikongsi sehingga 7 bahagian, manakala kambing untuk 1 bahagian.',
        },
      ],
    },
  },

  sirah: {
    1: {
      topic: 'Kelahiran & Salasilah Nabi Muhammad SAW',
      questions: [
        {
          q: 'Di manakah Nabi Muhammad SAW dilahirkan?',
          options: ['Madinah', 'Makkah', 'Syam', 'Mesir'],
          answer: 1,
          explanation: 'Nabi Muhammad SAW dilahirkan di Kota Makkah Al-Mukarramah.',
        },
        {
          q: 'Apakah nama bapa dan ibu Nabi Muhammad SAW?',
          options: ['Abu Talib dan Khadijah', 'Abdullah dan Aminah', 'Abdul Muttalib dan Halimah', 'Hamzah dan Fatimah'],
          answer: 1,
          explanation: 'Bapa baginda ialah Abdullah bin Abdul Muttalib dan ibu baginda ialah Aminah binti Wahab.',
        },
        {
          q: 'Mengapakah tahun kelahiran Nabi Muhammad SAW digelar Tahun Gajah?',
          options: ['Penduduk Makkah membela gajah', 'Berlakunya serangan tentera bergajah pimpinan Abrahah yang ingin meruntuhkan Kaabah', 'Nabi suka menunggang gajah', 'Ada festival gajah di Makkah'],
          answer: 1,
          explanation: 'Tahun 570M digelar Tahun Gajah sempena peristiwa tentera bergajah Abrahah yang dimusnahkan burung Ababil.',
        },
        {
          q: 'Siapakah ibu susuan Nabi Muhammad SAW dari Bani Sa‘ad?',
          options: ['Ummu Aiman', 'Halimatus Sa‘diah', 'Khadijah binti Khuwailid', 'Aisyah binti Abu Bakar'],
          answer: 1,
          explanation: 'Halimatus Sa‘diah menyusukan dan membesarkan Nabi Muhammad SAW di kawasan perkampungan Bani Sa‘ad.',
        },
        {
          q: 'Pada tarikh bilakah Nabi Muhammad SAW dilahirkan?',
          options: ['1 Muharram', '12 Rabiulawal', '17 Ramadan', '10 Zulhijjah'],
          answer: 1,
          explanation: 'Baginda dilahirkan pada hari Isnin, 12 Rabiulawal Tahun Gajah.',
        },
      ],
    },
    2: {
      topic: 'Zaman Kanak-Kanak & Remaja Nabi Muhammad SAW',
      questions: [
        {
          q: 'Siapakah yang menjaga Nabi Muhammad SAW selepas kewafatan ibunya, Aminah?',
          options: ['Bapa saudaranya Abu Lahab', 'Datuknya Abdul Muttalib', 'Sahabatnya Abu Bakar', 'Sepupunya Ali'],
          answer: 1,
          explanation: 'Datuk baginda Abdul Muttalib menjaga baginda selama 2 tahun sebelum datuknya wafat, lalu dijaga oleh Abu Talib.',
        },
        {
          q: 'Apakah pekerjaan Nabi Muhammad SAW semasa kecil di Makkah?',
          options: ['Nelayan', 'Menggembala kambing', 'Tukang besi', 'Askar'],
          answer: 1,
          explanation: 'Baginda menggembala kambing penduduk Makkah untuk membantu meringankan beban bapa saudaranya Abu Talib.',
        },
        {
          q: 'Apakah gelaran yang diberikan oleh penduduk Makkah kepada Nabi Muhammad SAW kerana kejujurannya?',
          options: ['Al-Faruq', 'Al-Amin', 'As-Siddiq', 'Saifullah'],
          answer: 1,
          explanation: 'Baginda digelar Al-Amin (Yang Dipercayai) kerana sifat jujur dan amanah.',
        },
        {
          q: 'Apakah nama isteri pertama Nabi Muhammad SAW?',
          options: ['Siti Aisyah', 'Siti Khadijah binti Khuwailid', 'Siti Hafsah', 'Siti Zainab'],
          answer: 1,
          explanation: 'Siti Khadijah binti Khuwailid ialah isteri pertama baginda dan orang pertama memeluk Islam.',
        },
        {
          q: 'Dalam peristiwa peletakan semula Hajarul Aswad, apakah kebijaksanaan yang dilakukan Nabi?',
          options: ['Mengangkatnya seorang diri tanpa memberitahu sesiapa', 'Meletakkan Hajarul Aswad di atas kain serban dan meminta ketua setiap kabilah memegang penjuru kain bersama-sama', 'Membiarkannya di luar Kaabah', 'Mengundi dengan batu'],
          answer: 1,
          explanation: 'Kebijaksanaan baginda berjaya mengelakkan pertumpahan darah antara kabilah Quraisy.',
        },
      ],
    },
    3: {
      topic: 'Penurunan Wahyu & Dakwah di Makkah',
      questions: [
        {
          q: 'Di manakah Nabi Muhammad SAW menerima wahyu yang pertama?',
          options: ['Gua Thur', 'Gua Hira', 'Bukit Uhud', 'Masjidil Haram'],
          answer: 1,
          explanation: 'Wahyu pertama (Surah Al-Alaq 1–5) diturunkan melalui Malaikat Jibril di Gua Hira, Jabal Nur.',
        },
        {
          q: 'Berapakah umur Nabi Muhammad SAW ketika dilantik menjadi rasul?',
          options: ['25 tahun', '35 tahun', '40 tahun', '50 tahun'],
          answer: 2,
          explanation: 'Nabi Muhammad SAW menerima wahyu pertama pada usia 40 tahun.',
        },
        {
          q: 'Siapakah lelaki dewasa pertama yang memeluk Islam?',
          options: ['Umar Al-Khattab', 'Abu Bakar As-Siddiq', 'Uthman bin Affan', 'Hamzah bin Abdul Muttalib'],
          answer: 1,
          explanation: 'Abu Bakar As-Siddiq ialah lelaki dewasa pertama memeluk Islam tanpa sedikit pun keraguan.',
        },
        {
          q: 'Berapa lamakah dakwah secara rahsia (sirriyah) dijalankan di Makkah?',
          options: ['1 tahun', '3 tahun', '10 tahun', '13 tahun'],
          answer: 1,
          explanation: 'Dakwah secara rahsia berlangsung selama 3 tahun di rumah Al-Arqam bin Abi Al-Arqam sebelum diperintahkan berdakwah secara terang-terangan.',
        },
        {
          q: 'Apakah bukit tempat Nabi Muhammad SAW menyeru kaum Quraisy secara terang-terangan?',
          options: ['Bukit Safa', 'Bukit Uhud', 'Bukit Marwah', 'Bukit Arafah'],
          answer: 0,
          explanation: 'Baginda berdiri di atas Bukit Safa menyeru kaum Quraisy beriman kepada Allah.',
        },
      ],
    },
    4: {
      topic: 'Israk Mikraj & Hijrah ke Madinah',
      questions: [
        {
          q: 'Apakah peristiwa Israk?',
          options: ['Perjalanan Nabi dari Masjidil Haram ke Masjidil Aqsa pada waktu malam', 'Perjalanan Nabi ke Taif', 'Hijrah ke Madinah', 'Perang Badar'],
          answer: 0,
          explanation: 'Israk ialah perjalanan malam dari Masjidil Haram (Makkah) ke Masjidil Aqsa (Palestin), manakala Mikraj ke Sidratul Muntaha.',
        },
        {
          q: 'Apakah ibadah utama yang difardukan secara langsung semasa peristiwa Israk dan Mikraj?',
          options: ['Puasa Ramadan', 'Solat 5 waktu sehari semalam', 'Zakat Fitrah', 'Ibadah Haji'],
          answer: 1,
          explanation: 'Perintah solat 5 waktu diterima terus oleh Rasulullah SAW di Sidratul Muntaha.',
        },
        {
          q: 'Siapakah sahabat yang menemani Nabi Muhammad SAW berhijrah ke Madinah dan bersembunyi di Gua Thur?',
          options: ['Ali bin Abi Talib', 'Abu Bakar As-Siddiq', 'Umar Al-Khattab', 'Bilal bin Rabah'],
          answer: 1,
          explanation: 'Abu Bakar As-Siddiq menemani baginda, manakala Ali bin Abi Talib menggantikan tempat tidur baginda.',
        },
        {
          q: 'Apakah masjid pertama yang dibina oleh Nabi Muhammad SAW ketika tiba berhampiran Madinah?',
          options: ['Masjid Nabawi', 'Masjid Quba', 'Masjidil Aqsa', 'Masjid Qiblatain'],
          answer: 1,
          explanation: 'Masjid Quba ialah masjid pertama yang diasaskan atas dasar takwa ketika peristiwa Hijrah.',
        },
        {
          q: 'Apakah nama asal Kota Madinah sebelum peristiwa Hijrah?',
          options: ['Taif', 'Yathrib', 'Habsyah', 'Khaibar'],
          answer: 1,
          explanation: 'Madinah dahulunya dikenali sebagai Yathrib sebelum ditukar menjadi Madinah Al-Munawwarah.',
        },
      ],
    },
    5: {
      topic: 'Peperangan Islam, Perjanjian Hudaibiyah & Fathu Makkah (UPKK)',
      questions: [
        {
          q: 'Apakah peperangan pertama dalam sejarah Islam yang berlaku pada 17 Ramadan tahun 2 Hijrah?',
          options: ['Perang Uhud', 'Perang Badar Al-Kubra', 'Perang Khandaq', 'Perang Tabuk'],
          answer: 1,
          explanation: 'Perang Badar (313 tentera Islam menentang 1,000 musyrikin) dimenangi oleh umat Islam.',
        },
        {
          q: 'Dalam Perang Khandaq (Ahzab), strategi menggali parit dicadangkan oleh sahabat bernama:',
          options: ['Khalid Al-Walid', 'Salman Al-Farisi', 'Ammar bin Yasir', 'Saad bin Abi Waqqas'],
          answer: 1,
          explanation: 'Salman Al-Farisi mencadangkan strategi menggali parit di utara Kota Madinah.',
        },
        {
          q: 'Bilakah berlakunya Perjanjian Hudaibiyah?',
          options: ['Tahun 2 Hijrah', 'Tahun 6 Hijrah', 'Tahun 8 Hijrah', 'Tahun 10 Hijrah'],
          answer: 1,
          explanation: 'Perjanjian Hudaibiyah dimeterai pada tahun ke-6 Hijrah antara Rasulullah SAW dan wakil Quraisy (Suhail bin Amru).',
        },
        {
          q: 'Bilakah berlakunya Pembukaan Kota Makkah (Fathu Makkah)?',
          options: ['Ramadan tahun 8 Hijrah', 'Syawal tahun 3 Hijrah', 'Muharram tahun 1 Hijrah', 'Zulhijjah tahun 10 Hijrah'],
          answer: 0,
          explanation: 'Fathu Makkah berlaku pada bulan Ramadan tahun ke-8 Hijrah tanpa pertumpahan darah besar.',
        },
        {
          q: 'Apakah tindakan Rasulullah SAW terhadap penduduk Makkah yang pernah memusuhi baginda semasa Fathu Makkah?',
          options: ['Menghukum mereka semua', 'Memaafkan dan membebaskan mereka', 'Mengusir mereka ke laut', 'Merampas semua rumah mereka'],
          answer: 1,
          explanation: 'Rasulullah SAW bersabda: "Pergilah kamu semua, sesungguhnya kamu bebas" — menunjukkan rahmat Islam.',
        },
      ],
    },
    6: {
      topic: 'Haji Wada’, Kewafatan Nabi & Khulafa Ar-Rasyidin',
      questions: [
        {
          q: 'Apakah nama haji terakhir yang ditunaikan oleh Nabi Muhammad SAW pada tahun 10 Hijrah?',
          options: ['Haji Tamattu‘', 'Haji Wada‘ (Haji Perpisahan)', 'Haji Qiran', 'Umrah Qada'],
          answer: 1,
          explanation: 'Haji Wada‘ ialah haji pertama dan terakhir baginda sebelum wafat pada tahun 11 Hijrah.',
        },
        {
          q: 'Di manakah Nabi Muhammad SAW wafat dan dimakamkan?',
          options: ['Makkah', 'Madinah (di rumah Saidatina Aisyah RA)', 'Taif', 'Baitulmaqdis'],
          answer: 1,
          explanation: 'Baginda wafat pada 12 Rabiulawal tahun 11 Hijrah dan dimakamkan di Masjid Nabawi, Madinah.',
        },
        {
          q: 'Siapakah Khalifah pertama daripada Khulafa Ar-Rasyidin?',
          options: ['Umar bin Al-Khattab', 'Abu Bakar As-Siddiq', 'Uthman bin Affan', 'Ali bin Abi Talib'],
          answer: 1,
          explanation: 'Susunan Khulafa Ar-Rasyidin: Abu Bakar, Umar, Uthman, dan Ali RA.',
        },
        {
          q: 'Khalifah manakah yang terkenal dengan usaha membukukan Al-Quran dalam satu mashaf seragam (Mashaf Uthmani)?',
          options: ['Abu Bakar As-Siddiq', 'Uthman bin Affan', 'Umar bin Al-Khattab', 'Ali bin Abi Talib'],
          answer: 1,
          explanation: 'Saidina Uthman bin Affan RA menyelaraskan penulisan Mashaf Uthmani bagi mengelakkan perbezaan bacaan.',
        },
        {
          q: 'Siapakah Khalifah kedua yang digelar "Al-Faruq" (pemisah antara hak dan batil)?',
          options: ['Abu Bakar As-Siddiq', 'Umar bin Al-Khattab', 'Uthman bin Affan', 'Ali bin Abi Talib'],
          answer: 1,
          explanation: 'Saidina Umar Al-Khattab RA digelar Al-Faruq atas ketegasannya menegakkan kebenaran.',
        },
      ],
    },
  },
};
