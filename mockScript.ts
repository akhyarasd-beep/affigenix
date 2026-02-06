export interface ScriptData {
  referenceUrl?: string;
  productImage?: string;
  style: 'mirip-referensi' | 'storytelling' | 'skeptical' | 'benefit' | 'pas' | 'fitur';
  length: 'standar' | 'panjang';
}

export interface GeneratedScript {
  hook: string;
  body: string;
  cta: string;
  estimatedDuration: number;
}

const templates = {
  'mirip-referensi': {
    standar: {
      hooks: [
        'Guys, kalian tau gak sih produk ini lagi viral banget di TikTok!',
        'Wait, jadi ini rahasia kenapa kulitku glowing terus!',
        'Gak nyangka produk ini bisa bikin hidup aku lebih gampang!',
        'Honestly, aku skeptis awalnya... tapi setelah coba...',
        'Kalau kalian lagi cari produk yang worth it, dengerin ini dulu!',
      ],
      bodies: [
        'Jadi ceritanya aku udah pake ini hampir sebulan, dan hasilnya beneran di luar ekspektasi. Yang aku suka tuh, formulanya ringan banget di kulit, gak lengket, dan yang paling penting... hasilnya keliatan! Temen-temen aku sampe nanya "kamu pake apa sih kok glowing gitu?" Nah, rahasianya ya ini!',
        'Produk ini bener-bener game changer buat aku yang super sibuk. Praktis, efektif, dan yang paling penting harganya terjangkau banget dibanding kompetitor. Aku udah cobain berbagai brand, tapi yang ini juara sih menurut aku. Packaging-nya juga aesthetic banget, cocok buat kado!',
        'Yang bikin produk ini beda adalah kualitasnya yang premium tapi harganya masih masuk akal. Aku notice perubahannya cuma dalam 2 minggu pemakaian. Teksturnya enak, wanginya soft, dan paling penting aman buat kulit sensitif kayak aku. Worth every penny!',
      ],
      ctas: [
        'Link ada di bio aku ya! Jangan sampe kehabisan karena lagi ada promo buy 1 get 1. Cusss checkout sekarang!',
        'Langsung aja klik link di bio, masih ada diskon 30% hari ini! Stock terbatas, buruan sebelum sold out!',
        'Kalau mau coba, link udah aku taruh di bio. Pakai kode promo aku biar dapet cashback juga. See you di checkout!',
      ],
    },
    panjang: {
      hooks: [
        'Okay guys, jadi aku mau cerita pengalaman aku pakai produk yang lagi hits banget ini...',
        'Kalian pernah nggak sih ngerasa udah nyobain banyak produk tapi gak ada yang cocok? Nah, sama! Sampai aku nemu ini...',
        'Real talk guys, aku tuh orangnya skeptis banget kalau ada produk baru. But this one... let me tell you...',
      ],
      bodies: [
        'Jadi backstory-nya, aku itu udah bertahun-tahun struggle sama masalah ini. Udah cobain berbagai macam produk dari yang murah sampai yang mahal banget, tapi hasilnya selalu mengecewakan. Sampai suatu hari scrolling TikTok, aku liat review orang tentang produk ini dan aku mikir "okay, one more try". Dan guys... ini beneran berbeda! Week pertama aku belum ngerasa apa-apa, masih biasa aja. Tapi masuk week ke-2, aku mulai notice perubahannya. Week ke-3? Game changer total! Sekarang udah hampir 2 bulan pemakaian dan aku gak akan pindah ke lain hati. Yang paling aku suka adalah konsistensinya – every single day aku ngeliat improvement. Teksturnya juga enak banget, gak bikin iritasi, dan packaging-nya premium banget jadi seneng aja makenya.',
        'Let me break down kenapa produk ini worth it banget. Pertama, dari segi kualitas – ingredients-nya berkualitas tinggi, aman, dan udah teruji klinis. Kedua, efektivitasnya – literally aku ngeliat hasil dalam hitungan minggu, bukan bulan. Ketiga, price point-nya reasonable banget untuk kualitas yang dikasih. Keempat, customer service-nya responsive dan helpful. Aku pernah ada komplain kecil dan mereka langsung respon dan kasih solusi. Honestly, as someone yang pernah kerja di beauty industry, aku tau mana produk yang beneran bagus dan mana yang cuma marketing doang. Dan produk ini? Beneran bagus. Formula-nya well-researched, packaging-nya sustainable, dan yang paling penting – it delivers what it promises.',
      ],
      ctas: [
        'So kalau kalian interested, link udah aku attach di bio. Pro tip: mereka lagi ada bundle deal yang super worth it, jadi kalau mau stock langsung ambil yang bundle. Dan jangan lupa pake kode referral aku biar dapet extra discount. Happy shopping!',
        'Link pembelian ada di bio ya guys! Oh iya, insider info nih – kalau kalian join membership mereka, bakal dapet early access ke produk baru dan exclusive discount. Aku udah join dan it totally worth it. Anyway, see you di checkout page!',
      ],
    },
  },
  
  'storytelling': {
    standar: {
      hooks: [
        'Jadi ceritanya, 3 bulan lalu aku hampir menyerah...',
        'Tau gak sih momen yang bikin hidupku berubah total?',
        'Dulu aku tuh insecure banget gara-gara ini...',
        'Siapa sangka produk ini bakal ngubah segalanya...',
      ],
      bodies: [
        'Waktu itu aku lagi down banget, udah coba segala cara tapi gak ada yang berhasil. Terus temen aku rekomendasiin produk ini. Awalnya aku ragu, tapi karena desperate aku coba deh. Dan guys, ini literally life-changing! Sekarang aku udah jauh lebih percaya diri, dan semua orang di sekitar aku notice the difference. Best decision ever!',
        'Aku inget banget waktu pertama kali pake ini. Rasanya biasa aja, gak ada yang spesial. Tapi aku konsisten pake every day. Minggu kedua, mulai ada perubahan kecil. Minggu ketiga? WOW! Aku sampe nangis seneng karena finally ada yang works! Sekarang produk ini udah jadi must-have di rutinitas harian aku.',
      ],
      ctas: [
        'Kalau kalian juga pengen ngerasain perubahan kayak aku, link ada di bio! Trust me, this is worth every rupiah!',
        'Jangan sampe nyesel kayak aku yang telat tau produk ini. Link di bio, buruan grab sebelum sold out!',
      ],
    },
    panjang: {
      hooks: [
        'Oke, jadi aku mau cerita perjalanan aku dari yang paling insecure sampe sekarang...',
        'Kalian pernah ngerasa stuck dan hopeless? That was me 6 bulan lalu...',
      ],
      bodies: [
        'Flashback ke 6 bulan yang lalu. Aku adalah orang yang paling insecure se-kantor. Setiap hari aku ngerasa minder, gak PD, dan selalu bandingin diri aku sama orang lain. Aku udah coba berbagai cara – dari yang tradisional sampe yang modern, tapi semuanya gagal. Budget udah habis jutaan, hasil? NOL BESAR. Sampe akhirnya aku ketemu video di TikTok tentang produk ini. Awalnya aku skip, "ah paling sama aja kayak yang lain". Tapi video itu muncul lagi, dan lagi, dan lagi. Kayaknya universe lagi ngasih sign nih. Akhirnya aku putuskan buat coba, dengan ekspektasi nol. Week 1: nothing. Week 2: ada perubahan sedikit tapi aku pikir itu sugesti aja. Week 3: perubahan mulai significant. Week 4: OMG, ini real! Sekarang? Aku udah 6 bulan pemakaian dan hidupku literally 180 derajat berubah. Confidence level naik, orang-orang compliment terus, dan yang paling penting – aku finally happy with myself.',
      ],
      ctas: [
        'Jadi kalau kalian lagi di posisi yang sama kayak aku dulu, please give this a try. Link ada di bio. Gunain kode promo aku biar dapet discount. This might be the turning point yang kalian tunggu-tunggu. I believe in you!',
      ],
    },
  },

  'skeptical': {
    standar: {
      hooks: [
        'Aku tadinya gak percaya sama produk-produk ginian...',
        'Honestly, aku tuh paling skeptis kalau ada yang viral...',
        'Waktu liat ini pertama kali, aku mikir "ah, scam lagi nih"...',
        'Gak mungkin produk sejutaan bisa seefektif ini... atau emang bisa?',
      ],
      bodies: [
        'Aku tuh tipe orang yang "seeing is believing". Jadi waktu semua orang hype produk ini, aku malah curiga. "Pasti cuma marketing aja", pikir aku. Tapi karena udah terlalu banyak yang recommend, aku coba deh dengan ekspektasi rendah. Dan ternyata... aku salah besar! Produk ini beneran works, bukan cuma gimmick. Ingredients-nya legit, hasil-nya real, dan sekarang aku jadi yang paling promote ke temen-temen!',
        'Sebagai orang yang udah ketipu berkali-kali sama produk "viral", wajar dong aku skeptis. Tapi ini beda. Beneran beda. Gak ada janji-janji muluk, gak ada klaim berlebihan. Pure quality speaks for itself. Sekarang aku nyesel kenapa gak coba dari dulu!',
      ],
      ctas: [
        'Kalau kalian skeptis kayak aku dulu, coba aja dulu. Link di bio. Kalau gak cocok ya gak papa, tapi kalau cocok... you welcome!',
        'Trust the process guys. Link ada di bio, masih ada promo juga. Worth a try!',
      ],
    },
    panjang: {
      hooks: [
        'Jadi guys, aku harus jujur... aku adalah orang yang PALING skeptis soal produk-produk viral...',
      ],
      bodies: [
        'Let me paint you a picture. Aku tuh udah berkali-kali diboongin sama produk "viral". Dari skincare sampai gadget, semuanya cuma hype doang, hasil nol. Jadi waktu produk ini mulai rame, natural response aku adalah: "oh no, here we go again". Aku scrolling past semua review-nya, ignore semua recommendation, bahkan sempet block beberapa affiliate marketer yang promosiin ini. Tapi universe punya cara sendiri. Bestie aku yang literally gak pernah promoin produk, tiba-tiba kirim aku voice note panjang cerita betapa amazing-nya produk ini. Dia tau aku skeptis, jadi dia offer: "beli dulu, kalau gak works aku ganti duit lu". Deal. Aku beli dengan mindset "paling juga sama aja". Week 1-2: masih skeptis, belum ada perubahan significant. Week 3: hmm, ada something. Week 4: okay this is real. Week 5-6: I officially a believer. Sekarang aku yang jadi annoying friend yang promosiin terus ke semua orang. Karma is real guys!',
      ],
      ctas: [
        'Jadi buat skeptics kayak aku, this is your sign to try. Link di bio. Use my code untuk discount. Worst case: gak cocok, refund. Best case: life-changing. What do you have to lose?',
      ],
    },
  },

  'benefit': {
    standar: {
      hooks: [
        'Ada 5 benefit gila dari produk ini yang kalian HARUS tau!',
        'Guys, ini bukan cuma satu benefit, tapi LIMA sekaligus!',
        'Produk multifungsi yang worth every penny? Let me show you!',
      ],
      bodies: [
        'Benefit pertama: hasil cepat keliatan, cuma 2 minggu! Benefit kedua: hemat budget karena 1 produk untuk multiple kebutuhan. Benefit ketiga: ingredients aman dan teruji dermatologist. Benefit keempat: packaging travel-friendly, bisa dibawa kemana-mana. Benefit kelima: long-lasting, 1 botol tahan sampai 3 bulan! Lengkap banget kan?',
        'Yang paling aku suka dari produk ini adalah multi-benefit-nya. Pertama, instantly bikin kulit glowing. Kedua, melembabkan tanpa lengket. Ketiga, melindungi dari UV. Keempat, anti-aging properties. Kelima, harganya affordable! All in one package!',
      ],
      ctas: [
        'Dengan segudang benefit ini, harga-nya masih reasonable banget. Link di bio, grab yours now!',
        'Jangan sampai ketinggalan benefit luar biasa ini. Check link di bio sekarang!',
      ],
    },
    panjang: {
      hooks: [
        'Kalau aku bilang ada 1 produk yang bisa solve 7 masalah sekaligus, kalian percaya gak?',
      ],
      bodies: [
        'Dengar baik-baik ya, because this is huge. Benefit satu: Fast result – literally dalam 2 minggu udah keliatan hasilnya, gak perlu nunggu berbulan-bulan. Benefit dua: Cost-effective – instead of beli 5 produk berbeda, 1 ini cukup untuk semua kebutuhan. Benefit tiga: Safe ingredients – semua bahan udah certified halal dan teruji dermatologically, cocok untuk semua jenis kulit termasuk sensitive skin. Benefit empat: Long-lasting – 1 botol bisa tahan 3-4 bulan pemakaian rutin, jadi cost per day-nya super murah. Benefit lima: Multi-purpose – bisa untuk wajah, leher, bahkan tangan. Benefit enam: No side effects – gak ada breakout, gak ada iritasi, pure goodness. Benefit tujuh: Environmental friendly – packaging recyclable dan cruelty-free. I mean, dengan semua benefit ini, gimana gak jadi no-brainer purchase?',
      ],
      ctas: [
        'So dengan semua benefit yang aku mention, harga yang ditawarin itu honestly steal! Link di bio, dan ada special promo kalau beli 2 dapat free shipping. Stock terbatas, jangan sampai nyesel!',
      ],
    },
  },

  'pas': {
    standar: {
      hooks: [
        'Kalian pernah ngerasa frustasi karena masalah ini gak sembuh-sembuh?',
        'Problem yang bikin aku insecure selama bertahun-tahun...',
        'Masalah klasik yang kayaknya gak ada solusinya... sampai aku nemu ini!',
      ],
      bodies: [
        'Dan yang bikin lebih parah, setiap produk yang aku coba malah bikin kondisi makin buruk. Budget habis, kepercayaan diri ilang, hopeless. Tapi ternyata solusinya simple banget – produk ini! Formulanya specifically designed buat handle masalah ini. Dan hasil? Life-changing!',
        'Bayangin aja, tiap hari aku harus nutupin dengan makeup tebal, dan stres mikirin "gimana kalau orang notice?". Endless cycle yang exhausting banget. Sampai akhirnya aku nemuin solution yang beneran works – produk ini. Game changer total!',
      ],
      ctas: [
        'Jangan biarkan masalah ini terus mengganggu hidup kalian. Solusinya ada di bio, grab it now!',
        'Stop suffering, start solving! Link di bio dengan promo terbatas!',
      ],
    },
    panjang: {
      hooks: [
        'Let me tell you tentang nightmare yang aku alami selama 5 tahun terakhir...',
      ],
      bodies: [
        'PROBLEM: Bayangin, tiap hari bangun tidur dan liat cermin, yang kepikiran cuma satu: "kapan sih ini bakal hilang?". Udah coba berbagai treatment dari yang murah sampai yang jutaan rupiah. Hasilnya? Temporary atau malah gak ada sama sekali. Social life terganggu karena insecure, career terhambat karena kurang percaya diri. Ini bukan cuma masalah superficial, ini affecting mental health aku. AGITATE: Dan yang bikin makin frustasi, semua orang kasih saran yang berbeda-beda. "Coba ini", "coba itu", "pakai cara tradisional", "pakai cara modern". Aku udah habis puluhan juta rupiah, waktu bertahun-tahun, mental energy yang gak keitung. Tiap kali ada produk baru yang viral, aku coba dengan hope, tapi selalu end up disappointed. The cycle of hope and disappointment ini exhausting banget. SOLUTION: Sampai aku nemuin produk ini. Bukan dari iklan, bukan dari celebrity endorsement, tapi dari genuine review sesama sufferers. Aku research ingredients-nya, background company-nya, testimonial real users. Convinced, aku beli. Dan untuk pertama kalinya dalam 5 tahun, aku ngeliat consistent improvement. No false promise, no gimmick, pure science-backed formula that actually works. Sekarang, masalah yang menghantui aku selama bertahun-tahun? Solved.',
      ],
      ctas: [
        'Kalau kalian stuck di problem yang sama, ini adalah solution yang kalian cari. Link di bio. Use code SOLVE30 untuk 30 persen discount. Do not waste another year suffering when solution is just one click away.',
      ],
    },
  },

  'fitur': {
    standar: {
      hooks: [
        'Ada 3 fitur unggulan yang bikin produk ini beda dari yang lain!',
        'Technology terbaru yang dipake di produk ini gokil banget!',
        'Fitur-fitur canggih tapi user-friendly – let me show you!',
      ],
      bodies: [
        'Fitur pertama: Triple Action Formula yang works pada 3 layer kulit sekaligus. Fitur kedua: Fast Absorption Technology, jadi gak lengket dan langsung meresap. Fitur ketiga: Smart Release System yang release active ingredients secara bertahap sepanjang hari. Dengan teknologi canggih ini, hasilnya jauh lebih optimal!',
        'Yang bikin produk ini outstanding adalah Advanced Peptide Complex-nya yang stimulate collagen production. Plus, ada UV Protection SPF 45 yang protect dari sun damage. Dan hyaluronic acid concentration-nya 3x lebih tinggi dari produk sejenis. Sophisticated!',
      ],
      ctas: [
        'Dengan fitur-fitur canggih ini, harganya surprisingly affordable! Link di bio!',
        'Technology meets affordability. Grab yours di link bio sekarang!',
      ],
    },
    panjang: {
      hooks: [
        'Guys, let me geek out sebentar about the technology behind produk ini...',
      ],
      bodies: [
        'Jadi, produk ini punya 5 fitur unggulan yang scientifically proven. FITUR satu: Advanced Micro-Encapsulation Technology. Ini basically coat active ingredients dalam microcapsules yang slowly release sepanjang hari. Benefit-nya? Consistent efficacy from morning sampai night, instead of peak and drop yang biasa terjadi di produk lain. FITUR dua: Triple-Layer Penetration System. Kebanyakan produk cuma works di surface level, tapi ini penetrates ke epidermis, dermis, dan subcutaneous layer. Deep delivery equals deeper result. FITUR tiga: Bio-Adaptive Formula. Produk ini literally adapts ke skin condition kamu. Kalau kulit kamu dry, dia increase hydration. Kalau oily, dia balance sebum production. Smart, right? FITUR empat: Time-Release Antioxidants. Protection against free radicals gak cuma sekali aplikasi pagi, tapi throughout the day. FITUR lima: Nano-Particle Technology untuk better absorption. Molekul diperkecil sampe nano level, jadi penetration rate-nya 5x lebih tinggi. These are not just marketing buzzwords, these are real, patented technologies yang backed by clinical studies.',
      ],
      ctas: [
        'So kalau kalian appreciate good technology dan science-backed products, this is for you. Link di bio, dan special untuk tech enthusiasts, ada promo bundle dengan trial kit. Innovation meets result!',
      ],
    },
  },
};

function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function estimateDuration(script: string): number {
  const words = script.split(/\s+/).length;
  const seconds = Math.ceil((words / 150) * 60);
  return seconds;
}

export async function generateScript(data: ScriptData): Promise<GeneratedScript> {
  await new Promise(resolve => setTimeout(resolve, 2500));

  const style = data.style;
  const length = data.length;

  const template = templates[style][length];

  const hook = getRandomItem(template.hooks);
  const body = getRandomItem(template.bodies);
  const cta = getRandomItem(template.ctas);

  const fullScript = `${hook}\n\n${body}\n\n${cta}`;
  const duration = estimateDuration(fullScript);

  return {
    hook,
    body,
    cta,
    estimatedDuration: duration,
  };
}

export async function regenerateScript(
  previousScript: GeneratedScript,
  data: ScriptData
): Promise<GeneratedScript> {
  return generateScript(data);
}

export async function reviseScript(
  previousScript: GeneratedScript,
  revisionNotes: string,
  data: ScriptData
): Promise<GeneratedScript> {
  await new Promise(resolve => setTimeout(resolve, 2000));
  return generateScript(data);
}
