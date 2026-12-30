import type { ContentSection, ZanWirItem } from '../types/content';

const MUKADDIMAH_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Salam & Mukaddimah (Pembuka)',
  arabic:
    'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى أَشْرَفِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ، سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ، أَمَّا بَعْدُ',
  latin:
    'Assalāmu ‘alaikum wa raḥmatullāhi wa barakātuh. Bismillāhir-raḥmānir-raḥīm. Alḥamdulillāhi rabbil-‘ālamīn, waṣ-ṣalātu was-salāmu ‘alā asyrafil-anbiyā’i wal-mursalīn, sayyidinā wa maulānā Muḥammadin wa ‘alā ālihi wa ṣaḥbihi ajma‘īn. Ammā ba‘du.',
  translation:
    'Semoga keselamatan, rahmat, dan keberkahan Allah tercurah kepada kalian. Segala puji bagi Allah Tuhan semesta alam. Shalawat dan salam tercurah kepada Nabi Muhammad ﷺ beserta keluarga dan sahabat beliau.',
};

const AL_FATIHAH_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Surah Al-Fatihah',
  arabic:
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
  latin:
    'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an‘amta ‘alaihim ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn.',
  translation: 'Āmīn.',
};

const DOA_PEMBUKA_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Pembuka Doa',
  arabic:
    'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ',
  latin:
    'A‘ūdzu billāhi minasy-syaiṭānir-rajīm. Bismillāhir-raḥmānir-raḥīm. Alḥamdulillāhi rabbil-‘ālamīn ḥamdan yuwāfī ni‘amahu wa yukāfi’u mazīdah. Yā rabbanā lakal-ḥamdu kamā yanbaghī lijalāli wajhika wa ‘aẓīmi sulṭānik.',
  translation:
    'Segala puji bagi Allah Tuhan semesta alam dengan pujian yang sepadan dengan nikmat-Nya dan mencukupi tambahan-Nya.',
};

const DOA_PENUTUP_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Doa Selamat & Penutup Doa',
  arabic:
    'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ۝ وَصَلَّى اللَّهُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلَّمَ ۝ سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ، وَسَلَامٌ عَلَى الْمُرْسَلِينَ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الْفَاتِحَةَ',
  latin:
    'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘ażāban-nār. Wa ṣallallāhu ‘alā sayyidinā Muḥammadin wa ‘alā ālihi wa ṣaḥbihi wa sallam. Subḥāna rabbika rabbil-‘izzati ‘ammā yaṣifūn, wa salāmun ‘alal-mursalīn, wal-ḥamdu lillāhi rabbil-‘ālamīn. Al-Fātiḥah.',
  translation: 'Tutup bersama dengan membaca Surah Al-Fatihah, lalu lanjutkan ke kata penutup acara.',
};

const PENUTUP_SAMBUTAN_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Kata Penutup Sambutan & Salam Akhir',
  arabic:
    'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ ۝ وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
  latin:
    '“Demikian rangkaian doa bersama malam ini. Atas nama keluarga Bapak/Ibu (............), kami mengucapkan jazākumullāhu khairan katsīrā atas kehadiran dan keikhlasan doa Bapak-bapak, Ibu-ibu, serta saudara sekalian. Mohon maaf lahir dan batin apabila ada kekurangan dalam tempat, penyambutan, maupun hidangan yang kami sajikan. Semoga langkah kita menjadi amal kebaikan dan dibalas berlipat ganda oleh Allah SWT. Selanjutnya kami persilakan untuk menikmati hidangan yang telah disiapkan. Wallāhul muwaffiq ilā aqwamit-ṭarīq, wassalāmu ‘alaikum wa raḥmatullāhi wa barakātuh.”',
  translation: 'Isi titik-titik dengan nama shohibul bait, lalu tutup bersama dengan Kafaratul Majelis dan salam.',
};

const AL_INSYIRAH: Omit<ContentSection, 'order'> = {
  label: 'Surah Al-Insyirah (Alam Nasyrah)',
  repeat: '×7',
  note: 'Ketuk lencana ×7 untuk hitung otomatis.',
  arabic:
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝ وَوَضَعْنَا عَنْكَ وِزْرَكَ ۝ الَّذِي أَنْقَضَ ظَهْرَكَ ۝ وَرَفَعْنَا لَكَ ذِكْرَكَ ۝ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ فَإِذَا فَرَغْتَ فَانْصَبْ ۝ وَإِلَىٰ رَبِّكَ فَارْغَبْ',
  latin:
    'Bismillāhir-raḥmānir-raḥīm. Alam nasyraḥ laka ṣadrak. Wa waḍa‘nā ‘anka wizrak. Allażī anqaḍa ẓahrak. Wa rafa‘nā laka żikrak. Fa’inna ma‘al-‘usri yusrā. Inna ma‘al-‘usri yusrā. Fa’iżā faraghta fanṣab. Wa ilā rabbika farghab.',
  translation: 'Bukankah Kami telah melapangkan dadamu? Sesungguhnya beserta kesulitan ada kemudahan.',
};

const ISTIGHFAR_SHALAWAT: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Istighfar & Shalawat Bersama',
  repeat: '×3',
  arabic:
    'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ ۝ اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
  latin:
    'Astaghfirullāhal-‘aẓīm (3×). Allāhumma ṣalli ‘alā sayyidinā Muḥammadin wa ‘alā āli sayyidinā Muḥammad (3×).',
  translation: 'Dibaca bersama sebelum memasuki doa inti.',
};

const DOA_SELAMAT_SECTION: Omit<ContentSection, 'order'> = {
  variantKey: 'jamaah',
  label: 'Doa Selamat',
  arabic:
    'اللَّهُمَّ إِنَّا نَسْأَلُكَ سَلَامَةً فِي الدِّينِ، وَعَافِيَةً فِي الْجَسَدِ، وَزِيَادَةً فِي الْعِلْمِ، وَبَرَكَةً فِي الرِّزْقِ، وَتَوْبَةً قَبْلَ الْمَوْتِ، وَرَحْمَةً عِنْدَ الْمَوْتِ، وَمَغْفِرَةً بَعْدَ الْمَوْتِ',
  latin:
    'Allāhumma innā nas’aluka salāmatan fid-dīn, wa ‘āfiyatan fil-jasad, wa ziyādatan fil-‘ilm, wa barakatan fir-rizq, wa taubatan qablal-maut, wa raḥmatan ‘indal-maut, wa maghfiratan ba‘dal-maut.',
  translation:
    'Ya Allah, kami memohon keselamatan agama, kesehatan jasmani, tambahan ilmu, keberkahan rezeki, taubat sebelum wafat, rahmat saat wafat, dan ampunan setelah wafat.',
};

