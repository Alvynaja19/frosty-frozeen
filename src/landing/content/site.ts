export const site = {
  name: "Frosty Frozeen",
  slug: "frosty-frozeen",
  description:
    "Katalog frozen food praktis untuk stok keluarga dan usaha rumahan, dikelola penuh lewat CMS Bisnisnaikkelas.",
  preview_image_url: "assets/prod-salam-chicken-nugget.webp",
  category: "Kuliner",
  pages: [
    {
      title: "Beranda",
      slug: "home",
      order: 0,
      is_home: true,
      sections: [
        {
          type: "navbar",
          order: 0,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "FROSTY",
              subtitle: "BEKU SEGAR",
              description: "Navigasi Utama Frosty Frozeen",
              image_url: null,
              extra: {
                cta_label: "PESAN",
                cta_href: "#delivery",
                nav_left_aria: "Navigasi Utama Kiri",
                nav_right_aria: "Navigasi Kanan",
                nav_mobile_aria: "Navigasi Mobile",
                menu_toggle_aria: "Toggle Menu Navigasi",
              },
              items: [
                { order: 0, title: "MENU", description: "#favorites", icon: "left" },
                { order: 1, title: "SEWA KOMPOR", description: "#sewa-kompor", icon: "left" },
                { order: 2, title: "TENTANG", description: "#why-frosty", icon: "left" },
                { order: 3, title: "KONTAK", description: "#footer", icon: "right" },
              ],
            },
          ],
        },
        {
          type: "hero",
          order: 1,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "FROSTY",
              subtitle: "NAGET • SOSIS • OLAHAN IKAN • DAGING",
              description:
                "Ragam lauk beku siap masak kemasan higienis untuk stok dapur harian, warung, dan reseller. Tersedia pembelian Ecer, Grosir, dan Partai.",
              image_url: "/images/hero-crowd.png",
              extra: {
                cta_label: "LIHAT MENU FAVORIT",
                cta_href: "#favorites",
              },
              items: [],
            },
          ],
        },
        {
          type: "catalog",
          order: 2,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "Ikan",
              subtitle: "KATALOG STOK HARIAN",
              description:
                "Temukan pilihan frozen food untuk stok keluarga, grosir, maupun reseller. Daftar harga harian terbaru tersedia langsung lewat admin WhatsApp.",
              image_url: "assets/prod-ikan-kuning.webp",
              extra: {
                heading: "TEMUKAN MENU FAVORITMU.",
                cta_label: "SEMUA MENU",
                cta_collapse_label: "RINGKAS MENU (9)",
                all_label: "Semua",
                tablist_aria: "Filter Kategori Produk",
                search_placeholder: "Cari nama produk atau merek...",
                card_cta: "Pesan / Tanya WA",
                load_more_label: "Lihat Lebih Banyak",
                whatsapp_number: "62881082733769",
                empty_text: "Tidak ada produk yang cocok. Coba kategori lain atau ubah kata kunci pencarian.",
                empty_reset: "Reset Filter",
                detail_cta: "Pesan / Tanya WA",
                detail_href: "#delivery",
                modal_close: "Tutup detail produk",
              },
              items: [
                {
                  order: 0,
                  title: "BANDENG PRESTO",
                  description:
                    "Isi 3 / 4 / 5 | Bandeng presto berbumbu kuning gurih kemasan tray higienis. Tersedia pembelian Ecer, Grosir, dan Partai.",
                  icon: "assets/prod-ikan-kuning.webp",
                },
                {
                  order: 1,
                  title: "ILM KEMBANG CUMI",
                  description:
                    "500 gr | Kembang cumi beku bersertifikat halal siap dimasak tumis seafood, capcay, sup, atau isian steamboat.",
                  icon: "assets/prod-ilm-kembang-cumi.webp",
                },
              ],
            },
            {
              order: 1,
              title: "Nugget",
              subtitle: "Lauk renyah favorit keluarga",
              description:
                "Pilihan naget ayam krispi, stick, kombinasi, dan naget ikan siap goreng untuk bekal atau lauk harian.",
              image_url: "assets/prod-salam-nugget-stick.webp",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "SALAM NUGGET STICK",
                  description:
                    "250 gr / 500 gr | Naget ayam kombinasi bentuk stik berbalut panir renyah bersertifikat halal siap goreng untuk bekal atau camilan.",
                  icon: "assets/prod-salam-nugget-stick.webp",
                },
                {
                  order: 1,
                  title: "SALAM CHICKEN NUGGET",
                  description:
                    "250 gr / 500 gr | Naget ayam kombinasi berbalut tepung roti renyah bersertifikat halal dan NKV siap goreng untuk lauk atau bekal.",
                  icon: "assets/prod-salam-chicken-nugget.webp",
                },
                {
                  order: 2,
                  title: "SALAM CRISPY CHICKEN NUGGET",
                  description:
                    "450 gr | Naget ayam kombinasi berbalut tepung krispi renyah bersertifikat halal, NKV, dan BPOM siap goreng.",
                  icon: "assets/prod-salam-crispy-nugget.webp",
                },
                {
                  order: 3,
                  title: "ABAH NAGET AYAM",
                  description:
                    "500 gr | Naget ayam berbalut tepung roti renyah siap goreng praktis untuk lauk harian atau camilan.",
                  icon: "assets/prod-abah-naget-ayam.webp",
                },
                {
                  order: 4,
                  title: "ASIMO NAGET AYAM BENTUK S",
                  description:
                    "450 gr | Naget ayam kombinasi bentuk S bersertifikat halal siap goreng untuk bekal anak dan camilan praktis.",
                  icon: "assets/prod-asimo-naget-s.webp",
                },
                {
                  order: 5,
                  title: "OKEY CHICKEN NUGGET",
                  description:
                    "500 gr | Naget ayam kombinasi produksi Charoen Pokphand berbalut panir renyah bersertifikat halal dan BPOM siap goreng.",
                  icon: "assets/prod-okey-chicken-nugget.webp",
                },
                {
                  order: 6,
                  title: "AMOGI CHICKEN NUGGET",
                  description:
                    "450 gr | Naget ayam kombinasi berbalut tepung roti renyah bersertifikat halal, NKV, dan BPOM siap goreng untuk camilan atau lauk.",
                  icon: "assets/prod-amogi-chicken-nugget.webp",
                },
                {
                  order: 7,
                  title: "HEMATO NAGET AYAM MIX",
                  description:
                    "500 gr | Naget ayam kombinasi bentuk mix bersertifikat halal, NKV, dan BPOM siap goreng untuk camilan atau lauk.",
                  icon: "assets/prod-hemato-naget-mix.webp",
                },
                {
                  order: 8,
                  title: "SO ECO NAGET AYAM",
                  description:
                    "500 gr | Naget ayam kombinasi matang beku (Fully Cooked) bersertifikat halal siap goreng praktis untuk lauk harian.",
                  icon: "assets/prod-so-eco-naget.webp",
                },
                {
                  order: 9,
                  title: "SO ECO NAGET AYAM CRISPY",
                  description:
                    "450 gr | Naget ayam kombinasi krispi matang beku (Fully Cooked) bersertifikat halal siap goreng praktis untuk lauk atau camilan.",
                  icon: "assets/prod-so-eco-naget-crispy.webp",
                },
                {
                  order: 10,
                  title: "ILM IKAN OLAHAN BENTUK ES KRIM",
                  description:
                    "500 gr | Naget ikan bentuk es krim (65% daging ikan) berbalut panir renyah bersertifikat halal siap goreng untuk camilan atau lauk.",
                  icon: "assets/prod-ilm-ikan-eskrim.webp",
                },
              ],
            },
            {
              order: 2,
              title: "Sosis",
              subtitle: "Praktis untuk bakaran, tumis, atau isian sop",
              description:
                "Pilihan sosis ayam, sosis sapi, dan sosis ikan salju beku kemasan standar, mini, panjang, hingga sosis merah siap olah.",
              image_url: "assets/prod-gebooy-sosis-ayam.webp",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "GEBOOY SOSIS AYAM",
                  description:
                    "500 gr | Sosis daging ayam berbumbu gurih bersertifikat halal, NKV, dan BPOM siap bakar, teflon, atau tumis.",
                  icon: "assets/prod-gebooy-sosis-ayam.webp",
                },
                {
                  order: 1,
                  title: "GEBOOY SOSIS AYAM MINI",
                  description:
                    "500 gr / 1000 gr | Sosis ayam ukuran mini bersertifikat halal, NKV, dan BPOM praktis untuk camilan, sop, atau tusuk bakar.",
                  icon: "assets/prod-gebooy-sosis-mini.webp",
                },
                {
                  order: 2,
                  title: "GEBOOY SOSIS AYAM PANJANG",
                  description:
                    "500 gr | Sosis ayam ukuran panjang (Long Chicken Sausage) bersertifikat halal, NKV, dan BPOM siap panggang atau teflon.",
                  icon: "assets/prod-gebooy-sosis-panjang.webp",
                },
                {
                  order: 3,
                  title: "GEBOOY SOSIS AYAM MERAH",
                  description:
                    "420 gr | Sosis ayam mini merah (isi 21+1 pcs) bersertifikat halal, NKV, dan BPOM siap kupas sebelum dimasak.",
                  icon: "assets/prod-gebooy-sosis-merah.webp",
                },
                {
                  order: 4,
                  title: "CHAMP CHICKEN SAUSAGE",
                  description:
                    "500 gr | Sosis ayam kombinasi (60% daging ayam) isi 15 potong bersertifikat halal, NKV, dan BPOM siap goreng, rebus, atau panggang.",
                  icon: "assets/prod-champ-chicken-sausage.webp",
                },
                {
                  order: 5,
                  title: "ASIMO SOSIS AYAM",
                  description:
                    "500 gr | Sosis daging ayam berbumbu gurih produksi Charoen Pokphand bersertifikat halal siap goreng atau bakar.",
                  icon: "assets/prod-asimo-sosis-ayam.webp",
                },
                {
                  order: 6,
                  title: "SUPEEER SOSIS AYAM MERAH",
                  description:
                    "500 gr | Sosis ayam merah isi 32 pcs bersertifikat halal, NKV, dan BPOM praktis untuk camilan, bakaran, atau isian sup.",
                  icon: "assets/prod-supeeer-sosis-merah.webp",
                },
                {
                  order: 7,
                  title: "SALAM SOSIS AYAM MERAH",
                  description:
                    "500 gr | Sosis ayam merah matang beku (Fully Cooked) bersertifikat halal, NKV, dan BPOM siap bakar atau goreng.",
                  icon: "assets/prod-salam-sosis-merah.webp",
                },
                {
                  order: 8,
                  title: "SALAM SOSIS SAPI",
                  description:
                    "500 gr | Sosis daging sapi olahan bersertifikat NKV praktis untuk panggangan teflon, tusuk bakar, atau masakan harian.",
                  icon: "assets/prod-salam-sosis-sapi.webp",
                },
                {
                  order: 9,
                  title: "ABAH SOSIS MERAH",
                  description:
                    "500 gr | Sosis merah kemasan praktis bersertifikat halal siap goreng, bakar, atau olahan tumisan harian.",
                  icon: "assets/prod-abah-sosis-merah.webp",
                },
                {
                  order: 10,
                  title: "ILM SOSIS IKAN SALJU",
                  description:
                    "500 gr | Sosis ikan salju kemasan praktis bersertifikat halal siap goreng, bakar, atau campuran steamboat.",
                  icon: "assets/prod-ilm-sosis-salju.webp",
                },
              ],
            },
            {
              order: 3,
              title: "Kentang",
              subtitle: "Camilan kentang goreng beku siap saji",
              description: "Kentang goreng potongan shoestring kemasan besar untuk rumah dan usaha kuliner.",
              image_url: "assets/prod-youcan-french-fries.webp",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "YOUCAN FRENCH FRIES",
                  description:
                    "2500 gr | Kentang goreng beku potongan shoestring original kemasan besar siap goreng untuk camilan keluarga atau usaha kuliner.",
                  icon: "assets/prod-youcan-french-fries.webp",
                },
              ],
            },
            {
              order: 4,
              title: "Daging",
              subtitle: "Potongan daging segar siap olah",
              description: "Varian daging sapi beku untuk grill, shabu, dan masakan rumah.",
              image_url: "assets/prod-beef-slice-mixfat.webp",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "BEEF SLICE MIX FAT",
                  description:
                    "500 gr | Daging sapi triming iris tipis (50% daging, 50% lemak) kemasan tray rapi siap grill, shabu, atau tumis.",
                  icon: "assets/prod-beef-slice-mixfat.webp",
                },
                {
                  order: 1,
                  title: "BEEF SLICE LOW FAT",
                  description:
                    "500 gr | Irisan daging sapi rendah lemak kemasan tray rapi siap shabu, grill, atau tumis.",
                  icon: "assets/prod-beef-slice-lowfat.webp",
                },
                {
                  order: 2,
                  title: "SAIKORO",
                  description:
                    "500 gr | Daging sapi potong dadu bermarbling kemasan vakum rapi siap panggang teflon atau grill.",
                  icon: "assets/prod-saikoro.webp",
                },
              ],
            },
            {
              order: 5,
              title: "Olahan & Bakso",
              subtitle: "Praktis untuk steamboat, kuah, dan gorengan",
              description: "Pilihan bakso ikan dan olahan ikan steamboat siap masak.",
              image_url: "assets/prod-ilm-bakso-tuna.webp",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "ILM BAKSO IKAN TUNA",
                  description:
                    "500 gr | Bakso ikan tuna (60% daging ikan tuna) kemasan higienis siap kuah, goreng, atau bakar.",
                  icon: "assets/prod-ilm-bakso-tuna.webp",
                },
                {
                  order: 1,
                  title: "ILM IKAN OLAHAN BENTUK PANDA",
                  description:
                    "500 gr | Olahan ikan bentuk karakter panda (60% daging ikan) cocok untuk suki, steamboat, sup, atau digoreng.",
                  icon: "assets/prod-ilm-ikan-panda.webp",
                },
                {
                  order: 2,
                  title: "ILM IKAN OLAHAN BENTUK SCALLOP",
                  description:
                    "500 gr | Olahan ikan bentuk scallop bersertifikat halal dan BPOM siap goreng, bakar, atau isian steamboat.",
                  icon: "assets/prod-ilm-ikan-scallop.webp",
                },
                {
                  order: 3,
                  title: "ILM VEGGIE CAKE ROLL",
                  description:
                    "500 gr | Kue ikan gulung dengan sayuran berizin BPOM siap goreng, kukus, atau isian steamboat.",
                  icon: "assets/prod-ilm-veggie-roll.webp",
                },
                {
                  order: 4,
                  title: "ILM KUE IKAN OLAHAN ODENG",
                  description:
                    "500 gr | Kue ikan olahan odeng bersertifikat halal dan BPOM siap kuah kaldu, rebus, atau goreng.",
                  icon: "assets/prod-ilm-kue-odeng.webp",
                },
                {
                  order: 5,
                  title: "ILM KUE IKAN BENTUK ULIR",
                  description:
                    "500 gr | Kue ikan bentuk ulir (Twister Ikan) bersertifikat halal dan BPOM siap untuk steamboat, shabu, bakar, atau goreng.",
                  icon: "assets/prod-ilm-kue-ulir.webp",
                },
                {
                  order: 6,
                  title: "IDOLAMU IKAN OLAHAN SOKI",
                  description:
                    "500 gr | Ikan olahan Soki kemasan beku bersertifikat halal dan BPOM siap goreng atau sajian lauk praktis.",
                  icon: "assets/prod-idolamu-soki.webp",
                },
                {
                  order: 7,
                  title: "ILM BAKSO IKAN KEJU",
                  description:
                    "500 gr | Bakso ikan isi keju (Fish Dumpling Cheese) bersertifikat halal siap kuah steamboat, goreng, atau bakar.",
                  icon: "assets/prod-ilm-bakso-keju.webp",
                },
                {
                  order: 8,
                  title: "ILM IKAN OLAHAN BENTUK SCALLOP (BIRU)",
                  description:
                    "500 gr | Olahan ikan bentuk scallop kemasan biru (60% daging ikan) bersertifikat halal siap goreng, bakar, atau steamboat.",
                  icon: "assets/prod-ilm-scallop-biru.webp",
                },
                {
                  order: 9,
                  title: "ILM IKAN OLAHAN BENTUK SUKOI",
                  description:
                    "500 gr | Olahan ikan bentuk sukoi (55% daging ikan) bersertifikat halal siap goreng, bakar, atau isian steamboat.",
                  icon: "assets/prod-ilm-ikan-sukoi.webp",
                },
                {
                  order: 10,
                  title: "ILM IKAN OLAHAN BINTANG",
                  description:
                    "500 gr | Olahan ikan bentuk bintang (60% daging ikan) bersertifikat halal siap goreng, bakar, atau isian steamboat.",
                  icon: "assets/prod-ilm-ikan-bintang.webp",
                },
                {
                  order: 11,
                  title: "ILM IKAN OLAHAN TEMPURA",
                  description:
                    "500 gr | Ikan olahan tempura (65% daging ikan) bersertifikat halal siap goreng, bakar, atau pelengkap steamboat.",
                  icon: "assets/prod-ilm-ikan-tempura.webp",
                },
                {
                  order: 12,
                  title: "ILM IKAN OLAHAN BENTUK BURGER",
                  description:
                    "500 gr | Olahan ikan bentuk burger (65% daging ikan) bersertifikat halal siap goreng atau panggang untuk isian burger dan lauk praktis.",
                  icon: "assets/prod-ilm-ikan-burger.webp",
                },
              ],
            },
          ],
        },
        {
          type: "bento",
          order: 3,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "-18°C",
              subtitle: "PENYIMPANAN RANTAI DINGIN DARI DAPUR HINGGA RUMAH",
              description: "Standar ruang beku untuk menjaga kualitas bahan.",
              image_url: "assets/bento-freezer.svg",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "VAKUM",
                  description: "KEMASAN KEDAP UDARA MENJAGA TEKSTUR TETAP SEGAR",
                  icon: "light",
                },
                {
                  order: 1,
                  title: "HALAL",
                  description: "PILIHAN PRODUK BERSERTIFIKAT HALAL & IZIN EDAR BPOM",
                  icon: "blue",
                },
              ],
            },
            {
              order: 1,
              title: "SIAP",
              subtitle: "LANGSUNG GORENG ATAU KUKUS TANPA REPOT BUMBU ULANG",
              description: "Cocok untuk stok harian keluarga maupun reseller.",
              image_url: "assets/bento-pack.svg",
              extra: {},
              items: [
                {
                  order: 0,
                  title: "RAPI",
                  description: "PRAKTIS UNTUK STOK KULKAS & USAHA RUMAHAN",
                  icon: "blue",
                },
                {
                  order: 1,
                  title: "AMAN",
                  description: "DIKIRIM DENGAN THERMAL PACK & ICE GEL PENDINGIN",
                  icon: "light",
                },
              ],
            },
          ],
        },
        {
          type: "bundles",
          order: 4,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "SEWA KOMPOR PORTABLE.",
              subtitle: "LAYANAN TAMBAHAN",
              description:
                "Mau acara bakar-bakar atau suki di rumah tanpa ribet? Sewa kompor portable bersih dan siap pakai langsung di toko kami.",
              image_url: "assets/stove-portable.webp",
              extra: {
                card_title: "UNIT KOMPOR GAS PORTABLE",
                card_description:
                  "Cocok untuk acara kumpul keluarga, grill beef slice, maupun steamboat di rumah. Kondisi bersih, api stabil, dan dilengkapi koper penyimpanan.",
                highlights: [
                  "Sewa Harian",
                  "Bersih & Siap Pakai",
                  "Include Koper",
                  "Ambil di Toko",
                ],
                terms: [
                  "Durasi sewa fleksibel (harian)",
                  "Syarat mudah cukup jaminan identitas (KTP)",
                  "Tersedia gas kaleng terpisah di toko",
                ],
                cta_label: "BOOKING SEWA VIA WHATSAPP",
                whatsapp_number: "62881082733769",
                wa_message:
                  "Halo admin Frosty Frozen, saya ingin tanya ketersediaan dan tarif sewa kompor portable untuk tanggal ...",
              },
              items: [],
            },
          ],
        },
        {
          type: "breakdown",
          order: 5,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "DIANDALKAN KELUARGA & PENYEWA.",
              subtitle: "KATA PELANGGAN",
              description:
                "Cerita dari pelanggan yang sudah stok lauk harian maupun sewa kompor portable di Frosty Frozen.",
              image_url: null,
              extra: {
                verified_label: "Pelanggan Frosty Frozen",
                cta_label: "BERI ULASAN DI GOOGLE MAPS",
                cta_url: "https://maps.app.goo.gl/ZeMLhXe6j7VT9TYC8?g_st=iw",
              },
              items: [
                {
                  order: 0,
                  title: "Rina Kusuma",
                  description:
                    "Pilihan merk nugget sama olahan ikannya lengkap banget. Dikirim pakai kurir instan sampai rumah kondisi masih beku keras dan rapi.",
                  icon: "Belanja Frozen Food",
                },
                {
                  order: 1,
                  title: "Dimas Pratama",
                  description:
                    "Kemarin sewa kompor portable sekalian beli beef slice & sosis buat acara keluarga. Kompornya bersih, api biru stabil, admin WA juga fast respon.",
                  icon: "Sewa Kompor Portable",
                },
                {
                  order: 2,
                  title: "Sari Wulandari",
                  description:
                    "Langganan buat stok bekal anak sekolah. Harganya bersahabat, produk selalu baru, dan enak bisa langsung pilih lewat katalog website.",
                  icon: "Pelanggan Rutin",
                },
              ],
            },
          ],
        },
        {
          type: "highlights",
          order: 6,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "MUDAH DISIMPAN, CEPAT DISAJIKAN.",
              subtitle: "PANDUAN & CATATAN DAPUR",
              description:
                "Ringkasan cara penyimpanan serta penyajian agar tekstur naget, sosis, olahan ikan, dan daging tetap segar sampai ke wajan.",
              image_url: null,
              extra: {},
              items: [
                {
                  order: 0,
                  title: "\"SIMPAN DI RAK FREEZER PADA SUHU -18 DERAJAT AGAR TEKSTUR PRODUK TETAP SEGAR DAN KENYAL.\"",
                  description: "PANDUAN FREEZER • PENYIMPANAN BEKU",
                  icon: "assets/doodle-frost.svg",
                },
                {
                  order: 1,
                  title: "\"GORENG DENGAN API SEDANG TERENDAM HINGGA KEEMASAN AGAR PANIR NAGET DAN KENTANG RENYAH MERATA.\"",
                  description: "CARA GORENG • NAGET & FRENCH FRIES",
                  icon: "assets/doodle-nugget.svg",
                },
                {
                  order: 2,
                  title: "\"REBUS DALAM KUAH KALDU PANAS ATAU TEFLON SEBENTAR UNTUK ANEKA STEAMBOAT IKAN DAN BAKSO.\"",
                  description: "CARA STEAMBOAT • OLAHAN IKAN",
                  icon: "assets/doodle-dimsum.svg",
                },
                {
                  order: 3,
                  title: "\"PANGGANG BEEF SLICE ATAU SAIKORO DI TEFLON PANAS SEBENTAR AGAR TETAP JUICY DAN TIDAK ALOT.\"",
                  description: "CARA PANGGANG • BEEF SLICE & SAIKORO",
                  icon: "assets/doodle-skewer.svg",
                },
                {
                  order: 4,
                  title: "\"KUPAS SELONGSONG PLASTIK BILA DISARANKAN PADA KEMASAN SEBELUM SOSIS DIBAKAR ATAU DIGORENG.\"",
                  description: "TIPS MASAK • ANEKA SOSIS",
                  icon: "assets/doodle-frost.svg",
                },
                {
                  order: 5,
                  title: "\"HUBUNGI ADMIN WHATSAPP UNTUK UPDATE STOK HARIAN DAN DAFTAR HARGA ECER, GROSIR, MAUPUN PARTAI.\"",
                  description: "INFO PEMESANAN • UPDATE HARIAN",
                  icon: "assets/doodle-nugget.svg",
                },
              ],
            },
          ],
        },
        {
          type: "delivery",
          order: 7,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "STOK LAUK BEKU, SIAP PACKING & PICKUP.",
              subtitle: "ORDER & PICKUP PRAKTIS",
              description:
                "Pilih menu favoritmu dan kirim daftar pesanan ke WhatsApp admin. Barang kami siapkan rapi, lalu kamu tinggal ambil di toko atau pesan kurir instan (Grab/Gojek) sendiri.",
              image_url: "assets/prod-salam-crispy-nugget.webp",
              extra: {
                phone_brand: "FROSTY FROZEN",
                phone_caption: "Katalog Siap Packing",
                phone_tag: "SIAP PICKUP / OJOL",
                badge_prefix: "Pesan via",
                map_badge_prefix: "Lokasi di",
              },
              items: [
                {
                  order: 0,
                  title: "WhatsApp",
                  description:
                    "https://wa.me/62881082733769?text=Halo%20admin%20Frosty%20Frozen%2C%20saya%20ingin%20tanya%20stok%20%26%20pesan%20frozen%20food",
                  icon: "whatsapp",
                },
                {
                  order: 1,
                  title: "Titik Jemput Maps",
                  description: "https://maps.app.goo.gl/ZeMLhXe6j7VT9TYC8?g_st=iw",
                  icon: "maps",
                },
              ],
            },
          ],
        },
        {
          type: "footer",
          order: 8,
          is_active: true,
          blocks: [
            {
              order: 0,
              title: "FROSTY",
              subtitle: "KUNJUNGI ATAU HUBUNGI KAMI",
              description: "2026 Frosty Frozen. Hak cipta dilindungi.",
              image_url: "assets/doodle-dimsum.svg",
              extra: {
                links_heading: "MENU CEPAT",
                info_heading: "INFORMASI",
                social_heading: "IKUTI KAMI",
                sticker_mid: "assets/doodle-skewer.svg",
                maps_url: "https://maps.app.goo.gl/ZeMLhXe6j7VT9TYC8?g_st=iw",
                wa_base_url: "https://wa.me/",
                terms_label: "Syarat Pesanan",
                terms_body:
                  "Pastikan alamat pengantaran dan nomor penerima aktif selama pengiriman agar paket beku diterima dalam kondisi dingin optimal.",
                privacy_label: "Privasi Data",
                privacy_body:
                  "Nama, nomor WhatsApp, dan alamat pengiriman hanya digunakan untuk memproses pesanan Anda.",
                modal_close: "Tutup jendela informasi",
                nav_links: [
                  { label: "BERANDA", href: "#top" },
                  { label: "MENU FAVORIT", href: "#favorites" },
                  { label: "KEUNGGULAN", href: "#why-frosty" },
                  { label: "SEWA KOMPOR", href: "#sewa-kompor" },
                  { label: "TESTIMONI", href: "#breakdown" },
                  { label: "ORDER & PICKUP", href: "#delivery" },
                ],
                social_links: [
                  {
                    platform: "TikTok",
                    label: "@frosty.frozenfood",
                    href: "https://www.tiktok.com/@frosty.frozenfood?_r=1&_t=ZS-9Bq3jiOXJbD",
                  },
                ],
              },
              items: [
                {
                  order: 0,
                  title: "FROSTY FROZEN",
                  description:
                    "Jl. Kawi, Krajan, Jenggawah, Kec. Jenggawah, Kabupaten Jember, Jawa Timur 68171 | 0881-0827-33769 | Senin – Sabtu: 06.00 – 21.00 WIB | Minggu: 06.00 – 18.30 WIB",
                  icon: "assets/doodle-nugget.svg",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default site;
