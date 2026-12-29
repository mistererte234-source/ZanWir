import type { ZanWirItem } from '../types/content';

export const BAB02_ACARA_ITEMS: ZanWirItem[] = [
  // 1. LAMARAN / KHITBAH
  {
    id: 'bab02-khitbah-lamaran',
    babCode: 'BAB-02',
    babTitle: 'Inti As-Sabilul Wadhih',
    titleId: 'Naskah Acara Lamaran / Khitbah',
    titleAr: 'الْخِطْبَةُ وَطَلَبُ النِّكَاحِ',
    summary: 'Naskah utuh acara lamaran/khitbah dari salam pembuka, dalil, sambutan pihak pria & penerimaan pihak wanita, hingga doa & penutup.',
    tags: ['gresik', 'lamaran', 'khitbah', 'nikah', 'mc'],
    sourceNote: 'Panduan praktis acara lamaran/khitbah tradisi NU. Isi titik-titik (............) dengan nama kedua calon & orang tua.',
    verificationStatus: 'verified_standard',
    variants: [
      { key: 'pria', label: 'Pihak Pria (Melamar)', description: 'Naskah utuh juru bicara rombongan calon mempelai pria.' },
      { key: 'wanita', label: 'Pihak Wanita (Menerima)', description: 'Naskah jawaban penerimaan dari keluarga calon mempelai wanita.' },
    ],
    sections: [
      {
        order: 1,
        label: 'Salam & Mukaddimah (Pembuka)',
        arabic:
          'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى أَشْرَفِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ، سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ، أَمَّا بَعْدُ',
        latin:
          'Assalāmu ‘alaikum wa raḥmatullāhi wa barakātuh. Bismillāhir-raḥmānir-raḥīm. Alḥamdulillāhi rabbil-‘ālamīn, waṣ-ṣalātu was-salāmu ‘alā asyrafil-anbiyā’i wal-mursalīn, sayyidinā Muḥammadin wa ‘alā ālihi wa ṣaḥbihi ajma‘īn. Ammā ba‘du.',
        translation: 'Salam pembuka majelis khitbah.',
      },
      {
        order: 2,
        label: 'Dalil Khusus Acara (QS. Ar-Rum: 21)',
        arabic:
          'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
        latin:
          'Wa min āyātihī an khalaqa lakum min anfusikum azwājan litaskunū ilaihā wa ja‘ala bainakum mawaddataw wa raḥmah. (QS. Ar-Rum: 21)',
        translation: '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan pasangan hidup untukmu agar kamu cenderung dan tenteram kepadanya, serta menjadikan rasa kasih dan sayang di antaramu.”',
      },
      {
        order: 3,
        variantKey: 'pria',
        label: 'Sambutan Menyampaikan Lamaran',
        arabic: '',
        latin:
          '“Bapak/Ibu (............) beserta seluruh keluarga besar yang kami hormati. Pertama kami sampaikan salam silaturahmi serta terima kasih atas sambutan hangatnya. Maksud dan tujuan kami hadir bersama rombongan adalah menyampaikan niat baik putra kami, (............), bin Bapak (............), untuk melamar / mengkhitbah putri Bapak/Ibu yang bernama (............). Besar harapan kami niat tulus ini dapat diterima dengan penuh keridhaan dan keberkahan.”',
        translation: 'Isi titik-titik sesuai nama keluarga pihak pria & wanita.',
      },
      {
        order: 3,
        variantKey: 'wanita',
        label: 'Sambutan Jawaban Penerimaan Lamaran',
        arabic: '',
        latin:
          '“Bapak/Ibu (............) beserta rombongan keluarga besar dari (............) yang kami muliakan. Atas nama keluarga besar Bapak/Ibu (............), kami mengucapkan selamat datang dan terima kasih atas niat suci yang disampaikan. Setelah bermusyawarah dengan putri kami, (............), dengan mengucap bismillāh dan mengharap ridha Allah SWT, lamaran ini kami terima dengan penuh syukur dan kebahagiaan. Semoga Allah melancarkan seluruh persiapan menuju akad nikah.”',
        translation: 'Isi titik-titik sesuai nama kedua belah pihak.',
      },
      {
        order: 4,
        label: 'Doa Keberkahan Khitbah',
        arabic:
          'اللَّهُمَّ بَارِكْ لَهُمَا فِي خِطْبَتِهِمَا، وَاجْمَعْ بَيْنَهُمَا فِي خَيْرٍ وَعَافِيَةٍ، وَيَسِّرْ أُمُورَهُمَا إِلَى النِّكَاحِ الْمُبَارَكِ، وَارْزُقْهُمَا الْمَوَدَّةَ وَالرَّحْمَةَ وَالسَّكِينَةَ',
        latin:
          'Allāhumma bārik lahumā fī khiṭbatihimā, wajma‘ bainahumā fī khairin wa ‘āfiyah, wa yassir umūrahumā ilan-nikāḥil-mubārak, warzuqhumal-mawaddata war-raḥmata was-sakīnah.',
        translation: 'Ya Allah, berkahilah keduanya dalam masa khitbah ini, kumpulkan mereka dalam kebaikan, mudahkan urusan menuju akad nikah yang diberkahi, serta karuniakan cinta, kasih sayang, dan ketenangan.',
      },
      {
        order: 5,
        label: 'Penutup & Salam Akhir',
        arabic:
          'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ۝ سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ ۝ وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        latin:
          '“Demikian rangkaian acara khitbah hari ini. Atas nama keluarga Bapak/Ibu (............), kami mohon maaf bila ada kekurangan tempat maupun jamuan. Selanjutnya kami persilakan menikmati hidangan ramah tamah. Wassalāmu ‘alaikum wa raḥmatullāhi wa barakātuh.”',
        translation: 'Tutup bersama dengan doa Kafaratul Majelis dan salam.',
      },
    ],
  },

  // 2. AKAD NIKAH & WALIMATUL URSY
  {
    id: 'bab02-akad-nikah-walimah',
    babCode: 'BAB-02',
    babTitle: 'Inti As-Sabilul Wadhih',
    titleId: 'Naskah Khutbah Nikah, Ijab Qabul & Doa Pengantin',
    titleAr: 'خُطْبَةُ النِّكَاحِ وَوَلِيمَةُ الْعُرْسِ',
    summary: 'Naskah utuh akad nikah: Khutbatul Hajah ringkas, panduan ijab qabul, doa kedua pengantin, dan penutup walimatul ursy.',
    tags: ['gresik', 'nikah', 'walimah', 'ijab', 'pengantin'],
    sourceNote: 'Panduan akad nikah & doa pengantin tradisi NU / As-Sabilul Wadhih.',
    verificationStatus: 'verified_standard',
    sections: [
      {
        order: 1,
        label: 'Khutbah Nikah (Ringkas Standar)',
        arabic:
          'الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ مِنَ الْمَاءِ بَشَرًا فَجَعَلَهُ نَسَبًا وَصِهْرًا، وَكَانَ رَبُّكَ قَدِيرًا. أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ. أُوصِيكُمْ وَإِيَّايَ بِتَقْوَى اللَّهِ',
        latin:
          'Alḥamdulillāhillażī khalaqa minal-mā’i basyaran faja‘alahū nasaban wa ṣihrā, wa kāna rabbuka qadīrā. Asyhadu an lā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan ‘abduhū wa rasūluh. Allāhumma ṣalli wa sallim ‘alā sayyidinā Muḥammadin wa ‘alā ālihi wa ṣaḥbihi ajma‘īn. Ūṣīkum wa iyyāya bitaqwallāh.',
        translation: 'Segala puji bagi Allah yang menciptakan manusia dari air lalu menjadikannya memiliki keturunan dan pertalian pernikahan...',
      },
      {
        order: 2,
        label: 'Dalil Pernikahan (QS. Ar-Rum: 21)',
        arabic:
          'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
        latin:
          'Wa min āyātihī an khalaqa lakum min anfusikum azwājan litaskunū ilaihā wa ja‘ala bainakum mawaddataw wa raḥmah.',
        translation: 'Semoga rumah tangga menjadi sakinah, mawaddah, wa rahmah.',
      },
      {
        order: 3,
        label: 'Panduan Sighat Ijab & Qabul',
        arabic: '',
        latin:
          'Wali (Ijab): “Saya nikahkan dan saya kawinkan engkau, (Nama Pengantin Pria) bin (Nama Ayah), dengan putri kandung saya yang bernama (Nama Pengantin Wanita) dengan mas kawin berupa (............) dibayar tunai.”\n\nMempelai Pria (Qabul): “Saya terima nikah dan kawinnya (Nama Pengantin Wanita) binti (Nama Ayah) dengan mas kawin tersebut dibayar tunai.”',
        translation: 'Pastikan saksi mendengar jelas dan mengucapkan “Sah!”.',
      },
      {
        order: 4,
        label: 'Doa Untuk Kedua Pengantin',
        arabic:
          'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ ۝ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
        latin:
          'Bārakallāhu laka wa bāraka ‘alaika wa jama‘a bainakumā fī khair. Rabbanā hab lanā min azwājinā wa żurriyyātinā qurrata a‘yuniw waj‘alnā lil-muttaqīna imāmā.',
        translation: 'Semoga Allah memberkahi kalian berdua, mengumpulkan dalam kebaikan, serta menganugerahkan keturunan yang menyejukkan mata.',
      },
      {
        order: 5,
        label: 'Kata Penutup Walimatul Ursy & Salam',
        arabic:
          'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ ۝ وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        latin:
          '“Atas nama keluarga besar Bapak/Ibu (............) dan Bapak/Ibu (............), kami mengucapkan terima kasih yang sebesar-besarnya atas doa restu Bapak-bapak, Ibu-ibu, dan saudara sekalian. Mohon maaf atas segala kekurangan dalam penyambutan maupun hidangan. Selanjutnya dipersilakan menikmati ramah tamah. Wassalāmu ‘alaikum wa raḥmatullāhi wa barakātuh.”',
        translation: 'Isi titik-titik dengan nama kedua besan/orang tua mempelai.',
      },
    ],
  },

  // 3. TAHLILAN 3/7/40/100/1000 HARI & HAUL
  {
    id: 'bab02-peringatan-kematian-haul',
    babCode: 'BAB-02',
    babTitle: 'Inti As-Sabilul Wadhih',
    titleId: 'Acara Tahlil 3/7/40/100/1000 Hari & Haul',
    titleAr: 'مَجْلِسُ التَّهْلِيلِ وَالْحَوْلِ',
    summary: 'Naskah utuh MC/pemimpin majelis kematian (3, 7, 40, 100, 1000 hari) dan Haul tahunan lengkap dalil, pengantar, salam ziarah, & penutup.',
    tags: ['gresik', 'tahlil', 'haul', 'kematian', 'mc', 'talqin'],
    sourceNote: 'Dipadukan dengan modul Tartibul Fawatih dan Susunan Tahlil & Doa Wahbah di BAB-02.',
    verificationStatus: 'verified_standard',
    sections: [
      {
        order: 1,
        label: 'Salam & Mukaddimah (Pembuka)',
        arabic:
          'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ، أَمَّا بَعْدُ',
        latin:
          'Assalāmu ‘alaikum wa raḥmatullāhi wa barakātuh. Bismillāhir-raḥmānir-raḥīm. Alḥamdulillāhi rabbil-‘ālamīn, waṣ-ṣalātu was-salāmu ‘alā sayyidinā Muḥammadin wa ‘alā ālihi wa ṣaḥbihi ajma‘īn. Ammā ba‘du.',
        translation: 'Salam pembuka majelis tahlil / haul.',
      },
      {
        order: 2,
        label: 'Dalil Khusus Acara (QS. Al-Ankabut: 57)',
        arabic:
          'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۖ ثُمَّ إِلَيْنَا تُرْجَعُونَ',
        latin: 'Kullu nafsin żā’iqatul-maut, tsumma ilainā turja‘ūn. (QS. Al-Ankabut: 57)',
        translation: '“Setiap yang bernyawa akan merasakan mati, kemudian hanya kepada Kamilah kamu dikembalikan.”',
      },
      {
        order: 3,
        label: 'Kata Pengantar Pemimpin Majelis',
        arabic: '',
        latin:
          '“Bapak-bapak, Ibu-ibu, dan saudara sekalian yang kami hormati. Malam ini kita berkumpul di kediaman keluarga Bapak/Ibu (............) dalam rangka peringatan (3 / 7 / 40 / 100 / 1000 hari / Haul) wafatnya almarhum/almarhumah Bapak/Ibu (............). Mari kita ikhlaskan hati menghadiahkan bacaan Al-Qur’an, tahlil, dan doa semoga almarhum/ah diampuni dosanya, dilapangkan kuburnya, serta ditempatkan di sisi terbaik Allah SWT.”',
        translation: 'Sesuaikan jenis peringatan dan nama almarhum/almarhumah.',
      },
      {
        order: 4,
        label: 'Salam & Doa Ziarah Kubur',
        arabic:
          'السَّلَامُ عَلَيْكُمْ دَارَ قَوْمٍ مُؤْمِنِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ، نَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ',
        latin:
          'As-salāmu ‘alaikum dāra qaumin mu’minīn, wa innā in syā’allāhu bikum lāḥiqūn, nas’alullāha lanā wa lakumul-‘āfiyah.',
        translation: 'Cocok dibaca apabila dirangkai dengan ziarah makam.',
      },
      {
        order: 5,
        label: 'Lanjut ke Bacaan Inti Tahlil & Doa Wahbah',
        arabic: '',
        latin:
          'Urutan bacaan inti: (1) Tartibul Fawatih → (2) Surah Yasin (bila ada) → (3) Susunan Tahlil Lengkap & Doa Wahbah (buka langsung modul sebelah di BAB-02 atau tab Antrean → Tahlilan & Doa Arwah).',
        translation: 'Setelah Doa Wahbah selesai, lanjutkan ke kata penutup di bawah.',
      },
      {
        order: 6,
        label: 'Kata Penutup Keluarga & Salam Akhir',
        arabic:
          'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ ۝ وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        latin:
          '“Atas nama keluarga besar Bapak/Ibu (............), kami mengucapkan jazākumullāhu khairan katsīrā atas kehadiran dan kiriman doa bagi almarhum/ah (............). Mohon maaf lahir dan batin atas segala kekurangan tempat maupun jamuan. Selanjutnya dipersilakan menikmati hidangan / membawa berkat yang telah disiapkan. Wassalāmu ‘alaikum wa raḥmatullāhi wa barakātuh.”',
        translation: 'Tutup bersama dengan Kafaratul Majelis dan salam.',
      },
    ],
  },
];