function makeStandardSections(opts: {
  dalil: Omit<ContentSection, 'order'>;
  sambutanTuanRumah?: Omit<ContentSection, 'order'>;
  pengantar: Omit<ContentSection, 'order'>;
  tawassul: Omit<ContentSection, 'order'>;
  intiBacaan?: Omit<ContentSection, 'order'>[];
  doaInti: Omit<ContentSection, 'order'>[];
  extraVariantSections?: Omit<ContentSection, 'order'>[];
}): ContentSection[] {
  const ordered: Omit<ContentSection, 'order'>[] = [
    MUKADDIMAH_SECTION,
    opts.dalil,
    ...(opts.sambutanTuanRumah ? [opts.sambutanTuanRumah] : []),
    opts.pengantar,
    opts.tawassul,
    AL_FATIHAH_SECTION,
    ...(opts.intiBacaan ?? []),
    ISTIGHFAR_SHALAWAT,
    DOA_PEMBUKA_SECTION,
    ...opts.doaInti,
    DOA_PENUTUP_SECTION,
    PENUTUP_SAMBUTAN_SECTION,
  ];
  const numbered = ordered.map((s, i) => ({ ...s, order: i + 1 }));
  if (!opts.extraVariantSections?.length) return numbered;
  return [
    ...numbered,
    ...opts.extraVariantSections.map((s, i) => ({ ...s, order: i + 1 })),
  ];
}

