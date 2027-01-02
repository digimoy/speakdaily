window.SPEAK_DATA = {
  days: [
    {
      id: 'day1',
      label: 'Hari 1',
      type: 'Verb',
      title: '13 Verb Rutinitas Harian',
      mascotTip: 'Mulai dari rutinitas harian: I usually ___, I want to ___, dan I\'m ___ because ___.',
      formulas: [
        { title: 'Pola Rutinitas', rule: 'I usually + Verb 1', example: 'I usually wake up early and take a shower.' },
        { title: 'Pola Keinginan', rule: 'I want to + Verb 1', example: 'I want to rest after work.' },
        { title: 'Pola Alasan', rule: 'I\'m + Adjective + because + kalimat', example: 'I\'m tired because I worked all day.' }
      ],
      vocab: [
        { word: 'wake up', speak: 'wake up', meaning: 'bangun tidur', ipa: '/weɪk ʌp/', tip: 'Huruf k tipis nyambung ke up: weik-ap.', usage: 'Dipakai saat mata terbuka dari tidur.', ex: 'I usually wake up at 6 a.m.' },
        { word: 'brush (my teeth)', speak: 'brush my teeth', meaning: 'sikat gigi', ipa: '/brʌʃ maɪ tiːθ/', tip: 'b ringan; th di akhir teeth lidah dijepit tipis lalu tiup angin, bukan tit.', usage: 'Wajib sebut objeknya (my teeth / my hair).', ex: 'I brush my teeth every morning.' },
        { word: 'take (a shower)', speak: 'take a shower', meaning: 'mandi (harian)', ipa: '/teɪk ə ˈʃaʊər/', tip: 'Di Amerika mandi harian selalu take a shower, bukan take a bath.', usage: 'Pasangan wajib: a shower.', ex: 'I want to take a shower right now.' },
        { word: 'get (dressed)', speak: 'get dressed', meaning: 'berpakaian', ipa: '/ɡet drest/', tip: 'g & d ringan; akhiran -ed di dressed bunyi t tipis (drest).', usage: 'Pasangan wajib: dressed.', ex: 'I get dressed before leaving home.' },
        { word: 'leave (home / for work)', speak: 'leave for work', meaning: 'berangkat dari rumah / ke kantor', ipa: '/liːv fɔːr wɜːrk/', tip: 'v bergetar di bibir bawah; f di for jelas bukan p.', usage: 'leave home = keluar rumah; leave for work = berangkat ke kantor.', ex: 'I usually leave for work at 8.' },
        { word: 'go (to work / home)', speak: 'go home', meaning: 'pergi ke kantor / pulang', ipa: '/ɡoʊ hoʊm/', tip: 'go & home meluncur ke u (/oʊ/), bukan go/hom datar.', usage: 'go to work (pakai to), tapi go home (TANPA to!).', ex: 'I want to go home early.' },
        { word: 'get (home)', speak: 'get home', meaning: 'sampai rumah', ipa: '/ɡet hoʊm/', tip: 'g ringan, home meluncur /hoʊm/.', usage: 'Langsung get home tanpa to.', ex: 'I usually get home at 6 p.m.' },
        { word: 'wash (___)', speak: 'wash my clothes', meaning: 'mencuci (baju / piring / muka)', ipa: '/wɑːʃ/', tip: 'Akhiran sh lembut (wosy), bukan wos.', usage: 'wash my face, wash the dishes, wash my clothes.', ex: 'I wash my clothes on weekends.' },
        { word: 'watch (___)', speak: 'watch a movie', meaning: 'menonton (film / TV)', ipa: '/wɑːtʃ/', tip: 'Akhiran ch tegas (/tʃ/).', usage: 'watch a movie, watch TV, watch YouTube.', ex: 'I want to watch a movie tonight.' },
        { word: 'clean (___)', speak: 'clean my room', meaning: 'membersihkan (kamar / rumah)', ipa: '/kliːn/', tip: 'Vokal i panjang (kliin).', usage: 'clean my room, clean the kitchen.', ex: 'I usually clean my room on Sunday.' },
        { word: 'check (___)', speak: 'check my phone', meaning: 'mengecek (HP / email)', ipa: '/tʃek/', tip: 'Akhiran -k tipis.', usage: 'check my phone, check my messages.', ex: 'I always check my phone in the morning.' },
        { word: 'pick up (___)', speak: 'pick up some food', meaning: 'mengambil / beli cepat / jemput', ipa: '/pɪk ʌp/', tip: 'k nyambung ke up (pik-ap).', usage: 'pick up food, pick up my friend.', ex: 'I want to pick up some food nearby.' },
        { word: 'rest', speak: 'rest', meaning: 'istirahat', ipa: '/rest/', tip: 'Akhiran -st terdengar tipis, jangan hilang jadi res.', usage: 'Langsung rest (atau get some rest), bukan take a rest.', ex: 'I want to take a shower and rest.' }
      ],
      shadowing: [
        { en: 'I usually wake up early and brush my teeth.', ipa: '/aɪ ˈjuːʒuəli weɪk ʌp ˈɜːrli ænd brʌʃ maɪ tiːθ/', tip: 'Jepit lidah tipis di akhir teeth (/θ/).' },
        { en: 'I take a shower and get dressed before I leave for work.', ipa: '/aɪ teɪk ə ˈʃaʊər ænd ɡet drest bɪˈfɔːr aɪ liːv fɔːr wɜːrk/', tip: 'dressed berakhir bunyi t tipis; v di leave bergetar.' },
        { en: 'When I get home, I want to wash my clothes and rest.', ipa: '/wen aɪ ɡet hoʊm aɪ wɑːnt tə wɑːʃ maɪ kloʊðz ænd rest/', tip: 'home meluncur /hoʊm/; rest jelas -st.' }
      ],
      exercises: [
        { id: 'Aku biasanya bangun pagi dan sikat gigi.', ans: 'I usually wake up early and brush my teeth.', keywords: ['usually', 'wake up', 'brush', 'teeth'] },
        { id: 'Aku mau mandi dan istirahat.', ans: 'I want to take a shower and rest.', keywords: ['want to', 'take a shower', 'rest'] },
        { id: 'Aku biasanya cek HP-ku di rumah.', ans: 'I usually check my phone at home.', keywords: ['usually', 'check', 'phone', 'at home'] }
      ]
    },
    {
      id: 'day3',
      label: 'Hari 3',
      type: 'Adjective',
      title: '14 Kata Sifat Sehari-hari',
      mascotTip: 'Kata sifat WAJIB ditemani lem am / is / are! Jangan lupa: my room IS messy, I\'M upset.',
      formulas: [
        { title: 'Kotak 2 (Kata Sifat)', rule: 'Subject + am / is / are + Adjective', example: 'My room is messy. / I\'m still upset.' },
        { title: 'Jangan Gabung Because + So', rule: 'Pilih salah satu: because ATAU so', example: 'Because it\'s crowded, it\'s noisy.' }
      ],
      vocab: [
        { word: 'messy', speak: 'messy', meaning: 'berantakan', ipa: '/ˈmesi/', tip: 'e pendek rileks (mesi).', usage: 'My room is messy, my desk is messy.', ex: 'My bedroom is a bit messy.' },
        { word: 'crowded', speak: 'crowded', meaning: 'ramai / penuh sesak', ipa: '/ˈkraʊdɪd/', tip: 'd ringan (jangan d berat medhok).', usage: 'Dipakai untuk tempat (the shop, the street).', ex: 'That shop is always crowded.' },
        { word: 'noisy', speak: 'noisy', meaning: 'berisik', ipa: '/ˈnɔɪzi/', tip: 's di tengah bunyi z (noizi).', usage: 'It\'s noisy outside.', ex: 'It\'s too noisy outside right now.' },
        { word: 'quiet', speak: 'quiet', meaning: 'sepi / tenang', ipa: '/ˈkwaɪət/', tip: 'Dua suku kata: kwai-ət (bukan kwait).', usage: 'It\'s quiet at home.', ex: 'It\'s already quiet at home.' },
        { word: 'sticky', speak: 'sticky', meaning: 'lengket', ipa: '/ˈstɪki/', tip: 'i pendek rileks, bukan stiiki.', usage: 'I feel sticky, my hands are sticky.', ex: 'I feel sticky after jogging.' },
        { word: 'greasy', speak: 'greasy', meaning: 'berminyak', ipa: '/ˈɡriːsi/', tip: 'g ringan; ejaan pakai s (greasy), bukan z.', usage: 'Untuk makanan gorengan, kulit, atau tangan.', ex: 'The food is really greasy.' },
        { word: 'salty', speak: 'salty', meaning: 'asin', ipa: '/ˈsɔːlti/', tip: 'a bulat seperti o (solti).', usage: 'The salad is too salty.', ex: 'This soup is too salty.' },
        { word: 'sore', speak: 'sore', meaning: 'pegal / nyeri otot', ipa: '/sɔːr/', tip: 'r Amerika menggulung halus.', usage: 'My legs are sore, I\'m still sore.', ex: 'My hand is sore after cooking.' },
        { word: 'broken', speak: 'broken', meaning: 'rusak / patah', ipa: '/ˈbroʊkən/', tip: 'b ringan; o meluncur /oʊ/ (brouken).', usage: 'My phone is broken.', ex: 'My phone is almost broken.' },
        { word: 'comfortable', speak: 'comfortable', meaning: 'nyaman', ipa: '/ˈkʌmftərbəl/', tip: 'Orang Amerika baca 3 suku kata: kamf-ter-bel (bukan kom-for-te-bel).', usage: 'I feel comfortable at home.', ex: 'I feel really comfortable here.' },
        { word: 'upset', speak: 'upset', meaning: 'kesal / sedih kecewa', ipa: '/ʌpˈset/', tip: 'Tekanan di suku kata kedua: ap-SET.', usage: 'I\'m upset because...', ex: 'I\'m still upset because my pan is broken.' },
        { word: 'awkward', speak: 'awkward', meaning: 'canggung', ipa: '/ˈɔːkwərd/', tip: 'aw bunyi o panjang (ok-werd); d akhir ringan.', usage: 'I feel a bit awkward.', ex: 'It\'s a bit awkward right now.' },
        { word: 'wet', speak: 'wet', meaning: 'basah', ipa: '/wet/', tip: 'e pendek, t akhir tipis.', usage: 'My shoes are wet, it\'s wet outside.', ex: 'It\'s already wet outside.' },
        { word: 'expensive', speak: 'expensive', meaning: 'mahal', ipa: '/ɪkˈspensɪv/', tip: 'Akhiran -ve bergetar (/v/), bukan ekspensif/ekspensip.', usage: 'The food is too expensive.', ex: 'Food nearby is too expensive.' }
      ],
      shadowing: [
        { en: 'My room is messy, but I still feel comfortable at home.', ipa: '/maɪ ruːm ɪz ˈmesi bʌt aɪ stɪl fiːl ˈkʌmftərbəl æt hoʊm/', tip: 'comfortable = kamf-ter-bel; home meluncur /hoʊm/.' },
        { en: 'The food is too expensive and really greasy.', ipa: '/ðə fuːd ɪz tuː ɪkˈspensɪv ænd ˈrɪli ˈɡriːsi/', tip: 'th di the bergetar; v di expensive bergetar.' },
        { en: 'I\'m still upset because my phone is broken.', ipa: '/aɪm stɪl ʌpˈset bɪˈkɔːz maɪ foʊn ɪz ˈbroʊkən/', tip: 'b ringan di broken; phone meluncur /foʊn/.' }
      ],
      exercises: [
        { id: 'Kamarku berantakan, tapi aku nyaman di rumah.', ans: 'My room is messy, but I am comfortable at home.', keywords: ['room is messy', 'comfortable', 'at home'] },
        { id: 'Makanannya terlalu asin dan mahal.', ans: 'The food is too salty and expensive.', keywords: ['food is', 'too salty', 'expensive'] },
        { id: 'Aku masih kesal karena HP-ku rusak.', ans: 'I\'m still upset because my phone is broken.', keywords: ['upset', 'because', 'phone is broken'] }
      ]
    },
    {
      id: 'day4',
      label: 'Hari 4',
      type: 'Adverb',
      title: '14 Adverb & Waktu/Tempat',
      mascotTip: 'Urutan akhir kalimat: TEMPAT dulu baru WAKTU (at home right now, outside earlier).',
      formulas: [
        { title: 'Penguat + Kata Sifat', rule: 'Subject + am/is/are + (really / a bit / too) + Adjective', example: 'The food is really greasy and too expensive.' },
        { title: 'Tempat + Waktu', rule: '... + Tempat + Waktu', example: 'I\'m at home right now. / It\'s quiet at home tonight.' }
      ],
      vocab: [
        { word: 'right now', speak: 'right now', meaning: 'sekarang juga', ipa: '/raɪt naʊ/', tip: 't di right ditahan tipis, langsung sambung now.', usage: 'Taruh di akhir kalimat.', ex: 'I\'m at home right now.' },
        { word: 'later (today / tonight)', speak: 'later tonight', meaning: 'nanti (hari ini / malam ini)', ipa: '/ˈleɪɾər təˈnaɪt/', tip: 't di later lunak mirip d tipis; later selalu di depan tonight.', usage: 'later tonight (bukan tonight later).', ex: 'I want to rest later tonight.' },
        { word: 'earlier (today)', speak: 'earlier today', meaning: 'tadi (hari ini)', ipa: '/ˈɜːrliər təˈdeɪ/', tip: 'r Amerika menggulung halus.', usage: 'Untuk kejadian yang baru lewat hari ini.', ex: 'It was crowded earlier today.' },
        { word: 'sometimes', speak: 'sometimes', meaning: 'kadang-kadang', ipa: '/ˈsʌmtaɪmz/', tip: 'Akhiran -s bunyi z (samtaimz), jangan hilang.', usage: 'Awal kalimat atau sebelum kata kerja.', ex: 'Sometimes I forget to charge my phone.' },
        { word: 'always', speak: 'always', meaning: 'selalu', ipa: '/ˈɔːlweɪz/', tip: 'a bulat (ol-weiz), akhiran z jelas.', usage: 'Sebelum verb atau setelah am/is/are.', ex: 'It\'s always crowded outside.' },
        { word: 'already', speak: 'already', meaning: 'sudah', ipa: '/ɔːlˈredi/', tip: 'd ringan (bukan d berat medhok).', usage: 'Setelah am/is/are atau sebelum verb.', ex: 'It\'s already quiet at home.' },
        { word: 'still', speak: 'still', meaning: 'masih', ipa: '/stɪl/', tip: 'i pendek rileks, jangan dipanjangkan stiil.', usage: 'Setelah am/is/are.', ex: 'I\'m still sore right now.' },
        { word: 'really (___)', speak: 'really greasy', meaning: 'banget / benar-benar', ipa: '/ˈrɪli/', tip: 'r halus tanpa getar.', usage: 'Wajib diikuti adjective atau verb.', ex: 'This food is really greasy.' },
        { word: 'a bit (___)', speak: 'a bit messy', meaning: 'agak / sedikit', ipa: '/ə bɪt/', tip: 'b ringan; jangan lupa kata a di depan bit.', usage: 'Wajib diikuti adjective.', ex: 'My room is a bit messy.' },
        { word: 'outside', speak: 'outside', meaning: 'di luar', ipa: '/ˌaʊtˈsaɪd/', tip: 'd di akhir ringan tapi tetap ada.', usage: 'Langsung outside (tanpa in/at).', ex: 'It\'s really noisy outside.' },
        { word: 'nearby', speak: 'nearby', meaning: 'di dekat sini', ipa: '/ˌnɪrˈbaɪ/', tip: 'b ringan, r halus.', usage: 'Taruh di akhir kalimat tanpa at/in.', ex: 'I want to grab coffee nearby.' },
        { word: 'at (home / work)', speak: 'at home', meaning: 'di (rumah / kantor)', ipa: '/æt hoʊm/', tip: 'home meluncur /hoʊm/ (houm).', usage: 'Selalu pakai at home / at work.', ex: 'I\'m still at work right now.' },
        { word: 'too (___)', speak: 'too expensive', meaning: 'terlalu (___)', ipa: '/tuː/', tip: 't keluar angin tipis; untuk mengeluh/berlebihan.', usage: 'too salty, too crowded, too expensive.', ex: 'The food is too expensive.' },
        { word: 'almost (___)', speak: 'almost broken', meaning: 'hampir (___)', ipa: '/ˈɔːlmoʊst/', tip: 'o meluncur /oʊ/, akhiran -st tipis.', usage: 'almost home, almost broken, almost ready.', ex: 'My phone is almost broken.' }
      ],
      shadowing: [
        { en: 'I\'m at home right now, and my bedroom is still a bit messy.', ipa: '/aɪm æt hoʊm raɪt naʊ ænd maɪ ˈbedruːm ɪz stɪl ə bɪt ˈmesi/', tip: 'b ringan di bedroom & bit; home = houm.' },
        { en: 'Because it\'s always crowded and too noisy outside, I feel really comfortable at home.', ipa: '/bɪˈkɔːz ɪts ˈɔːlweɪz ˈkraʊdɪd ænd tuː ˈnɔɪzi ˌaʊtˈsaɪd/', tip: 'always berakhir z; outside berakhir d ringan.' },
        { en: 'It\'s already quiet at home, so I want to watch a movie later.', ipa: '/ɪts ɔːlˈredi ˈkwaɪət æt hoʊm soʊ aɪ wɑːnt tə wɑːtʃ ə ˈmuːvi ˈleɪɾər/', tip: 'later = lei-der ringan.' }
      ],
      exercises: [
        { id: 'Aku di rumah sekarang, dan kamarku masih agak berantakan.', ans: 'I\'m at home right now, and my bedroom is still a bit messy.', keywords: ['at home', 'right now', 'is still', 'a bit messy'] },
        { id: 'Di luar selalu ramai dan terlalu berisik.', ans: 'It\'s always crowded and too noisy outside.', keywords: ['it\'s', 'always crowded', 'too noisy', 'outside'] },
        { id: 'Di rumah sudah sepi, jadi aku mau nonton film nanti.', ans: 'It\'s already quiet at home, so I want to watch a movie later.', keywords: ['it\'s already quiet', 'at home', 'watch a movie', 'later'] }
      ]
    },
    {
      id: 'day5',
      label: 'Hari 5',
      type: 'Ungkapan',
      title: '14 Ungkapan Sehari-hari',
      mascotTip: 'Mulai kalimat dengan I think + kalimat lengkap (tetap wajib ada it\'s / is!).',
      formulas: [
        { title: 'Pendapat Natural', rule: 'I think + kalimat lengkap (Subject + is/are/verb)', example: 'To be honest, I think it\'s too expensive.' },
        { title: 'Kondisi Tempat', rule: 'It\'s + (Adverb) + Adjective + tempat', example: 'It\'s already quiet at home, so take your time.' }
      ],
      vocab: [
        { word: 'to be honest', speak: 'to be honest', meaning: 'jujur aja', ipa: '/tə bi ˈɑːnɪst/', tip: 'h di honest TIDAK dibaca (onist).', usage: 'Awal kalimat sebelum pendapat jujur.', ex: 'To be honest, I\'m still a bit upset.' },
        { word: 'never mind', speak: 'never mind', meaning: 'nggak jadi deh / lupakan', ipa: '/ˈnevər maɪnd/', tip: 'v bergetar di never; d ringan di akhir mind.', usage: 'Saat batal minta sesuatu.', ex: 'Never mind, it\'s not a big deal.' },
        { word: 'no worries', speak: 'no worries', meaning: 'santai aja / nggak masalah', ipa: '/noʊ ˈwɜːriz/', tip: 'no meluncur /noʊ/; akhiran z (woriz).', usage: 'Balasan saat orang minta maaf/makasih.', ex: 'No worries, take your time.' },
        { word: 'it\'s not a big deal', speak: 'it\'s not a big deal', meaning: 'bukan masalah besar', ipa: '/ɪts nɑːt ə bɪɡ diːl/', tip: 'b & d ringan; not a nyambung jadi na-də.', usage: 'Untuk hal yang sepele.', ex: 'My room is messy, but it\'s not a big deal.' },
        { word: 'take your time', speak: 'take your time', meaning: 'nggak usah buru-buru', ipa: '/teɪk jʊr taɪm/', tip: 't di take & time keluar angin tipis.', usage: 'Ke orang lain yang sedang bersiap.', ex: 'I\'m still at home, so take your time.' },
        { word: 'by the way', speak: 'by the way', meaning: 'ngomong-ngomong', ipa: '/baɪ ðə weɪ/', tip: 'th di the bergetar (bukan de keras).', usage: 'Awal kalimat untuk ganti topik.', ex: 'By the way, it\'s really crowded outside.' },
        { word: 'that makes sense', speak: 'that makes sense', meaning: 'masuk akal / pantesan', ipa: '/ðæt meɪks sens/', tip: 'th di that bergetar; -s jelas.', usage: 'Respon saat kamu paham alasannya.', ex: 'Your phone is broken? That makes sense.' },
        { word: 'I don\'t mind (___)', speak: 'I don\'t mind', meaning: 'aku nggak keberatan', ipa: '/aɪ doʊnt maɪnd/', tip: 'd ringan, don\'t meluncur /doʊnt/.', usage: 'Berdiri sendiri atau + V-ing.', ex: 'It\'s a bit noisy, but I don\'t mind.' },
        { word: 'sounds good', speak: 'sounds good', meaning: 'oke, sip', ipa: '/saʊndz ɡʊd/', tip: 's bunyi z; g & d di good ringan.', usage: 'Menyetujui rencana/ajakan.', ex: 'Watch a movie tonight? Sounds good!' },
        { word: 'I\'m on my way', speak: 'I\'m on my way', meaning: 'aku lagi di jalan', ipa: '/aɪm ɑːn maɪ weɪ/', tip: 'way meluncur /weɪ/.', usage: 'Bisa tambah home / to work.', ex: 'I\'m on my way home right now.' },
        { word: 'hang on (a second)', speak: 'hang on a second', meaning: 'tunggu sebentar', ipa: '/hæŋ ɑːn ə ˈsekənd/', tip: 'hang nyambung halus ke on (haeng-on), tanpa g keras.', usage: 'Minta orang nunggu sebentar.', ex: 'Hang on a second, I want to check my phone.' },
        { word: 'it depends (on ___)', speak: 'it depends', meaning: 'tergantung', ipa: '/ɪt dɪˈpendz/', tip: 'd ringan, akhiran -s wajib bunyi z!', usage: 'It depends. / It depends on the food.', ex: 'I want to go out later, but it depends.' },
        { word: 'just in case', speak: 'just in case', meaning: 'buat jaga-jaga', ipa: '/dʒʌst ɪn keɪs/', tip: 'case meluncur /keɪs/, bukan kes datar.', usage: 'Taruh di akhir kalimat.', ex: 'I want to bring an umbrella just in case.' },
        { word: 'I have no idea', speak: 'I have no idea', meaning: 'aku sama sekali nggak tahu', ipa: '/aɪ hæv noʊ aɪˈdiːə/', tip: 'v di have bergetar; d di idea ringan.', usage: 'Berdiri sendiri atau + why/where/what.', ex: 'I have no idea why my phone is broken.' }
      ],
      shadowing: [
        { en: 'By the way, I\'m on my way home right now, but it\'s always crowded outside.', ipa: '/baɪ ðə weɪ aɪm ɑːn maɪ weɪ hoʊm raɪt naʊ/', tip: 'th di the bergetar; home = houm.' },
        { en: 'To be honest, I\'m a bit upset because my phone is almost broken, and I have no idea why.', ipa: '/tə bi ˈɑːnɪst aɪm ə bɪt ʌpˈset bɪˈkɔːz maɪ foʊn ɪz ˈɔːlmoʊst ˈbroʊkən/', tip: 'honest tanpa h; have pakai v bergetar.' },
        { en: 'It\'s already quiet at home, so take your time—I don\'t mind.', ipa: '/ɪts ɔːlˈredi ˈkwaɪət æt hoʊm soʊ teɪk jʊr taɪm aɪ doʊnt maɪnd/', tip: 'don\'t meluncur /doʊnt/, mind berakhir d ringan.' }
      ],
      exercises: [
        { id: 'Jujur aja, menurutku makanannya terlalu mahal.', ans: 'To be honest, I think the food is too expensive.', keywords: ['to be honest', 'i think', 'food is', 'too expensive'] },
        { id: 'Tunggu sebentar, aku mau cek HP-ku buat jaga-jaga.', ans: 'Hang on a second, I want to check my phone just in case.', keywords: ['hang on', 'check my phone', 'just in case'] },
        { id: 'Di rumah sudah sepi, jadi santai aja—aku nggak keberatan.', ans: 'It\'s already quiet at home, so take your time, I don\'t mind.', keywords: ['it\'s already quiet', 'at home', 'take your time', 'don\'t mind'] }
      ]
    },
    {
      id: 'day6',
      label: 'Hari 6',
      type: 'Verb 2',
      title: '14 Verb Sehari-hari (Siklus 2)',
      mascotTip: 'Cek 2 Kotak sebelum kirim: wajib pasang I\'m sebelum -ing, dan is / It\'s sebelum kata sifat!',
      formulas: [
        { title: 'Kotak 1 — Kebutuhan & Penolakan', rule: 'I need to + Verb 1 / I don\'t want to + Verb 1', example: 'I need to charge my phone right now.' },
        { title: 'Kotak 2 — Lagi Dikerjain Sekarang', rule: 'I\'m + Verb-ing + (objek) + right now', example: 'I\'m looking for my keys. / I\'m waiting for my friend.' }
      ],
      vocab: [
        { word: 'put on (___)', speak: 'put on my jacket', meaning: 'memakai (jaket / sepatu)', ipa: '/pʊt ɑːn/', tip: 'Nyambung lunak jadi pud-on.', usage: 'Proses memasang ke badan (put on my jacket).', ex: 'I want to put on my jacket just in case.' },
        { word: 'take off (___)', speak: 'take off my shoes', meaning: 'melepas (sepatu / jaket)', ipa: '/teɪk ɔːf/', tip: 'f di off tipis, bukan op.', usage: 'take off my shoes, take off my jacket.', ex: 'I usually take off my shoes at home.' },
        { word: 'turn on / off (___)', speak: 'turn off the light', meaning: 'menyalakan / mematikan', ipa: '/tɜːrn ɔːf/', tip: 'r halus Amerika; f tipis.', usage: 'Lampu/AC/HP (jangan pakai open/close!).', ex: 'I need to turn off the light.' },
        { word: 'charge (my phone)', speak: 'charge my phone', meaning: 'mengecas (HP / laptop)', ipa: '/tʃɑːrdʒ maɪ foʊn/', tip: 'f di phone jelas bukan pon; o meluncur /oʊ/.', usage: 'Selalu sebut perangkatnya.', ex: 'I need to charge my phone right now.' },
        { word: 'bring (___)', speak: 'bring an umbrella', meaning: 'membawa (ikut bersamamu)', ipa: '/brɪŋ/', tip: 'b ringan; ng halus tanpa g keras.', usage: 'bring my bag, bring lunch, bring an umbrella.', ex: 'I usually bring lunch to work.' },
        { word: 'grab (___)', speak: 'grab some coffee', meaning: 'ambil / beli cepat', ipa: '/ɡræb/', tip: 'g & b ringan; vokal a-e agak lebar.', usage: 'grab coffee, grab lunch, grab my keys.', ex: 'I want to grab some coffee nearby.' },
        { word: 'order (___)', speak: 'order food', meaning: 'memesan (makanan / barang)', ipa: '/ˈɔːrdər/', tip: 'd ringan, r halus. Jangan tertukar massage (pijat)!', usage: 'Langsung order food (tanpa a / for).', ex: 'I don\'t want to order food nearby.' },
        { word: 'wait (for ___)', speak: 'wait for my friend', meaning: 'menunggu (___)', ipa: '/weɪt fɔːr/', tip: 'wait meluncur /weɪt/; f di for jelas.', usage: 'WAJIB pakai for kalau ada objek!', ex: 'I\'m waiting for my friend right now.' },
        { word: 'look for (___)', speak: 'look for my keys', meaning: 'mencari (___)', ipa: '/lʊk fɔːr/', tip: 'k tipis, f jelas. Beda dari find (menemukan).', usage: 'WAJIB pakai for: look for my keys.', ex: 'Hang on, I\'m looking for my keys.' },
        { word: 'find (___)', speak: 'find my keys', meaning: 'menemukan (___)', ipa: '/faɪnd/', tip: 'f jelas, d di akhir ringan tapi jangan hilang.', usage: 'Langsung objek: find my phone.', ex: 'I need to find a quiet place.' },
        { word: 'forget (___ / to ___)', speak: 'forget to charge', meaning: 'lupa (___ / untuk ___)', ipa: '/fərˈɡet/', tip: 'f jelas bukan p, g ringan.', usage: 'forget my wallet / forget to charge it.', ex: 'Sometimes I forget to charge my phone.' },
        { word: 'remember (___ / to ___)', speak: 'remember to bring', meaning: 'ingat (___ / untuk ___)', ipa: '/rɪˈmembər/', tip: 'b ringan, r halus.', usage: 'remember to turn off the light.', ex: 'I need to remember to buy milk later.' },
        { word: 'spend (money on ___)', speak: 'spend too much money on food', meaning: 'menghabiskan (waktu / uang)', ipa: '/spend/', tip: 'd di akhir ringan tapi jelas.', usage: 'WAJIB pakai on: spend money on food (bukan for).', ex: 'I don\'t want to spend too much money on food.' },
        { word: 'fix (___)', speak: 'fix my phone', meaning: 'memperbaiki (___)', ipa: '/fɪks/', tip: 'f jelas; akhiran -ks tuntas (fiks).', usage: 'fix my phone, fix the chair.', ex: 'I need to fix my phone later tonight.' }
      ],
      shadowing: [
        { en: 'Hang on a second, I\'m looking for my keys and I need to turn off the light.', ipa: '/hæŋ ɑːn ə ˈsekənd aɪm ˈlʊkɪŋ fɔːr maɪ kiːz ænd aɪ niːd tə tɜːrn ɔːf ðə laɪt/', tip: 'hang-on halus tanpa g keras; off pakai f tipis.' },
        { en: 'I want to put on my jacket and bring an umbrella just in case, because it\'s already wet outside.', ipa: '/aɪ wɑːnt tə pʊɾɑːn maɪ ˈdʒækɪt ænd brɪŋ ən ʌmˈbrelə dʒʌst ɪn keɪs/', tip: 'put on = pud-on; b ringan di bring.' },
        { en: 'By the way, I\'m waiting for my friend right now, and I need to charge my phone.', ipa: '/baɪ ðə weɪ aɪm ˈweɪɾɪŋ fɔːr maɪ frend raɪt naʊ/', tip: 'waiting for = wei-ding for; phone = foun.' },
        { en: 'To be honest, I don\'t want to order food nearby because the food is too expensive and really greasy.', ipa: '/tə bi ˈɑːnɪst aɪ doʊnt wɑːnt tu ˈɔːrdər fuːd ˌnɪrˈbaɪ/', tip: 'honest tanpa h; expensive berakhir v bergetar.' },
        { en: 'I don\'t want to spend too much money on food, so I usually bring lunch to work.', ipa: '/aɪ doʊnt wɑːnt tə spend tuː mʌtʃ ˈmʌni ɑːn fuːd/', tip: 'spend berakhir d ringan; usually = yu-zhu-əli.' },
        { en: 'I need to fix my phone later tonight because it\'s almost broken, and sometimes I forget to charge it.', ipa: '/aɪ niːd tə fɪks maɪ foʊn ˈleɪɾər təˈnaɪt bɪˈkɔːz ɪts ˈɔːlmoʊst ˈbroʊkən/', tip: 'fix tuntas -ks; later = lei-der.' },
        { en: 'It\'s already quiet at home, so I want to take off my shoes, take a shower, and rest.', ipa: '/ɪts ɔːlˈredi ˈkwaɪət æt hoʊm soʊ aɪ wɑːnt tə teɪk ɔːf maɪ ʃuːz/', tip: 'home = houm; rest tuntas -st.' }
      ],
      exercises: [
        { id: 'Tunggu sebentar, aku lagi nyari kunciku dan aku perlu matiin lampu.', ans: 'Hang on a second, I\'m looking for my keys and I need to turn off the light.', keywords: ['hang on', 'i\'m looking for', 'turn off', 'light'] },
        { id: 'Ngomong-ngomong, aku lagi nunggu temanku sekarang, dan aku perlu ngecas HP-ku.', ans: 'By the way, I\'m waiting for my friend right now, and I need to charge my phone.', keywords: ['by the way', 'i\'m waiting for', 'charge my phone'] },
        { id: 'Jujur aja, aku nggak mau pesan makanan di dekat sini karena makanannya terlalu mahal dan berminyak banget.', ans: 'To be honest, I don\'t want to order food nearby because the food is too expensive and really greasy.', keywords: ['to be honest', 'order food', 'food is', 'expensive', 'greasy'] },
        { id: 'Aku nggak mau keluarin terlalu banyak uang buat makanan, jadi aku biasanya bawa bekal ke kantor.', ans: 'I don\'t want to spend too much money on food, so I usually bring lunch to work.', keywords: ['spend', 'money on food', 'usually', 'bring lunch'] },
        { id: 'Aku perlu benerin HP-ku nanti malam karena udah hampir rusak.', ans: 'I need to fix my phone later tonight because it\'s almost broken.', keywords: ['fix my phone', 'later tonight', 'it\'s almost broken'] },
        { id: 'Di rumah sudah sepi, jadi aku mau lepas sepatu, mandi, dan istirahat.', ans: 'It\'s already quiet at home, so I want to take off my shoes, take a shower, and rest.', keywords: ['it\'s already quiet', 'at home', 'take off', 'take a shower', 'rest'] }
      ]
    }
  ],

  extraCollections: [
    {
      id: 'col-smalltalk',
      emoji: '💬',
      title: 'Basa-basi',
      level: 'B1',
      words: [
        { word: 'How\'s it going?', speak: 'How is it going?', meaning: 'Apa kabar? (santai)', ipa: '/haʊz ɪt ˈɡoʊɪŋ/', tip: 'Nyambung cepat: hau-zit gou-ing.', usage: 'Sapaan paling sering dipakai orang Amerika.', ex: 'Hey! How\'s it going?' },
        { word: 'Not bad', speak: 'Not bad', meaning: 'Lumayan / baik-baik aja', ipa: '/nɑːt bæd/', tip: 'b & d ringan.', usage: 'Jawaban santai untuk How\'s it going.', ex: 'Not bad, just a bit tired.' },
        { word: 'Same here', speak: 'Same here', meaning: 'Aku juga sama', ipa: '/seɪm hɪr/', tip: 'same meluncur /seɪm/.', usage: 'Saat kamu setuju / merasakan hal yang sama.', ex: 'I\'m so tired today. — Same here!' },
        { word: 'Long time no see', speak: 'Long time no see', meaning: 'Lama nggak ketemu', ipa: '/lɔːŋ taɪm noʊ siː/', tip: 'no meluncur /noʊ/.', usage: 'Saat ketemu teman lama.', ex: 'Hey! Long time no see!' }
      ]
    },
    {
      id: 'col-hobby',
      emoji: '🎵',
      title: 'Hobi',
      level: 'B1',
      words: [
        { word: 'work out', speak: 'work out', meaning: 'olahraga / nge-gym', ipa: '/wɜːrk aʊt/', tip: 'k nyambung ke out: wer-kaut.', usage: 'I usually work out after work.', ex: 'I try to work out three times a week.' },
        { word: 'hang out', speak: 'hang out', meaning: 'nongkrong / main bareng', ipa: '/hæŋ aʊt/', tip: 'hang nyambung ke out tanpa g keras.', usage: 'hang out with my friends.', ex: 'I want to hang out with my friends tonight.' },
        { word: 'binge-watch', speak: 'binge watch', meaning: 'maraton nonton serial', ipa: '/bɪndʒ wɑːtʃ/', tip: 'b ringan.', usage: 'binge-watch a show.', ex: 'I love to binge-watch movies on weekends.' },
        { word: 'chill at home', speak: 'chill at home', meaning: 'santai-santai di rumah', ipa: '/tʃɪl æt hoʊm/', tip: 'home meluncur /hoʊm/.', usage: 'Gaya santai anak muda Amerika.', ex: 'I just want to chill at home tonight.' }
      ]
    }
  ],

  videos: [
    ...(window.RIZA_VIDEO ? [window.RIZA_VIDEO] : []),
    ...(window.USER_VIDEOS || []),
    ...(window.USER_VIDEOS_2 || []),
    ...(window.USER_VIDEOS_3 || []),
    {
      id: 'v1',
      ytId: 'EIDV4lVoIzI',
      title: 'Zootopia — Nick and Judy Meet Mr. Big (I Am a Cop, He\'s a Mime)',
      category: 'Movies & Cartoons',
      level: 'Menengah',
      duration: '0:52',
      clipStart: 0,
      clipEnd: 52,
      speakTag: true,
      transcript: [
        { t: 0, en: 'I trusted you, Nicky. I welcomed you into my home.', id: 'Aku mempercayaimu, Nicky. Aku menyambutmu di rumahku.' },
        { t: 6, en: 'We broke bread together. Grandmama made you a cannoli.', id: 'Kita makan bersama. Nenek membuatkanmu cannoli.' },
        { t: 12, en: 'And how did you repay my generosity? With a skunk-butt rug.', id: 'Dan bagaimana kamu membalas kebaikanku? Dengan karpet pantat sigung.' },
        { t: 18, en: 'I told you never to show your face here again, but here you are.', id: 'Sudah kubilang jangan pernah tunjukkan mukamu lagi di sini, tapi kamu malah datang.' },
        { t: 25, en: 'What are you? A performer? What\'s with the costume?', id: 'Kamu ini apa? Penghibur? Ada apa dengan kostum itu?' },
        { t: 31, en: 'Mime! She is a mime! You can\'t speak if you\'re a mime.', id: 'Pantomim! Dia pantomim! Kamu nggak boleh bicara kalau kamu pantomim.' },
        { t: 37, en: 'No, I am a cop. And I\'m on the Emmitt Otterton case.', id: 'Tidak, aku polisi. Dan aku menangani kasus Emmitt Otterton.' },
        { t: 43, en: 'I\'m going to find out what you did to that otter if it\'s the last thing I do!', id: 'Aku akan mencari tahu apa yang kamu lakukan pada berang-berang itu bagaimanapun caranya!' }
      ]
    },
    {
      id: 'v2',
      ytId: 'hL1-340ODCM',
      title: 'Zootopia — Flash the Sloth DMV Scene',
      category: 'Movies & Cartoons',
      level: 'Menengah',
      duration: '0:46',
      clipStart: 0,
      clipEnd: 46,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Flash is the fastest guy in there. If you need something done, he\'s on it.', id: 'Flash itu orang tercepat di sana. Kalau kamu butuh sesuatu beres, dia langsung kerjain.' },
        { t: 6, en: 'I hope so. We are really fighting the clock and every minute counts.', id: 'Semoga ya. Kita beneran dikejar waktu dan setiap menit berharga.' },
        { t: 12, en: 'Wait. They\'re all sloths? You said this was going to be quick!', id: 'Tunggu. Mereka semua kungkang? Katamu ini bakal cepat!' },
        { t: 20, en: 'What? Are you saying that because he\'s a sloth, he can\'t be fast?', id: 'Apa? Kamu bilang karena dia kungkang, dia nggak bisa cepat?' },
        { t: 26, en: 'I thought in Zootopia, anyone could be anything.', id: 'Kukira di Zootopia, siapa pun bisa jadi apa pun.' },
        { t: 32, en: 'Flash, Flash, hundred-yard dash! Buddy, it\'s nice to see you.', id: 'Flash, Flash, pelari cepat! Sobat, senang ketemu kamu.' },
        { t: 39, en: 'Nice to... see you... too.', id: 'Senang... ketemu kamu... juga.' }
      ]
    },
    {
      id: 'v3',
      ytId: 'xYUw8ESMXoc',
      title: 'Coco — Mama Coco Remembers (Official Pixar Clip)',
      category: 'Most viral',
      level: 'Dasar–Menengah',
      duration: '0:45',
      clipStart: 0,
      clipEnd: 45,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Mama Coco, please, don\'t forget him.', id: 'Mama Coco, tolong, jangan lupakan dia.' },
        { t: 8, en: 'Remember me, though I have to say goodbye.', id: 'Ingatlah aku, meski aku harus mengucapkan selamat tinggal.' },
        { t: 16, en: 'Remember me, don\'t let it make you cry.', id: 'Ingatlah aku, jangan biarkan itu membuatmu menangis.' },
        { t: 24, en: 'For even if I\'m far away, I hold you in my heart.', id: 'Karena meski aku jauh, aku selalu menyimpannya di hatiku.' },
        { t: 33, en: 'I sing a secret song to you each night we are apart.', id: 'Aku menyanyikan lagu rahasia untukmu setiap malam kita terpisah.' }
      ]
    },
    {
      id: 'v4',
      ytId: '79DijItQXMM',
      title: 'Moana — You\'re Welcome (Dwayne Johnson Official)',
      category: 'Most viral',
      level: 'Menengah',
      duration: '0:48',
      clipStart: 0,
      clipEnd: 48,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Okay, okay, I see what\'s happening here.', id: 'Oke, oke, aku paham apa yang terjadi di sini.' },
        { t: 7, en: 'You\'re face to face with greatness, and it\'s strange.', id: 'Kamu berhadapan langsung dengan kehebatan, dan itu terasa aneh.' },
        { t: 14, en: 'You don\'t even know how you feel. It\'s adorable!', id: 'Kamu bahkan nggak tahu perasaanmu sendiri. Menggemaskan!' },
        { t: 21, en: 'Well, it\'s nice to see that humans never change.', id: 'Yah, senang melihat bahwa manusia tidak pernah berubah.' },
        { t: 28, en: 'Open your eyes, let\'s begin. Yes, it\'s really me, it\'s Maui: breathe it in!', id: 'Buka matamu, ayo mulai. Ya, ini beneran aku, Maui: rasakan!' },
        { t: 36, en: 'What can I say except "You\'re welcome" for the tides, the sun, the sky?', id: 'Apa lagi yang bisa kukatakan selain "Sama-sama" untuk pasang surut, matahari, dan langit?' }
      ]
    },
    {
      id: 'v5',
      ytId: '93lrosBEW-Q',
      title: 'Moana — Tamatoa\'s Shiny Cave (Official Video)',
      category: 'Most viral',
      level: 'Menengah',
      duration: '0:45',
      clipStart: 0,
      clipEnd: 45,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Well, Tamatoa hasn\'t always been this glam.', id: 'Yah, Tamatoa nggak selalu semewah ini.' },
        { t: 8, en: 'I was a drab little crab once.', id: 'Aku dulu cuma kepiting kecil yang kusam.' },
        { t: 15, en: 'Now I know I can be happy as a clam, because I\'m beautiful, baby!', id: 'Sekarang aku tahu aku bisa bahagia, karena aku menawan!' },
        { t: 24, en: 'Did your granny say listen to your heart? Be who you are on the inside?', id: 'Apakah nenekmu bilang dengarkan hatimu? Jadilah dirimu sendiri di dalam?' },
        { t: 34, en: 'I need three words to tear her argument apart: your granny lied!', id: 'Aku cuma butuh tiga kata buat mematahkan argumennya: nenekmu bohong!' }
      ]
    },
    {
      id: 'v6',
      ytId: 's3Co3y--8gY',
      title: 'Inside Out — Family Dinner Scene (How Was School?)',
      category: 'Movies & Cartoons',
      level: 'Dasar–Menengah',
      duration: '0:46',
      clipStart: 0,
      clipEnd: 46,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Let\'s probe, but keep it subtle so she doesn\'t notice.', id: 'Ayo kita selidiki, tapi pelan-pelan biar dia nggak sadar.' },
        { t: 7, en: 'So, how was the first day of school?', id: 'Jadi, gimana hari pertama sekolahmu?' },
        { t: 13, en: 'She\'s probing us! You pretend to be Joy.', id: 'Dia lagi nyelidikin kita! Kamu pura-pura jadi Joy.' },
        { t: 20, en: 'It was fine, I guess. I don\'t know.', id: 'Biasa aja sih, kurasa. Aku nggak tahu.' },
        { t: 27, en: 'Oh, very smooth. That was just like Joy.', id: 'Oh, mulus banget. Persis banget kayak Joy.' },
        { t: 34, en: 'Something is definitely going on. She\'s never acted like this before.', id: 'Pasti ada sesuatu yang terjadi. Dia nggak pernah bersikap seperti ini sebelumnya.' },
        { t: 40, en: 'Riley, is everything okay?', id: 'Riley, semuanya baik-baik aja?' }
      ]
    },
    {
      id: 'v7',
      ytId: 'lsEPqUmHDTo',
      title: 'Ratatouille — Anton Ego Tastes Ratatouille',
      category: 'Movies & Cartoons',
      level: 'Menengah',
      duration: '0:42',
      clipStart: 0,
      clipEnd: 42,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Tonight, I want to be surprised.', id: 'Malam ini, aku ingin dibuat terkejut.' },
        { t: 10, en: 'The food reminds him of home right away.', id: 'Makanannya langsung mengingatkannya pada rumah.' },
        { t: 22, en: 'In that moment, everything becomes quiet and comfortable.', id: 'Di momen itu, semuanya menjadi tenang dan nyaman.' },
        { t: 32, en: 'Sometimes a simple homemade meal means more than anything expensive.', id: 'Kadang masakan rumahan sederhana lebih berarti daripada makanan mahal.' }
      ]
    },
    {
      id: 'v8',
      ytId: 'KcK_RuuEwkg',
      title: 'Toy Story — Woody Meets Buzz Lightyear',
      category: 'Movies & Cartoons',
      level: 'Dasar–Menengah',
      duration: '0:48',
      clipStart: 0,
      clipEnd: 48,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Hello! I think the word you\'re searching for is Space Ranger.', id: 'Halo! Kurasa kata yang kamu cari adalah Space Ranger.' },
        { t: 10, en: 'The word I\'m searching for, I can\'t say because there are preschool toys present.', id: 'Kata yang kucari nggak bisa kuucapkan karena ada mainan anak kecil di sini.' },
        { t: 20, en: 'Gettin\' kind of tense, aren\'t ya?', id: 'Mulai agak tegang ya?' },
        { t: 28, en: 'Whoa, you have a laser! How come you don\'t have a laser, Woody?', id: 'Wah, kamu punya laser! Kok kamu nggak punya laser, Woody?' },
        { t: 38, en: 'It\'s not a laser! It\'s a little lightbulb that blinks!', id: 'Itu bukan laser! Itu cuma lampu kecil yang kedap-kedip!' }
      ]
    },
    {
      id: 'v9',
      ytId: 'dGLObch14e4',
      title: 'Friends — Joey Doesn\'t Share Food! (Classic Sitcom)',
      category: 'Most viral',
      level: 'Dasar–Menengah',
      duration: '0:45',
      clipStart: 0,
      clipEnd: 45,
      speakTag: true,
      transcript: [
        { t: 0, en: 'So, how was your date last night?', id: 'Jadi, gimana kencanmu semalam?' },
        { t: 8, en: 'She was really nice, until she reached over and took some fries off my plate!', id: 'Dia baik banget, sampai dia ngambil kentang goreng dari piringku!' },
        { t: 18, en: 'Wait, you got upset over a few fries? It\'s not a big deal!', id: 'Tunggu, kamu kesal cuma gara-gara beberapa kentang goreng? Bukan masalah besar!' },
        { t: 28, en: 'I\'m not even sorry! Joey doesn\'t share food!', id: 'Aku bahkan nggak menyesal! Joey nggak pernah berbagi makanan!' },
        { t: 36, en: 'If you want fries, just order your own food!', id: 'Kalau kamu mau kentang goreng, pesan aja makananmu sendiri!' }
      ]
    },
    {
      id: 'v10',
      ytId: 'I_tRSrPru94',
      title: 'BBC Learning English — Easy Everyday Conversations (Ep. 1)',
      category: 'Learn English',
      level: 'Dasar–Menengah',
      duration: '0:50',
      clipStart: 0,
      clipEnd: 50,
      speakTag: true,
      transcript: [
        { t: 0, en: 'Hi! Nice to meet you. How\'s your day going?', id: 'Hai! Senang kenalan denganmu. Gimana harimu?' },
        { t: 10, en: 'Pretty good, thanks! By the way, where are you from?', id: 'Cukup baik, makasih! Ngomong-ngomong, kamu berasal dari mana?' },
        { t: 22, en: 'I live nearby. I usually walk to work in the morning.', id: 'Aku tinggal di dekat sini. Aku biasanya jalan kaki ke kantor pagi-pagi.' },
        { t: 34, en: 'That sounds great! Do you want to grab a coffee later?', id: 'Kedengarannya seru! Kamu mau beli kopi bareng nanti?' },
        { t: 43, en: 'Sounds good! Let\'s go after work.', id: 'Sip, oke! Ayo kita pergi habis kerja.' }
      ]
    },
    {
      id: 'v11',
      ytId: 'eIho2S0ZahI',
      title: 'TED — How to Speak So That People Want to Listen',
      category: 'Learn English',
      level: 'Menengah',
      duration: '0:48',
      clipStart: 12,
      clipEnd: 60,
      speakTag: true,
      transcript: [
        { t: 12, en: 'The human voice: It\'s the instrument we all play.', id: 'Suara manusia: ini adalah instrumen yang kita semua mainkan.' },
        { t: 16, en: 'It\'s the most powerful sound in the world, probably.', id: 'Ini mungkin suara paling kuat di dunia.' },
        { t: 19, en: 'It\'s the only one that can start a war or say "I love you."', id: 'Ini satu-satunya yang bisa memulai perang atau mengucapkan "Aku cinta kamu."' },
        { t: 23, en: 'And yet many people have the experience that when they speak, people don\'t listen to them.', id: 'Namun banyak orang mengalami saat mereka bicara, orang-orang tidak mendengarkan.' },
        { t: 29, en: 'And why is that? How can we speak powerfully to make change in the world?', id: 'Kenapa begitu? Bagaimana kita bisa bicara dengan kuat untuk membuat perubahan?' },
        { t: 34, en: 'What I\'d like to suggest, there are a number of habits that we need to move away from.', id: 'Yang ingin aku sarankan, ada beberapa kebiasaan yang perlu kita tinggalkan.' },
        { t: 40, en: 'I\'ve assembled for your pleasure here seven deadly sins of speaking.', id: 'Aku sudah merangkum tujuh kesalahan fatal saat berbicara.' },
        { t: 45, en: 'First, gossip: speaking ill of somebody who\'s not present.', id: 'Pertama, gosip: menjelekkan orang yang tidak ada di tempat.' },
        { t: 51, en: 'Not a nice habit, and we know perfectly well the person gossiping five minutes later will be gossiping about us.', id: 'Bukan kebiasaan baik, dan kita tahu persis orang yang bergosip lima menit kemudian bakal menggosipkan kita.' }
      ]
    },
    {
      id: 'v12',
      ytId: 'arj7oStGLkU',
      title: 'TED — Inside the Mind of a Master Procrastinator',
      category: 'TED & Ideas',
      level: 'Menengah',
      duration: '0:58',
      clipStart: 12,
      clipEnd: 70,
      speakTag: true,
      transcript: [
        { t: 12, en: 'So in college, I was a government major, which means I had to write a lot of papers.', id: 'Jadi waktu kuliah, aku jurusan pemerintahan, artinya aku harus nulis banyak makalah.' },
        { t: 19, en: 'Now, when a normal student writes a paper, they might spread the work out a little like this.', id: 'Nah, kalau mahasiswa normal nulis makalah, mereka membagi kerjanya sedikit demi sedikit seperti ini.' },
        { t: 27, en: 'So, you know, you get started maybe a little slowly, but you get enough done in the first week.', id: 'Jadi, kamu tahu, mulai agak pelan, tapi cukup banyak yang selesai di minggu pertama.' },
        { t: 35, en: 'Everything stays civil. And I would want to do that like that. That would be the plan.', id: 'Semuanya tetap terkendali. Dan aku sebenarnya mau ngerjain seperti itu juga. Itu rencananya.' },
        { t: 43, en: 'I would have it all ready to go, but then, actually, the paper would come along, and then I would kind of do this.', id: 'Semua udah siap, tapi begitu tugas makalahnya beneran datang, aku malah ngerjainnya kayak gini.' },
        { t: 52, en: 'And that would happen every single paper.', id: 'Dan itu terjadi di setiap makalah.' },
        { t: 57, en: 'But then came my 90-page senior thesis, a paper you\'re supposed to spend a year on.', id: 'Tapi lalu datang skripsi 90 halamanku, makalah yang seharusnya dikerjakan setahun.' },
        { t: 64, en: 'And I knew for a paper like that, my normal workflow was not an option. It was way too big a project.', id: 'Dan aku tahu buat makalah seperti itu, cara kerjaku yang biasa bukan pilihan. Proyeknya terlalu besar.' }
      ]
    },
    {
      id: 'v13',
      ytId: 'Ks-_Mh1QhMc',
      title: 'TED — Your Body Language May Shape Who You Are',
      category: 'TED & Ideas',
      level: 'Menengah',
      duration: '0:52',
      clipStart: 4,
      clipEnd: 56,
      speakTag: true,
      transcript: [
        { t: 4, en: 'So I want to start by offering you a free, no-tech life hack.', id: 'Jadi aku mau mulai dengan nawarin kamu trik hidup gratis tanpa teknologi.' },
        { t: 10, en: 'And all it requires of you is this: that you change your posture for two minutes.', id: 'Dan yang dibutuhkan cuma ini: kamu ubah postur tubuhmu selama dua menit.' },
        { t: 16, en: 'But before I give it away, I want to ask you to right now do a little audit of your body and what you\'re doing with your body.', id: 'Tapi sebelum aku kasih tahu, aku mau minta kamu cek posisi tubuhmu sekarang juga.' },
        { t: 25, en: 'So how many of you are sort of making yourselves smaller? Maybe you\'re hunching, crossing your legs, maybe wrapping your ankles.', id: 'Berapa banyak dari kalian yang mengecilkan tubuh? Mungkin membungkuk, menyilangkan kaki, atau melilit pergelangan kaki.' },
        { t: 35, en: 'Sometimes we hold onto our arms like this. Sometimes we spread out. I see you.', id: 'Kadang kita memeluk lengan seperti ini. Kadang kita membuka lebar. Aku lihat kamu.' },
        { t: 42, en: 'So I want you to pay attention to what you\'re doing right now.', id: 'Jadi aku mau kamu perhatikan apa yang lagi kamu lakukan sekarang.' },
        { t: 47, en: 'We\'re going to come back to that in a few minutes, and I\'m hoping that if you learn to tweak this a little bit, it could significantly change the way your life unfolds.', id: 'Kita akan balik ke situ beberapa menit lagi, dan kuharap kalau kamu ubah sedikit aja, itu bisa mengubah jalan hidupmu.' }
      ]
    },
    {
      id: 'v14',
      ytId: 'iCvmsMzlF7o',
      title: 'TED — The Power of Vulnerability (Event Planner)',
      category: 'Vlogs & Bloggers',
      level: 'Menengah',
      duration: '0:36',
      clipStart: 13,
      clipEnd: 49,
      speakTag: true,
      transcript: [
        { t: 13, en: 'So, I\'ll start with this: a couple years ago, an event planner called me because I was going to do a speaking event.', id: 'Jadi, aku mulai dengan ini: beberapa tahun lalu, penyelenggara acara meneleponku karena aku mau mengisi acara bicara.' },
        { t: 21, en: 'And she called, and she said, "I\'m really struggling with how to write about you on the little flyer."', id: 'Dan dia menelepon, bilang, "Aku kesulitan banget gimana nulis tentangmu di brosur kecilnya."' },
        { t: 29, en: 'And I thought, "Well, what\'s the struggle?"', id: 'Dan aku mikir, "Lho, apa susahnya?"' },
        { t: 34, en: 'And she said, "Well, I saw you speak, and I\'m going to call you a researcher, I think, but I\'m afraid if I call you a researcher, no one will come, because they\'ll think you\'re boring and irrelevant."', id: 'Dan dia bilang, "Aku lihat kamu bicara, kupikir aku sebut kamu peneliti, tapi aku takut nggak ada yang datang karena mereka kira kamu membosankan dan nggak relevan."' }
      ]
    }
  ],

  quickDict: {
    // Words from Video 1 (Julian Treasure)
    voice: { meaning: 'suara (manusia)', ipa: '/vɔɪs/', desc: 'Bunyi v bergetar di bibir bawah (bukan fois/pois).', ex: 'The human voice is powerful.', exId: 'Suara manusia itu kuat.' },
    instrument: { meaning: 'instrumen / alat musik', ipa: '/ˈɪnstrəmənt/', desc: 'Tekanan di awal: IN-stru-ment; -t akhir tipis.', ex: 'It\'s the instrument we all play.', exId: 'Ini instrumen yang kita semua mainkan.' },
    powerful: { meaning: 'sangat kuat / berpengaruh', ipa: '/ˈpaʊərfəl/', desc: 'r Amerika halus menggulung.', ex: 'It\'s the most powerful sound in the world.', exId: 'Ini suara paling kuat di dunia.' },
    sound: { meaning: 'bunyi / suara', ipa: '/saʊnd/', desc: 'Akhiran -d ringan tapi jangan hilang (saund, bukan saun).', ex: 'That sounds good to me.', exId: 'Kedengarannya bagus buatku.' },
    probably: { meaning: 'mungkin / kemungkinan besar', ipa: '/ˈprɑːbəbli/', desc: 'b ringan, bukan b berat medhok.', ex: 'It\'s probably crowded right now.', exId: 'Mungkin lagi ramai sekarang.' },
    experience: { meaning: 'pengalaman', ipa: '/ɪkˈspɪriəns/', desc: 'Akhiran -s jelas (ik-spi-ri-ens).', ex: 'Many people have this experience.', exId: 'Banyak orang punya pengalaman ini.' },
    speak: { meaning: 'berbicara', ipa: '/spiːk/', desc: 'Vokal i panjang (spiik), akhiran -k tipis.', ex: 'How can we speak clearly?', exId: 'Bagaimana kita bisa bicara dengan jelas?' },
    listen: { meaning: 'mendengarkan', ipa: '/ˈlɪsən/', desc: 'Huruf t TIDAK dibaca (lisen). Wajib pakai to jika ada objek.', ex: 'People don\'t listen to them.', exId: 'Orang-orang tidak mendengarkan mereka.' },
    change: { meaning: 'perubahan / mengubah', ipa: '/tʃeɪndʒ/', desc: 'e meluncur /eɪ/ (cheinj), bukan chenj datar.', ex: 'We can make change in the world.', exId: 'Kita bisa membuat perubahan di dunia.' },
    suggest: { meaning: 'menyarankan', ipa: '/səɡˈdʒest/', desc: 'g tipis, akhiran -st jelas.', ex: 'I\'d like to suggest a few habits.', exId: 'Aku mau menyarankan beberapa kebiasaan.' },
    habits: { meaning: 'kebiasaan-kebiasaan', ipa: '/ˈhæbɪts/', desc: 'b ringan, akhiran -ts jelas.', ex: 'We have some habits we need to change.', exId: 'Kita punya beberapa kebiasaan yang perlu diubah.' },
    move: { meaning: 'bergerak / pindah / menjauh', ipa: '/muːv/', desc: 'Akhiran v bergetar di bibir bawah (bukan muf/mup).', ex: 'We need to move away from bad habits.', exId: 'Kita perlu menjauh dari kebiasaan buruk.' },
    // Words from Video 2 (Zootopia)
    fastest: { meaning: 'paling cepat', ipa: '/ˈfæstɪst/', desc: 'f jelas bukan p; akhiran -st tipis.', ex: 'Flash is the fastest guy in there.', exId: 'Flash itu orang tercepat di sana.' },
    done: { meaning: 'selesai / beres', ipa: '/dʌn/', desc: 'd ringan (bukan d berat medhok).', ex: 'If you need something done, he\'s on it.', exId: 'Kalau butuh sesuatu beres, dia langsung kerjain.' },
    hope: { meaning: 'berharap', ipa: '/hoʊp/', desc: 'o meluncur /oʊ/ (houp), bukan hop datar.', ex: 'I hope so!', exId: 'Semoga ya!' },
    fighting: { meaning: 'melawan / berjuang', ipa: '/ˈfaɪɾɪŋ/', desc: 'f jelas bukan p; t di tengah lunak mirip d tipis.', ex: 'We are really fighting the clock.', exId: 'Kita beneran dikejar waktu.' },
    clock: { meaning: 'jam (dinding/waktu)', ipa: '/klɑːk/', desc: 'Akhiran -k tipis.', ex: 'Every minute counts when you fight the clock.', exId: 'Setiap menit berharga saat dikejar waktu.' },
    counts: { meaning: 'berharga / dihitung', ipa: '/kaʊnts/', desc: 'Akhiran -ts jelas.', ex: 'Every minute counts.', exId: 'Setiap menit berharga.' },
    sloths: { meaning: 'kungkang (jamak)', ipa: '/slɔːθs/', desc: 'th lidah dijepit tipis lalu sambung s.', ex: 'Wait, they\'re all sloths?', exId: 'Tunggu, mereka semua kungkang?' },
    quick: { meaning: 'cepat', ipa: '/kwɪk/', desc: 'i pendek rileks, -k tipis.', ex: 'You said this was going to be quick!', exId: 'Katamu ini bakal cepat!' },
    thought: { meaning: 'mengira / berpikir (past)', ipa: '/θɔːt/', desc: 'th (/θ/) lidah dijepit tipis tiup angin, bukan tot.', ex: 'I thought anyone could be anything.', exId: 'Kukira siapa pun bisa jadi apa pun.' },
    anyone: { meaning: 'siapa pun', ipa: '/ˈeniwʌn/', desc: 'Dibaca mengalir: e-ni-wan.', ex: 'Anyone can learn English.', exId: 'Siapa pun bisa belajar bahasa Inggris.' },
    buddy: { meaning: 'sobat / teman akrab', ipa: '/ˈbʌdi/', desc: 'b & d ringan ala Amerika.', ex: 'Buddy, it\'s nice to see you.', exId: 'Sobat, senang ketemu kamu.' },
    // Words from Video 3 (Tim Urban)
    college: { meaning: 'kuliah / perguruan tinggi', ipa: '/ˈkɑːlɪdʒ/', desc: 'Akhiran -ge bunyi j lembut (ka-lij).', ex: 'In college, I had to write a lot of papers.', exId: 'Waktu kuliah, aku harus nulis banyak makalah.' },
    major: { meaning: 'jurusan kuliah', ipa: '/ˈmeɪdʒər/', desc: 'a meluncur /eɪ/ (mei-jer).', ex: 'I was a government major.', exId: 'Aku jurusan pemerintahan.' },
    write: { meaning: 'menulis', ipa: '/raɪt/', desc: 'Huruf w TIDAK dibaca (langsung rait).', ex: 'I had to write a lot of papers.', exId: 'Aku harus nulis banyak makalah.' },
    papers: { meaning: 'makalah / kertas', ipa: '/ˈpeɪpərz/', desc: 'a meluncur /eɪ/, akhiran z.', ex: 'Normal students write papers early.', exId: 'Mahasiswa normal nulis makalah lebih awal.' },
    spread: { meaning: 'membagi / menyebarkan', ipa: '/spred/', desc: 'd di akhir ringan tapi jelas.', ex: 'They spread the work out slowly.', exId: 'Mereka membagi kerjanya pelan-pelan.' },
    started: { meaning: 'mulai / dimulai', ipa: '/ˈstɑːrɾɪd/', desc: 't di tengah lunak mirip d tipis (star-did).', ex: 'You get started a little slowly.', exId: 'Kamu mulai agak pelan.' },
    slowly: { meaning: 'pelan-pelan', ipa: '/ˈsloʊli/', desc: 'o meluncur /oʊ/ (slou-li).', ex: 'Try speaking a little slowly.', exId: 'Coba bicara agak pelan.' },
    enough: { meaning: 'cukup', ipa: '/ɪˈnʌf/', desc: 'gh di akhir dibaca f! (inaf, bukan inoug).', ex: 'You get enough done in the first week.', exId: 'Cukup banyak yang selesai di minggu pertama.' },
    civil: { meaning: 'terkendali / sopan', ipa: '/ˈsɪvəl/', desc: 'v bergetar di bibir bawah (si-vel).', ex: 'Everything stays civil.', exId: 'Semuanya tetap terkendali.' },
    // Words from Video 4, 5, 6
    offering: { meaning: 'menawarkan', ipa: '/ˈɔːfərɪŋ/', desc: 'f jelas bukan p.', ex: 'I want to start by offering you a tip.', exId: 'Aku mau mulai dengan nawarin kamu tips.' },
    requires: { meaning: 'membutuhkan / mensyaratkan', ipa: '/rɪˈkwaɪərz/', desc: 'r Amerika halus, akhiran z.', ex: 'All it requires is two minutes.', exId: 'Yang dibutuhkan cuma dua menit.' },
    posture: { meaning: 'postur tubuh', ipa: '/ˈpɑːstʃər/', desc: 'tu dibaca ch (pos-cher).', ex: 'Change your posture for two minutes.', exId: 'Ubah postur tubuhmu selama dua menit.' },
    audit: { meaning: 'mengecek / memeriksa', ipa: '/ˈɔːdɪt/', desc: 'd ringan, t akhir tipis.', ex: 'Do a little audit of your body.', exId: 'Cek posisi tubuhmu sebentar.' },
    playing: { meaning: 'sedang bermain', ipa: '/ˈpleɪɪŋ/', desc: 'ay meluncur /eɪ/ (plei-ing).', ex: 'We were playing on top of a bed.', exId: 'Kami lagi main di atas kasur.' },
    older: { meaning: 'lebih tua', ipa: '/ˈoʊldər/', desc: 'o meluncur /oʊ/, d ringan.', ex: 'I\'m two years older than her.', exId: 'Aku dua tahun lebih tua dari dia.' },
    planner: { meaning: 'perencana / penyelenggara', ipa: '/ˈplænər/', desc: 'a agak lebar antara a-e.', ex: 'An event planner called me.', exId: 'Penyelenggara acara meneleponku.' },
    struggling: { meaning: 'kesulitan / kewalahan', ipa: '/ˈstrʌɡlɪŋ/', desc: 'g ringan, r Amerika halus.', ex: 'I\'m really struggling with grammar.', exId: 'Aku beneran kesulitan sama grammar.' },
    // Core Everyday & Chat Words
    awkward: { meaning: 'canggung', ipa: '/ˈɔːkwərd/', desc: 'Situasi yang membuatmu merasa tidak nyaman.', ex: 'Well, this is awkward.', exId: 'Wah, suasananya canggung.' },
    honest: { meaning: 'jujur', ipa: '/ˈɑːnɪst/', desc: 'Huruf h tidak dibaca (onist). Sering dipakai: to be honest.', ex: 'To be honest, I\'m still upset.', exId: 'Jujur aja, aku masih kesal.' },
    comfortable: { meaning: 'nyaman', ipa: '/ˈkʌmftərbəl/', desc: 'Baca 3 suku kata ala Amerika: kamf-ter-bel.', ex: 'I feel comfortable at home.', exId: 'Aku merasa nyaman di rumah.' },
    trying: { meaning: 'berusaha / mencoba', ipa: '/ˈtraɪɪŋ/', desc: 'Bentuk -ing dari try. Sering diikuti to + Verb 1.', ex: 'He was just trying to get me home.', exId: 'Dia hanya berusaha membawaku pulang.' },
    home: { meaning: 'rumah / pulang', ipa: '/hoʊm/', desc: 'Baca meluncur /hoʊm/ (houm). Langsung get home / go home tanpa to.', ex: 'I\'m on my way home.', exId: 'Aku lagi di jalan pulang.' },
    important: { meaning: 'penting', ipa: '/ɪmˈpɔːrtənt/', desc: 'Sering dipakai untuk menekankan prioritas.', ex: 'Nothing is more important than family.', exId: 'Tidak ada yang lebih penting dari keluarga.' },
    crowded: { meaning: 'ramai / penuh', ipa: '/ˈkraʊdɪd/', desc: 'Untuk tempat yang penuh orang. Huruf d ringan.', ex: 'It\'s always crowded outside.', exId: 'Di luar selalu ramai.' },
    noisy: { meaning: 'berisik', ipa: '/ˈnɔɪzi/', desc: 's di tengah berbunyi z (noizi).', ex: 'It\'s too noisy outside.', exId: 'Di luar terlalu berisik.' },
    quiet: { meaning: 'sepi / tenang', ipa: '/ˈkwaɪət/', desc: 'Dua suku kata: kwai-ət.', ex: 'It\'s already quiet at home.', exId: 'Di rumah sudah sepi.' },
    depends: { meaning: 'tergantung', ipa: '/dɪˈpendz/', desc: 'Jangan lupa akhiran -s (/z/): it depends.', ex: 'It depends on the weather.', exId: 'Tergantung cuacanya.' },
    messy: { meaning: 'berantakan', ipa: '/ˈmesi/', desc: 'Untuk kamar, meja, atau penampilan.', ex: 'My room is a bit messy.', exId: 'Kamarku agak berantakan.' },
    usually: { meaning: 'biasanya', ipa: '/ˈjuːʒuəli/', desc: 'Kebiasaan rutin (beda dari always = selalu).', ex: 'I usually wake up early.', exId: 'Aku biasanya bangun pagi.' },
    waiting: { meaning: 'menunggu', ipa: '/ˈweɪɾɪŋ/', desc: 'Wajib pakai I\'m di depan dan for jika ada objek.', ex: 'I\'m waiting for my friend.', exId: 'Aku lagi nunggu temanku.' },
    grab: { meaning: 'ambil / beli cepat', ipa: '/ɡræb/', desc: 'Sangat natural ala native untuk beli kopi/makanan cepat.', ex: 'I want to grab some coffee.', exId: 'Aku mau beli kopi bentar.' },
    charge: { meaning: 'mengecas', ipa: '/tʃɑːrdʒ/', desc: 'Selalu sebut perangkatnya: charge my phone.', ex: 'I need to charge my phone.', exId: 'Aku perlu ngecas HP-ku.' },
    spend: { meaning: 'menghabiskan (uang/waktu)', ipa: '/spend/', desc: 'Akhiran -d ringan tapi jelas. Pakai on untuk benda.', ex: 'I don\'t want to spend too much money on food.', exId: 'Aku nggak mau habis banyak uang buat makan.' },
    broken: { meaning: 'rusak / patah', ipa: '/ˈbroʊkən/', desc: 'b ringan, o meluncur /oʊ/.', ex: 'My phone is almost broken.', exId: 'HP-ku hampir rusak.' },
    upset: { meaning: 'kesal / kecewa', ipa: '/ʌpˈset/', desc: 'Tekanan di suku kata kedua: ap-SET.', ex: 'I\'m a bit upset right now.', exId: 'Aku agak kesal sekarang.' },
    expensive: { meaning: 'mahal', ipa: '/ɪkˈspensɪv/', desc: 'Akhiran v bergetar (bukan ekspensip).', ex: 'The food nearby is too expensive.', exId: 'Makanan di dekat sini terlalu mahal.' },
    greasy: { meaning: 'berminyak', ipa: '/ˈɡriːsi/', desc: 'g ringan, ejaan pakai s (greasy).', ex: 'This food is really greasy.', exId: 'Makanan ini berminyak banget.' },
    salty: { meaning: 'asin', ipa: '/ˈsɔːlti/', desc: 'a bulat seperti o (solti).', ex: 'The soup is too salty.', exId: 'Supnya terlalu asin.' },
    order: { meaning: 'memesan', ipa: '/ˈɔːrdər/', desc: 'd ringan, langsung order food (tanpa a/for).', ex: 'Do you usually order food?', exId: 'Kamu biasanya pesan makanan?' },
    nearby: { meaning: 'di dekat sini', ipa: '/ˌnɪrˈbaɪ/', desc: 'b ringan, taruh di akhir kalimat tanpa at.', ex: 'There is a good cafe nearby.', exId: 'Ada kafe bagus di dekat sini.' },
    fixing: { meaning: 'sedang memperbaiki', ipa: '/ˈfɪksɪŋ/', desc: 'f jelas bukan p; -ks- jelas.', ex: 'I\'m fixing a bike right now.', exId: 'Aku lagi benerin sepeda sekarang.' },
    hungry: { meaning: 'lapar', ipa: '/ˈhʌŋɡri/', desc: 'Wajib pakai am/is/are: I\'m hungry.', ex: 'Are you hungry right now?', exId: 'Kamu lapar sekarang?' },
    fresh: { meaning: 'segar', ipa: '/freʃ/', desc: 'f jelas, akhiran sh lembut.', ex: 'I want something fresh.', exId: 'Aku mau sesuatu yang segar.' },
    cheaper: { meaning: 'lebih murah', ipa: '/ˈtʃiːpər/', desc: 'i panjang (chiper), r halus.', ex: 'Cooking at home is cheaper.', exId: 'Masak di rumah lebih murah.' },
    recommend: { meaning: 'merekomendasikan', ipa: '/ˌrekəˈmend/', desc: 'd akhir ringan tapi tetap ada.', ex: 'I recommend ordering something simple.', exId: 'Aku sarankan pesan sesuatu yang simpel.' },
    glad: { meaning: 'senang / lega', ipa: '/ɡlæd/', desc: 'g & d ringan.', ex: 'I\'m glad you said hello.', exId: 'Aku senang kamu menyapa.' },
    worries: { meaning: 'khawatir (no worries = santai)', ipa: '/ˈwɜːriz/', desc: 'Akhiran -s bunyi z (woriz).', ex: 'No worries, it\'s not a big deal.', exId: 'Santai aja, bukan masalah besar.' },
    // Key words from Life Of Riza - Lessons I Learned From My 20s
    decade: { meaning: 'dekade (10 tahun)', ipa: '/ˈdekeɪd/', desc: 'd ringan; -de akhir tetap terdengar ringan.', ex: 'It\'s a beautiful, messy decade.', exId: 'Ini dekade yang indah sekaligus berantakan.' },
    figure: { meaning: 'mencari tahu / memecahkan (figure out)', ipa: '/ˈfɪɡjər/', desc: 'f jelas bukan p; sering dipakai "figure it out".', ex: 'You can figure things out as you go.', exId: 'Kamu bisa cari jalan keluarnya sambil jalan.' },
    journey: { meaning: 'perjalanan (hidup)', ipa: '/ˈdʒɜːrni/', desc: 'r halus Amerika (jer-ni).', ex: 'It\'s one long journey of becoming.', exId: 'Ini satu perjalanan panjang untuk bertumbuh.' },
    lost: { meaning: 'tersesat / bingung arah', ipa: '/lɔːst/', desc: 'Akhiran -st tipis jangan hilang.', ex: 'At the beginning of my 20s, I was so lost.', exId: 'Di awal usia 20-anku, aku bingung banget.' },
    identity: { meaning: 'jati diri / identitas', ipa: '/aɪˈdentəɾi/', desc: 'd ringan; t di tengah lunak mirip d tipis.', ex: 'I had no real sense of identity.', exId: 'Aku nggak punya jati diri yang jelas.' },
    necessary: { meaning: 'perlu / penting banget', ipa: '/ˈnesəseri/', desc: 'Tekanan di awal: NE-se-se-ri.', ex: 'It was truly necessary for me to get away.', exId: 'Memang perlu banget buatku menjauh sejenak.' },
    realize: { meaning: 'menyadari', ipa: '/ˈriːəlaɪz/', desc: 'Akhiran z jelas (ri-ə-laiz).', ex: 'I realized that I needed a break.', exId: 'Aku sadar aku butuh istirahat.' },
    chasing: { meaning: 'mengejar', ipa: '/ˈtʃeɪsɪŋ/', desc: 'a meluncur /eɪ/ (chei-sing).', ex: 'It\'s easy to move through life chasing what\'s popular.', exId: 'Mudah sekali menjalani hidup cuma mengejar hal populer.' },
    constantly: { meaning: 'terus-menerus', ipa: '/ˈkɑːnstəntli/', desc: 'Akhiran -ly jelas tapi ringan.', ex: 'I held myself back constantly.', exId: 'Aku terus-menerus menahan diriku sendiri.' },
    surrounded: { meaning: 'dikelilingi', ipa: '/səˈraʊndɪd/', desc: 'd ringan ala Amerika.', ex: 'When you\'re constantly surrounded by opinions.', exId: 'Saat kamu terus dikelilingi opini orang.' },
    opinions: { meaning: 'pendapat / opini', ipa: '/əˈpɪnjənz/', desc: 'Akhiran -s bunyi z.', ex: 'No noise, no outside opinions.', exId: 'Tanpa kebisingan, tanpa opini luar.' },
    pivotal: { meaning: 'sangat penting / menentukan', ipa: '/ˈpɪvəɾəl/', desc: 'v bergetar; t lunak mirip d tipis (pi-ve-del).', ex: 'That was one of the most pivotal moments in my life.', exId: 'Itu salah satu momen paling menentukan dalam hidupku.' },
    delayed: { meaning: 'menunda / tertunda', ipa: '/dɪˈleɪd/', desc: 'd ringan; lay meluncur /leɪ/; -d akhir tipis.', ex: 'Projects get delayed and life comes up.', exId: 'Proyek tertunda dan urusan hidup muncul.' },
    confidence: { meaning: 'rasa percaya diri', ipa: '/ˈkɑːnfɪdəns/', desc: 'f jelas bukan p; akhiran -s jelas.', ex: 'Through repetition, you build confidence.', exId: 'Lewat pengulangan, kamu membangun percaya diri.' },
    evidence: { meaning: 'bukti', ipa: '/ˈevɪdəns/', desc: 'v bergetar di bibir bawah (bukan efidens).', ex: 'You build evidence for yourself.', exId: 'Kamu membangun bukti buat dirimu sendiri.' },
    uncomfortable: { meaning: 'tidak nyaman', ipa: '/ʌnˈkʌmftərbəl/', desc: 'Baca: an-kamf-ter-bel (bukan kom-for-te-bel).', ex: 'It was a constant feeling of being uncomfortable.', exId: 'Rasanya terus-menerus tidak nyaman.' },
    intuition: { meaning: 'intuisi / firasat', ipa: '/ˌɪntuˈɪʃən/', desc: 'tion dibaca shən (in-tu-i-syen).', ex: 'Always try to trust that intuition.', exId: 'Selalu berusaha percaya intuisi itu.' },
    intentional: { meaning: 'sengaja / punya niat jelas', ipa: '/ɪnˈtenʃənəl/', desc: 'in-ten-syen-el.', ex: 'It\'s important to be intentional with your time.', exId: 'Penting untuk sadar dan terarah soal waktumu.' },
    priorities: { meaning: 'prioritas-prioritas', ipa: '/praɪˈɔːrəɾiz/', desc: 'Akhiran -s bunyi z.', ex: 'Be intentional with your time and priorities.', exId: 'Atur waktu dan prioritasmu dengan sadar.' },
    sacrifice: { meaning: 'mengorbankan', ipa: '/ˈsækrəfaɪs/', desc: 'f jelas bukan p; akhir -s jelas.', ex: 'We often sacrifice a lot of small moments.', exId: 'Kita sering mengorbankan banyak momen kecil.' },
    ordinary: { meaning: 'biasa / sehari-hari', ipa: '/ˈɔːrdəneri/', desc: 'd ringan, r Amerika halus.', ex: 'All those ordinary days added together.', exId: 'Semua hari biasa itu digabung jadi satu.' },
    balance: { meaning: 'keseimbangan', ipa: '/ˈbæləns/', desc: 'b ringan; akhir -s jelas.', ex: 'You have to keep choosing balance.', exId: 'Kamu harus terus memilih keseimbangan.' },
    eventually: { meaning: 'pada akhirnya', ipa: '/ɪˈventʃuəli/', desc: 'v bergetar; tu dibaca chu.', ex: 'Everything eventually comes together.', exId: 'Semuanya pada akhirnya menyatu dengan pas.' }
  },

  grammarDetectorRules: [
    {
      id: 'g-ing',
      pattern: /\b(am|'m|is|are|was|were)\s+[a-z]+ing\b/i,
      title: 'Kotak 2: Lagi Dilakukan (am/is/are + Verb-ing)',
      rule: 'Subject + am / is / are + Verb-ing',
      note: 'Jangan pernah buang am/is/are sebelum -ing! (Salah: I waiting → Bener: I\'m waiting).',
      example: 'I\'m really struggling right now. / We are fighting the clock.'
    },
    {
      id: 'g-its',
      pattern: /\b(it's|it is)\s+/i,
      title: 'Trik Kondisi & Fakta dengan "It\'s"',
      rule: 'It\'s + (Adverb) + Adjective / Noun',
      note: 'Untuk kondisi tempat, cuaca, atau komentar cepat, selalu mulai dengan It\'s (jangan kosong subjeknya).',
      example: 'It\'s nice to see you. / It\'s the most powerful sound.'
    },
    {
      id: 'g-need-want',
      pattern: /\b(need to|want to|had to|going to|like to)\b/i,
      title: 'Kotak 1: Keinginan & Keharusan (+ to + Verb 1)',
      rule: 'Subject + want to / need to / had to + Verb 1 murni',
      note: 'Setelah "to", kata kerja SELALU Verb 1 murni (tanpa -ing dan tanpa -s).',
      example: 'I want to start early. / I had to write a lot of papers.'
    },
    {
      id: 'g-past',
      pattern: /\b(was|were|had|said|thought|called|didn't)\b/i,
      title: 'Cerita Kejadian Lampau (Past Tense)',
      rule: 'Subject + was/were (sifat) ATAU Verb 2 (aksi lampau)',
      note: 'Kalau kejadiannya sudah lewat (tadi/kemarin/dulu), am/is jadi was, are jadi were, dan aksi pakai Verb 2 (said, thought, had).',
      example: 'I was a government major. / You said this was going to be quick!'
    },
    {
      id: 'g-be-adj',
      pattern: /\b(am|is|are|'m|'s|'re)\s+(really|too|very|a bit|still|already)?\s*(crowded|noisy|quiet|messy|broken|upset|expensive|greasy|salty|awkward|comfortable|hungry|quick|fast|powerful|older)\b/i,
      title: 'Kotak 2: Kata Sifat Wajib Pakai am / is / are',
      rule: 'Subject + am / is / are + (Adverb) + Adjective',
      note: 'Kata sifat tidak bisa berdiri sendiri tanpa lem am/is/are.',
      example: 'The food is too expensive. / I\'m a bit upset.'
    }
  ],

  personas: [
    {
      id: 'clara',
      name: 'Clara',
      emoji: '👩🏻‍🏫',
      accent: 'en-US',
      bg: 'linear-gradient(155deg, #4b382a, #1f1916)',
      bio: 'Teman ngobrol santai sehari-hari. Sabar & langsung koreksi tegas kalau grammar meleset.',
      tags: ['Amerika', 'Sehari-hari'],
      chatsCount: '12 rb',
      greeting: 'Hi there! I\'m glad you said hello. How\'s your day going? Are you at home or at work right now?',
      greetingId: 'Hai! Senang kamu nyapa. Gimana harimu? Kamu lagi di rumah atau di kantor sekarang?',
      replies: [
        'That makes sense! By the way, is it crowded or quiet outside right now?',
        'Got it! Do you usually cook at home or order food nearby?',
        'To be honest, I don\'t want to spend too much money on food either. What do you want to do later tonight?',
        'Sounds good! Don\'t forget to charge your phone and rest later tonight.'
      ]
    },
    {
      id: 'tyler',
      name: 'Tyler',
      emoji: '🧑🏽‍🎤',
      accent: 'en-US',
      bg: 'linear-gradient(155deg, #59442d, #1a212b)',
      bio: 'Bikin English-mu jago, santai ala anak muda California, no cap 😎',
      tags: ['Slang', 'Gen Z'],
      chatsCount: '10 rb',
      greeting: 'Yo! What\'s up? I\'m about to grab some iced coffee nearby. What are you up to right now?',
      greetingId: 'Yo! Apa kabar? Aku mau beli es kopi bentar di dekat sini. Kamu lagi ngapain sekarang?',
      replies: [
        'No worries, that\'s not a big deal at all. Wait—is your room clean or still a bit messy?',
        'Haha I feel you! Sometimes I forget to charge my phone too. Are you on your way home?',
        'Sounds good! Just chill at home and watch a movie later tonight.'
      ]
    },
    {
      id: 'alfie',
      name: 'Alfie',
      emoji: '🧑🏻‍🔧',
      accent: 'en-GB',
      bg: 'linear-gradient(155deg, #3f3832, #181a1f)',
      bio: 'Mekanik sepeda santai, suka ngobrol soal rutinitas & benerin barang rusak 🚲',
      tags: ['Inggris', 'Santai'],
      chatsCount: '3,6 rb',
      greeting: 'Hey mate! I\'m fixing a bike right now. Do you have anything broken at home that you need to fix?',
      greetingId: 'Hai kawan! Aku lagi benerin sepeda nih. Ada barang rusak di rumah yang perlu kamu benerin?',
      replies: [
        'Oh no, that makes sense why you\'re a bit upset. When do you plan to fix it?',
        'Hang on a second—is it wet outside where you are? It\'s always rainy here!',
        'Take your time, mate. Grab a hot drink and rest when you get home.'
      ]
    },
    {
      id: 'sofia',
      name: 'Sofia',
      emoji: '👩🏻‍💼',
      accent: 'en-US',
      bg: 'linear-gradient(155deg, #2d3c4e, #16181f)',
      bio: 'Resepsionis hotel ramah, pas buat latihan ngobrol sopan & tanya tempat 🏨',
      tags: ['Travel', 'Sopan'],
      chatsCount: '5,1 rb',
      greeting: 'Welcome! Take your time. Are you looking for a quiet room or a place to grab food nearby?',
      greetingId: 'Selamat datang! Santai aja. Kamu lagi nyari kamar yang sepi atau tempat makan di dekat sini?',
      replies: [
        'Of course! It\'s very quiet and comfortable here. Do you need anything else right now?',
        'To be honest, the restaurant nearby is a bit expensive, so I recommend ordering something simple.',
        'No worries at all! Let me know if you need help later tonight.'
      ]
    },
    {
      id: 'marco',
      name: 'Marco',
      emoji: '👨🏻‍🍳',
      accent: 'en-US',
      bg: 'linear-gradient(155deg, #543222, #1b1412)',
      bio: 'Chef ceria, cocok buat latihan vocab makanan (salty, greasy, order food) 🍝',
      tags: ['Makanan', 'Seru'],
      chatsCount: '4,2 rb',
      greeting: 'Ciao! Welcome to my kitchen! Are you hungry? Do you like salty food or something fresh?',
      greetingId: 'Ciao! Selamat datang di dapurku! Laper? Kamu suka makanan asin atau yang segar?',
      replies: [
        'Aha! Don\'t worry, my food is never too greasy or too salty. Want to order something?',
        'That makes sense! Cooking at home is cheaper. What do you usually eat at home?',
        'Sounds good! Always take your time and enjoy your meal!'
      ]
    }
  ]
};