export const ACARA_ITEMS: ZanWirItem[] = [
  // 1. NGUPATI (4 BULANAN)
  {
    id: 'bab03-walimatul-hamli-4bulan',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Ngupati — Syukuran 4 Bulan Kehamilan',
    titleAr: 'وَلِيمَةُ الْحَمْلِ لِأَرْبَعَةِ أَشْهُرٍ',
    summary: 'Naskah utuh siap pakai: dalil 120 hari, sambutan tuan rumah, pilihan surat (Yasin/Yusuf/Maryam/Luqman), Al-Insyirah 7×, dan doa 4 bulan versi lengkap.',
    tags: ['mc', 'syukuran', 'kehamilan', '4bulanan', 'ngupati'],
    sourceNote: 'Tradisi Walimatul Hamli / Ngupati warga NU. Semua nama shohibul bait & ibu hamil memakai titik-titik (............).',
    verificationStatus: 'verified_standard',
    variants: [
      { key: 'jamaah', label: 'Naskah Pemimpin Doa', description: 'Dibaca utuh dari salam pembuka sampai salam penutup.' },
      { key: 'ibu', label: 'Dibaca Ibu Hamil', description: 'Versi dhamir orang pertama untuk dibaca sendiri.' },
    ],
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (Peniupan Ruh 120 Hari)',
        arabic: 'إِنَّ أَحَدَكُمْ يُجْمَعُ خَلْقُهُ فِي بَطْنِ أُمِّهِ أَرْبَعِينَ يَوْمًا... ثُمَّ يُرْسَلُ إِلَيْهِ الْمَلَكُ فَيَنْفُخُ فِيهِ الرُّوحَ',
        latin: 'Inna aḥadakum yujma‘u khalquhū fī baṭni ummihī arba‘īna yauman... tsumma yursalu ilaihil-malaku fayanfukhu fīhir-rūḥ. (HR. Al-Bukhari no. 3208, Kitab Bad’ul Khalq, Bab Dzikr al-Malā’ikah; HR. Muslim no. 2643, Kitab Al-Qadar — juga Hadits ke-4 Al-Arba‘īn An-Nawawiyyah)',
        translation: '“Sesungguhnya penciptaan salah seorang kalian dihimpun di perut ibunya selama 40 hari... kemudian diutuslah malaikat kepadanya untuk meniupkan ruh ke dalamnya (di usia 4 bulan / 120 hari).”',
      },
      sambutanTuanRumah: {
        variantKey: 'jamaah',
        label: 'Sambutan Tuan Rumah (Opsional / Perwakilan Keluarga)',
        arabic: '',
        latin: '“Assalamu‘alaikum warahmatullahi wabarakatuh. Terima kasih kami sampaikan kepada Bapak-bapak, Ibu-ibu, dan saudara sekalian yang telah berkenan hadir memenuhi undangan keluarga kami dalam rangka tasyakuran empat bulan kehamilan (ngupati) istri/putri kami, Ibu (............). Kami mohon doa restunya agar ibu dan calon buah hati selalu sehat, selamat, serta dimudahkan hingga persalinan nanti. Mohon maaf apabila dalam penyambutan dan hidangan terdapat kekurangan.”',
        translation: 'Dibacakan oleh shohibul bait atau perwakilannya sebelum acara dipimpin.',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Bapak-Ibu yang kami hormati, malam ini kita berkumpul memenuhi undangan keluarga Bapak/Ibu (............) untuk mensyukuri empat bulan kehamilan Ibu (............). Dalam hadits riwayat Bukhari dan Muslim disebutkan, pada usia inilah ruh ditiupkan serta rezeki, ajal, dan amalnya ditulis. Mari kita kirim Al-Fatihah, membaca surat pilihan (Yasin/Yusuf/Maryam/Luqman), Al-Insyirah dan/atau tahlil singkat, lalu berdoa agar ibu dan bayinya sehat, selamat, dan kelak menjadi anak yang saleh.”',
        translation: 'Isi titik-titik dengan nama shohibul bait dan ibu yang diselamati. Nomor hadits cukup tertera di kartu dalil agar pengantar nyaman diucapkan.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى مُحَمَّدٍ ﷺ وَعَلَى آلِهِ وَأَصْحَابِهِ، ثُمَّ إِلَى أَرْوَاحِ آبَائِنَا وَأُمَّهَاتِنَا وَمَشَايِخِنَا، وَخُصُوصًا بِنِيَّةِ السَّلَامَةِ وَالْبَرَكَةِ لِـ (............) وَمَا فِي بَطْنِهَا، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyil-muṣṭafā Muḥammadin ﷺ, wa ‘alā ālihi wa aṣḥābihi, tsumma ilā arwāḥi ābā’inā wa ummahātinā wa masyāyikhinā, wa khuṣūṣan biniyyatis-salāmati wal-barakati li (............) wa mā fī baṭnihā, lahumul-Fātiḥah.',
        translation: 'Khusus memohon keselamatan & keberkahan bagi Ibu (............) beserta janin dalam kandungannya. Al-Fatihah.',
      },
      intiBacaan: [
        {
          variantKey: 'jamaah',
          label: 'Pilihan Surat Al-Qur’an (Sesuai Kebiasaan Setempat)',
          arabic: '',
          latin: 'Opsi 1 (Waktu Mepet): Baca Surah Yasin bersama-sama.\nOpsi 2 (Dibagi ke Jamaah): Surah Yusuf, Maryam, Luqman, dan Yasin (atau Muhammad sesuai adat dusun setempat).\nCatatan: Tidak ada surat khusus yang wajib; ikuti tradisi sesepuh setempat. Setelahnya dapat dilanjutkan tahlil singkat bila biasa diamalkan.',
          translation: 'Air doa dan sajian kupat bersifat opsional mengikuti adat kampung.',
        },
        AL_INSYIRAH,
      ],
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Perlindungan Kandungan 4 Bulan (Lengkap)',
          arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. بِسْمِ اللَّهِ وَبِاللَّهِ وَمِنَ اللَّهِ وَإِلَى اللَّهِ وَلَا غَالِبَ إِلَّا اللَّهُ وَلَا يُفَوِّتُهُ هَارِبٌ مِنَ اللَّهِ وَهُوَ الْحَيُّ الْقَيُّومُ. نُعِيذُ هَٰذَا الْحَمْلَ الْبَالِغَ أَرْبَعَةَ أَشْهُرٍ بِاللَّهِ اللَّطِيفِ الْحَفِيظِ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ هُوَ الرَّحْمَٰنُ الرَّحِيمُ، وَنُعِيذُهُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ وَبِأَسْمَائِهِ الْعَظِيمَةِ وَآيَاتِهِ الْكَرِيمَةِ وَحُرُوفِهَا الْمُبَارَكَةِ مِنْ شَرِّ الْإِنْسِ وَالْجَانِّ، وَمِنْ مَكْرِ اللَّيْلِ وَالنَّهَارِ وَالْآوَانِ، وَمِنْ جَمِيعِ الْفِتَنِ وَالْبَلَايَا وَالْعِصْيَانِ، وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
          latin: 'A‘ūżu billāhi minasy-syaiṭānir-rajīm. Bismillāhi wa billāhi wa minallāhi wa ilallāhi wa lā ghāliba illallāhu wa lā yufawwituhū hāribun minallāhi wa huwal-ḥayyul-qayyūm. Nu‘īżu hāżal-ḥamlal-bāligha arba‘ata asyhurin billāhil-laṭīfil-ḥafīẓillażī lā ilāha illā huwa ‘ālimul-ghaibi wasy-syahādati huwar-raḥmānur-raḥīm, wa nu‘īżuhū bikalimātillāhit-tāmmati wa bi-asmā’ihil-‘aẓīmati wa āyātihil-karīmati wa ḥurūfihal-mubārakati min syarril-insi wal-jānni, wa min makril-laili wan-nahāri wal-āwāni, wa min jamī‘il-fitani wal-balāyā wal-‘iṣyāni, wa min syarrin-naffātsāti fil-‘uqadi, wa min syarri ḥāsidin iżā ḥasad.',
          translation: 'Kami memohon perlindungan untuk kandungan yang telah berusia empat bulan ini kepada Allah Yang Maha Lembut lagi Maha Menjaga, dengan kalimat-kalimat-Nya yang sempurna, asma-asma-Nya yang agung, ayat-ayat-Nya yang mulia, dan huruf-huruf-Nya yang penuh berkah, dari kejahatan manusia dan jin, tipu daya malam dan siang, segala fitnah, musibah, kemaksiatan, sihir, dan kedengkian.',
        },
        {
          variantKey: 'jamaah',
          label: 'Doa Anak Saleh, Ulama & Ahli Al-Qur’an',
          arabic: 'اللَّهُمَّ اجْعَلْهُ وَلَدًا صَالِحًا كَرِيمًا كَامِلًا عَاقِلًا عَلِيمًا نَافِعًا مُبَارَكًا حَلِيمًا. اللَّهُمَّ زَيِّنْهُ بِزِينَةِ الْأَخْلَاقِ الْكَرِيمَةِ وَالصُّورَةِ الْجَمِيلَةِ ذِي الْهَيْبَةِ وَالْهَيْئَةِ الْمَلِيحَةِ وَالرُّوحِ عَلَى الْفِطْرَةِ الْجَزِيلَةِ. اللَّهُمَّ اكْتُبْهُ فِي زُمْرَةِ الْعُلَمَاءِ الصَّالِحِينَ وَحَمَلَةِ الْقُرْآنِ الْعَامِلِينَ، وَارْزُقْهُ عَمَلًا يُقَرِّبُهُ إِلَى الْجَنَّةِ مَعَ النَّبِيِّينَ، يَا أَكْرَمَ الْأَكْرَمِينَ وَيَا خَيْرَ الرَّازِقِينَ. اللَّهُمَّ ارْزُقْهُ وَأُمَّهُ فِي طَاعَتِكَ الْمَقْبُولَةِ وَذِكْرِكَ وَشُكْرِكَ',
          latin: 'Allāhummaj‘alhu waladan ṣāliḥan karīman kāmilan ‘āqilan ‘alīman nāfi‘an mubārakan ḥalīmā. Allāhumma zayyinhu bizīnatil-akhlāqil-karīmati waṣ-ṣūratil-jamīlati żil-haibati wal-hai’atil-malīḥati war-rūḥi ‘alal-fiṭratil-jazīlah. Allāhummaktubhu fī zumratil-‘ulamā’iṣ-ṣāliḥīna wa ḥamalatil-Qur’ānil-‘āmilīn, warzuqhu ‘amalan yuqarribuhū ilal-jannati ma‘an-nabiyyīn, yā akramal-akramīna wa yā khairar-rāziqīn. Allāhummarzuqhu wa ummahū fī ṭā‘atikal-maqbūlati wa żikrika wa syukrik.',
          translation: 'Ya Allah, jadikanlah ia anak yang saleh, mulia, sempurna, berakal, berilmu, bermanfaat, diberkahi, dan penyantun. Hiasilah dengan akhlak mulia dan rupa yang indah. Catatlah ia dalam golongan ulama yang saleh dan penghafal/pembawa Al-Qur’an yang mengamalkannya, serta karuniakan kepadanya dan ibunya ketaatan yang diterima, dzikir, dan syukur kepada-Mu.',
        },
        {
          variantKey: 'jamaah',
          label: 'Doa Kesehatan Janin, Persalinan Lancar & Anak Saleh',
          arabic: 'اللَّهُمَّ احْفَظْ هَٰذَا الْجَنِينَ مَا دَامَ فِي بَطْنِ أُمِّهِ، وَاشْفِهِ وَعَافِهِ، وَصَوِّرْهُ صُورَةً حَسَنَةً، وَثَبِّتْ قَلْبَهُ إِيمَانًا بِكَ وَبِرَسُولِكَ. اللَّهُمَّ أَخْرِجْهُ مِنْ بَطْنِ أُمِّهِ وَقْتَ وِلَادَتِهِ سَهْلًا وَتَسْلِيمًا. اللَّهُمَّ اجْعَلْهُ صَحِيحًا كَامِلًا وَعَاقِلًا حَاذِقًا عَالِمًا عَامِلًا',
          latin: 'Allāhummah-faẓ hāżal-janīna mā dāma fī baṭni ummihī, wasyfihī wa ‘āfihī, wa ṣawwirhu ṣūratan ḥasanatan, wa tsabbit qalbahū īmānan bika wa birasūlik. Allāhumma akhrijhu min baṭni ummihī waqta wilādatihī sahlan wa taslīmā. Allāhummaj‘alhu ṣaḥīḥan kāmilā wa ‘āqilan ḥāżiqā ‘āliman ‘āmilā.',
          translation: 'Ya Allah, jagalah janin ini, sehatkan, bentuk dengan rupa baik, tetapkan imannya, lahirkan dengan mudah dan selamat, serta jadikan anak yang sehat, cerdas, berilmu, dan beramal.',
        },
      ],
      extraVariantSections: [
        {
          variantKey: 'ibu',
          label: 'Doa Harian Ibu Hamil (Allahummahfazh Waladi)',
          arabic: 'اللَّهُمَّ احْفَظْ وَلَدِي مَا دَامَ فِي بَطْنِي، وَاشْفِهِ أَنْتَ شَافٍ لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا. اللَّهُمَّ صَوِّرْهُ حَسَنَةً وَثَبِّتْ قَلْبَهُ إِيمَانًا بِكَ وَبِرَسُولِكَ. اللَّهُمَّ أَخْرِجْهُ مِنْ بَطْنِي وَقْتَ وِلَادَتِي سَهْلًا وَتَسْلِيمًا',
          latin: 'Allāhummah-faẓ waladī mā dāma fī baṭnī, wasyfihī anta syāfin lā syifā’a illā syifā’uka syifā’an lā yughādiru saqamā. Allāhumma ṣawwirhu ḥasanatan wa tsabbit qalbahū īmānan bika wa birasūlik. Allāhumma akhrijhu min baṭnī waqta wilādatī sahlan wa taslīmā.',
          translation: 'Ya Allah, jagalah anakku selama dalam kandunganku, sehatkan, tetapkan imannya, dan mudahkan persalinannya.',
        },
      ],
    }),
  },

  // 2. MITONI / TINGKEBAN (7 BULANAN)
  {
    id: 'bab03-mitoni-7bulan',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Mitoni / Tingkeban — Syukuran 7 Bulan Kehamilan',
    titleAr: 'وَلِيمَةُ الْحَمْلِ لِسَبْعَةِ أَشْهُرٍ',
    summary: 'Naskah utuh syukuran 7 bulanan kehamilan khas Jawa/NU lengkap dalil QS. Al-A‘raf: 189, Al-Insyirah 7×, doa persalinan, dan penutup.',
    tags: ['mc', 'syukuran', 'kehamilan', 'mitoni', 'tingkeban', '7bulanan'],
    sourceNote: 'Tradisi Mitoni / Tingkeban warga NU Jawa. Gunakan titik-titik untuk nama shohibul bait dan ibu hamil.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Al-A‘raf: 189)',
        arabic: 'فَلَمَّا تَغَشَّاهَا حَمَلَتْ حَمْلًا خَفِيفًا فَمَرَّتْ بِهِ ۖ فَلَمَّا أَثْقَلَتْ دَعَوَا اللَّهَ رَبَّهُمَا لَئِنْ آتَيْتَنَا صَالِحًا لَنَكُونَنَّ مِنَ الشَّاكِرِينَ',
        latin: 'Falammā taghasysyāhā ḥamalat ḥamlan khafīfan famarrat bih, falammā atsqalat da‘awallāha rabbahumā la’in ātaitanā ṣāliḥan lanakūnanna minasy-syākirīn. (QS. Al-A‘raf: 189)',
        translation: '“Tatkala ia mulai terasa berat (mengandung), keduanya berdoa kepada Allah Tuhannya: Sesungguhnya jika Engkau memberi kami anak yang shalih, tentulah kami termasuk orang-orang yang bersyukur.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Bapak-bapak dan Ibu-ibu yang dirahmati Allah. Kita berkumpul bersama keluarga Bapak/Ibu (............) untuk tasyakuran tujuh bulan kehamilan (mitoni / tingkeban) bagi Ibu (............). Memasuki usia tujuh bulan, kandungan semakin sempurna dan mendekati masa kelahiran. Mari kita bermunajat memohon kelancaran persalinan, kesehatan ibu dan bayi, serta keturunan yang shalih.”',
        translation: 'Isi titik-titik dengan nama shohibul bait dan ibu hamil.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَآلِهِ وَأَصْحَابِهِ، وَخُصُوصًا بِنِيَّةِ السَّلَامَةِ وَسُهُولَةِ الْوِلَادَةِ لِـ (............) وَجَنِينِهَا، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa ālihi wa aṣḥābihi, wa khuṣūṣan biniyyatis-salāmati wa suhūlatil-wilādati li (............) wa janīnihā, lahumul-Fātiḥah.',
        translation: 'Khusus memohon keselamatan & kemudahan persalinan Ibu (............). Al-Fatihah.',
      },
      intiBacaan: [AL_INSYIRAH],
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Mitoni / Kemudahan Melahirkan',
          arabic: 'اللَّهُمَّ طَوِّلْ عُمْرَهُ وَصَحِّحْ جَسَدَهُ وَحَسِّنْ خُلُقَهُ، وَسَهِّلْ وَيَسِّرْ وِلَادَتَهُ، وَارْزُقْ أُمَّهُ الصِّحَّةَ وَالْعَافِيَةَ وَالسَّلَامَةَ، وَاجْعَلْهُ مِنْ عِبَادِكَ الصَّالِحِينَ',
          latin: 'Allāhumma ṭawwil ‘umrahū wa ṣaḥḥiḥ jasadahū wa ḥassin khuluqahū, wa sahhil wa yassir wilādatahū, warzuq ummahuṣ-ṣiḥḥata wal-‘āfiyata was-salāmah, waj‘alhu min ‘ibādikaṣ-ṣāliḥīn.',
          translation: 'Ya Allah, panjangkan umurnya, sehatkan jasadnya, perindah akhlaknya, mudahkan kelahirannya, sehatkan dan selamatkan ibunya, serta jadikan ia hamba-Mu yang shalih.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 3. AQIQAH & TASMIYAH
  {
    id: 'bab03-aqiqah-tasyakuran',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Aqiqah & Tasmiyah (Pemberian Nama Bayi)',
    titleAr: 'الْعَقِيقَةُ وَتَسْمِيَةُ الْمَوْلُودِ',
    summary: 'Naskah utuh walimatul aqiqah & cukur/pemberian nama bayi dengan dalil hadits aqiqah dan doa keberkahan anak.',
    tags: ['mc', 'syukuran', 'aqiqah', 'anak'],
    sourceNote: 'Naskah standar NU untuk acara aqiqah dan pengumuman nama buah hati.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (Hadits Aqiqah)',
        arabic: 'كُلُّ غُلَامٍ رَهِينَةٌ بِعَقِيقَتِهِ تُذْبَحُ عَنْهُ يَوْمَ سَابِعِهِ وَيُحْلَقُ وَيُسَمَّى',
        latin: 'Kullu ghulāmin rahīnatun bi‘aqīqatihī tużbaḥu ‘anhu yauma sābi‘ihī wa yuḥlaqu wa yusammā. (HR. Abu Dawud no. 2838, Kitab Al-Aḍāḥī, Bab fil-‘Aqīqah; HR. At-Tirmidzi no. 1522, Kitab Al-Aḍāḥī, Bab Mā Jā’a fil-‘Aqīqah)',
        translation: '“Setiap anak tergadaikan dengan aqiqahnya, disembelihkan untuknya pada hari ketujuh, dicukur rambutnya, dan diberi nama.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar & Pengumuman Nama',
        arabic: '',
        latin: '“Hadirin yang kami muliakan. Malam ini keluarga Bapak/Ibu (............) mengundang kita dalam rangka tasyakuran aqiqah dan pemberian nama (tasmiyah) atas kelahiran putra/putri beliau yang diberi nama: (............). Mari kita doakan semoga ananda tumbuh sehat, berbakti kepada orang tua, dan bermanfaat bagi agama serta masyarakat.”',
        translation: 'Isi titik-titik dengan nama shohibul bait dan nama lengkap bayi.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَخُصُوصًا بِنِيَّةِ الْبَرَكَةِ وَالصَّلَاحِ لِلْمَوْلُودِ (............)، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa khuṣūṣan biniyyatil-barakati waṣ-ṣalāḥi lil-maulūdi (............), lahumul-Fātiḥah.',
        translation: 'Khusus memohon keberkahan & kesalehan bagi ananda (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Perlindungan & Kesalehan Bayi',
          note: 'Ganti "u‘īdzuhu" menjadi "u‘īdzuhā" bila bayi perempuan.',
          arabic: 'اللَّهُمَّ إِنِّي أُعِيذُهُ بِكَ وَذُرِّيَّتَهُ مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُمَّ اجْعَلْهُ وَلَدًا صَالِحًا بَارًّا بِوَالِدَيْهِ نَافِعًا لِدِينِهِ وَأُمَّتِهِ. رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
          latin: 'Allāhumma innī u‘īdzuhu bika wa dzurriyyatahu minasy-syaiṭānir-rajīm. Allāhummaj‘alhu waladan ṣāliḥan bārran biwālidaihi nāfi‘an lidīnihi wa ummatih. Rabbanā hab lanā min azwājinā wa żurriyyātinā qurrata a‘yuniw waj‘alnā lil-muttaqīna imāmā.',
          translation: 'Ya Allah, lindungilah ia dari godaan setan, jadikan anak yang shalih dan berbakti kepada kedua orang tuanya, serta penyejuk mata bagi keluarga.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 4. WALIMATUL KHITAN
  {
    id: 'bab03-walimatul-khitan',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Walimatul Khitan (Sunatan)',
    titleAr: 'وَلِيمَةُ الْخِتَانِ',
    summary: 'Naskah utuh syukuran khitanan dengan dalil QS. An-Nahl: 123, doa kesembuhan cepat, dan doa menjadi anak shalih.',
    tags: ['mc', 'syukuran', 'khitan', 'sunatan', 'anak'],
    sourceNote: 'Tradisi Walimatul Khitan warga NU sebagai syukur kesucian & kesehatan putra.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. An-Nahl: 123)',
        arabic: 'ثُمَّ أَوْحَيْنَا إِلَيْكَ أَنِ اتَّبِعْ مِلَّةَ إِبْرَاهِيمَ حَنِيفًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
        latin: 'Tsumma auḥainā ilaika anittabi‘ millata Ibrāhīma ḥanīfan wa mā kāna minal-musyrikīn. (QS. An-Nahl: 123)',
        translation: '“Kemudian Kami wahyukan kepadamu (Muhammad): Ikutilah ajaran Ibrahim yang lurus...” (Khitan merupakan bagian dari fitrah & syariat Nabi Ibrahim AS).',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Hadirin yang kami hormati. Malam ini keluarga Bapak/Ibu (............) mengadakan walimatul khitan sebagai rasa syukur atas dikhitannya putra beliau, Ananda (............). Semoga langkah ini menjadi awal kedewasaan iman, lekas diberi kesembuhan, serta kelak menjadi putra yang shalih dan membanggakan orang tua.”',
        translation: 'Isi titik-titik dengan nama shohibul bait dan nama anak yang dikhitan.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَخُصُوصًا بِنِيَّةِ الشِّفَاءِ وَالصَّلَاحِ لِـ (............)، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa khuṣūṣan biniyyatisy-syifā’i waṣ-ṣalāḥi li (............), lahumul-Fātiḥah.',
        translation: 'Khusus memohon kesembuhan & kesalehan bagi Ananda (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Kesembuhan & Keberkahan Khitan',
          arabic: 'اللَّهُمَّ اشْفِهِ شِفَاءً عَاجِلًا، وَطَهِّرْ قَلْبَهُ، وَثَبِّتْ إِيمَانَهُ، وَاجْعَلْهُ وَلَدًا صَالِحًا مُطِيعًا لَكَ وَلِوَالِدَيْهِ، وَارْزُقْهُ عِلْمًا نَافِعًا وَعَمَلًا مَقْبُولًا',
          latin: 'Allāhummasyfihi syifā’an ‘ājilā, wa ṭahhir qalbahū, wa tsabbit īmānahū, waj‘alhu waladan ṣāliḥan muṭī‘an laka wa liwālidaihi, warzuqhu ‘ilman nāfi‘an wa ‘amalan maqbūlā.',
          translation: 'Ya Allah, sembuhkanlah ia dengan kesembuhan yang segera, sucikan hatinya, kuatkan imannya, jadikan anak yang shalih serta taat kepada-Mu dan orang tuanya, dan karuniakan ilmu yang bermanfaat.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 5. WALIMATUL WAKIRAH (RUMAH BARU)
  {
    id: 'bab03-syukuran-rumah-safar',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Walimatul Wakirah — Syukuran Rumah Baru',
    titleAr: 'وَلِيمَةُ الْوَكِيرَةِ (الْمَنْزِلِ الْجَدِيدِ)',
    summary: 'Naskah utuh syukuran menempati rumah baru lengkap dalil QS. Al-Mu‘minun: 29, doa perlindungan rumah, dan penutup.',
    tags: ['mc', 'syukuran', 'rumah', 'wakirah'],
    sourceNote: 'Tradisi Walimatul Wakirah (menempati rumah baru) yang dianjurkan Imam Syafi‘i & masyhur di kampung NU.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Al-Mu’minun: 29)',
        arabic: 'وَقُلْ رَبِّ أَنْزِلْنِي مُنْزَلًا مُبَارَكًا وَأَنْتَ خَيْرُ الْمُنْزِلِينَ',
        latin: 'Wa qul rabbi anzilnī munzalan mubārakan wa anta khairul-munzilīn. (QS. Al-Mu’minun: 29)',
        translation: '“Dan berdoalah: Ya Tuhanku, tempatkanlah aku pada tempat yang diberkahi, dan Engkau adalah sebaik-baik Yang memberi tempat.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Hadirin sekalian yang kami hormati. Malam ini keluarga Bapak/Ibu (............) mengundang kita dalam rangka tasyakuran menempati rumah baru (walimatul wakirah). Mari kita doakan semoga rumah ini menjadi rumah yang penuh keberkahan, ketenteraman, dijauhkan dari segala marabahaya, serta membawa kebaikan bagi penghuni dan tetangga sekitar.”',
        translation: 'Isi titik-titik dengan nama shohibul bait.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَخُصُوصًا بِنِيَّةِ الْبَرَكَةِ وَالسَّلَامَةِ لِصَاحِبِ هَٰذَا الْبَيْتِ (............) وَأَهْلِهِ، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa khuṣūṣan biniyyatil-barakati was-salāmati liṣāḥibi hāżal-baiti (............) wa ahlih, lahumul-Fātiḥah.',
        translation: 'Khusus memohon keberkahan & keselamatan penghuni rumah Bapak/Ibu (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Rumah Penuh Berkah & Perlindungan',
          arabic: 'اللَّهُمَّ بَارِكْ لِأَهْلِ هَٰذَا الْبَيْتِ، وَاجْعَلْهُ بَيْتًا مُبَارَكًا مَمْلُوءًا بِالسَّكِينَةِ وَالْمَوَدَّةِ وَالرَّحْمَةِ، وَاحْفَظْهُ وَأَهْلَهُ مِنْ جَمِيعِ الْبَلَاءِ وَالْفِتَنِ وَالشُّرُورِ، وَارْزُقْهُمْ رِزْقًا حَلَالًا طَيِّبًا وَاسِعًا',
          latin: 'Allāhumma bārik li’ahli hāżal-bait, waj‘alhu baitan mubārakan mamlū’an bis-sakīnati wal-mawaddati war-raḥmah, waḥfaẓhu wa ahlahu min jamī‘il-balā’i wal-fitani wasy-syurūr, warzuqhum rizqan ḥalālan ṭayyiban wāsi‘ā.',
          translation: 'Ya Allah, berkahilah penghuni rumah ini, jadikan rumah yang penuh ketenangan, kasih sayang, dan rahmat, lindungi dari segala bencana dan keburukan, serta karuniakan rezeki halal yang lapang.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 6. WALIMATUS SAFAR (HAJI / UMRAH / PERJALANAN)
  {
    id: 'bab03-walimatus-safar',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Walimatus Safar (Haji, Umrah & Perjalanan)',
    titleAr: 'وَلِيمَةُ السَّفَرِ',
    summary: 'Naskah utuh pelepasan keberangkatan haji/umrah atau perjalanan jauh lengkap dalil QS. Al-Hajj: 27, doa safar, dan penutup.',
    tags: ['mc', 'syukuran', 'safar', 'haji', 'umrah'],
    sourceNote: 'Naskah standar pelepasan jamaah safar/haji tradisi kampung NU.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Al-Hajj: 27)',
        arabic: 'وَأَذِّنْ فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِنْ كُلِّ فَجٍّ عَمِيقٍ',
        latin: 'Wa ażżin fin-nāsi bil-ḥajji ya’tūka rijālan wa ‘alā kulli ḍāmirin ya’tīna min kulli fajjin ‘amīq. (QS. Al-Hajj: 27)',
        translation: '“Dan serulah manusia untuk mengerjakan haji, niscaya mereka akan datang kepadamu dari segenap penjuru yang jauh.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Hadirin yang dirahmati Allah. Malam ini keluarga Bapak/Ibu (............) mengundang kita dalam rangka walimatus safar sebelum keberangkatan beliau ke Tanah Suci / perjalanan jauh menuju (............). Mari kita iringi dengan doa agar perjalanan dilancarkan, ibadah diterima menjadi haji/umrah mabrur, serta keluarga yang ditinggalkan senantiasa dalam lindungan Allah.”',
        translation: 'Sesuaikan tujuan safar (haji, umrah, atau merantau/tugas).',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَخُصُوصًا بِنِيَّةِ السَّلَامَةِ فِي السَّفَرِ وَالْقَبُولِ لِـ (............)، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa khuṣūṣan biniyyatis-salāmati fis-safari wal-qabūli li (............), lahumul-Fātiḥah.',
        translation: 'Khusus memohon keselamatan perjalanan bagi Bapak/Ibu (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Safar (HR. Muslim no. 1342, Kitab Al-Ḥajj)',
          arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَٰذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى. اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ',
          latin: 'Subḥānallażī sakhkhara lanā hāżā wa mā kunnā lahū muqrinīn wa innā ilā rabbinā lamunqalibūn. Allāhumma innā nas’aluka fī safarinā hāżal-birra wat-taqwā, wa minal-‘amali mā tarḍā. Allāhumma antaṣ-ṣāḥibu fis-safari wal-khalīfatu fil-ahl. (HR. Muslim no. 1342, Kitab Al-Ḥajj, Bab Mā Yaqūlu Iżā Rakiba ilā Safaril-Ḥajj wa Ghairih)',
          translation: 'Ya Allah, kami memohon kebaikan dan ketakwaan dalam perjalanan ini. Engkaulah pendamping dalam safar dan penjaga bagi keluarga yang ditinggalkan.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 7. SLAMETAN KAMPUNG / TOLAK BALA / SYUKUR NIKMAT
  {
    id: 'bab03-slametan-kampung-tolakbala',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Slametan Kampung, Tolak Bala & Syukur Nikmat',
    titleAr: 'دُعَاءُ دَفْعِ الْبَلَاءِ وَشُكْرِ النِّعْمَةِ',
    summary: 'Naskah utuh kenduri/slametan warga, bersih desa, tolak bala, atau syukur nikmat dengan dalil QS. Ibrahim: 7 dan doa tolak bala.',
    tags: ['mc', 'syukuran', 'tolakbala', 'slametankampung', 'nikmat'],
    sourceNote: 'Naskah standar kenduri/slametan warga khas budaya gotong royong NU.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Ibrahim: 7)',
        arabic: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِنْ كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
        latin: 'Wa iż ta’ażżana rabbukum la’in syakartum la’azīdannakum, wa la’in kafartum inna ‘ażābī lasyadīd. (QS. Ibrahim: 7)',
        translation: '“Dan ingatlah ketika Tuhanmu memaklumkan: Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah nikmat kepadamu.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Bapak-bapak, Ibu-ibu warga (............) yang kami hormati. Malam ini kita berkumpul dalam rangka tasyakuran dan doa bersama memohon keselamatan, kerukunan, serta perlindungan dari segala marabahaya bagi keluarga dan lingkungan kita. Semoga Allah melimpahkan berkah, rezeki halal, dan ketenteraman bagi seluruh warga.”',
        translation: 'Isi titik-titik dengan nama kampung / RT / keluarga shohibul bait.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَجَمِيعِ الْأَوْلِيَاءِ وَالصَّالِحِينَ، وَخُصُوصًا بِنِيَّةِ السَّلَامَةِ وَالْبَرَكَةِ لِأَهْلِ (............)، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa jamī‘il-auliyā’i waṣ-ṣāliḥīn, wa khuṣūṣan biniyyatis-salāmati wal-barakati li’ahli (............), lahumul-Fātiḥah.',
        translation: 'Khusus memohon keselamatan & keberkahan bagi seluruh warga/keluarga (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Tolak Bala & Keselamatan Lingkungan',
          arabic: 'اللَّهُمَّ ادْفَعْ عَنَّا الْبَلَاءَ وَالْوَبَاءَ وَالْغَلَاءَ وَالْفَحْشَاءَ وَالْمُنْكَرَ وَالشَّدَائِدَ وَالْمِحَنَ، مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ، مِنْ بَلَدِنَا إِنْدُونِيسِيَا خَاصَّةً وَمِنْ بُلْدَانِ الْمُسْلِمِينَ عَامَّةً',
          latin: 'Allāhummadfa‘ ‘annal-balā’a wal-wabā’a wal-ghalā’a wal-faḥsyā’a wal-munkara wasy-syadā’ida wal-miḥan, mā ẓahara minhā wa mā baṭan, min baladinā Indūnīsiyā khāṣṣatan wa min buldānil-muslimīna ‘āmmah.',
          translation: 'Ya Allah, hindarkanlah dari kami bencana, wabah, kesulitan hidup, kekejian, kemungkaran, dan segala ujian, baik yang tampak maupun tersembunyi.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 8. MEGENGAN / RUWAHAN / TARHIB RAMADHAN
  {
    id: 'bab03-megengan-ruwahan-ramadhan',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Megengan / Ruwahan — Menyambut Ramadhan',
    titleAr: 'تَرْحِيبُ رَمَضَانَ وَالرُّوْحَةُ',
    summary: 'Naskah utuh tradisi megengan/ruwahan/munggahan jelang bulan suci Ramadhan lengkap dalil QS. Al-Baqarah: 183, kirim doa leluhur, dan doa Ramadhan.',
    tags: ['mc', 'syukuran', 'ramadhan', 'megengan', 'ruwahan', 'munggahan'],
    sourceNote: 'Tradisi Megengan / Ruwahan / Munggahan warga NU menjelang bulan suci Ramadhan.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Al-Baqarah: 183)',
        arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
        latin: 'Yā ayyuhallażīna āmanū kutiba ‘alaikumuṣ-ṣiyāmu kamā kutiba ‘alallażīna min qablikum la‘allakum tattaqūn. (QS. Al-Baqarah: 183)',
        translation: '“Wahai orang-orang yang beriman, diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Bapak-bapak, Ibu-ibu warga (............) yang kami hormati. Malam ini kita berkumpul dalam rangka megengan / ruwahan menyambut datangnya bulan suci Ramadhan. Selain mempererat silaturahmi dan saling memaafkan lahir batin, kita juga mengirim doa bagi para orang tua serta leluhur kita yang telah mendahului, memohon agar kita dipertemukan dengan Ramadhan dalam keadaan sehat dan iman yang kuat.”',
        translation: 'Isi titik-titik dengan nama kampung / RT / keluarga shohibul bait.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Kirim Doa Leluhur',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ وَجَمِيعِ الْأَوْلِيَاءِ وَالصَّالِحِينَ، ثُمَّ إِلَى أَرْوَاحِ آبَائِنَا وَأُمَّهَاتِنَا وَأَجْدَادِنَا وَجَمِيعِ أَهْلِ الْقُبُورِ مِنْ أَهْلِ (............)، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ wa jamī‘il-auliyā’i waṣ-ṣāliḥīn, tsumma ilā arwāḥi ābā’inā wa ummahātinā wa ajdādinā wa jamī‘i ahlil-qubūri min ahli (............), lahumul-Fātiḥah.',
        translation: 'Khusus mengirim doa untuk para orang tua, leluhur, & ahli kubur warga (............). Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Menyambut Bulan Suci Ramadhan',
          arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبَ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ. اللَّهُمَّ سَلِّمْنَا لِرَمَضَانَ، وَسَلِّمْ رَمَضَانَ لَنَا، وَتَسَلَّمْهُ مِنَّا مُتَقَبَّلًا. اللَّهُمَّ أَعِنَّا عَلَى الصِّيَامِ وَالْقِيَامِ وَقِرَاءَةِ الْقُرْآنِ',
          latin: 'Allāhumma bārik lanā fī Rajaba wa Sya‘bāna wa ballighnā Ramaḍān. Allāhumma sallimnā li-Ramaḍān, wa sallim Ramaḍāna lanā, wa tasallamhu minnā mutaqabbalā. Allāhumma a‘innā ‘alaṣ-ṣiyāmi wal-qiyāmi wa qirā’atil-qur’ān.',
          translation: 'Ya Allah, berkahilah kami di bulan Rajab dan Sya‘ban, serta sampaikanlah kami kepada bulan Ramadhan. Selamatkan kami untuk Ramadhan, selamatkan Ramadhan bagi kami, dan terimalah ibadah kami di dalamnya. Tolonglah kami dalam berpuasa, qiyamullail, dan membaca Al-Qur’an.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 9. TIRAKATAN / TASYAKURAN 17 AGUSTUS (KEMERDEKAAN RI)
  {
    id: 'bab03-tirakatan-17-agustus',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Malam Tirakatan & Tasyakuran 17 Agustus (HUT RI)',
    titleAr: 'دُعَاءُ ذِكْرَى اسْتِقْلَالِ الْجُمْهُورِيَّةِ الْإِنْدُونِيسِيَّةِ',
    summary: 'Naskah utuh malam tirakatan 17 Agustus / HUT RI lengkap dalil QS. Al-Hujurat: 13, kirim doa para pahlawan, dan doa untuk negeri.',
    tags: ['mc', 'syukuran', '17agustus', 'tirakatan', 'kemerdekaan', 'hutri'],
    sourceNote: 'Tradisi Malam Tirakatan / Tasyakuran Kemerdekaan RI di kampung-kampung NU.',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (QS. Al-Hujurat: 13)',
        arabic: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ',
        latin: 'Yā ayyuhan-nāsu innā khalaqnākum min żakariw wa unṡā wa ja‘alnākum syu‘ūbaw wa qabā’ila lita‘ārafū, inna akramakum ‘indallāhi atqākum. (QS. Al-Hujurat: 13)',
        translation: '“Wahai manusia, sungguh Kami menciptakan kamu dari laki-laki dan perempuan serta menjadikanmu berbangsa-bangsa dan bersuku-suku agar saling mengenal. Sesungguhnya yang paling mulia di sisi Allah ialah yang paling bertakwa.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Bapak-bapak, Ibu-ibu, tokoh masyarakat, dan pemuda warga (............) yang kami muliakan. Malam ini kita berkumpul dalam malam tirakatan dan tasyakuran kemerdekaan Republik Indonesia ke-(............). Mari kita mensyukuri nikmat kemerdekaan dengan mengirim doa kepada para pahlawan, pejuang, dan pendiri bangsa, sekaligus memohon agar Indonesia senantiasa aman, rukun, makmur, dan diberkahi Allah SWT.”',
        translation: 'Isi titik-titik dengan nama kampung / RT dan usia HUT RI.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah untuk Para Pahlawan',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ، ثُمَّ إِلَى أَرْوَاحِ الشُّهَدَاءِ وَالْعُلَمَاءِ وَالْمُجَاهِدِينَ الَّذِينَ جَاهَدُوا لِاسْتِقْلَالِ بَلْدَتِنَا إِنْدُونِيسِيَا، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ, tsumma ilā arwāḥisy-syuhadā’i wal-‘ulamā’i wal-mujāhidīnallażīna jāhadū listiqlāli baldatinā Indūnīsiyā, lahumul-Fātiḥah.',
        translation: 'Khusus untuk ruh para syuhada, ulama, dan pahlawan pejuang kemerdekaan Indonesia. Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Untuk Bangsa & Negara Indonesia',
          arabic: 'اللَّهُمَّ اجْعَلْ بَلْدَتَنَا إِنْدُونِيسِيَا بَلْدَةً طَيِّبَةً وَرَبٌّ غَفُورٌ، آمِنَةً مُطْمَئِنَّةً سَخَاءً رَخَاءً، وَوَحِّدْ كَلِمَتَنَا، وَأَصْلِحْ وُلَاةَ أُمُورِنَا، وَارْحَمْ شُهَدَاءَنَا وَأَبْطَالَ وَطَنِنَا وَاجْعَلْ جَنَّتَكَ مَثْوَاهُمْ',
          latin: 'Allāhummaj‘al baldatanā Indūnīsiyā baldatan ṭayyibatan wa rabbun ghafūr, āminatan muṭma’innatan sakhā’an rakhā’ā, wa waḥḥid kalimatanā, wa aṣliḥ wulāta umūrinā, warḥam syuhadā’anā wa abṭāla waṭaninā waj‘al jannataka maṡwāhum.',
          translation: 'Ya Allah, jadikanlah negeri kami Indonesia negeri yang baik dan penuh ampunan, aman, tenteram, dan sejahtera. Persatukan langkah kami, bimbinglah para pemimpin kami, serta rahmatilah para syuhada dan pahlawan bangsa kami.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },

  // 10. KEDATANGAN HAJI / UMRAH (WALIMATUN NAQI'AH)
  {
    id: 'bab03-kedatangan-haji-umrah',
    babCode: 'BAB-03',
    babTitle: 'Doa & Sambutan Acara',
    titleId: 'Tasyakuran Kedatangan Haji / Umrah (Naqi‘ah)',
    titleAr: 'وَلِيمَةُ النَّقِيعَةِ (الْقُدُومِ مِنَ الْحَجِّ)',
    summary: 'Naskah utuh syukuran kepulangan dari ibadah haji/umrah lengkap dalil Haji Mabrur dan doa penerimaan ibadah (qabilallahu hajjaka).',
    tags: ['mc', 'syukuran', 'haji', 'umrah', 'naqiah', 'pulanghaji'],
    sourceNote: 'Tradisi Walimatun Naqi‘ah (syukuran kepulangan dari perjalanan jauh / ibadah haji & umrah).',
    verificationStatus: 'verified_standard',
    sections: makeStandardSections({
      dalil: {
        variantKey: 'jamaah',
        label: 'Dalil Khusus Acara (Hadits Haji Mabrur)',
        arabic: 'الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا، وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ',
        latin: 'Al-‘umratu ilal-‘umrati kaffāratun limā bainahumā, wal-ḥajjul-mabrūru laisa lahū jazā’un illal-jannah. (HR. Al-Bukhari no. 1773, Kitab Al-‘Umrah, Bab Wujūbil-‘Umrah wa Faḍlihā; HR. Muslim no. 1349, Kitab Al-Ḥajj, Bab Faḍlil-Ḥajj wal-‘Umrah)',
        translation: '“Antara umrah satu ke umrah berikutnya adalah penghapus dosa di antara keduanya, dan haji yang mabrur tidak ada balasan baginya melainkan surga.”',
      },
      pengantar: {
        variantKey: 'jamaah',
        label: 'Kata Pengantar Pemimpin Doa',
        arabic: '',
        latin: '“Hadirin yang dirahmati Allah. Malam ini kita berkumpul di kediaman Bapak/Ibu (............) dalam rangka tasyakuran atas kepulangan beliau dengan selamat dari menunaikan ibadah haji / umrah di Tanah Suci. Mari kita syukuri nikmat ini dan doakan semoga ibadahnya diterima menjadi haji/umrah yang mabrur, membawa keberkahan bagi keluarga, dan semoga kita semua diberi kesempatan menyusul ke Baitullah.”',
        translation: 'Isi titik-titik dengan nama shohibul bait yang baru pulang haji/umrah.',
      },
      tawassul: {
        variantKey: 'jamaah',
        label: 'Tawassul & Hadiah Al-Fatihah',
        arabic: 'إِلَى حَضْرَةِ النَّبِيِّ ﷺ، وَخُصُوصًا بِنِيَّةِ الْقَبُولِ وَالْبَرَكَةِ لِـ (............) وَأَهْلِهِ، وَأَنْ يَرْزُقَنَا اللَّهُ زِيَارَةَ الْحَرَمَيْنِ، لَهُمُ الْفَاتِحَةُ',
        latin: 'Ilā ḥaḍratin-nabiyyi ﷺ, wa khuṣūṣan biniyyatil-qabūli wal-barakati li (............) wa ahlih, wa an yarzuqanallāhu ziyāratal-ḥaramain, lahumul-Fātiḥah.',
        translation: 'Khusus memohon diterimanya ibadah haji/umrah Bapak/Ibu (............) dan semoga kita semua dapat berziarah ke Tanah Suci. Al-Fatihah.',
      },
      doaInti: [
        {
          variantKey: 'jamaah',
          label: 'Doa Untuk Yang Baru Pulang Haji / Umrah',
          arabic: 'قَبِلَ اللَّهُ حَجَّكَ وَعُمْرَتَكَ، وَغَفَرَ ذَنْبَكَ، وَأَخْلَفَ نَفَقَتَكَ. اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَسَعْيًا مَشْكُورًا وَذَنْبًا مَغْفُورًا، وَتِجَارَةً لَنْ تَبُورَ',
          latin: 'Qabilallāhu ḥajjaka wa ‘umrataka, wa ghafara żanbaka, wa akhlafa nafaqataka. Allāhummaj‘alhu ḥajjan mabrūrā, wa sa‘yan masykūrā, wa żanban maghfūrā, wa tijāratan lan tabūr.',
          translation: 'Semoga Allah menerima haji dan umrahmu, mengampuni dosamu, dan mengganti biaya perjalananmu. Ya Allah, jadikanlah haji yang mabrur, usaha yang disyukuri, dosa yang diampuni, dan perniagaan yang tak merugi.',
        },
        DOA_SELAMAT_SECTION,
      ],
    }),
  },
];
