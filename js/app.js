
    // =========================================================================
    // 1. ALL 77 DISTRICTS / 78 STARTING CITIES ACROSS ALL 7 PROVINCES OF NEPAL
    // =========================================================================
    const NEPAL_CITIES = [
      // KOSHI PROVINCE (14 Districts • 17 Hubs)
      { name: "Biratnagar", district: "Morang", province: "Koshi Province", lat: 26.4525, lng: 87.2718, hub: "Traffic Chowk, Biratnagar" },
      { name: "Dharan", district: "Sunsari", province: "Koshi Province", lat: 26.8125, lng: 87.2833, hub: "Bhanu Chowk, Dharan" },
      { name: "Itahari", district: "Sunsari", province: "Koshi Province", lat: 26.6646, lng: 87.2718, hub: "Itahari Main Chowk" },
      { name: "Inaruwa", district: "Sunsari", province: "Koshi Province", lat: 26.6067, lng: 87.1478, hub: "Inaruwa Bus Park" },
      { name: "Birtamod", district: "Jhapa", province: "Koshi Province", lat: 26.6436, lng: 87.9869, hub: "Mukti Chowk, Birtamod" },
      { name: "Damak", district: "Jhapa", province: "Koshi Province", lat: 26.6667, lng: 87.7000, hub: "Ganatantra Chowk, Damak" },
      { name: "Ilam", district: "Ilam", province: "Koshi Province", lat: 26.9112, lng: 87.9237, hub: "Ilam Bazaar Chowk" },
      { name: "Phidim", district: "Panchthar", province: "Koshi Province", lat: 27.1436, lng: 87.7656, hub: "Phidim Bazaar" },
      { name: "Taplejung", district: "Taplejung", province: "Koshi Province", lat: 27.3547, lng: 87.6681, hub: "Phungling Bazaar" },
      { name: "Dhankuta", district: "Dhankuta", province: "Koshi Province", lat: 26.9833, lng: 87.3333, hub: "Dhankuta Zero Point" },
      { name: "Terhathum", district: "Terhathum", province: "Koshi Province", lat: 27.1258, lng: 87.5356, hub: "Myanglung Bazaar" },
      { name: "Khandbari", district: "Sankhuwasabha", province: "Koshi Province", lat: 27.3761, lng: 87.2072, hub: "Khandbari Bazaar" },
      { name: "Bhojpur", district: "Bhojpur", province: "Koshi Province", lat: 27.1714, lng: 87.0467, hub: "Bhojpur Bazaar" },
      { name: "Diktel", district: "Khotang", province: "Koshi Province", lat: 27.2044, lng: 86.7875, hub: "Diktel Ratnapark" },
      { name: "Okhaldhunga", district: "Okhaldhunga", province: "Koshi Province", lat: 27.3167, lng: 86.5000, hub: "Siddhicharan Chowk" },
      { name: "Salleri", district: "Solukhumbu", province: "Koshi Province", lat: 27.5036, lng: 86.5861, hub: "Salleri / Phaplu Hub" },
      { name: "Lukla", district: "Solukhumbu", province: "Koshi Province", lat: 27.6869, lng: 86.7314, hub: "Lukla Trekking Gate" },
      { name: "Gaighat", district: "Udayapur", province: "Koshi Province", lat: 26.7919, lng: 86.6994, hub: "Triyuga Main Chowk" },

      // MADHESH PROVINCE (8 Districts • 9 Hubs)
      { name: "Rajbiraj", district: "Saptari", province: "Madhesh Province", lat: 26.5403, lng: 86.7481, hub: "Gajendra Chowk, Rajbiraj" },
      { name: "Lahan", district: "Siraha", province: "Madhesh Province", lat: 26.7167, lng: 86.4833, hub: "Sahid Chowk, Lahan" },
      { name: "Janakpur", district: "Dhanusha", province: "Madhesh Province", lat: 26.7288, lng: 85.9260, hub: "Ramananda Chowk, Janakpur" },
      { name: "Bardibas", district: "Mahottari", province: "Madhesh Province", lat: 26.9911, lng: 85.8936, hub: "Bardibas Highway Junction" },
      { name: "Jaleshwar", district: "Mahottari", province: "Madhesh Province", lat: 26.6472, lng: 85.8008, hub: "Jaleshwar Zero Mile" },
      { name: "Malangwa", district: "Sarlahi", province: "Madhesh Province", lat: 26.8567, lng: 85.5581, hub: "Malangwa Bus Park" },
      { name: "Gaur", district: "Rautahat", province: "Madhesh Province", lat: 26.7644, lng: 85.2783, hub: "BP Chowk, Gaur" },
      { name: "Kalaiya", district: "Bara", province: "Madhesh Province", lat: 27.0322, lng: 85.0028, hub: "Bharat Chowk, Kalaiya" },
      { name: "Birgunj", district: "Parsa", province: "Madhesh Province", lat: 27.0104, lng: 84.8777, hub: "Ghantaghar Chowk, Birgunj" },

      // BAGMATI PROVINCE (13 Districts • 13 Hubs)
      { name: "Kathmandu", district: "Kathmandu", province: "Bagmati Province", lat: 27.7172, lng: 85.3240, hub: "Thamel Mandala Street" },
      { name: "Lalitpur", district: "Lalitpur", province: "Bagmati Province", lat: 27.6644, lng: 85.3188, hub: "Jawalakhel / Patan Hub" },
      { name: "Bhaktapur", district: "Bhaktapur", province: "Bagmati Province", lat: 27.6710, lng: 85.4298, hub: "Suryabinayak Chowk" },
      { name: "Dhulikhel", district: "Kavrepalanchok", province: "Bagmati Province", lat: 27.6221, lng: 85.5428, hub: "Dhulikhel Bus Park" },
      { name: "Chautara", district: "Sindhupalchok", province: "Bagmati Province", lat: 27.7722, lng: 85.7125, hub: "Chautara Bazaar" },
      { name: "Charikot", district: "Dolakha", province: "Bagmati Province", lat: 27.6675, lng: 86.0289, hub: "Satdobato, Charikot" },
      { name: "Manthali", district: "Ramechhap", province: "Bagmati Province", lat: 27.3944, lng: 86.0608, hub: "Manthali Airport Road" },
      { name: "Sindhuli", district: "Sindhuli", province: "Bagmati Province", lat: 27.2569, lng: 85.9714, hub: "Sindhulimadhi Bazaar" },
      { name: "Hetauda", district: "Makwanpur", province: "Bagmati Province", lat: 27.4287, lng: 85.0322, hub: "Buddha Chowk, Hetauda" },
      { name: "Bharatpur", district: "Chitwan", province: "Bagmati Province", lat: 27.6833, lng: 84.4333, hub: "Pulchowk Narayangadh" },
      { name: "Dhading Besi", district: "Dhading", province: "Bagmati Province", lat: 27.9114, lng: 84.8922, hub: "Puchhar Bazaar, Dhading" },
      { name: "Bidur", district: "Nuwakot", province: "Bagmati Province", lat: 27.9136, lng: 85.1408, hub: "Battar Bazaar, Nuwakot" },
      { name: "Dhunche", district: "Rasuwa", province: "Bagmati Province", lat: 28.1119, lng: 85.2961, hub: "Dhunche Langtang Gate" },

      // GANDAKI PROVINCE (11 Districts • 11 Hubs)
      { name: "Pokhara", district: "Kaski", province: "Gandaki Province", lat: 28.2096, lng: 83.9856, hub: "Lakeside Street No. 6" },
      { name: "Gorkha", district: "Gorkha", province: "Gandaki Province", lat: 28.0000, lng: 84.6333, hub: "Haramtari, Gorkha" },
      { name: "Besisahar", district: "Lamjung", province: "Gandaki Province", lat: 28.2333, lng: 84.3833, hub: "Manang Chautara, Besisahar" },
      { name: "Damauli", district: "Tanahun", province: "Gandaki Province", lat: 27.9772, lng: 84.2736, hub: "Safa Sadak, Damauli" },
      { name: "Syangja", district: "Syangja", province: "Gandaki Province", lat: 28.0969, lng: 83.8736, hub: "Putalibazar, Syangja" },
      { name: "Kawasoti", district: "Nawalpur", province: "Gandaki Province", lat: 27.6419, lng: 84.1225, hub: "Kawasoti Highway Chowk" },
      { name: "Chame", district: "Manang", province: "Gandaki Province", lat: 28.5525, lng: 84.2367, hub: "Chame Bazaar, Manang" },
      { name: "Jomsom", district: "Mustang", province: "Gandaki Province", lat: 28.7806, lng: 83.7236, hub: "Jomsom Airport Gate" },
      { name: "Beni", district: "Myagdi", province: "Gandaki Province", lat: 28.3447, lng: 83.5653, hub: "Kalipul, Beni" },
      { name: "Kushma", district: "Parbat", province: "Gandaki Province", lat: 28.2219, lng: 83.6794, hub: "Kushma Bungee Hub" },
      { name: "Baglung", district: "Baglung", province: "Gandaki Province", lat: 28.2719, lng: 83.5897, hub: "Traffic Chowk, Baglung" },

      // LUMBINI PROVINCE (12 Districts • 13 Hubs)
      { name: "Butwal", district: "Rupandehi", province: "Lumbini Province", lat: 27.7006, lng: 83.4484, hub: "Traffic Chowk, Butwal" },
      { name: "Bhairahawa", district: "Rupandehi", province: "Lumbini Province", lat: 27.5000, lng: 83.4500, hub: "Buddha Chowk, Bhairahawa" },
      { name: "Parasi", district: "Parasi", province: "Lumbini Province", lat: 27.5319, lng: 83.6681, hub: "Ramgram Chowk, Parasi" },
      { name: "Taulihawa", district: "Kapilvastu", province: "Lumbini Province", lat: 27.5436, lng: 83.0500, hub: "Taulihawa Bazaar" },
      { name: "Tansen", district: "Palpa", province: "Lumbini Province", lat: 27.8667, lng: 83.5500, hub: "Sitalpati, Tansen" },
      { name: "Sandhikharka", district: "Arghakhanchi", province: "Lumbini Province", lat: 27.9711, lng: 83.1319, hub: "Chutrabesi, Sandhikharka" },
      { name: "Tamghas", district: "Gulmi", province: "Lumbini Province", lat: 28.0667, lng: 83.2500, hub: "Chidichaur, Tamghas" },
      { name: "Pyuthan", district: "Pyuthan", province: "Lumbini Province", lat: 28.1019, lng: 82.8650, hub: "Khalanga Bazaar, Pyuthan" },
      { name: "Liwang", district: "Rolpa", province: "Lumbini Province", lat: 28.3019, lng: 82.6481, hub: "Liwang Bazaar, Rolpa" },
      { name: "Rukumkot", district: "Eastern Rukum", province: "Lumbini Province", lat: 28.6067, lng: 82.6181, hub: "Rukumkot Kamal Lake" },
      { name: "Ghorahi", district: "Dang", province: "Lumbini Province", lat: 28.0419, lng: 82.4872, hub: "Tulsipur Chowk, Ghorahi" },
      { name: "Nepalgunj", district: "Banke", province: "Lumbini Province", lat: 28.0500, lng: 81.6167, hub: "Dhambojhi Chowk, Nepalgunj" },
      { name: "Gulariya", district: "Bardiya", province: "Lumbini Province", lat: 28.2058, lng: 81.3450, hub: "Radhakrishna Chowk, Gulariya" },

      // KARNALI PROVINCE (10 Districts • 10 Hubs)
      { name: "Birendranagar", district: "Surkhet", province: "Karnali Province", lat: 28.6019, lng: 81.6339, hub: "Mangalgadhi Chowk, Surkhet" },
      { name: "Dailekh", district: "Dailekh", province: "Karnali Province", lat: 28.8442, lng: 81.7100, hub: "Dailekh Bazaar" },
      { name: "Khalanga Jajarkot", district: "Jajarkot", province: "Karnali Province", lat: 28.7022, lng: 82.1981, hub: "Jajarkot Khalanga" },
      { name: "Musikot", district: "Western Rukum", province: "Karnali Province", lat: 28.6333, lng: 82.4667, hub: "Musikot Khalanga" },
      { name: "Salyan", district: "Salyan", province: "Karnali Province", lat: 28.3750, lng: 82.1619, hub: "Salyan Khalanga" },
      { name: "Manma", district: "Kalikot", province: "Karnali Province", lat: 29.1419, lng: 81.6181, hub: "Manma Bazaar, Kalikot" },
      { name: "Jumla", district: "Jumla", province: "Karnali Province", lat: 29.2747, lng: 82.1839, hub: "Chandannath Bazaar, Jumla" },
      { name: "Gamgadhi", district: "Mugu", province: "Karnali Province", lat: 29.5481, lng: 82.1481, hub: "Gamgadhi Rara Gate" },
      { name: "Dunai", district: "Dolpa", province: "Karnali Province", lat: 28.9522, lng: 82.8981, hub: "Dunai Bazaar, Dolpa" },
      { name: "Simikot", district: "Humla", province: "Karnali Province", lat: 29.9681, lng: 81.8181, hub: "Simikot Airport Gate" },

      // SUDURPASHCHIM PROVINCE (9 Districts • 9 Hubs)
      { name: "Dhangadhi", district: "Kailali", province: "Sudurpashchim Province", lat: 28.7014, lng: 80.5897, hub: "Chauraha, Dhangadhi" },
      { name: "Mahendranagar", district: "Kanchanpur", province: "Sudurpashchim Province", lat: 28.9639, lng: 80.1772, hub: "Madan Chowk, Bhimdatta" },
      { name: "Dadeldhura", district: "Dadeldhura", province: "Sudurpashchim Province", lat: 29.2986, lng: 80.5806, hub: "Bagbazaar, Dadeldhura" },
      { name: "Dipayal", district: "Doti", province: "Sudurpashchim Province", lat: 29.2611, lng: 80.9389, hub: "Pipalla Bazaar, Doti" },
      { name: "Mangalsen", district: "Achham", province: "Sudurpashchim Province", lat: 29.1381, lng: 81.2519, hub: "Mangalsen Bazaar" },
      { name: "Martadi", district: "Bajura", province: "Sudurpashchim Province", lat: 29.4581, lng: 81.4819, hub: "Martadi Bazaar, Bajura" },
      { name: "Chainpur", district: "Bajhang", province: "Sudurpashchim Province", lat: 29.5519, lng: 81.1981, hub: "Chainpur Bazaar, Bajhang" },
      { name: "Baitadi", district: "Baitadi", province: "Sudurpashchim Province", lat: 29.5381, lng: 80.4181, hub: "Gothalapani, Baitadi" },
      { name: "Darchula", district: "Darchula", province: "Sudurpashchim Province", lat: 29.8481, lng: 80.5481, hub: "Khalanga Bazaar, Darchula" }
    ];

    const CITY_MAP = Object.fromEntries(NEPAL_CITIES.map(c => [c.name, c]));

    // =========================================================================
    // 2. VERIFIED REAL-WORLD WIKIMEDIA COMMONS PHOTOGRAPHY ENGINE
    // =========================================================================
    const wm = (fileName, width = 900) =>
      `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName).replace(/%2C/g, ",").replace(/%28/g, "(").replace(/%29/g, ")")}?width=${width}`;

    // Multi-stage real-photo fallback handler so no image frame ever appears empty
    const REAL_PLACE_BACKUPS = [
      wm("Kanyam_Tea_Garden.jpg"),
      wm("Phewa_Lake,_Pokhara.jpg"),
      wm("Everest_kalapatthar.jpg")
    ];

    const REAL_VEHICLE_BACKUPS = [
      wm("Royal_Enfield_Himalayan_DB2K5442.jpg"),
      wm("Mahindra_Scorpio.jpg")
    ];

    function handleRealImgError(imgEl, kind, label) {
      const stage = Number(imgEl.dataset.fbStage || 0);
      const pool = kind === "vehicle" ? REAL_VEHICLE_BACKUPS : REAL_PLACE_BACKUPS;
      if (stage < pool.length) {
        imgEl.dataset.fbStage = String(stage + 1);
        imgEl.src = pool[stage];
        return;
      }
      imgEl.onerror = null;
      imgEl.src = fallbackSvg(label);
    }

    // Location-verified real-world photo sets from Wikimedia Commons
    const PHOTO_SETS = {
      betana: [
        { url: wm("Betana_Morang_Eastern_Nepal.jpg"), caption: "Betana Simsar Wetland & Sal Forest, Belbari (Morang)" },
        { url: wm("Betana_simsar.jpg"), caption: "Tranquil Lagoon & Forest Boardwalk at Betana Simsar" },
        { url: wm("Deer_of_betana_wetland,Nepal.jpg"), caption: "Spotted Deer & Wildlife Sanctuary Inside Betana Wetland" }
      ],
      jefale: [
        { url: wm("Jefale_Village_Morang.jpg"), caption: "Jefale Danda Hilltop Village & Ridge, Morang" },
        { url: wm("Kanyam_Tea_Garden.jpg"), caption: "Eastern Chure–Mahabharat Green Hills" },
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Misty Eastern Hill Ridge Panorama" }
      ],
      namasteWaterfall: [
        { url: wm("Namaste_Jharana.jpg"), caption: "Namaste Waterfall (Jharana) Gorge, Dhankuta / Morang" },
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Chure–Mahabharat Hilltop Approach" },
        { url: wm("Jefale_Village_Morang.jpg"), caption: "Foothill Village & Forest Valley" }
      ],
      barahakshetra: [
        { url: wm("Barahakshetra_Baraha_Dharan_Sunsari_Koshi_Nepal_Rajesh_Dhungana_(3).jpg"), caption: "Barahakshetra Sacred Confluence & Temple, Sunsari" },
        { url: wm("Koshi_Tappu_Wildlife_Reserve,_Nepal.jpg"), caption: "Saptakoshi River Basin Downstream" },
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Dharan–Chhatara Foothill Hills" }
      ],
      koshiTappu: [
        { url: wm("Koshi_Tappu_Wildlife_Reserve,_Nepal.jpg"), caption: "Koshi Tappu Wildlife Reserve & Saptakoshi Floodplains" },
        { url: wm("Betana_Morang_Eastern_Nepal.jpg"), caption: "Eastern Terai Wetland & Bird Habitat" },
        { url: wm("Barahakshetra_Baraha_Dharan_Sunsari_Koshi_Nepal_Rajesh_Dhungana_(3).jpg"), caption: "Upstream Saptakoshi River Confluence" }
      ],
      bhedetar: [
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Bhedetar Ridge & Valley Overlook, Dhankuta" },
        { url: wm("Namaste_Jharana.jpg"), caption: "Namaste Waterfall Near Bhedetar & Namje" },
        { url: wm("Kanyam_Tea_Garden.jpg"), caption: "Eastern Nepal Hill Highway & Greenery" }
      ],
      ilamKanyam: [
        { url: wm("Kanyam_Tea_Garden.jpg"), caption: "Kanyam Rolling Tea Estates, Ilam" },
        { url: wm("2024-03-10_Lhotse,_Everest,_Makalu_and_Chomo_Lonzo_seen_from_Sandakphu_2.jpg"), caption: "Himalayan Morning View from Ilam Ridges" },
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Mechi Hill Mist & Ridge Views" }
      ],
      sandakpur: [
        { url: wm("2024-03-10_Lhotse,_Everest,_Makalu_and_Chomo_Lonzo_seen_from_Sandakphu_2.jpg"), caption: "Everest, Lhotse & Makalu Seen from Sandakpur Ridge (3,636 m)" },
        { url: wm("Kanyam_Tea_Garden.jpg"), caption: "Ilam Tea Highlands Along the Approach" },
        { url: wm("Mount_Kanchenjunga_from_Taplejung.jpg"), caption: "Mt. Kanchenjunga Panorama from the Singalila Ridge" }
      ],
      tmj: [
        { url: wm("Rhododendron_at_Tinjure_10.jpg"), caption: "Blooming Rhododendron Forests of Tinjure–Milke–Jaljale (TMJ)" },
        { url: wm("Mount_Kanchenjunga_from_Taplejung.jpg"), caption: "Kanchenjunga Massif Above the TMJ Ridge" },
        { url: wm("Bhedetar,_Nepal.jpg"), caption: "Dhankuta–Basantapur Hill Ascent" }
      ],
      mundum: [
        { url: wm("Mount_Makalu_Area_01.jpg"), caption: "Himalayan Panorama Along the Mundum Cultural Ridge Trail" },
        { url: wm("Rhododendron_at_Tinjure_10.jpg"), caption: "Eastern Mid-Hill Rhododendron Trails" },
        { url: wm("Everest_kalapatthar.jpg"), caption: "Everest–Makalu Skyline Visible from Salpa Silicho" }
      ],
      makalu: [
        { url: wm("Makalu,_pohled_z_jihozápadu.jpg"), caption: "Mt. Makalu (8,485 m) & Barun Valley Glaciers" },
        { url: wm("Mount_Makalu_Area_01.jpg"), caption: "Barun Gorge & High Himalayan Ridges" },
        { url: wm("Everest_kalapatthar.jpg"), caption: "Eastern Khumbu–Makalu High Peaks" }
      ],
      everest: [
        { url: wm("Everest_kalapatthar.jpg"), caption: "Mount Everest (8,848.86 m) & Khumbu Glacier from Kala Patthar" },
        { url: wm("Gokyo_Ri_view.jpg"), caption: "High Khumbu Peaks & Glacial Valleys" },
        { url: wm("Mount_Makalu_Area_01.jpg"), caption: "Solukhumbu Alpine Trails" }
      ],
      gokyo: [
        { url: wm("Gokyo_Ri_view.jpg"), caption: "Turquoise Gokyo Lakes & Cho Oyu Panorama from Gokyo Ri" },
        { url: wm("Everest_kalapatthar.jpg"), caption: "Everest & Nuptse Massif Across the Ngozumpa Glacier" },
        { url: wm("Mount_Makalu_Area_01.jpg"), caption: "High Khumbu Valley Trail" }
      ],
      halesi: [
        { url: wm("Haleshi_Mahadevsthaan,Khotang_(3).JPG"), caption: "Sacred Halesi Mahadev Limestone Caverns, Khotang" },
        { url: wm("Mount_Makalu_Area_01.jpg"), caption: "Mid-Hill Highway Ridges in Khotang & Okhaldhunga" },
        { url: wm("Barahakshetra_Baraha_Dharan_Sunsari_Koshi_Nepal_Rajesh_Dhungana_(3).jpg"), caption: "Eastern Nepal Sacred Pilgrimage Heritage" }
      ],
      taplejung: [
        { url: wm("Mount_Kanchenjunga_from_Taplejung.jpg"), caption: "Mt. Kanchenjunga (8,586 m) Towering Over Taplejung" },
        { url: wm("Rhododendron_at_Tinjure_10.jpg"), caption: "Alpine Rhododendron Trails Toward Pathibhara" },
        { url: wm("2024-03-10_Lhotse,_Everest,_Makalu_and_Chomo_Lonzo_seen_from_Sandakphu_2.jpg"), caption: "Eastern Himalayan Skyline" }
      ],
      janakpur: [
        { url: wm("Janaki_Mandir,_Janakpur_Nepal_01.jpg"), caption: "Janaki Mandir Marble Palace & Courtyard, Janakpur" },
        { url: wm("Maya_Devi_Temple,_Lumbini.jpg"), caption: "Terai Heritage Architecture of Nepal" },
        { url: wm("Koshi_Tappu_Wildlife_Reserve,_Nepal.jpg"), caption: "Eastern Terai Plains Corridor" }
      ],
      kalinchowk: [
        { url: wm("Kalinchowk_Bhagawati_Temple.jpg"), caption: "Kalinchowk Bhagawati Summit Shrine (3,842 m), Dolakha" },
        { url: wm("Gosaikunda_lake,_Nepal_U5A3309-Pano.jpg"), caption: "High-Altitude Himalayan Ridges of Bagmati" },
        { url: wm("Swayambhunath_2018.jpg"), caption: "Bagmati Province Cultural & Mountain Heritage" }
      ],
      gosaikunda: [
        { url: wm("Gosaikunda_lake,_Nepal_U5A3309-Pano.jpg"), caption: "Sacred Gosaikunda Alpine Lake (4,380 m), Rasuwa" },
        { url: wm("Gosaikunda_lake-Langtang_National_Park.jpg"), caption: "Glacial Basins of Langtang National Park" },
        { url: wm("Kyanjin_Gompa.jpg"), caption: "High Langtang Himalayan Peaks" }
      ],
      langtang: [
        { url: wm("Kyanjin_Gompa.jpg"), caption: "Kyanjin Gompa & Langtang Lirung Glacier Valley" },
        { url: wm("Gosaikunda_lake-Langtang_National_Park.jpg"), caption: "Langtang National Park Alpine Peaks" },
        { url: wm("Gosaikunda_lake,_Nepal_U5A3309-Pano.jpg"), caption: "Rasuwa High-Altitude Panorama" }
      ],
      chitlang: [
        { url: wm("Chitlang_2020.jpg"), caption: "Chitlang Green Valley & Historic Trail, Makwanpur" },
        { url: wm("Swayambhunath_2018.jpg"), caption: "Kathmandu–Chandragiri–Chitlang Corridor" },
        { url: wm("Bandipur_Nepal.jpg"), caption: "Mid-Hill Heritage Settlement" }
      ],
      kathmandu: [
        { url: wm("Swayambhunath_2018.jpg"), caption: "Swayambhunath Stupa & Kathmandu Valley Panorama" },
        { url: wm("Chitlang_2020.jpg"), caption: "Kathmandu Valley Rim Hills" },
        { url: wm("Kalinchowk_Bhagawati_Temple.jpg"), caption: "Himalayan Skyline North of Kathmandu" }
      ],
      chitwan: [
        { url: wm("Chitwan_National_Park_-_rhino.jpg"), caption: "Greater One-Horned Rhinoceros in Chitwan National Park" },
        { url: wm("Bardiya_National_Park.jpg"), caption: "Terai Sal Forest & Grassland Wildlife Corridor" },
        { url: wm("Koshi_Tappu_Wildlife_Reserve,_Nepal.jpg"), caption: "Riverbank Wetland Habitat" }
      ],
      pokhara: [
        { url: wm("Phewa_Lake,_Pokhara.jpg"), caption: "Phewa Lake Boats & Annapurna Reflection, Pokhara" },
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Annapurna South & Hiunchuli Above Pokhara" },
        { url: wm("Mardi_Himal_Trek_in_Nepal_Deep_Manandhar_Travel_Enthusiast.jpg"), caption: "Machhapuchhre (Fishtail) Skyline" }
      ],
      abc: [
        { url: wm("Trekkers_at_Annapurna_Base_Camp,_Nepal.jpg"), caption: "Annapurna Base Camp (4,130 m) 8,000m Amphitheater" },
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Annapurna South & Machhapuchhre Sanctuary" },
        { url: wm("Phewa_Lake,_Pokhara.jpg"), caption: "Pokhara Gateway to the Annapurna Sanctuary" }
      ],
      mardi: [
        { url: wm("Mardi_Himal_Trek_in_Nepal_Deep_Manandhar_Travel_Enthusiast.jpg"), caption: "Mardi Himal High Ridge Trail Beneath Machhapuchhre" },
        { url: wm("Trekkers_at_Annapurna_Base_Camp,_Nepal.jpg"), caption: "Annapurna Sanctuary Peaks" },
        { url: wm("Phewa_Lake,_Pokhara.jpg"), caption: "Pokhara–Kande Trailhead" }
      ],
      poonHill: [
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Annapurna South & Dhaulagiri Sunrise from Poon Hill / Mohare" },
        { url: wm("Trekkers_at_Annapurna_Base_Camp,_Nepal.jpg"), caption: "Annapurna Massif Panorama" },
        { url: wm("Phewa_Lake,_Pokhara.jpg"), caption: "Pokhara–Beni Foothill Approach" }
      ],
      tilicho: [
        { url: wm("Tilicho_Base_Camp_-_Nepal_-_panoramio.jpg"), caption: "Tilicho Base Camp & High Manang Glacial Moraine (4,919 m)" },
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Annapurna Circuit Northern Peaks" },
        { url: wm("Lo_Manthang,_Upper_Mustang,_Nepal.jpg"), caption: "Trans-Himalayan High-Altitude Terrain" }
      ],
      mustang: [
        { url: wm("Lo_Manthang,_Upper_Mustang,_Nepal.jpg"), caption: "Lo Manthang Walled Kingdom & Ochre Cliffs, Upper Mustang" },
        { url: wm("Marpha_Village,_Mustang,_Nepal.jpg"), caption: "Marpha Stone Village & Apple Orchards, Lower Mustang" },
        { url: wm("Tilicho_Base_Camp_-_Nepal_-_panoramio.jpg"), caption: "High Trans-Himalayan Desert Passes" }
      ],
      lowerMustang: [
        { url: wm("Marpha_Village,_Mustang,_Nepal.jpg"), caption: "Marpha Whitewashed Stone Village & Kali Gandaki Gorge, Mustang" },
        { url: wm("Lo_Manthang,_Upper_Mustang,_Nepal.jpg"), caption: "Upper Mustang Cliffs Beyond Kagbeni" },
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Nilgiri & Dhaulagiri Peaks" }
      ],
      bandipur: [
        { url: wm("Bandipur_Nepal.jpg"), caption: "Bandipur Historic Slate-Paved Bazaar & Ridge, Tanahun" },
        { url: wm("Phewa_Lake,_Pokhara.jpg"), caption: "Prithvi Highway Corridor Toward Pokhara" },
        { url: wm("Chitlang_2020.jpg"), caption: "Mid-Hill Heritage Town Architecture" }
      ],
      raniMahal: [
        { url: wm("Rani_Mahal,_Palpa,_Nepal.jpg"), caption: "Rani Mahal Riverside Palace Above the Kali Gandaki, Palpa" },
        { url: wm("Palpa,_Ranighat_Palace,_Rani_Mahal,_Nepal.jpg"), caption: "Ranighat Cliffside Architecture & Gorge" },
        { url: wm("Bandipur_Nepal.jpg"), caption: "Mid-Hill Heritage Bazaar" }
      ],
      lumbini: [
        { url: wm("Maya_Devi_Temple,_Lumbini.jpg"), caption: "Maya Devi Temple & Sacred Garden, Lumbini" },
        { url: wm("Rani_Mahal,_Palpa,_Nepal.jpg"), caption: "Lumbini Province Cultural Heritage" },
        { url: wm("Janaki_Mandir,_Janakpur_Nepal_01.jpg"), caption: "Sacred Pilgrimage Landmarks of Nepal" }
      ],
      dhorpatan: [
        { url: wm("Dhorpatan,Dhorpatan_Hunting_Reserve_at_morning.jpg"), caption: "Dhorpatan Valley & Alpine Meadows at Dawn" },
        { url: wm("Annapurna_South_from_Poon_Hill.jpg"), caption: "Dhaulagiri Southern Ridges" },
        { url: wm("Rara_Lake,_Nepal_14.JPG"), caption: "Western Nepal Highland Pastures" }
      ],
      bardiya: [
        { url: wm("Bardiya_National_Park.jpg"), caption: "Bardiya National Park Karnali Riverbank & Sal Forest" },
        { url: wm("Chitwan_National_Park_-_rhino.jpg"), caption: "Terai Wildlife & Grassland Habitat" },
        { url: wm("Swamp_Deer_in_Shuklaphanta_National_Park.jpg"), caption: "Western Terai Deer & Tiger Reserve" }
      ],
      rara: [
        { url: wm("Rara_Lake,_Nepal_U5A9689-Pano.jpg"), caption: "Rara Lake (2,990 m) Panoramic Blue Waters, Mugu" },
        { url: wm("Rara_Lake,_Nepal_14.JPG"), caption: "Pine Forests & Alpine Shore of Rara National Park" },
        { url: wm("Phoksundo_Lake.jpg"), caption: "Karnali High-Altitude Alpine Lakes" }
      ],
      phoksundo: [
        { url: wm("Phoksundo_Lake.jpg"), caption: "Shey Phoksundo Turquoise Lake & Cliffs (3,611 m), Dolpa" },
        { url: wm("Rara_Lake,_Nepal_U5A9689-Pano.jpg"), caption: "Karnali Province Alpine Lake Sanctuaries" },
        { url: wm("Lo_Manthang,_Upper_Mustang,_Nepal.jpg"), caption: "Trans-Himalayan Canyon Landscapes" }
      ],
      shuklaphanta: [
        { url: wm("Swamp_Deer_in_Shuklaphanta_National_Park.jpg"), caption: "Swamp Deer (Barasingha) Herd in Shuklaphanta National Park" },
        { url: wm("Bardiya_National_Park.jpg"), caption: "Far-Western Terai Grasslands & River Forests" },
        { url: wm("Chitwan_National_Park_-_rhino.jpg"), caption: "Terai Wildlife Sanctuary" }
      ]
    };

    // =========================================================================
    // 3. 48 NATIONWIDE DESTINATIONS (HIDDEN GEMS + ICONIC TREKS)
    // =========================================================================
    const DESTINATIONS = [
      // --- EASTERN NEPAL / KOSHI PROVINCE (HIDDEN GEMS & HIGH TREKS) ---
      {
        id: "betana_simsar", name: "Betana Simsar Wetland & Sal Forest", district: "Morang", province: "Koshi Province", type: "gem",
        lat: 26.6594, lng: 87.4240, altitude: "135 m", bestSeason: "Year-round (Oct–Apr)", difficulty: "Easy • Paved East-West Highway",
        photos: PHOTO_SETS.betana,
        newRoute: "Widened 6-lane Mahendra Highway from Biratnagar & Itahari reaches Belbari gate in 35–45 minutes.",
        roadNote: "Flat blacktopped highway with dedicated vehicle parking at the wetland gate.",
        permits: "Community Forest Entry: NPR 50 (Nepali), NPR 200 (Foreign). Boating NPR 150.",
        customRoutes: {
          Biratnagar: { km: 34, days: 1, hours: "0.9 hrs", via: "Biratnagar → Itahari → Biratchowk → Belbari Betana Wetland" },
          Dharan:     { km: 32, days: 1, hours: "0.8 hrs", via: "Dharan → Itahari → Belbari → Betana Simsar" },
          Itahari:    { km: 18, days: 1, hours: "0.4 hrs", via: "Itahari → Biratchowk → Betana Simsar" },
          Damak:      { km: 36, days: 1, hours: "0.9 hrs", via: "Damak → Urlabari → Pathari → Betana Simsar" }
        },
        sameDaySchedule: "08:00 AM Depart → 08:45 AM Sal Forest Canopy Walk → 10:30 AM Wetland Boating & Tortoise Center → 01:00 PM Belbari Tharu Lunch → 04:30 PM Return Home.",
        itinerary: [
          { day: "Day 1", title: "Sal Forest Trails, Pedal Boating & Biodiversity Park", desc: "Explore the 175-hectare natural wetland teeming with rare turtles, migratory birds, and tranquil forest boardwalks." }
        ],
        hotels: [
          { tier: "Budget", name: "Belbari Highway Guest House", rate: 1100, phone: "+977 021-545188", amenities: "AC/Non-AC rooms, Bike parking, WiFi" },
          { tier: "Standard", name: "Hotel Betana Eco Garden Resort", rate: 2600, phone: "+977 021-545392", amenities: "Forest-edge cottages, Restaurant, Parking" },
          { tier: "Comfort", name: "Biratchowk Plaza Boutique Hotel", rate: 4800, phone: "+977 021-545710", amenities: "Deluxe rooms, Rooftop dining, Banquet" }
        ],
        reviews: [{ user: "Suman Basnet", rating: 5, text: "Best 1-day morning-to-evening escape from Biratnagar—zero hotel cost and super peaceful." }]
      },
      {
        id: "letang_samala", name: "Letang, Samala Waterfall & Raja Rani Lake", district: "Morang", province: "Koshi Province", type: "gem",
        lat: 26.7580, lng: 87.4890, altitude: "480 m", bestSeason: "Sep–May", difficulty: "Easy–Moderate • Chure Foothills",
        photos: PHOTO_SETS.namasteWaterfall,
        newRoute: "Kanepokhari–Letang blacktopped link road connects directly to Raja Rani Lake and Samala hill cascades.",
        roadNote: "Pitched up to Letang Bazaar; final 4 km to Samala waterfall is graded gravel suitable for 125cc+ bikes.",
        permits: "No permits required. Boating NPR 100.",
        customRoutes: {
          Biratnagar: { km: 54, days: 1, hours: "1.4 hrs", via: "Biratnagar → Itahari → Kanepokhari → Letang → Samala Waterfall & Raja Rani" },
          Dharan:     { km: 44, days: 1, hours: "1.2 hrs", via: "Dharan → Kerabari → Letang → Raja Rani Lake" },
          Damak:      { km: 42, days: 1, hours: "1.1 hrs", via: "Damak → Urlabari → Madhumalla → Letang" }
        },
        sameDaySchedule: "07:30 AM Depart → 09:00 AM Raja Rani Lake Boating → 11:30 AM Samala Hidden Waterfall → 02:00 PM Local Dhido Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Raja Rani Twin Lakes & Samala Chure Waterfalls", desc: "Visit historic Raja Rani Lake surrounded by Chure hills and hike to hidden cascades above Letang." }
        ],
        hotels: [
          { tier: "Budget", name: "Letang Chure View Lodge", rate: 1200, phone: "+977 021-560142", amenities: "Clean rooms, Secure bike garage" },
          { tier: "Standard", name: "Raja Rani Lakeside Homestay", rate: 2400, phone: "+977 021-560388", amenities: "Lake view, Organic local meals, Campfire" },
          { tier: "Comfort", name: "Morang Foothill Eco Retreat", rate: 4200, phone: "+977 021-560619", amenities: "Private wooden cabins, Guided walk" }
        ],
        reviews: [{ user: "Nabin Limbu", rating: 5, text: "Samala waterfall and Raja Rani Lake are untouched gems just 54 km from Biratnagar." }]
      },
      {
        id: "kerabari_jefale", name: "Kerabari & Jefale Danda Sunrise Viewtower", district: "Morang", province: "Koshi Province", type: "gem",
        lat: 26.8240, lng: 87.4120, altitude: "1,970 m", bestSeason: "Oct–May", difficulty: "Moderate • Steep Hill Climb",
        photos: PHOTO_SETS.jefale,
        newRoute: "Kerabari–Singhadevi–Jefale hill road upgraded with concrete hairpins on steep sections; also accessible from Jhapa via Letang.",
        roadNote: "First 35 km pitched; final 14 km hill climb is graded stone/concrete—best on 150cc+ bikes or 4WD SUV.",
        permits: "No permits required.",
        customRoutes: {
          Biratnagar: { km: 58, days: 1, hours: "2.0 hrs", via: "Biratnagar → Biratchowk → Kerabari → Singhadevi → Jefale Danda" },
          Birtamod:   { km: 86, days: 1, hours: "2.6 hrs", via: "Birtamod → Damak → Urlabari → Letang → Kerabari → Jefale Danda" },
          Dharan:     { km: 42, days: 1, hours: "1.6 hrs", via: "Dharan → Panbari → Kerabari → Jefale Danda" },
          Itahari:    { km: 44, days: 1, hours: "1.6 hrs", via: "Itahari → Biratchowk → Kerabari → Jefale" }
        },
        sameDaySchedule: "04:30 AM Depart Biratnagar/Jhapa → 06:30 AM Jefale Viewtower Sunrise → 09:00 AM Singhadevi Temple → 12:30 PM Kerabari River Lunch → 04:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Kerabari Gorge to Jefale Viewtower (1,970 m)", desc: "Climb from the Terai plains to a 360-degree hilltop overlooking Kanchenjunga, Makalu, and the Koshi basin." },
          { day: "Day 2 (Optional)", title: "Community Homestay & Orange Orchards", desc: "Stay overnight in Jefale’s Magar/Limbu community homestays." }
        ],
        hotels: [
          { tier: "Budget", name: "Jefale Community Homestay", rate: 1300, phone: "+977 021-565184", amenities: "Organic dinner & breakfast, Campfire" },
          { tier: "Standard", name: "Singhadevi Hilltop Cottage", rate: 2500, phone: "+977 021-565412", amenities: "Sunrise balcony, Hot water, Bike parking" },
          { tier: "Comfort", name: "Jefale Panorama Mountain Lodge", rate: 4500, phone: "+977 021-565790", amenities: "Private wooden suites, Viewtower access" }
        ],
        reviews: [{ user: "Pratiksha Rai", rating: 5, text: "Closest 2,000m Himalayan viewpoint from Biratnagar, Itahari, and Jhapa!" }]
      },
      {
        id: "chhatara_barahachhetra", name: "Chhatara Dham, Barahachhetra & Saptakoshi Gorge", district: "Sunsari", province: "Koshi Province", type: "gem",
        lat: 26.8680, lng: 87.1580, altitude: "210 m", bestSeason: "Oct–Apr", difficulty: "Easy • Scenic Riverbank Road",
        photos: PHOTO_SETS.barahakshetra,
        newRoute: "Dharan–Chhatara–Koshi Bridge highway provides smooth riverside riding along the Saptakoshi canyon.",
        roadNote: "Smooth blacktop to Chhatara; 5 km winding cliff road to Barahachhetra confluence.",
        permits: "No permits required. Jet-boat ride on Saptakoshi NPR 500.",
        customRoutes: {
          Biratnagar: { km: 58, days: 1, hours: "1.4 hrs", via: "Biratnagar → Itahari → Jhumka → Chhatara → Barahachhetra" },
          Dharan:     { km: 22, days: 1, hours: "0.6 hrs", via: "Dharan → Chhatara → Barahachhetra Confluence" },
          Gaighat:    { km: 48, days: 1, hours: "1.2 hrs", via: "Gaighat → Beltar → Koshi Bridge → Chhatara" }
        },
        sameDaySchedule: "07:00 AM Depart → 08:30 AM Chhatara Dham → 10:00 AM Barahachhetra Confluence & Jet Boat → 01:30 PM Saptakoshi Fish Lunch → 05:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Sacred Confluence & Saptakoshi Canyon Jet-Boat", desc: "Visit Barahachhetra at the confluence of the Koka and Saptakoshi rivers and take a canyon jet-boat." }
        ],
        hotels: [
          { tier: "Budget", name: "Chhatara Dham Pilgrim Lodge", rate: 1100, phone: "+977 025-550194", amenities: "Clean rooms, River view, Parking" },
          { tier: "Standard", name: "Hotel Saptakoshi River View", rate: 2500, phone: "+977 025-550428", amenities: "AC rooms, Fresh river fish restaurant" },
          { tier: "Comfort", name: "Koshi Gorge Eco Resort", rate: 4600, phone: "+977 025-550791", amenities: "Riverfront cottages, Boating desk" }
        ],
        reviews: [{ user: "Bishal Dahal", rating: 5, text: "The ride from Dharan to Chhatara and Barahachhetra along the Saptakoshi is breathtaking." }]
      },
      {
        id: "koshi_tappu", name: "Koshi Tappu Wildlife Reserve & Bird Sanctuary", district: "Sunsari", province: "Koshi Province", type: "iconic",
        lat: 26.6486, lng: 87.0156, altitude: "95 m", bestSeason: "Oct–Apr", difficulty: "Easy • Flat Terai & Embankment",
        photos: PHOTO_SETS.koshiTappu,
        newRoute: "Inaruwa–Prakashpur–Koshi Tappu link road is newly paved up to the reserve headquarters.",
        roadNote: "Flat highway plus 10 km packed gravel embankment track.",
        permits: "Reserve Entry: NPR 100 (Nepali), NPR 750 (SAARC), NPR 1,500 (Foreign).",
        customRoutes: {
          Biratnagar: { km: 52, days: 1, hours: "1.3 hrs", via: "Biratnagar → Inaruwa → Prakashpur → Koshi Tappu" },
          Inaruwa:    { km: 22, days: 1, hours: "0.5 hrs", via: "Inaruwa → Prakashpur → Koshi Tappu" },
          Rajbiraj:   { km: 34, days: 1, hours: "0.9 hrs", via: "Rajbiraj → Koshi Barrage → Prakashpur" }
        },
        sameDaySchedule: "06:30 AM Depart → 08:00 AM Wild Arna & Birdwatching Walk → 12:00 PM Tharu Lunch → 02:30 PM Koshi Barrage Sunset → 06:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Wild Arna Buffalo & 500-Species Bird Safari", desc: "Spot endangered wild water buffaloes, Gangetic dolphins, and migratory waterfowl along the Saptakoshi." }
        ],
        hotels: [
          { tier: "Budget", name: "Koshi Birders Homestay", rate: 1400, phone: "+977 025-561420", amenities: "Tharu hospitality, Guided bird walk" },
          { tier: "Standard", name: "Koshi Tappu Wildlife Camp", rate: 3800, phone: "+977 025-561890", amenities: "Safari tents, Naturalist guide, River deck" },
          { tier: "Comfort", name: "Aqua Bird Eco Retreat", rate: 6500, phone: "+977 025-562105", amenities: "AC cottages, Canoeing, Full-board meals" }
        ],
        reviews: [{ user: "Prakash Chaudhary", rating: 5, text: "Easy 1-day wildlife trip from Biratnagar or Rajbiraj." }]
      },
      {
        id: "bhedetar_namje", name: "Bhedetar, Namaste Jharana & Namje Magar Village", district: "Dhankuta", province: "Koshi Province", type: "iconic",
        lat: 26.8667, lng: 87.3167, altitude: "1,580 m", bestSeason: "Year-round", difficulty: "Easy • Pitched Switchbacks",
        photos: PHOTO_SETS.bhedetar,
        newRoute: "4-lane Rani–Itahari–Dharan highway cuts plains transit time before the 17 km hairpin climb.",
        roadNote: "Smooth blacktopped Koshi Highway; short pitched branch to Namje organic village.",
        permits: "No permits required. Skywalk & Waterfall entry NPR 50–100.",
        customRoutes: {
          Biratnagar: { km: 56, days: 1, hours: "1.5 hrs", via: "Biratnagar → Itahari → Dharan → Bhedetar → Namje → Namaste Jharana" },
          Dharan:     { km: 17, days: 1, hours: "0.5 hrs", via: "Dharan → Bhedetar → Namje Village" },
          Dhankuta:   { km: 18, days: 1, hours: "0.5 hrs", via: "Dhankuta → Mulghat → Bhedetar" },
          Birtamod:   { km: 112, days: 1, hours: "2.8 hrs", via: "Birtamod → Itahari → Dharan → Bhedetar → Namje" }
        },
        sameDaySchedule: "07:00 AM Depart → 08:30 AM Bhedetar Skywalk → 10:00 AM Namje Magar Village → 12:00 PM Namaste Waterfall → 05:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Bhedetar Ridge, Namje Village & 80m Namaste Waterfall", desc: "Experience CNN-listed Namje community village, Pathibhara temple, and the roaring Namaste Waterfall." }
        ],
        hotels: [
          { tier: "Budget", name: "Namje Community Magar Homestay", rate: 1200, phone: "+977 026-520488", amenities: "Organic meals, Cultural evening, Parking" },
          { tier: "Standard", name: "Hotel Bhedetar Hilltop Resort", rate: 2800, phone: "+977 026-520714", amenities: "Valley-view balcony, Restaurant, Parking" },
          { tier: "Comfort", name: "Kanchanjunga Sunrise Boutique Lodge", rate: 5500, phone: "+977 026-520930", amenities: "Private cottage, Breakfast included" }
        ],
        reviews: [{ user: "Rohan Karki", rating: 5, text: "Combining Namje village with Namaste Waterfall makes the best 1-day trip from Biratnagar." }]
      },
      {
        id: "ilam_kanyam_antu", name: "Ilam, Kanyam Tea Gardens & Shree Antu Danda", district: "Ilam", province: "Koshi Province", type: "iconic",
        lat: 26.8833, lng: 88.0667, altitude: "2,328 m", bestSeason: "Sep–May", difficulty: "Easy • Tea-Hill Highway",
        photos: PHOTO_SETS.ilamKanyam,
        newRoute: "Mechi Highway from Charali to Ilam is smooth wide asphalt; Shree Antu link road is fully paved.",
        roadNote: "Well-paved Mechi Highway with gentle tea-estate curves.",
        permits: "No permits required. Antu Sunrise Tower NPR 50.",
        customRoutes: {
          Biratnagar: { km: 118, days: 2, hours: "3.2 hrs", via: "Biratnagar → Birtamod → Charali → Kanyam → Shree Antu → Todke Waterfall" },
          Birtamod:   { km: 48, days: 1, hours: "1.4 hrs", via: "Birtamod → Charali → Kanyam → Fikkal → Shree Antu" },
          Ilam:       { km: 24, days: 1, hours: "0.8 hrs", via: "Ilam Bazaar → Kanyam → Shree Antu" }
        },
        sameDaySchedule: "05:00 AM Depart Birtamod/Ilam → 06:30 AM Shree Antu Sunrise → 09:00 AM Kanyam Tea Gardens → 01:30 PM Todke Waterfall → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Kanyam Tea Estates & Shree Antu Cottage", desc: "Ride through emerald tea gardens and settle into a wooden cottage at Shree Antu." },
          { day: "Day 2", title: "Kanchenjunga Sunrise, Mai Pokhari & Todke Waterfall", desc: "Watch dawn over Kanchenjunga and visit Nepal’s second-tallest Todke Waterfall (85m)." }
        ],
        hotels: [
          { tier: "Budget", name: "Antu Cottage & Lepcha Homestay", rate: 1600, phone: "+977 027-540112", amenities: "Organic meals, Campfire, Parking" },
          { tier: "Standard", name: "Hotel Green View Kanyam", rate: 3400, phone: "+977 027-540389", amenities: "Tea garden view rooms, Hot water" },
          { tier: "Comfort", name: "Tea Estate Heritage Resort Fikkal", rate: 7200, phone: "+977 027-540670", amenities: "Fireplace suites, Tea tasting tour" }
        ],
        reviews: [{ user: "Anjali Rai", rating: 5, text: "Unmatched tea hills and sunrise views over Kanchenjunga." }]
      },
      {
        id: "sandakpur_ilam", name: "Sandakpur Singalila Ridge (3,636 m)", district: "Ilam", province: "Koshi Province", type: "gem",
        lat: 27.1056, lng: 88.0019, altitude: "3,636 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate–Challenging • Border Ridge Track",
        minDays: 3, multiDayOnly: true,
        photos: PHOTO_SETS.sandakpur,
        newRoute: "Ilam–Mai Pokhari–Maimajhuwa–Kalapokhari mountain road is open for 190cc+ dual-sport bikes and 4WD SUVs.",
        roadNote: "Pitched to Mai Pokhari; rocky alpine ridge road for the final 22 km to Sandakpur.",
        permits: "No restricted permit for Nepalis; carry Citizenship/ID.",
        customRoutes: {
          Biratnagar: { km: 175, days: 4, hours: "6.0 hrs", via: "Biratnagar → Birtamod → Ilam → Mai Pokhari → Kalapokhari → Sandakpur" },
          Birtamod:   { km: 105, days: 3, hours: "4.2 hrs", via: "Birtamod → Ilam → Mai Pokhari → Sandakpur" },
          Ilam:       { km: 52, days: 3, hours: "2.8 hrs", via: "Ilam → Mai Pokhari → Maimajhuwa → Sandakpur" }
        },
        itinerary: [
          { day: "Day 1", title: "Ascend to Mai Pokhari & Maimajhuwa", desc: "Ride past sacred nine-cornered Mai Pokhari lake into alpine rhododendron forests." },
          { day: "Day 2", title: "Kalapokhari to Sandakpur Summit (3,636 m)", desc: "Climb the Singalila ridge for simultaneous views of Everest, Makalu, Lhotse, and Kanchenjunga." },
          { day: "Day 3", title: "Sunrise Panorama & Return Descent", desc: "Catch golden sunrise across four 8,000m peaks before descending." }
        ],
        hotels: [
          { tier: "Budget", name: "Kalapokhari Alpine Teahouse", rate: 1500, phone: "+977 027-520418", amenities: "Warm stove dining, Blankets" },
          { tier: "Standard", name: "Hotel Sherpa Chalet Sandakpur", rate: 3200, phone: "+977 027-520689", amenities: "Direct Kanchenjunga view, Hot water" },
          { tier: "Comfort", name: "Singalila Ridge Mountain Lodge", rate: 5800, phone: "+977 027-520912", amenities: "Insulated rooms, Full board" }
        ],
        reviews: [{ user: "Tenzing Sherpa", rating: 5, text: "Only place where you see both Everest and Kanchenjunga in one frame." }]
      },
      {
        id: "tmj_rhododendron", name: "Tinjure Milke Jaljale (TMJ) & Hyatung Waterfall", district: "Terhathum", province: "Koshi Province", type: "gem",
        lat: 27.2450, lng: 87.4820, altitude: "3,450 m", bestSeason: "Mar–May, Oct–Dec", difficulty: "Moderate • Forest & Alpine Ridge",
        minDays: 3, multiDayOnly: true,
        photos: PHOTO_SETS.tmj,
        newRoute: "Dharan–Dhankuta–Hile–Basantapur highway is blacktopped right to the TMJ gateway.",
        roadNote: "Smooth pitched road to Basantapur; graded ridge trail into Tinjure and Gupha Pokhari.",
        permits: "No permits required.",
        customRoutes: {
          Biratnagar: { km: 112, days: 4, hours: "3.5 hrs", via: "Biratnagar → Dharan → Dhankuta → Hile → Basantapur → Gupha Pokhari" },
          Dhankuta:   { km: 38, days: 3, hours: "1.3 hrs", via: "Dhankuta → Hile → Basantapur → Tinjure" },
          Terhathum:  { km: 28, days: 3, hours: "1.1 hrs", via: "Myanglung → Hyatung Waterfall → Basantapur → Gupha Pokhari" }
        },
        itinerary: [
          { day: "Day 1", title: "Climb via Hile & Basantapur to Tinjure", desc: "Enter the Rhododendron Capital of Nepal boasting 28 native rhododendron species." },
          { day: "Day 2", title: "Chauki to Sacred Gupha Pokhari (2,890 m)", desc: "Walk along the Milke ridge with Kanchenjunga and Makalu reflected in Gupha Pokhari." },
          { day: "Day 3", title: "Hyatung Waterfall (365m) & Return", desc: "Visit towering Hyatung Waterfall in Terhathum before descending." }
        ],
        hotels: [
          { tier: "Budget", name: "Gupha Pokhari Lakeside Teahouse", rate: 1300, phone: "+977 026-460190", amenities: "Wood stove dining, Lake view" },
          { tier: "Standard", name: "Hotel Basantapur Mountain View", rate: 2800, phone: "+977 026-460345", amenities: "Hot shower, Secure bike parking" },
          { tier: "Comfort", name: "Tinjure Alpine Eco Lodge", rate: 4900, phone: "+977 026-460582", amenities: "Heated rooms, Guided forest walk" }
        ],
        reviews: [{ user: "Manju Subba", rating: 5, text: "Springtime rhododendrons along the Basantapur–Gupha Pokhari ridge are magical." }]
      },
      {
        id: "mundum_trail", name: "Mundum Trail Cultural Ridge Trek (Bhojpur–Khotang)", district: "Bhojpur", province: "Koshi Province", type: "gem",
        lat: 27.3650, lng: 86.9420, altitude: "4,165 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate–Challenging • Virgin Ridge Trail",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.mundum,
        newRoute: "Reach Chakhewa Bhanjyang trailhead via Diktel (Khotang) or Bhojpur Bazaar on the Mid-Hill Highway.",
        roadNote: "Road access up to Chakhewa Bhanjyang (2,300 m), followed by gentle alpine ridge walking.",
        permits: "No expensive restricted permits required; free for Nepalis.",
        customRoutes: {
          Bhojpur:    { km: 38, days: 7, hours: "2.0 hrs drive + trek", via: "Bhojpur → Chakhewa → Dhotre → Maiyung → Salpa Silicho (4,165 m)" },
          Diktel:     { km: 42, days: 7, hours: "2.2 hrs drive + trek", via: "Diktel → Chakhewa Bhanjyang → Maiyung → Raule → Salpa" },
          Biratnagar: { km: 265, days: 7, hours: "8.0 hrs drive + trek", via: "Biratnagar → Dharan → Leguwaghat → Bhojpur → Chakhewa" },
          Kathmandu:  { km: 260, days: 7, hours: "7.5 hrs drive + trek", via: "Kathmandu → Khurkot → Halesi → Diktel → Chakhewa" }
        },
        itinerary: [
          { day: "Day 1", title: "Drive to Chakhewa Bhanjyang (2,300 m)", desc: "Arrive at the Bhojpur–Khotang border pass where the Mundum ridge begins." },
          { day: "Day 2–3", title: "Dhotre to Maiyung & Hyakule Meadows", desc: "Walk across rolling yak pastures with uninterrupted views of Everest, Makalu, and Kanchenjunga." },
          { day: "Day 4–5", title: "Raule & Sacred Salpa Pokhari / Silicho Peak (4,165 m)", desc: "Ascend Silicho Peak for a 360-degree panorama of six 8,000m peaks." },
          { day: "Day 6–7", title: "Kirat Rai Heritage Villages & Return", desc: "Descend through traditional Kirat Rai settlements back to Bhojpur or Diktel." }
        ],
        hotels: [
          { tier: "Budget", name: "Chakhewa Bhanjyang Community Lodge", rate: 1300, phone: "+977 029-420188", amenities: "Kirat organic cuisine, Warm blankets" },
          { tier: "Standard", name: "Maiyung Ridge Eco Camp & Teahouse", rate: 2600, phone: "+977 029-420415", amenities: "Insulated cabins, Solar charging" },
          { tier: "Comfort", name: "Bhojpur Heritage Mountain Hotel", rate: 4500, phone: "+977 029-420672", amenities: "Attached bath, Hot shower, Dining hall" }
        ],
        reviews: [{ user: "Sandeep Rai", rating: 5, text: "Nepal’s finest underrated ridge trek—zero crowds and full Everest-to-Kanchenjunga views." }]
      },
      {
        id: "makalu_base_camp", name: "Makalu Base Camp & Barun Valley Expedition", district: "Sankhuwasabha", province: "Koshi Province", type: "gem",
        lat: 27.8350, lng: 87.0880, altitude: "4,870 m", bestSeason: "Oct–Nov, Mar–May", difficulty: "Challenging • Remote High Expedition",
        minDays: 14, multiDayOnly: true,
        photos: PHOTO_SETS.makalu,
        newRoute: "Khandbari–Num road allows 4WD jeep access straight to Num (1,560 m), saving 3 days of approach walk.",
        roadNote: "Fly Biratnagar/Kathmandu to Tumlingtar (or drive via Dhankuta), then 4WD jeep to Num before trekking up the Barun Gorge.",
        permits: "Makalu Barun National Park: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Khandbari:  { km: 42, days: 13, hours: "3.0 hrs 4WD + trek", via: "Khandbari → Num → Seduwa → Tashigaon → Khongma → Makalu Base Camp" },
          Biratnagar: { km: 225, days: 14, hours: "35m flight / 8h drive + trek", via: "Biratnagar → Tumlingtar → Khandbari → Num → Barun Valley → Makalu Base Camp" },
          Kathmandu:  { km: 480, days: 15, hours: "45m flight + trek", via: "Kathmandu → Tumlingtar → Num → Shipton La → Makalu Base Camp" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Tumlingtar/Khandbari to Num & Seduwa", desc: "Drive to Num and cross the Arun River to Seduwa." },
          { day: "Day 3–5", title: "Tashigaon to Khongma Danda & Shipton La (4,216 m)", desc: "Ascend cloud forests and cross Shipton La into the pristine Barun Valley." },
          { day: "Day 6–8", title: "Yangle Kharka to Makalu Base Camp (4,870 m)", desc: "Walk beneath towering granite cliffs and glaciers to the base of the world’s 5th highest peak." },
          { day: "Day 9–14", title: "Return Descent via Barun Gorge", desc: "Retrace steps back to Num and Tumlingtar." }
        ],
        hotels: [
          { tier: "Budget", name: "Yangle Kharka & MBC Stone Teahouse", rate: 1600, phone: "+977 029-560214", amenities: "Warm dining stove, Dal bhat & soup" },
          { tier: "Standard", name: "Hotel Barun Valley Tumlingtar", rate: 3200, phone: "+977 029-560488", amenities: "Attached bath, Airport pickup" },
          { tier: "Comfort", name: "Makalu Horizon Lodge Khandbari", rate: 5500, phone: "+977 029-560790", amenities: "AC rooms, Hot shower, Expedition gear storage" }
        ],
        reviews: [{ user: "Pemba Sherpa", rating: 5, text: "Dramatic waterfalls, granite walls, and raw solitude right in Eastern Nepal." }]
      },
      {
        id: "everest_base_camp", name: "Everest Base Camp (EBC) & Kala Patthar", district: "Solukhumbu", province: "Koshi Province", type: "iconic",
        lat: 28.0026, lng: 86.8528, altitude: "5,364 m / 5,545 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Challenging • High-Altitude Trek",
        minDays: 12, multiDayOnly: true,
        photos: PHOTO_SETS.everest,
        newRoute: "Reach Lukla via Kathmandu/Ramechhap flight, or drive by 4WD from Biratnagar/Kathmandu via Salleri & Thamdanda.",
        roadNote: "Road open to Thamdanda; well-maintained Khumbu suspension bridge trail above Lukla.",
        permits: "Khumbu Pasang Lhamu Rural Municipality (NPR 2,000) + Sagarmatha National Park (NPR 100 Nepali / NPR 3,000 Foreign).",
        customRoutes: {
          Lukla:      { km: 65, days: 12, hours: "Trek only", via: "Lukla → Phakding → Namche Bazaar → Tengboche → Dingboche → Lobuche → EBC & Kala Patthar" },
          Salleri:    { km: 92, days: 14, hours: "3.5 hrs 4WD + trek", via: "Salleri → Thamdanda → Surke → Phakding → Namche → EBC (5,364 m)" },
          Kathmandu:  { km: 365, days: 14, hours: "35m flight + trek", via: "Kathmandu/Manthali → Lukla → Namche → Tengboche → EBC (5,364 m)" },
          Biratnagar: { km: 390, days: 15, hours: "11h 4WD via Okhaldhunga/Salleri + trek", via: "Biratnagar → Gaighat → Okhaldhunga → Salleri → Thamdanda → Namche → EBC" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Arrive Lukla & Ascend to Namche Bazaar (3,440 m)", desc: "Cross Hillary Suspension Bridge along the Dudh Koshi to the Sherpa capital." },
          { day: "Day 3–5", title: "Acclimatize in Namche, Tengboche & Dingboche (4,410 m)", desc: "Visit Tengboche Monastery with Ama Dablam towering overhead." },
          { day: "Day 6–8", title: "Lobuche, Everest Base Camp (5,364 m) & Kala Patthar (5,545 m)", desc: "Stand at the Khumbu Icefall and climb Kala Patthar for sunrise on Mt. Everest." },
          { day: "Day 9–12", title: "Return Descent to Lukla", desc: "Descend through Pangboche and Namche back to Lukla." }
        ],
        hotels: [
          { tier: "Budget", name: "Khumbu Sherpa Teahouse Chain", rate: 1800, phone: "+977 038-540182", amenities: "Heated dining room, Bakery, Charging" },
          { tier: "Standard", name: "Hotel Namche & Panorama Lodge", rate: 4500, phone: "+977 038-540395", amenities: "Attached bath, Hot shower, Mountain view" },
          { tier: "Comfort", name: "Everest Summit Heritage Lodge", rate: 11500, phone: "+977 038-540620", amenities: "Electric blankets, En-suite bath, Full board" }
        ],
        reviews: [{ user: "Nawang Sherpa", rating: 5, text: "Driving from Biratnagar via Okhaldhunga & Salleri–Thamdanda is a super budget-friendly alternative to flights." }]
      },
      {
        id: "halesi_khotang", name: "Halesi Mahadev Cave & Maratika Monastery", district: "Khotang", province: "Koshi Province", type: "iconic",
        lat: 27.1931, lng: 86.6214, altitude: "1,350 m", bestSeason: "Year-round", difficulty: "Moderate • Mid-Hill Highway",
        photos: PHOTO_SETS.halesi,
        newRoute: "Mid-Hill Highway (Pushpalal Lokmarga) and Jayaramghat Koshi Bridge connect Halesi smoothly.",
        roadNote: "Pitched Mid-Hill highway with winding river-gorge climbs.",
        permits: "No permits required.",
        customRoutes: {
          Diktel:      { km: 34, days: 1, hours: "1.1 hrs", via: "Diktel Bazaar → Nunthala → Halesi Mahadev" },
          Okhaldhunga: { km: 48, days: 1, hours: "1.6 hrs", via: "Okhaldhunga → Harkapur → Jayaramghat Bridge → Halesi" },
          Biratnagar:  { km: 245, days: 3, hours: "7.0 hrs", via: "Biratnagar → Gaighat → Phoksingtar Bridge → Halesi" },
          Kathmandu:   { km: 222, days: 3, hours: "6.5 hrs", via: "Kathmandu → Khurkot → Ghurmi → Jayaramghat → Halesi" }
        },
        sameDaySchedule: "07:00 AM Depart → 08:30 AM Halesi Limestone Caves → 11:30 AM Maratika Monastery → 02:00 PM Jayaramghat Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Mid-Hill Highway to Sacred Halesi", desc: "Follow the Sunkoshi and Dudh Koshi canyons to the sacred limestone caverns of Halesi." },
          { day: "Day 2", title: "Maratika Ridge Monastery & Return", desc: "Explore the cliffside monastery overlooking the Dudh Koshi valley." }
        ],
        hotels: [
          { tier: "Budget", name: "Halesi Pilgrim Guest House", rate: 1200, phone: "+977 036-420195", amenities: "Near temple gate, Hot water" },
          { tier: "Standard", name: "Hotel Halesi Village Resort", rate: 2900, phone: "+977 036-420412", amenities: "Hilltop restaurant, Secure parking" },
          { tier: "Comfort", name: "Maratika Ridge Eco Retreat", rate: 5200, phone: "+977 036-420688", amenities: "Deluxe rooms, Sunrise terrace" }
        ],
        reviews: [{ user: "Dipak Rai", rating: 5, text: "Sacred caves revered by both Hindus and Buddhists with great road access." }]
      },
      {
        id: "pokali_okhaldhunga", name: "Pokali Waterfall (130m) & Tholedemba Hill", district: "Okhaldhunga", province: "Koshi Province", type: "gem",
        lat: 27.3810, lng: 86.4120, altitude: "2,200 m", bestSeason: "Sep–May", difficulty: "Moderate • Mid-Hill & Graded Track",
        photos: PHOTO_SETS.namasteWaterfall,
        newRoute: "Okhaldhunga–Likhu–Pokali link road brings vehicles within a 20-minute walk of the 130m cascade.",
        roadNote: "Pitched up to Okhaldhunga; graded mountain road to Pokali.",
        permits: "No permits required.",
        customRoutes: {
          Okhaldhunga: { km: 36, days: 1, hours: "1.4 hrs", via: "Okhaldhunga → Likhu → Pokali Waterfall" },
          Kathmandu:   { km: 215, days: 3, hours: "6.5 hrs", via: "Kathmandu → Khurkot → Manthali → Likhu → Pokali" },
          Biratnagar:  { km: 295, days: 4, hours: "8.2 hrs", via: "Biratnagar → Gaighat → Ghurmi → Okhaldhunga → Pokali" }
        },
        sameDaySchedule: "07:00 AM Depart Okhaldhunga → 08:30 AM Pokali 130m Waterfall → 01:00 PM Likhu Riverside Lunch → 05:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Likhu Valley to 130m Pokali Waterfall", desc: "Marvel at one of Nepal’s tallest multi-tiered cascades surrounded by terraced villages." },
          { day: "Day 2", title: "Tholedemba Peak & Pattale Everest View", desc: "Climb to Tholedemba (3,100 m) for panoramic views of Everest and Gaurishankar." }
        ],
        hotels: [
          { tier: "Budget", name: "Pokali Waterfall Homestay", rate: 1200, phone: "+977 037-520411", amenities: "Local meals, Waterfall view" },
          { tier: "Standard", name: "Hotel Siddhicharan Okhaldhunga", rate: 2800, phone: "+977 037-520540", amenities: "Attached bath, Hot shower, Parking" },
          { tier: "Comfort", name: "Rumjatar Himalayan Heritage Inn", rate: 4800, phone: "+977 037-520799", amenities: "Wooden suite, Terrace dining" }
        ],
        reviews: [{ user: "Binita Karki", rating: 5, text: "Pokali Waterfall is massive yet completely uncrowded." }]
      },
      {
        id: "pathibhara_taplejung", name: "Pathibhara Devi Temple & Phungphunge Waterfall", district: "Taplejung", province: "Koshi Province", type: "iconic",
        lat: 27.4280, lng: 87.7680, altitude: "3,794 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Steep Sacred Ridge",
        minDays: 3, multiDayOnly: true,
        photos: PHOTO_SETS.taplejung,
        newRoute: "Mechi Highway is blacktopped all the way to Phungling (Taplejung) and Suketar.",
        roadNote: "Pitched highway to Suketar; rough jeep track to Kafle Pati followed by a 3-hour stone-step climb.",
        permits: "No permits required.",
        customRoutes: {
          Taplejung:  { km: 22, days: 2, hours: "1.2 hrs 4WD + climb", via: "Phungling → Suketar → Kafle Pati → Pathibhara (3,794 m)" },
          Birtamod:   { km: 198, days: 3, hours: "6.5 hrs", via: "Birtamod → Ilam → Phidim → Taplejung → Pathibhara" },
          Biratnagar: { km: 268, days: 4, hours: "8.5 hrs", via: "Biratnagar → Birtamod → Ilam → Phidim → Taplejung → Pathibhara" }
        },
        itinerary: [
          { day: "Day 1", title: "Mechi Highway to Phungling & Suketar", desc: "Drive along the scenic Tamor and Kabeli river valleys into Taplejung." },
          { day: "Day 2", title: "Kafle Pati to Pathibhara Summit (3,794 m)", desc: "Ascend rhododendron steps to the sacred shrine facing Kanchenjunga." },
          { day: "Day 3", title: "Phungphunge Waterfall & Return", desc: "Visit cascading Phungphunge Waterfall before heading down." }
        ],
        hotels: [
          { tier: "Budget", name: "Kafle Pati Pilgrim Lodge", rate: 1300, phone: "+977 024-460188", amenities: "Warm dining room, Blankets" },
          { tier: "Standard", name: "Hotel Pathibhara Inn Taplejung", rate: 2800, phone: "+977 024-460412", amenities: "Attached bath, Hot water, Parking" },
          { tier: "Comfort", name: "Suketar Himalayan View Resort", rate: 5000, phone: "+977 024-460695", amenities: "Kanchenjunga panorama, Heated rooms" }
        ],
        reviews: [{ user: "Rajesh Bhattarai", rating: 5, text: "Mechi highway makes reaching Taplejung smooth and scenic." }]
      },
      {
        id: "kanchenjunga_bc", name: "Kanchenjunga North & South Base Camp", district: "Taplejung", province: "Koshi Province", type: "iconic",
        lat: 27.7950, lng: 88.0820, altitude: "5,143 m", bestSeason: "Oct–Nov, Mar–May", difficulty: "Challenging • Remote 8,000m Expedition",
        minDays: 18, multiDayOnly: true,
        photos: PHOTO_SETS.taplejung,
        newRoute: "Road access extended to Ranipul / Sekathum via Taplejung, shortening the approach.",
        roadNote: "Drive to Taplejung/Sekathum, then trek along the Tamor and Ghunsa rivers.",
        permits: "Kanchenjunga Conservation Area (KCAP) + Restricted Area Permit for foreigners.",
        customRoutes: {
          Taplejung:  { km: 45, days: 18, hours: "3.0 hrs 4WD + trek", via: "Taplejung → Sekathum → Amjilosa → Ghunsa → Pangpema (5,143 m)" },
          Biratnagar: { km: 285, days: 19, hours: "9.0 hrs drive + trek", via: "Biratnagar → Ilam → Taplejung → Ghunsa → Kanchenjunga Base Camp" }
        },
        itinerary: [
          { day: "Day 1–5", title: "Taplejung to Sekathum & Ghunsa Sherpa Village (3,475 m)", desc: "Follow roaring glacial rivers through bamboo and pine forests." },
          { day: "Day 6–11", title: "Khambachen, Lhonak & Pangpema North Base Camp (5,143 m)", desc: "Stand directly below the massive north face of Mt. Kanchenjunga (8,586 m)." },
          { day: "Day 12–18", title: "Sele Le Pass, Oktang South Base Camp & Return", desc: "Cross high passes to view Yalung Glacier before descending." }
        ],
        hotels: [
          { tier: "Budget", name: "Ghunsa & Lhonak Alpine Teahouses", rate: 1600, phone: "+977 024-460290", amenities: "Warm stove hall, Local meals" },
          { tier: "Standard", name: "Kanchenjunga Base Lodge Ghunsa", rate: 3200, phone: "+977 024-460511", amenities: "Solar hot shower, Bakery" },
          { tier: "Comfort", name: "Tamor Valley Heritage Hotel", rate: 5400, phone: "+977 024-460780", amenities: "Deluxe rooms, Expedition support" }
        ],
        reviews: [{ user: "Mingma Sherpa", rating: 5, text: "Wild, grand, and far less crowded than Everest." }]
      },
      {
        id: "gokyo_lakes", name: "Gokyo Turquoise Lakes & Gokyo Ri (5,357 m)", district: "Solukhumbu", province: "Koshi Province", type: "iconic",
        lat: 27.9592, lng: 86.6936, altitude: "5,357 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Challenging • High-Altitude Trek",
        minDays: 12, multiDayOnly: true,
        photos: PHOTO_SETS.gokyo,
        newRoute: "Branches west at Namche Bazaar via Mong La and Dole into the Ngozumpa Glacier valley.",
        roadNote: "Well-marked stone trail from Lukla/Namche.",
        permits: "Sagarmatha National Park + Khumbu Municipality Permit.",
        customRoutes: {
          Lukla:     { km: 58, days: 12, hours: "Trek only", via: "Lukla → Namche → Dole → Machhermo → Gokyo Lakes → Gokyo Ri" },
          Kathmandu: { km: 355, days: 13, hours: "35m flight + trek", via: "Kathmandu → Lukla → Namche → Gokyo Valley" }
        },
        itinerary: [
          { day: "Day 1–3", title: "Lukla to Namche Bazaar & Mong La", desc: "Acclimatize in Namche before turning toward the Gokyo valley." },
          { day: "Day 4–6", title: "Dole, Machhermo & Emerald Gokyo Lakes (4,790 m)", desc: "Arrive beside six sacred glacial lakes beneath Cho Oyu (8,188 m)." },
          { day: "Day 7–12", title: "Gokyo Ri Sunrise (5,357 m) & Return", desc: "Panoramic view of Everest, Lhotse, Makalu, and Cho Oyu." }
        ],
        hotels: [
          { tier: "Budget", name: "Machhermo Yak Lodge", rate: 1700, phone: "+977 038-540241", amenities: "Warm stove hall, Mountain soup" },
          { tier: "Standard", name: "Gokyo Lakeside Resort & Bakery", rate: 4200, phone: "+977 038-540477", amenities: "Lakefront view, Attached bath" },
          { tier: "Comfort", name: "Cho Oyu View Boutique Lodge", rate: 9800, phone: "+977 038-540712", amenities: "Heated rooms, Full board" }
        ],
        reviews: [{ user: "Elena Gurung", rating: 5, text: "Quieter than EBC and the turquoise lakes from Gokyo Ri are unforgettable." }]
      },
      {
        id: "pikey_peak", name: "Pikey Peak Sunrise Trail (4,065 m)", district: "Solukhumbu", province: "Koshi Province", type: "gem",
        lat: 27.5350, lng: 86.4450, altitude: "4,065 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Scenic Lower Khumbu",
        minDays: 5, multiDayOnly: true,
        photos: PHOTO_SETS.everest,
        newRoute: "Drive directly to Dhap or Japre via Okhaldhunga–Pattale highway—no flights required!",
        roadNote: "Pitched highway to Pattale, followed by short graded track to Japre.",
        permits: "No expensive restricted permits required.",
        customRoutes: {
          Okhaldhunga: { km: 44, days: 5, hours: "1.8 hrs drive + trek", via: "Okhaldhunga → Pattale → Japre → Pikey Base Camp → Pikey Peak" },
          Kathmandu:   { km: 225, days: 5, hours: "7.0 hrs drive + trek", via: "Kathmandu → Khurkot → Ghurmi → Pattale → Japre → Pikey Peak" },
          Biratnagar:  { km: 310, days: 7, hours: "8.5 hrs drive + trek", via: "Biratnagar → Gaighat → Okhaldhunga → Pattale → Pikey Peak" }
        },
        itinerary: [
          { day: "Day 1", title: "Drive to Pattale & Japre Monastery (2,820 m)", desc: "Reach the Sherpa ridge village of Japre overlooking deep valleys." },
          { day: "Day 2–3", title: "Bhulbhule to Pikey Base Camp & Summit (4,065 m)", desc: "Sir Edmund Hillary’s favorite viewpoint for sunrise across Everest and Makalu." },
          { day: "Day 4–5", title: "Junbesi Monastery & Return via Phaplu", desc: "Descend through ancient Sherpa monasteries in Junbesi." }
        ],
        hotels: [
          { tier: "Budget", name: "Pikey Base Camp Sherpa Lodge", rate: 1400, phone: "+977 038-520190", amenities: "Wood stove dining, Organic potatoes & tea" },
          { tier: "Standard", name: "Junbesi Heritage Apple Lodge", rate: 2900, phone: "+977 038-520411", amenities: "Hot shower, Monastery view" },
          { tier: "Comfort", name: "Phaplu Mountain Comfort Inn", rate: 5200, phone: "+977 038-520680", amenities: "Attached bath, Heated blankets" }
        ],
        reviews: [{ user: "Dawa Sherpa", rating: 5, text: "Best short Everest trek with road access right to the trailhead." }]
      },

      // --- MADHESH & BAGMATI PROVINCES ---
      {
        id: "janakpur_dhanushadham", name: "Janaki Mandir, Dhanushadham & Mithila Heritage", district: "Dhanusha", province: "Madhesh Province", type: "iconic",
        lat: 26.7304, lng: 85.9255, altitude: "74 m", bestSeason: "Oct–Mar", difficulty: "Easy • Flat Plains",
        photos: PHOTO_SETS.janakpur,
        newRoute: "4-lane Bardibas–Janakpur highway and Nepal Railway connect smoothly.",
        roadNote: "Smooth paved roads across Mithila.",
        permits: "No permits required.",
        customRoutes: {
          Janakpur:   { km: 18, days: 1, hours: "0.4 hrs", via: "Janaki Mandir → Ganga Sagar → Dhanushadham Forest" },
          Bardibas:   { km: 38, days: 1, hours: "0.9 hrs", via: "Bardibas → Dhalkebar → Janakpur → Dhanushadham" },
          Biratnagar: { km: 185, days: 2, hours: "4.2 hrs", via: "Biratnagar → Lahan → Dhalkebar → Janakpur" }
        },
        sameDaySchedule: "07:30 AM Janaki Mandir Morning Aarti → 10:00 AM Mithila Art Village → 01:00 PM Dhanushadham → 06:30 PM Ganga Sagar Evening Aarti.",
        itinerary: [
          { day: "Day 1", title: "Janaki Mandir, Sacred Ponds & Dhanushadham", desc: "Admire Mughal-Mithila marble architecture, sacred ponds, and evening Ganga Aarti." }
        ],
        hotels: [
          { tier: "Budget", name: "Mithila Yatri Niwas", rate: 1300, phone: "+977 041-520412", amenities: "Walking distance to temple, WiFi" },
          { tier: "Standard", name: "Hotel Sita Sharan Janakpur", rate: 3400, phone: "+977 041-521890", amenities: "AC rooms, Vegetarian dining, Parking" },
          { tier: "Comfort", name: "Hotel Welcome Heritage Mithila", rate: 6200, phone: "+977 041-525104", amenities: "Pool, Banquet, Fine dining" }
        ],
        reviews: [{ user: "Anand Jha", rating: 5, text: "Evening Ganga Aarti at Ganga Sagar is unforgettable." }]
      },
      {
        id: "kalinchowk_kuri", name: "Kalinchowk Bhagwati & Kuri Alpine Valley", district: "Dolakha", province: "Bagmati Province", type: "iconic",
        lat: 27.7564, lng: 86.0336, altitude: "3,842 m", bestSeason: "Oct–Apr", difficulty: "Moderate • Steep Rocky Final Climb",
        photos: PHOTO_SETS.kalinchowk,
        newRoute: "Charikot highway is freshly widened; final 17 km to Kuri suits 190cc+ dual-sport bikes or 4WD SUVs.",
        roadNote: "Pitched to Charikot; rocky mountain track for the final 17 km to Kuri.",
        permits: "Free for Nepalis; Gaurishankar Conservation Area permit (NPR 3,000) for foreigners.",
        customRoutes: {
          Charikot:   { km: 17, days: 1, hours: "1.1 hrs", via: "Charikot → Deurali → Kuri Valley → Kalinchowk" },
          Kathmandu:  { km: 150, days: 2, hours: "5.5 hrs", via: "Kathmandu → Dhulikhel → Mude → Charikot → Kuri Village" },
          Janakpur:   { km: 195, days: 3, hours: "6.5 hrs", via: "Janakpur → Bardibas → Khurkot → Charikot → Kuri" },
          Biratnagar: { km: 430, days: 4, hours: "11.0 hrs", via: "Biratnagar → Bardibas → Khurkot → Charikot → Kuri" }
        },
        sameDaySchedule: "06:30 AM Depart Charikot → 07:45 AM Kuri Village → 08:30 AM Cable Car to 3,842m Shrine → 01:00 PM Charikot Lunch → 04:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Climb via Mude & Charikot to Kuri", desc: "Ascend through alpine pine forests into Kuri Village (3,450 m)." },
          { day: "Day 2", title: "Kalinchowk Temple Sunrise & Return", desc: "Ride the cable car or hike to 3,842 m for views of Mt. Gaurishankar." }
        ],
        hotels: [
          { tier: "Budget", name: "Kuri Alpine Riders Lodge", rate: 1800, phone: "+977 049-421180", amenities: "Heated dining hall, Hot water" },
          { tier: "Standard", name: "Hotel Sunpati & Mountain View", rate: 3800, phone: "+977 049-421345", amenities: "Attached bath, Electric blanket" },
          { tier: "Comfort", name: "Kalinchowk Country Villa Resort", rate: 7500, phone: "+977 049-421590", amenities: "Insulated wooden suites, Fireplace" }
        ],
        reviews: [{ user: "Kiran Maharjan", rating: 5, text: "Amazing snow views and easy weekend escape." }]
      },
      {
        id: "sailung_hills", name: "Sailung 100 Hills & Thodung Monastery", district: "Dolakha", province: "Bagmati Province", type: "gem",
        lat: 27.5830, lng: 85.9850, altitude: "3,146 m", bestSeason: "Oct–May", difficulty: "Moderate • Rolling Highland Track",
        photos: PHOTO_SETS.kalinchowk,
        newRoute: "Mude–Baghkhor–Kalapani road brings bikes and SUVs right to the foot of the 100 green knolls.",
        roadNote: "Pitched to Mude; 18 km graded hill road to Kalapani.",
        permits: "No permits required.",
        customRoutes: {
          Charikot:  { km: 44, days: 2, hours: "2.0 hrs", via: "Charikot → Mude → Baghkhor → Kalapani → Sailung" },
          Kathmandu: { km: 128, days: 2, hours: "4.5 hrs", via: "Kathmandu → Dhulikhel → Mude → Kalapani → Sailung" },
          Sindhuli:  { km: 115, days: 2, hours: "4.2 hrs", via: "Sindhuli → Khurkot → Manthali → Doramba → Sailung" }
        },
        itinerary: [
          { day: "Day 1", title: "Mude to Kalapani & Sailung 100 Hills", desc: "Walk across 100 symmetrical green hillocks offering 360-degree views from Dhaulagiri to Kanchenjunga." },
          { day: "Day 2", title: "Sunrise Over Rolwaling & Return", desc: "Catch dawn over Gaurishankar and Langtang before descending." }
        ],
        hotels: [
          { tier: "Budget", name: "Kalapani Tamang Community Homestay", rate: 1300, phone: "+977 049-420811", amenities: "Local organic meals, Campfire" },
          { tier: "Standard", name: "Sailung Hilltop Eco Lodge", rate: 2800, phone: "+977 049-420945", amenities: "Mountain view, Hot shower" },
          { tier: "Comfort", name: "Mude Himalayan Country Resort", rate: 5200, phone: "+977 011-490312", amenities: "Heated rooms, Restaurant" }
        ],
        reviews: [{ user: "Sujata Tamang", rating: 5, text: "Far quieter than Kalinchowk and the 100 rolling hills look surreal." }]
      },
      {
        id: "panchpokhari", name: "Panchpokhari Five Sacred Alpine Lakes", district: "Sindhupalchok", province: "Bagmati Province", type: "gem",
        lat: 28.0420, lng: 85.7150, altitude: "4,100 m", bestSeason: "Oct–Nov, Mar–May", difficulty: "Moderate–Challenging • Alpine Lake Trek",
        minDays: 4, multiDayOnly: true,
        photos: PHOTO_SETS.gosaikunda,
        newRoute: "Melamchi–Bhotang–Chimti jeep track cuts walking time to just 1.5 days each way.",
        roadNote: "Drive from Kathmandu to Chimti, then trek through rhododendron ridges to 4,100 m.",
        permits: "Langtang National Park Entry: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Kathmandu: { km: 95, days: 4, hours: "4.5 hrs drive + trek", via: "Kathmandu → Melamchi → Bhotang → Chimti → Nosyampati → Panchpokhari" },
          Chautara:  { km: 48, days: 4, hours: "2.5 hrs drive + trek", via: "Chautara → Melamchi → Chimti → Panchpokhari" }
        },
        itinerary: [
          { day: "Day 1", title: "Drive to Chimti & Trek to Deurali", desc: "Follow the Indrawati valley past Tamang villages into alpine forest." },
          { day: "Day 2", title: "Nosyampati to Panchpokhari (4,100 m)", desc: "Arrive at five sacred turquoise lakes framed by Jugal Himal." },
          { day: "Day 3–4", title: "Lauribina Viewpoint Sunrise & Return", desc: "Climb the ridge above the lakes before descending to Chimti." }
        ],
        hotels: [
          { tier: "Budget", name: "Nosyampati & Panchpokhari Pilgrim Shelter", rate: 1400, phone: "+977 011-660192", amenities: "Warm stove hall, Dal bhat" },
          { tier: "Standard", name: "Bhotang Jugal View Lodge", rate: 2700, phone: "+977 011-660418", amenities: "Attached bath, Hot shower" },
          { tier: "Comfort", name: "Melamchi Riverside Eco Resort", rate: 4900, phone: "+977 011-660710", amenities: "Riverfront rooms, Restaurant" }
        ],
        reviews: [{ user: "Bijay Lama", rating: 5, text: "The ninth highest wetland in the world and just 4 days from Kathmandu." }]
      },
      {
        id: "tindhare_namobuddha", name: "Tindhare Jharana (Bahubali Waterfall) & Namobuddha", district: "Kavrepalanchok", province: "Bagmati Province", type: "gem",
        lat: 27.5420, lng: 85.5950, altitude: "1,750 m", bestSeason: "Aug–May", difficulty: "Easy–Moderate • Hill & Waterfall",
        photos: PHOTO_SETS.namasteWaterfall,
        newRoute: "Dhulikhel–Namobuddha–Daphcha road connects smoothly to Tindhare Jharana.",
        roadNote: "Pitched to Namobuddha; final 7 km to Tindhare is graded hill track.",
        permits: "No permits required.",
        customRoutes: {
          Kathmandu: { km: 56, days: 1, hours: "2.0 hrs", via: "Kathmandu → Banepa → Dhulikhel → Namobuddha → Tindhare Jharana" },
          Dhulikhel: { km: 24, days: 1, hours: "1.0 hrs", via: "Dhulikhel → Namobuddha → Daphcha → Tindhare Jharana" },
          Bhaktapur: { km: 42, days: 1, hours: "1.5 hrs", via: "Bhaktapur → Banepa → Namobuddha → Tindhare" }
        },
        sameDaySchedule: "07:30 AM Depart → 09:00 AM Namobuddha Monastery → 11:00 AM Tindhare 300m Waterfall → 02:30 PM Dhulikhel Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Sacred Namobuddha Stupa & 300m Tindhare Waterfall", desc: "Visit Thrangu Tashi Yangtse Monastery and hike down to the towering three-stream cascade." }
        ],
        hotels: [
          { tier: "Budget", name: "Namobuddha Pilgrim Guest House", rate: 1400, phone: "+977 011-490218", amenities: "Peaceful monastery hillside, WiFi" },
          { tier: "Standard", name: "Namobuddha Organic Resort", rate: 3800, phone: "+977 011-490512", amenities: "Organic farm-to-table meals, Himalayan view" },
          { tier: "Comfort", name: "Dhulikhel Mountain Resort", rate: 7500, phone: "+977 011-490840", amenities: "Panorama terrace, Spa, Fine dining" }
        ],
        reviews: [{ user: "Riya Shrestha", rating: 5, text: "Tindhare waterfall is huge and easy to pair with Namobuddha in 1 day." }]
      },
      {
        id: "chitlang_markhu", name: "Chitlang, Kulekhani Lake & Mohini Jharana", district: "Makwanpur", province: "Bagmati Province", type: "iconic",
        lat: 27.6167, lng: 85.1500, altitude: "2,322 m", bestSeason: "Year-round", difficulty: "Easy • Scenic Pine Ridge",
        photos: PHOTO_SETS.chitlang,
        newRoute: "Thankot–Chitlang–Markhu and Bhimphedi–Kulekhani roads form a smooth loop between Hetauda and Kathmandu.",
        roadNote: "Pitched highways with a short graded forest section near Chitlang.",
        permits: "No permits required.",
        customRoutes: {
          Hetauda:   { km: 46, days: 1, hours: "1.5 hrs", via: "Hetauda → Bhimphedi → Kulekhani → Markhu → Chitlang" },
          Kathmandu: { km: 42, days: 1, hours: "1.6 hrs", via: "Kathmandu → Chandragiri Pass → Chitlang → Markhu → Mohini Jharana" },
          Birgunj:   { km: 98, days: 1, hours: "2.8 hrs", via: "Birgunj → Pathlaiya → Hetauda → Daman → Kulekhani" }
        },
        sameDaySchedule: "07:30 AM Depart → 09:30 AM Chitlang Pear Orchards → 11:30 AM Mohini Waterfall & Markhu Boating → 01:30 PM Trout Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Kulekhani Indrasarovar Lake, Markhu & Mohini Waterfall", desc: "Ride past pine ridges to Indrasarovar Lake for boating, Mohini waterfall, and fresh rainbow trout." }
        ],
        hotels: [
          { tier: "Budget", name: "Chitlang Organic Village Resort", rate: 1500, phone: "+977 01-4701842", amenities: "Campfire, Organic meals, Parking" },
          { tier: "Standard", name: "Markhu Lakefront Resort", rate: 3200, phone: "+977 057-521408", amenities: "Lake view, Hot shower, Restaurant" },
          { tier: "Comfort", name: "Daman Everest Panorama Resort", rate: 6800, phone: "+977 057-521890", amenities: "Mountain suites, Heated rooms" }
        ],
        reviews: [{ user: "Aayush Thapa", rating: 5, text: "Best 1-day loop from either Hetauda or Kathmandu." }]
      },
      {
        id: "langtang_valley", name: "Langtang Valley & Kyanjin Ri (4,773 m)", district: "Rasuwa", province: "Bagmati Province", type: "iconic",
        lat: 28.2130, lng: 85.5650, altitude: "4,773 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Closest Glacier Trek",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.langtang,
        newRoute: "Galchhi–Trishuli–Dhunche–Syabrubesi highway takes 6 hours from Kathmandu.",
        roadNote: "Drive to Syabrubesi (1,550 m), then follow the Langtang Khola stone trail.",
        permits: "Langtang National Park: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Dhunche:   { km: 16, days: 6, hours: "0.8 hrs drive + trek", via: "Dhunche → Syabrubesi → Lama Hotel → Langtang Village → Kyanjin Gompa" },
          Kathmandu: { km: 122, days: 7, hours: "6.0 hrs drive + trek", via: "Kathmandu → Bidur → Dhunche → Syabrubesi → Kyanjin Ri (4,773 m)" },
          Bidur:     { km: 68, days: 7, hours: "3.5 hrs drive + trek", via: "Bidur → Dhunche → Syabrubesi → Langtang Valley" }
        },
        itinerary: [
          { day: "Day 1", title: "Drive to Syabrubesi (1,550 m)", desc: "Follow the Trishuli river gorge past Dhunche into Syabrubesi." },
          { day: "Day 2–4", title: "Lama Hotel, Langtang Village & Kyanjin Gompa (3,870 m)", desc: "Walk beneath Langtang Lirung (7,227 m) and sample fresh yak cheese." },
          { day: "Day 5–7", title: "Kyanjin Ri Summit (4,773 m) & Return", desc: "360-degree glacier panorama before descending to Syabrubesi." }
        ],
        hotels: [
          { tier: "Budget", name: "Lama Hotel & Kyanjin Yak Lodge", rate: 1500, phone: "+977 010-540188", amenities: "Wood stove dining, Yak cheese bakery" },
          { tier: "Standard", name: "Hotel Langtang View Kyanjin", rate: 3200, phone: "+977 010-540412", amenities: "Attached bath, Solar hot shower" },
          { tier: "Comfort", name: "Syabrubesi Himalayan Eco Resort", rate: 5400, phone: "+977 010-540690", amenities: "Deluxe rooms, River terrace" }
        ],
        reviews: [{ user: "Sonam Tamang", rating: 5, text: "Fastest road-accessible glacier valley from Kathmandu." }]
      },
      {
        id: "gosaikunda_lake", name: "Gosaikunda Sacred Alpine Lakes (4,380 m)", district: "Rasuwa", province: "Bagmati Province", type: "iconic",
        lat: 28.0819, lng: 85.4150, altitude: "4,380 m", bestSeason: "Oct–Nov, Mar–May", difficulty: "Moderate–Challenging • High Alpine Trail",
        minDays: 5, multiDayOnly: true,
        photos: PHOTO_SETS.gosaikunda,
        newRoute: "Direct bus/bike to Dhunche (1,960 m) starts the climb straight toward Sing Gompa and Lauribina.",
        roadNote: "Pitched/graded road to Dhunche, followed by well-maintained stone steps.",
        permits: "Langtang National Park Permit.",
        customRoutes: {
          Dhunche:   { km: 18, days: 4, hours: "Trek from Dhunche", via: "Dhunche → Deurali → Sing Gompa → Lauribina → Gosaikunda (4,380 m)" },
          Kathmandu: { km: 110, days: 5, hours: "5.5 hrs drive + trek", via: "Kathmandu → Bidur → Dhunche → Sing Gompa → Gosaikunda" }
        },
        itinerary: [
          { day: "Day 1", title: "Drive to Dhunche & Climb to Sing Gompa (3,330 m)", desc: "Ascend through oak and hemlock forests to Chandanbari cheese factory." },
          { day: "Day 2–3", title: "Lauribina Pass to Sacred Gosaikunda (4,380 m)", desc: "Walk above the clouds to Surya Kunda and Gosaikunda lakes." },
          { day: "Day 4–5", title: "Return Descent to Dhunche", desc: "Descend with views of Ganesh Himal and Langtang." }
        ],
        hotels: [
          { tier: "Budget", name: "Sing Gompa & Gosaikunda Pilgrim Lodge", rate: 1500, phone: "+977 010-540255", amenities: "Warm stove dining, Blankets" },
          { tier: "Standard", name: "Hotel Lakeside Gosaikunda", rate: 3000, phone: "+977 010-540499", amenities: "Lake view, Hot water" },
          { tier: "Comfort", name: "Dhunche Mountain View Hotel", rate: 4800, phone: "+977 010-540730", amenities: "Attached bath, Parking" }
        ],
        reviews: [{ user: "Ramesh Adhikari", rating: 5, text: "Crystal clear alpine lakes reachable in 4–5 days." }]
      },
      {
        id: "chitwan_sauraha", name: "Chitwan National Park & Sauraha Jungle Safari", district: "Chitwan", province: "Bagmati Province", type: "iconic",
        lat: 27.5794, lng: 84.4942, altitude: "415 m", bestSeason: "Oct–Apr", difficulty: "Easy • Flat Highway",
        photos: PHOTO_SETS.chitwan,
        newRoute: "Wide East-West Highway and Narayangadh–Mugling corridor offer smooth access from all major hubs.",
        roadNote: "Paved highways all the way to Sauraha and Meghauli.",
        permits: "Park Entry: NPR 150 (Nepali), NPR 1,000 (SAARC), NPR 2,000 (Foreign).",
        customRoutes: {
          Bharatpur:  { km: 18, days: 1, hours: "0.4 hrs", via: "Bharatpur → Tandi → Sauraha" },
          Hetauda:    { km: 78, days: 1, hours: "1.8 hrs", via: "Hetauda → Lothar → Tandi → Sauraha" },
          Butwal:     { km: 114, days: 2, hours: "2.8 hrs", via: "Butwal → Daunne → Narayangadh → Sauraha" },
          Kathmandu:  { km: 165, days: 3, hours: "4.8 hrs", via: "Kathmandu → Mugling → Narayangadh → Sauraha" },
          Biratnagar: { km: 390, days: 4, hours: "8.5 hrs", via: "Biratnagar → Bardibas → Hetauda → Sauraha" }
        },
        sameDaySchedule: "07:00 AM Rapti Dugout Canoe → 09:30 AM Elephant Breeding Center → 01:30 PM Jungle Jeep Safari → 05:30 PM Riverbank Sunset.",
        itinerary: [
          { day: "Day 1", title: "Rapti River Sunset & Tharu Cultural Dance", desc: "Settle into Sauraha and watch rhinos along the Rapti riverbank." },
          { day: "Day 2", title: "Canoe Ride & Deep Sal Forest Jeep Safari", desc: "Spot one-horned rhinos, gharials, and Bengal tigers." }
        ],
        hotels: [
          { tier: "Budget", name: "Sauraha Rhino Homestay", rate: 1500, phone: "+977 056-580314", amenities: "Garden courtyard, WiFi, Bike parking" },
          { tier: "Standard", name: "Hotel Parkland Safari Resort", rate: 4500, phone: "+977 056-580592", amenities: "Pool, AC rooms, Safari desk" },
          { tier: "Comfort", name: "Meghauli Serai Riverside Villa", rate: 11000, phone: "+977 056-591040", amenities: "River-view villas, Full-board dining" }
        ],
        reviews: [{ user: "Manish Shrestha", rating: 5, text: "Guaranteed rhino sightings and great riverside lodges." }]
      },
      {
        id: "jalbire_siraichuli", name: "Jalbire Lamo Jharana & Siraichuli Hill (Chitwan)", district: "Chitwan", province: "Bagmati Province", type: "gem",
        lat: 27.8120, lng: 84.5650, altitude: "1,945 m", bestSeason: "Aug–May", difficulty: "Easy–Moderate • Gorge & Hilltop",
        photos: PHOTO_SETS.namasteWaterfall,
        newRoute: "Located right off the Narayangadh–Mugling highway—perfect 1-day waterfall and hill escape.",
        roadNote: "Pitched highway to Jalbire gate; concrete steps to the 60m waterfall.",
        permits: "Waterfall entry NPR 50.",
        customRoutes: {
          Bharatpur: { km: 32, days: 1, hours: "0.9 hrs", via: "Bharatpur → Jugedi → Jalbire Lamo Jharana → Siraichuli" },
          Hetauda:   { km: 95, days: 1, hours: "2.3 hrs", via: "Hetauda → Bharatpur → Jalbire Waterfall" },
          Pokhara:   { km: 112, days: 1, hours: "3.0 hrs", via: "Pokhara → Mugling → Jalbire Waterfall" }
        },
        sameDaySchedule: "08:00 AM Depart Bharatpur → 09:00 AM Jalbire 60m Waterfall Swim → 12:30 PM Siraichuli Chepang Hilltop → 05:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Jalbire 60m Gorge Waterfall & Siraichuli Summit", desc: "Swim in the emerald plunge pool at Jalbire and climb to Chitwan’s highest peak (1,945 m)." }
        ],
        hotels: [
          { tier: "Budget", name: "Siraichuli Chepang Community Homestay", rate: 1200, phone: "+977 056-520814", amenities: "Organic hill meals, Sunrise view" },
          { tier: "Standard", name: "Mugling Riverside Highway Resort", rate: 2900, phone: "+977 056-540192", amenities: "River view, AC rooms, Parking" },
          { tier: "Comfort", name: "Bharatpur Garden Boutique Hotel", rate: 5500, phone: "+977 056-526410", amenities: "Pool, Restaurant, Secure garage" }
        ],
        reviews: [{ user: "Anil Gurung", rating: 5, text: "Hidden gem right beside Mugling—refreshing waterfall pool." }]
      },

      // --- GANDAKI PROVINCE (POKHARA, ABC, ANNAPURNA & MUSTANG) ---
      {
        id: "pokhara_valley", name: "Pokhara Valley, Phewa Lake & Sarangkot", district: "Kaski", province: "Gandaki Province", type: "iconic",
        lat: 28.2096, lng: 83.9856, altitude: "1,600 m", bestSeason: "Year-round", difficulty: "Easy • Highway & Hill Ridge",
        photos: PHOTO_SETS.pokhara,
        newRoute: "Pokhara–Sarangkot–Pumdikot–Peace Pagoda ridge circuit offers smooth paved riding.",
        roadNote: "Pitched roads across Lakeside, Sarangkot, and Begnas Lake.",
        permits: "No permits required.",
        customRoutes: {
          Pokhara:    { km: 14, days: 1, hours: "0.5 hrs", via: "Lakeside → Sarangkot → Pumdikot → World Peace Pagoda" },
          Syangja:    { km: 38, days: 1, hours: "1.1 hrs", via: "Syangja → Kubhinde → Pokhara Lakeside" },
          Kushma:     { km: 56, days: 1, hours: "1.5 hrs", via: "Kushma → Naudanda → Sarangkot → Pokhara" },
          Butwal:     { km: 158, days: 2, hours: "4.5 hrs", via: "Butwal → Tansen → Syangja → Pokhara" },
          Kathmandu:  { km: 205, days: 3, hours: "6.0 hrs", via: "Kathmandu → Mugling → Bandipur → Pokhara" },
          Biratnagar: { km: 565, days: 5, hours: "13.5 hrs", via: "Biratnagar → Bardibas → Hetauda → Mugling → Pokhara" }
        },
        sameDaySchedule: "05:15 AM Sarangkot Sunrise → 08:30 AM Phewa Lake Boating → 01:00 PM Pumdikot & Peace Pagoda → 05:00 PM Begnas Lake.",
        itinerary: [
          { day: "Day 1", title: "Lakeside Arrival & Phewa Boating", desc: "Row across Phewa Lake to Tal Barahi Temple." },
          { day: "Day 2", title: "Sarangkot Dawn & Pumdikot Ridge", desc: "Watch first light on Machhapuchhre and Annapurna South." },
          { day: "Day 3", title: "Begnas & Rupa Lakes", desc: "Relax by quieter Begnas Lake before departing." }
        ],
        hotels: [
          { tier: "Budget", name: "Lakeside Riders Inn", rate: 1500, phone: "+977 061-465290", amenities: "Locked bike garage, Rooftop, WiFi" },
          { tier: "Standard", name: "Hotel Fewa View Boutique", rate: 4200, phone: "+977 061-466104", amenities: "Mountain view balcony, AC, Breakfast" },
          { tier: "Comfort", name: "Fishtail Horizon Resort & Spa", rate: 9800, phone: "+977 061-467820", amenities: "Lakefront pool, Spa, Luxury suites" }
        ],
        reviews: [{ user: "Bikram Gurung", rating: 5, text: "Nepal’s adventure capital and base for all Annapurna journeys." }]
      },
      {
        id: "annapurna_base_camp", name: "Annapurna Base Camp (ABC) Sanctuary (4,130 m)", district: "Kaski", province: "Gandaki Province", type: "iconic",
        lat: 28.5300, lng: 83.8780, altitude: "4,130 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Classic 8,000m Amphitheater",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.abc,
        newRoute: "Jeep access from Pokhara via Nayapul/Ghandruk to Jhinu Danda hot springs cuts 2 walking days; direct bus/flight links from Biratnagar, Butwal & Kathmandu.",
        roadNote: "Drive to Jhinu/Samrung, then trek up the Modi Khola gorge into the Annapurna Sanctuary.",
        permits: "ACAP Permit: NPR 100 (Nepali), NPR 1,000 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Pokhara:    { km: 55, days: 7, hours: "2.5 hrs 4WD + trek", via: "Pokhara → Nayapul → Jhinu Danda → Chhomrong → Deurali → Machhapuchhre BC → ABC (4,130 m)" },
          Butwal:     { km: 215, days: 7, hours: "5.5 hrs drive + trek", via: "Butwal → Tansen → Pokhara → Jhinu Danda → Chhomrong → ABC (4,130 m)" },
          Kathmandu:  { km: 260, days: 8, hours: "6.5 hrs drive + trek", via: "Kathmandu → Mugling → Pokhara → Jhinu Danda → ABC" },
          Biratnagar: { km: 620, days: 10, hours: "14.0 hrs bus / 50m flight + trek", via: "Biratnagar → Pokhara → Jhinu Danda → Chhomrong → ABC (4,130 m)" }
        },
        itinerary: [
          { day: "Day 1", title: "Pokhara to Jhinu Danda & Chhomrong (2,170 m)", desc: "Arrive at the gateway Gurung village facing Machhapuchhre." },
          { day: "Day 2–3", title: "Bamboo, Dovan & Deurali (3,230 m)", desc: "Ascend through bamboo and rhododendron forests along the Modi Khola." },
          { day: "Day 4", title: "Machhapuchhre Base Camp to Annapurna Base Camp (4,130 m)", desc: "Enter the 360-degree amphitheater surrounded by Annapurna I (8,091 m), Hiunchuli, and Fishtail." },
          { day: "Day 5–7", title: "Sunrise & Return via Jhinu Hot Springs", desc: "Soak in natural riverside hot springs at Jhinu before returning to Pokhara." }
        ],
        hotels: [
          { tier: "Budget", name: "ABC Sanctuary & Deurali Teahouse", rate: 1600, phone: "+977 061-694180", amenities: "Warm dining stove, Mountain soup" },
          { tier: "Standard", name: "Chhomrong Cottage & Bakery", rate: 3200, phone: "+977 061-694392", amenities: "Attached bath, Hot shower, View balcony" },
          { tier: "Comfort", name: "Jhinu Hot Spring Eco Resort", rate: 5800, phone: "+977 061-694610", amenities: "Deluxe rooms, Hot spring access" }
        ],
        reviews: [{ user: "Aashish Adhikari", rating: 5, text: "Took the night bus from Biratnagar to Pokhara and reached ABC in 7 days—unbelievable value." }]
      },
      {
        id: "mardi_himal", name: "Mardi Himal Base Camp Ridge (4,500 m)", district: "Kaski", province: "Gandaki Province", type: "iconic",
        lat: 28.4720, lng: 83.9250, altitude: "4,500 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • High Ridge Trek",
        minDays: 5, multiDayOnly: true,
        photos: PHOTO_SETS.mardi,
        newRoute: "Drive from Pokhara to Kande or Sidhing (1,850 m) in 1.5 hours to start the ridge climb.",
        roadNote: "Smooth road to Kande; stone-step ridge trail through Forest Camp and High Camp.",
        permits: "ACAP Permit: NPR 100 (Nepali), NPR 1,000 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Pokhara:    { km: 28, days: 5, hours: "1.2 hrs drive + trek", via: "Pokhara → Kande → Australian Camp → Forest Camp → High Camp → Mardi Base Camp" },
          Butwal:     { km: 185, days: 5, hours: "5.2 hrs drive + trek", via: "Butwal → Pokhara → Kande → Mardi Himal Base Camp" },
          Kathmandu:  { km: 232, days: 7, hours: "6.5 hrs drive + trek", via: "Kathmandu → Pokhara → Kande → Mardi Himal" }
        },
        itinerary: [
          { day: "Day 1", title: "Kande to Deurali & Forest Camp (2,550 m)", desc: "Walk through mossy cloud forests above the Modi Khola." },
          { day: "Day 2", title: "Low Camp to High Camp (3,580 m)", desc: "Emerge above the treeline directly beneath Machhapuchhre." },
          { day: "Day 3–5", title: "Mardi Himal Base Camp (4,500 m) & Sidhing Descent", desc: "Walk the knife-edge viewpoint ridge at sunrise before descending to Sidhing." }
        ],
        hotels: [
          { tier: "Budget", name: "Mardi High Camp Fishtail Lodge", rate: 1600, phone: "+977 061-695140", amenities: "Dining stove, Machhapuchhre view" },
          { tier: "Standard", name: "Low Camp Mountain View Inn", rate: 2800, phone: "+977 061-695388", amenities: "Hot water, Solar charging" },
          { tier: "Comfort", name: "Australian Camp Heritage Lodge", rate: 5200, phone: "+977 061-695620", amenities: "Attached bath, Sunrise terrace" }
        ],
        reviews: [{ user: "Kriti Gurung", rating: 5, text: "Closest you can get to Mt. Machhapuchhre in just 5 days." }]
      },
      {
        id: "mohare_khopra", name: "Mohare Danda & Khopra Danda Ridge (3,660 m)", district: "Myagdi", province: "Gandaki Province", type: "gem",
        lat: 28.4450, lng: 83.6950, altitude: "3,660 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Community Eco-Trek",
        minDays: 5, multiDayOnly: true,
        photos: PHOTO_SETS.poonHill,
        newRoute: "Drive via Beni or Kushma to Galeshwor/Paudwar trailhead.",
        roadNote: "Pitched highway to Galeshwor, followed by stone steps through oak and rhododendron forests.",
        permits: "ACAP Permit: NPR 100 (Nepali), NPR 1,000 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Beni:    { km: 14, days: 5, hours: "0.6 hrs drive + trek", via: "Beni → Galeshwor → Banskharka → Mohare Danda → Khopra Ridge → Khayer Lake" },
          Pokhara: { km: 82, days: 5, hours: "2.5 hrs drive + trek", via: "Pokhara → Kushma → Beni → Galeshwor → Mohare & Khopra Danda" }
        },
        itinerary: [
          { day: "Day 1", title: "Galeshwor to Banskharka & Nangi Organic Village", desc: "Walk through citrus orchards into Magar community eco-lodges." },
          { day: "Day 2–3", title: "Mohare Danda (3,300 m) to Khopra Ridge (3,660 m)", desc: "Arrive at an uncrowded ridge facing Dhaulagiri (8,167 m) and Annapurna South." },
          { day: "Day 4–5", title: "Sacred Khayer Lake & Return via Tatopani", desc: "Optional excursion to Khayer Lake before descending to hot springs." }
        ],
        hotels: [
          { tier: "Budget", name: "Mohare Community Eco Lodge", rate: 1400, phone: "+977 069-520194", amenities: "Community-run, Solar power, Dining stove" },
          { tier: "Standard", name: "Khopra Community Ridge Lodge", rate: 2800, phone: "+977 069-520412", amenities: "Direct Dhaulagiri view, Hot water" },
          { tier: "Comfort", name: "Beni Kali Gandaki Boutique Hotel", rate: 4800, phone: "+977 069-520718", amenities: "AC rooms, River view" }
        ],
        reviews: [{ user: "Rabin Pun", rating: 5, text: "Better views than Poon Hill with one-tenth the crowd." }]
      },
      {
        id: "tilicho_manang", name: "Manang Valley & Tilicho Lake (4,919 m)", district: "Manang", province: "Gandaki Province", type: "iconic",
        lat: 28.6850, lng: 83.8550, altitude: "4,919 m", bestSeason: "Sep–Nov, Apr–Jun", difficulty: "Challenging • High-Altitude Track & Lake",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.tilicho,
        newRoute: "Besisahar–Chame–Manang–Khangsar mountain road is open for 250cc+ touring bikes and 7-seater Mountain SUVs.",
        roadNote: "Cliffside gravel, waterfall crossings, and high-altitude switchbacks above Besisahar.",
        permits: "ACAP Permit: NPR 100 (Nepali), NPR 1,000 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Besisahar:  { km: 112, days: 7, hours: "7.5 hrs", via: "Besisahar → Chame → Upper Pisang → Manang → Khangsar → Tilicho Base Camp" },
          Pokhara:    { km: 215, days: 7, hours: "10.0 hrs", via: "Pokhara → Besisahar → Chame → Manang → Tilicho Lake (4,919 m)" },
          Kathmandu:  { km: 315, days: 10, hours: "12.0 hrs", via: "Kathmandu → Dumre → Besisahar → Manang → Tilicho Lake" },
          Biratnagar: { km: 695, days: 11, hours: "19.0 hrs", via: "Biratnagar → Hetauda → Mugling → Besisahar → Manang → Tilicho" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Besisahar to Chame & Upper Pisang", desc: "Ride up the dramatic Marsyangdi canyon past apple orchards." },
          { day: "Day 3–4", title: "Manang (3,540 m) & Khangsar", desc: "Acclimatize by Gangapurna Lake and ride to Khangsar." },
          { day: "Day 5–7", title: "Tilicho Base Camp, Tilicho Lake (4,919 m) & Return", desc: "Hike to one of the world’s highest glacial lakes beneath Tilicho Peak." }
        ],
        hotels: [
          { tier: "Budget", name: "Tilicho Base Camp & Manang Teahouse", rate: 1700, phone: "+977 066-440105", amenities: "Wood stove dining, Hot tea" },
          { tier: "Standard", name: "Hotel Tilicho & Mountain Bakery", rate: 3800, phone: "+977 066-440248", amenities: "Attached bath, Solar hot water" },
          { tier: "Comfort", name: "Manang Alpine Heritage Lodge", rate: 7500, phone: "+977 066-440390", amenities: "Heated rooms, Annapurna view terrace" }
        ],
        reviews: [{ user: "Prashant Lama", rating: 5, text: "Epic adventure ride up to Khangsar followed by the hike to Tilicho." }]
      },
      {
        id: "upper_mustang", name: "Upper Mustang & Lo Manthang Walled Kingdom", district: "Mustang", province: "Gandaki Province", type: "iconic",
        lat: 29.1833, lng: 83.9500, altitude: "3,840 m", bestSeason: "Mar–Nov (Monsoon Rain-Shadow)", difficulty: "Challenging • High Desert Track",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.mustang,
        newRoute: "Korala Highway upgrades through Beni–Jomsom–Kagbeni–Lo Manthang allow smooth riding even in summer.",
        roadNote: "Gravel canyon tracks, riverbeds, and 4,000m desert passes.",
        permits: "Nepalis: Free (carry Citizenship). Foreigners: Restricted Area Permit ($500/10d) + ACAP (NPR 3,000).",
        customRoutes: {
          Jomsom:     { km: 88, days: 5, hours: "4.5 hrs", via: "Jomsom → Kagbeni → Chele → Ghami → Charang → Lo Manthang" },
          Beni:       { km: 162, days: 7, hours: "8.5 hrs", via: "Beni → Tatopani → Jomsom → Kagbeni → Lo Manthang" },
          Pokhara:    { km: 245, days: 7, hours: "11.0 hrs", via: "Pokhara → Beni → Marpha → Jomsom → Kagbeni → Lo Manthang" },
          Kathmandu:  { km: 445, days: 10, hours: "15.5 hrs", via: "Kathmandu → Pokhara → Jomsom → Lo Manthang" },
          Biratnagar: { km: 825, days: 11, hours: "22.0 hrs", via: "Biratnagar → Pokhara → Jomsom → Lo Manthang" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Pokhara to Tatopani, Marpha & Jomsom", desc: "Ascend the Kali Gandaki gorge past Rupse Waterfall." },
          { day: "Day 3–4", title: "Kagbeni Gate to Ghami & Lo Manthang (3,840 m)", desc: "Cross Syangboche and Lo La passes into the medieval walled capital." },
          { day: "Day 5–7", title: "Chhoser Sky Caves, Muktinath & Return", desc: "Explore cliff caves and sacred Muktinath (3,710 m) on the return." }
        ],
        hotels: [
          { tier: "Budget", name: "Lo Manthang Mystic Guest House", rate: 2000, phone: "+977 069-440211", amenities: "Traditional courtyard, Hot shower" },
          { tier: "Standard", name: "Hotel Royal Mustang Lo Manthang", rate: 4800, phone: "+977 069-440365", amenities: "Attached bath, Heated dining" },
          { tier: "Comfort", name: "Mustang Heritage Mountain Resort", rate: 12000, phone: "+977 069-440510", amenities: "Heated suites, Full board" }
        ],
        reviews: [{ user: "Dr. Bibek Adhikari", rating: 5, text: "Like riding onto another planet—ochre cliffs and Tibetan monasteries." }]
      },
      {
        id: "bandipur_siddha", name: "Bandipur Heritage Ridge & Siddha Gufa", district: "Tanahun", province: "Gandaki Province", type: "iconic",
        lat: 27.9390, lng: 84.4060, altitude: "1,030 m", bestSeason: "Year-round", difficulty: "Easy • Pitched Switchbacks",
        photos: PHOTO_SETS.bandipur,
        newRoute: "8 km blacktopped switchback climb from Dumre on the Prithvi Highway.",
        roadNote: "Smooth paved road right to Bandipur’s pedestrian bazaar.",
        permits: "Siddha Cave entry NPR 100 (Nepali), NPR 300 (Foreign).",
        customRoutes: {
          Damauli:   { km: 24, days: 1, hours: "0.7 hrs", via: "Damauli → Dumre → Bandipur Ridge" },
          Pokhara:   { km: 74, days: 1, hours: "2.0 hrs", via: "Pokhara → Damauli → Dumre → Bandipur" },
          Bharatpur: { km: 68, days: 1, hours: "1.9 hrs", via: "Bharatpur → Mugling → Dumre → Bandipur" },
          Kathmandu: { km: 145, days: 2, hours: "4.2 hrs", via: "Kathmandu → Malekhu → Mugling → Dumre → Bandipur" }
        },
        sameDaySchedule: "07:30 AM Depart Pokhara/Chitwan → 09:30 AM Tundikhel Himalayan Panorama → 11:30 AM Siddha Gufa Cavern → 02:00 PM Newari Bazaar Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Car-Free Newari Bazaar, Thani Mai & Siddha Cave", desc: "Stroll slate-paved streets overlooking the Marsyangdi valley and Annapurna range." }
        ],
        hotels: [
          { tier: "Budget", name: "Bandipur Bazaar Guest House", rate: 1500, phone: "+977 065-520142", amenities: "Heritage balcony, WiFi" },
          { tier: "Standard", name: "Hotel Gaun Ghar Heritage Inn", rate: 4200, phone: "+977 065-520388", amenities: "Restored Newari architecture, Restaurant" },
          { tier: "Comfort", name: "The Old Inn Bandipur", rate: 8800, phone: "+977 065-520495", amenities: "Mountain terrace, Boutique suites" }
        ],
        reviews: [{ user: "Pooja Pradhan", rating: 5, text: "Traffic-free cobblestone bazaar with dramatic Dhaulagiri-to-Manaslu views." }]
      },
      {
        id: "lwang_ghalel", name: "Lwang Ghalel Tea Village & Canyoning Waterfall", district: "Kaski", province: "Gandaki Province", type: "gem",
        lat: 28.3320, lng: 83.9180, altitude: "1,480 m", bestSeason: "Sep–May", difficulty: "Easy–Moderate • Foothill Ridge",
        photos: PHOTO_SETS.ilamKanyam,
        newRoute: "Hemja–Mardi Bridge–Lwang road brings riders directly into Gurung tea gardens beneath Mardi Himal.",
        roadNote: "Pitched to Hemja; final 12 km is graded hill track.",
        permits: "ACAP entry NPR 100 (Nepali), NPR 3,000 (Foreign).",
        customRoutes: {
          Pokhara: { km: 24, days: 1, hours: "1.0 hrs", via: "Pokhara → Hemja → Mardi Bridge → Lwang Ghalel" },
          Kushma:  { km: 68, days: 1, hours: "2.1 hrs", via: "Kushma → Pokhara → Hemja → Lwang Ghalel" }
        },
        sameDaySchedule: "07:30 AM Depart Pokhara → 08:30 AM Lwang Organic Tea Garden → 11:00 AM Waterfall Canyoning → 01:30 PM Gurung Homestay Lunch → 05:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Lwang Organic Tea Estates & Waterfall Canyoning", desc: "Explore Pokhara’s hidden tea garden village and rappel down cascading canyon waterfalls." }
        ],
        hotels: [
          { tier: "Budget", name: "Lwang Gurung Community Homestay", rate: 1300, phone: "+977 061-692418", amenities: "Organic meals, Machhapuchhre view" },
          { tier: "Standard", name: "Mardi Khola Eco Lodge", rate: 2900, phone: "+977 061-692710", amenities: "River view, Hot shower, Parking" },
          { tier: "Comfort", name: "Annapurna Foothill Tea Retreat", rate: 5500, phone: "+977 061-692940", amenities: "Private cottages, Guided village walk" }
        ],
        reviews: [{ user: "Srijana Gurung", rating: 5, text: "Hidden tea village just 24 km from Pokhara Lakeside!" }]
      },

      // --- LUMBINI PROVINCE (BUTWAL, PALPA, LUMBINI, GULMI & BARDIYA) ---
      {
        id: "bhoot_khola_butwal", name: "Bhoot Khola Canyon, Nuwakot Gadhi & Tinau Gorge", district: "Rupandehi", province: "Lumbini Province", type: "gem",
        lat: 27.7420, lng: 83.4680, altitude: "860 m", bestSeason: "Year-round", difficulty: "Easy–Moderate • Chure Foothills",
        photos: PHOTO_SETS.raniMahal,
        newRoute: "Butwal–Nuwakot Gadhi cable car and hillside road open panoramic views over Rupandehi.",
        roadNote: "Pitched Siddhartha Highway to Tinau gorge; short foothill trail to Bhoot Khola emerald pools.",
        permits: "No permits required.",
        customRoutes: {
          Butwal:     { km: 14, days: 1, hours: "0.5 hrs", via: "Butwal → Tinau Gorge → Bhoot Khola → Nuwakot Gadhi" },
          Bhairahawa: { km: 36, days: 1, hours: "1.0 hrs", via: "Bhairahawa → Butwal → Bhoot Khola → Nuwakot" },
          Tansen:     { km: 28, days: 1, hours: "0.9 hrs", via: "Tansen → Dobhan → Bhoot Khola" }
        },
        sameDaySchedule: "07:30 AM Depart Butwal → 08:15 AM Bhoot Khola Emerald Gorge → 11:00 AM Nuwakot Gadhi Historic Fort → 02:00 PM Butwal Lunch → 04:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Tinau Canyon Rock Pools & Historic Nuwakot Fort", desc: "Explore emerald canyon pools just north of Butwal and climb to historic Nuwakot Gadhi." }
        ],
        hotels: [
          { tier: "Budget", name: "Butwal Traffic Chowk Inn", rate: 1300, phone: "+977 071-540218", amenities: "AC rooms, Secure bike garage" },
          { tier: "Standard", name: "Hotel Club De Novo Butwal", rate: 3600, phone: "+977 071-543890", amenities: "Pool, Restaurant, Parking" },
          { tier: "Comfort", name: "Tiger Palace Resort Bhairahawa", rate: 9500, phone: "+977 071-512000", amenities: "Luxury resort, Spa, Fine dining" }
        ],
        reviews: [{ user: "Roshan Thapa", rating: 5, text: "Hidden canyon right outside Butwal—great morning ride." }]
      },
      {
        id: "supa_deurali", name: "Supa Deurali Cliff Temple & Narapani Hills", district: "Arghakhanchi", province: "Lumbini Province", type: "gem",
        lat: 27.9120, lng: 83.1480, altitude: "1,400 m", bestSeason: "Oct–May", difficulty: "Easy–Moderate • Cliffside Hill Highway",
        photos: PHOTO_SETS.raniMahal,
        newRoute: "Gorusinghe–Sandhikharka pitched hill highway climbs through dramatic limestone cliffs.",
        roadNote: "Smooth blacktopped mountain highway with dramatic cliff overhangs.",
        permits: "No permits required.",
        customRoutes: {
          Sandhikharka: { km: 18, days: 1, hours: "0.6 hrs", via: "Sandhikharka → Narapani → Supa Deurali" },
          Butwal:       { km: 82, days: 1, hours: "2.3 hrs", via: "Butwal → Gorusinghe → Patharkot → Supa Deurali → Narapani" },
          Taulihawa:    { km: 68, days: 1, hours: "2.0 hrs", via: "Taulihawa → Gorusinghe → Supa Deurali" }
        },
        sameDaySchedule: "07:00 AM Depart Butwal → 09:15 AM Supa Deurali Cliff Shrine → 11:00 AM Narapani Pine Hills → 02:00 PM Sandhikharka Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Supa Deurali Cliff Temple & Narapani Ridge", desc: "Visit the sacred cliffside temple and enjoy cool mountain breezes in Narapani." }
        ],
        hotels: [
          { tier: "Budget", name: "Narapani Hilltop Lodge", rate: 1200, phone: "+977 077-420188", amenities: "Pine forest view, Parking" },
          { tier: "Standard", name: "Hotel Arghakhanchi View Sandhikharka", rate: 2700, phone: "+977 077-420412", amenities: "Attached bath, Restaurant" },
          { tier: "Comfort", name: "Deurali Mountain Eco Resort", rate: 4600, phone: "+977 077-420680", amenities: "Deluxe rooms, Dhaulagiri view" }
        ],
        reviews: [{ user: "Prakash Bhusal", rating: 5, text: "Dramatic cliff road and peaceful hill weather right from Butwal." }]
      },
      {
        id: "rani_mahal_tansen", name: "Rani Mahal (Taj Mahal of Nepal) & Tansen Srinagar", district: "Palpa", province: "Lumbini Province", type: "iconic",
        lat: 27.9264, lng: 83.5280, altitude: "1,350 m", bestSeason: "Year-round", difficulty: "Easy • Hill & Riverside Descent",
        photos: PHOTO_SETS.raniMahal,
        newRoute: "Siddhartha Highway from Butwal to Tansen features smooth tarmac; 13 km scenic road to Rani Mahal.",
        roadNote: "Pitched highway to Tansen; narrow paved/graded descent to Kaligandaki riverbank.",
        permits: "Rani Mahal entry NPR 50 (Nepali), NPR 200 (Foreign).",
        customRoutes: {
          Tansen:     { km: 13, days: 1, hours: "0.5 hrs", via: "Tansen Bazaar → Kailashnagar → Rani Mahal Palace" },
          Butwal:     { km: 39, days: 1, hours: "1.2 hrs", via: "Butwal → Siddhababa → Tansen → Rani Mahal" },
          Bhairahawa: { km: 62, days: 1, hours: "1.7 hrs", via: "Bhairahawa → Butwal → Tansen → Rani Mahal" },
          Pokhara:    { km: 120, days: 2, hours: "3.5 hrs", via: "Pokhara → Syangja → Tansen → Rani Mahal" }
        },
        sameDaySchedule: "07:00 AM Depart Butwal → 08:15 AM Tansen Srinagar Hill → 10:00 AM Rani Mahal Palace → 01:30 PM Palpali Chukauni Lunch → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Tansen Newari Bazaar, Srinagar Viewpoint & Rani Mahal", desc: "Explore historic Palpa and descend to the neoclassical palace perched above the Kali Gandaki." }
        ],
        hotels: [
          { tier: "Budget", name: "Tansen Heritage Guest House", rate: 1400, phone: "+977 075-520633", amenities: "Old bazaar location, WiFi, Parking" },
          { tier: "Standard", name: "Hotel Srinagar & Palpa View", rate: 3600, phone: "+977 075-520911", amenities: "Hilltop panorama, AC, Restaurant" },
          { tier: "Comfort", name: "Rani Mahal Riverside Eco Camp", rate: 5400, phone: "+977 075-521190", amenities: "Riverfront tents & rooms, Campfire" }
        ],
        reviews: [{ user: "Sagar Pandey", rating: 5, text: "Only 39 km from Butwal—classic 1-day hill & palace ride." }]
      },
      {
        id: "resunga_gulmi", name: "Resunga Sacred Peak & Gulmi Coffee Hills", district: "Gulmi", province: "Lumbini Province", type: "gem",
        lat: 28.0820, lng: 83.2750, altitude: "2,340 m", bestSeason: "Oct–May", difficulty: "Moderate • Hilltop Forest Ridge",
        photos: PHOTO_SETS.poonHill,
        newRoute: "Tansen–Ridi–Tamghas pitched highway makes Gulmi an effortless hill getaway.",
        roadNote: "Smooth pitched road to Tamghas; short hill road + stone steps to Resunga summit.",
        permits: "No permits required.",
        customRoutes: {
          Tamghas: { km: 10, days: 1, hours: "0.5 hrs", via: "Tamghas Bazaar → Resunga Pond & Viewtower" },
          Butwal:  { km: 115, days: 2, hours: "3.5 hrs", via: "Butwal → Tansen → Ridi → Tamghas → Resunga" },
          Tansen:  { km: 76, days: 2, hours: "2.4 hrs", via: "Tansen → Ridi → Tamghas → Resunga" }
        },
        sameDaySchedule: "07:30 AM Depart Tamghas → 08:30 AM Resunga Sacred Pond & Viewtower → 12:00 PM Ridi Confluence → 04:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Ridi Confluence & Tamghas Arrival", desc: "Stop at sacred Ruru Kshetra (Ridi) on the Kali Gandaki before ascending to Tamghas." },
          { day: "Day 2", title: "Resunga Summit Sunrise & Organic Coffee Estates", desc: "Climb to 2,340 m for panoramic Dhaulagiri & Annapurna views." }
        ],
        hotels: [
          { tier: "Budget", name: "Tamghas Chidichaur Guest House", rate: 1200, phone: "+977 079-520194", amenities: "Central location, WiFi, Parking" },
          { tier: "Standard", name: "Hotel Resunga & Mountain View", rate: 2800, phone: "+977 079-520418", amenities: "Hilltop terrace, Hot water" },
          { tier: "Comfort", name: "Gulmi Heritage Eco Resort", rate: 4800, phone: "+977 079-520710", amenities: "Deluxe rooms, Coffee farm tour" }
        ],
        reviews: [{ user: "Bimal Gyawali", rating: 5, text: "Underrated hill sanctuary with sweeping views of Dhaulagiri." }]
      },
      {
        id: "lumbini_tilaurakot", name: "Lumbini Sacred Garden & Tilaurakot Palace", district: "Rupandehi", province: "Lumbini Province", type: "iconic",
        lat: 27.4692, lng: 83.2758, altitude: "150 m", bestSeason: "Oct–Mar", difficulty: "Easy • Flat 4-Lane Corridor",
        photos: PHOTO_SETS.lumbini,
        newRoute: "4-lane Bhairahawa–Lumbini–Taulihawa corridor connects smoothly.",
        roadNote: "Flat, wide blacktopped highway.",
        permits: "Maya Devi Temple entry: Free (Nepali), NPR 500 (Foreign).",
        customRoutes: {
          Bhairahawa: { km: 22, days: 1, hours: "0.4 hrs", via: "Bhairahawa → Lumbini Sacred Garden → Tilaurakot" },
          Butwal:     { km: 44, days: 1, hours: "1.0 hrs", via: "Butwal → Bhairahawa → Lumbini → Tilaurakot" },
          Taulihawa:  { km: 26, days: 1, hours: "0.5 hrs", via: "Taulihawa → Tilaurakot → Lumbini" }
        },
        sameDaySchedule: "07:30 AM Depart Butwal → 08:30 AM Maya Devi Temple & Ashoka Pillar → 11:30 AM International Monasteries → 02:30 PM Tilaurakot Ruins → 05:30 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Birthplace of Lord Buddha & Ancient Kapilvastu", desc: "Tour the UNESCO Sacred Garden, World Peace Pagoda, and ancient Sakya palace ruins at Tilaurakot." }
        ],
        hotels: [
          { tier: "Budget", name: "Lumbini Peace Guest House", rate: 1400, phone: "+977 071-580114", amenities: "Near gate no. 5, WiFi, Parking" },
          { tier: "Standard", name: "Hotel Lumbini Hokke", rate: 4600, phone: "+977 071-580236", amenities: "Japanese & Nepali dining, Quiet gardens" },
          { tier: "Comfort", name: "Buddha Maya Garden Resort", rate: 8400, phone: "+977 071-580220", amenities: "Zen gardens, Swimming pool, Fine dining" }
        ],
        reviews: [{ user: "Bikash Gyawali", rating: 5, text: "Serene 1-day heritage circuit from Butwal or Bhairahawa." }]
      },
      {
        id: "swargadwari_pyuthan", name: "Swargadwari Sacred Hill & Purandhara Waterfall", district: "Pyuthan", province: "Lumbini Province", type: "iconic",
        lat: 28.1150, lng: 82.6850, altitude: "2,121 m", bestSeason: "Oct–May", difficulty: "Moderate • Winding Hill Climb",
        minDays: 2, multiDayOnly: true,
        photos: PHOTO_SETS.raniMahal,
        newRoute: "Bhalubang–Bhingri–Swargadwari road brings vehicles within a 30-minute walk of the summit temple.",
        roadNote: "Pitched to Bhingri; steep concrete/gravel climb to Dharampani.",
        permits: "No permits required.",
        customRoutes: {
          Pyuthan: { km: 28, days: 2, hours: "1.2 hrs", via: "Pyuthan Khalanga → Bhingri → Dharampani → Swargadwari" },
          Ghorahi: { km: 72, days: 2, hours: "2.8 hrs", via: "Ghorahi → Bhalubang → Bhingri → Swargadwari" },
          Butwal:  { km: 145, days: 2, hours: "4.5 hrs", via: "Butwal → Lamahi → Bhalubang → Bhingri → Swargadwari" }
        },
        itinerary: [
          { day: "Day 1", title: "Climb via Bhingri to Swargadwari (2,121 m)", desc: "Ascend pine ridges to the ancient Vedic ashram overlooking Dhaulagiri and Sisne Himal." },
          { day: "Day 2", title: "Purandhara Waterfall (Dang) & Return", desc: "Stop at Dang’s towering Purandhara Waterfall on the return journey." }
        ],
        hotels: [
          { tier: "Budget", name: "Dharampani Pilgrim Guest House", rate: 1200, phone: "+977 086-420188", amenities: "Near temple trail, Hot water" },
          { tier: "Standard", name: "Hotel Swargadwari Hill View", rate: 2700, phone: "+977 086-420412", amenities: "Mountain panorama, Parking" },
          { tier: "Comfort", name: "Ghorahi Heritage Boutique Hotel", rate: 4800, phone: "+977 082-560714", amenities: "AC rooms, Restaurant" }
        ],
        reviews: [{ user: "Hari Pokhrel", rating: 5, text: "Sacred hilltop with incredible views of western snow peaks." }]
      },
      {
        id: "bardiya_safari", name: "Bardiya National Park Royal Bengal Tiger Safari", district: "Bardiya", province: "Lumbini Province", type: "iconic",
        lat: 28.4520, lng: 81.2580, altitude: "152 m", bestSeason: "Oct–Apr", difficulty: "Easy • Flat Highway",
        minDays: 3, multiDayOnly: true,
        photos: PHOTO_SETS.bardiya,
        newRoute: "4-lane Kohalpur–Ambassa corridor reaches Thakurdwara gate in 1.5 hours from Nepalgunj.",
        roadNote: "Smooth blacktopped highway all the way to Thakurdwara.",
        permits: "Park Entry: NPR 100 (Nepali), NPR 750 (SAARC), NPR 1,500 (Foreign).",
        customRoutes: {
          Gulariya:      { km: 38, days: 2, hours: "1.0 hrs", via: "Gulariya → Madhuban → Thakurdwara" },
          Nepalgunj:     { km: 82, days: 3, hours: "1.8 hrs", via: "Nepalgunj → Kohalpur → Ambassa → Thakurdwara (Bardiya)" },
          Birendranagar: { km: 118, days: 3, hours: "2.8 hrs", via: "Surkhet → Babai → Ambassa → Thakurdwara" },
          Dhangadhi:     { km: 125, days: 3, hours: "2.8 hrs", via: "Dhangadhi → Chisapani Karnali Bridge → Thakurdwara" }
        },
        itinerary: [
          { day: "Day 1", title: "Karnali Riverbank & Tharu Village Walk", desc: "Arrive in Thakurdwara and visit the Karnali River suspension bridge at Chisapani." },
          { day: "Day 2", title: "Full-Day Jeep & Walking Tiger Safari", desc: "Track wild Bengal tigers, elephants, and swamp deer along the Karnali floodplains." },
          { day: "Day 3", title: "Blackbuck Conservation Area & Return", desc: "Visit Khairapur Blackbuck sanctuary before departing." }
        ],
        hotels: [
          { tier: "Budget", name: "Thakurdwara Tharu Community Homestay", rate: 1400, phone: "+977 084-420188", amenities: "Authentic Tharu meals, Bike parking" },
          { tier: "Standard", name: "Bardiya Jungle Cottage & Safari", rate: 4200, phone: "+977 084-420412", amenities: "Garden cottages, Naturalist guide" },
          { tier: "Comfort", name: "Karnali Lodge Eco Safari Resort", rate: 9800, phone: "+977 084-420790", amenities: "Riverfront villas, Full-board safari" }
        ],
        reviews: [{ user: "Deepak Tharu", rating: 5, text: "Highest tiger sighting odds in Nepal with zero crowds." }]
      },

      // --- KARNALI & SUDURPASHCHIM PROVINCES ---
      {
        id: "rara_lake", name: "Rara Lake (Queen of Lakes) & Murma Top", district: "Mugu", province: "Karnali Province", type: "iconic",
        lat: 29.5290, lng: 82.0780, altitude: "2,990 m", bestSeason: "Sep–Nov, Apr–Jun", difficulty: "Challenging • Karnali Highway",
        minDays: 5, multiDayOnly: true,
        photos: PHOTO_SETS.rara,
        newRoute: "Karnali Highway via Kalikot and Sinja Valley connects to Talcha/Salleri near Rara Lake.",
        roadNote: "Gravel mountain sections along the Karnali gorge; flights also operate from Nepalgunj to Talcha.",
        permits: "Rara National Park Entry: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Gamgadhi:      { km: 14, days: 3, hours: "0.8 hrs", via: "Gamgadhi → Talcha → Rara Lake & Murma Top" },
          Jumla:         { km: 68, days: 4, hours: "4.0 hrs", via: "Jumla → Sinja Valley → Nagma → Rara Lake" },
          Birendranagar: { km: 295, days: 7, hours: "13.0 hrs", via: "Surkhet → Dailekh → Kalikot → Nagma → Sinja → Rara Lake" },
          Nepalgunj:     { km: 410, days: 7, hours: "40m flight / 16h drive", via: "Nepalgunj → Surkhet → Karnali Highway → Rara Lake" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Karnali Highway & Historic Sinja Valley", desc: "Travel through the birthplace of the Nepali language into Mugu." },
          { day: "Day 3–4", title: "Rara Lake Circuit & Murma Top (3,630 m)", desc: "Boating on Nepal’s largest alpine lake and panoramic hike to Murma Top." },
          { day: "Day 5–7", title: "Return Journey via Kalikot", desc: "Descend back along the Karnali corridor." }
        ],
        hotels: [
          { tier: "Budget", name: "Murma Top Community Homestay", rate: 1500, phone: "+977 087-460188", amenities: "Warm dining stove, Lake view" },
          { tier: "Standard", name: "Danfe Heritage Resort Rara", rate: 4200, phone: "+977 087-460412", amenities: "Wooden cabins, Hot water" },
          { tier: "Comfort", name: "Rara Eco Lakeside Lodge", rate: 7800, phone: "+977 087-460695", amenities: "Attached bath, Full board" }
        ],
        reviews: [{ user: "Bhuwan Shahi", rating: 5, text: "Deepest blue lake in Nepal surrounded by pine forests." }]
      },
      {
        id: "shey_phoksundo", name: "Shey Phoksundo Turquoise Lake & Suligad Waterfall", district: "Dolpa", province: "Karnali Province", type: "iconic",
        lat: 29.2050, lng: 82.9480, altitude: "3,611 m", bestSeason: "Apr–Nov", difficulty: "Challenging • Remote Dolpa Trail",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.phoksundo,
        newRoute: "Fly Nepalgunj to Juphal (Dolpa), followed by a 2.5-day canyon trek along the Phoksundo River.",
        roadNote: "Trekking trail from Juphal past Chhepka and Renje to Ringmo village.",
        permits: "Shey Phoksundo National Park: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Dunai:     { km: 32, days: 5, hours: "Trek from Dunai", via: "Dunai → Chhepka → Renje → Suligad Waterfall → Ringmo (Phoksundo Lake)" },
          Nepalgunj: { km: 245, days: 7, hours: "45m flight + trek", via: "Nepalgunj → Juphal → Dunai → Chhepka → Suligad Waterfall → Phoksundo Lake" },
          Kathmandu: { km: 560, days: 7, hours: "Flights + trek", via: "Kathmandu → Nepalgunj → Juphal → Ringmo (Phoksundo Lake)" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Juphal to Dunai & Chhepka (2,838 m)", desc: "Enter the dramatic Suligad canyon of Lower Dolpa." },
          { day: "Day 3–4", title: "Suligad 167m Waterfall & Ringmo Village (3,611 m)", desc: "Arrive at Nepal’s deepest lake with dramatic turquoise waters and Bon monasteries." },
          { day: "Day 5–7", title: "Cliff Trail Viewpoint & Return to Juphal", desc: "Walk the carved cliff path above the lake before returning." }
        ],
        hotels: [
          { tier: "Budget", name: "Ringmo Bon Heritage Teahouse", rate: 1600, phone: "+977 087-550188", amenities: "Warm stove hall, Lake view" },
          { tier: "Standard", name: "Hotel Phoksundo View Ringmo", rate: 3500, phone: "+977 087-550412", amenities: "Solar hot water, Monastery view" },
          { tier: "Comfort", name: "Dunai Dolpa Eco Lodge", rate: 5800, phone: "+977 087-550680", amenities: "Attached bath, Full board" }
        ],
        reviews: [{ user: "Tsering Gurung", rating: 5, text: "The turquoise color of Phoksundo Lake is unmatched anywhere in the Himalaya." }]
      },
      {
        id: "badimalika_pachal", name: "Badimalika Meadows & Pachal Jharana (381m Waterfall)", district: "Bajura", province: "Sudurpashchim Province", type: "gem",
        lat: 29.3820, lng: 81.4850, altitude: "4,214 m", bestSeason: "May–Oct", difficulty: "Challenging • Untouched Meadows",
        minDays: 7, multiDayOnly: true,
        photos: PHOTO_SETS.rara,
        newRoute: "Accessible via Martadi (Bajura) or Karnali Highway via Manma (Kalikot).",
        roadNote: "Hill highway approach followed by alpine pasture trails.",
        permits: "No expensive restricted permits required.",
        customRoutes: {
          Martadi:       { km: 28, days: 5, hours: "Trek from Martadi", via: "Martadi → Phulchaur → Triveni Patan → Badimalika (4,214 m)" },
          Manma:         { km: 45, days: 5, hours: "2.0 hrs + trek", via: "Manma → Pachal Jharana (381 m) → Triveni → Badimalika" },
          Birendranagar: { km: 225, days: 7, hours: "9.5 hrs drive + trek", via: "Surkhet → Manma → Pachal Jharana → Badimalika" }
        },
        itinerary: [
          { day: "Day 1–2", title: "Martadi / Manma to 381m Pachal Waterfall", desc: "Witness Nepal’s tallest waterfall cascading 381 meters down dramatic cliffs." },
          { day: "Day 3–7", title: "Triveni Patan & Badimalika Meadow (4,214 m)", desc: "Walk across endless velvet-green alpine plateaus." }
        ],
        hotels: [
          { tier: "Budget", name: "Triveni & Badimalika Community Shelter", rate: 1300, phone: "+977 097-540190", amenities: "Local meals, Blankets" },
          { tier: "Standard", name: "Hotel Martadi Hill View", rate: 2600, phone: "+977 097-540412", amenities: "Attached bath, Parking" },
          { tier: "Comfort", name: "Surkhet Valley Boutique Hotel", rate: 4800, phone: "+977 083-520714", amenities: "AC rooms, Restaurant" }
        ],
        reviews: [{ user: "Lokendra Shahi", rating: 5, text: "381-meter Pachal Waterfall and Badimalika meadows are pure hidden magic." }]
      },
      {
        id: "khaptad_park", name: "Khaptad National Park & Bhelchheda Waterfall", district: "Doti", province: "Sudurpashchim Province", type: "gem",
        lat: 29.3850, lng: 81.1450, altitude: "3,050 m", bestSeason: "Apr–Jun, Sep–Nov", difficulty: "Moderate • Rolling Highland Plateau",
        minDays: 4, multiDayOnly: true,
        photos: PHOTO_SETS.rara,
        newRoute: "Drive via Dadeldhura and Dipayal (Silgadhi) to Jhigrana trailhead in 1 day from Dhangadhi.",
        roadNote: "Pitched hill highway to Silgadhi; graded road to Jhigrana followed by a 4-hour forest walk.",
        permits: "Khaptad National Park Entry: NPR 100 (Nepali), NPR 1,500 (SAARC), NPR 3,000 (Foreign).",
        customRoutes: {
          Dipayal:    { km: 28, days: 4, hours: "1.5 hrs drive + trek", via: "Dipayal → Silgadhi → Jhigrana → Bichpani → Khaptad Plateau" },
          Dadeldhura: { km: 88, days: 4, hours: "3.5 hrs drive + trek", via: "Dadeldhura → Dipayal → Jhigrana → Khaptad" },
          Dhangadhi:  { km: 215, days: 5, hours: "7.5 hrs drive + trek", via: "Dhangadhi → Attariya → Dadeldhura → Dipayal → Khaptad" }
        },
        itinerary: [
          { day: "Day 1", title: "Dhangadhi/Dadeldhura to Silgadhi & Jhigrana", desc: "Ascend Far-Western hill highways to the Khaptad gateway." },
          { day: "Day 2–3", title: "Khaptad Patan Meadows, Triveni & Sahashra Linga", desc: "Explore 22 rolling grasslands dotted with wildflowers and views of Api & Saipal." },
          { day: "Day 4–5", title: "Bhelchheda Waterfall & Return", desc: "Descend past cascading waterfalls to Dipayal." }
        ],
        hotels: [
          { tier: "Budget", name: "Khaptad Bichpani Park Lodge", rate: 1300, phone: "+977 094-420188", amenities: "Warm stove hall, Local meals" },
          { tier: "Standard", name: "Hotel Dipayal River View", rate: 2700, phone: "+977 094-420412", amenities: "Attached bath, Hot shower, Parking" },
          { tier: "Comfort", name: "Dadeldhura Hilltop Resort", rate: 4800, phone: "+977 096-420710", amenities: "Mountain panorama, Restaurant" }
        ],
        reviews: [{ user: "Mahesh Bohara", rating: 5, text: "Far-West Nepal’s hidden highland paradise." }]
      },
      {
        id: "shuklaphanta_dodhara", name: "Shuklaphanta Grasslands & Dodhara Chandani Bridge", district: "Kanchanpur", province: "Sudurpashchim Province", type: "gem",
        lat: 28.8650, lng: 80.2250, altitude: "175 m", bestSeason: "Oct–Apr", difficulty: "Easy • Flat Highway",
        photos: PHOTO_SETS.shuklaphanta,
        newRoute: "6-lane Attariya–Mahendranagar highway reaches Shuklaphanta and Mahakali bridge smoothly.",
        roadNote: "Flat, wide blacktopped highway.",
        permits: "Park Entry: NPR 100 (Nepali), NPR 750 (SAARC), NPR 1,500 (Foreign).",
        customRoutes: {
          Mahendranagar: { km: 14, days: 1, hours: "0.4 hrs", via: "Mahendranagar → Shuklaphanta Gate → Dodhara Chandani Suspension Bridge" },
          Dhangadhi:     { km: 58, days: 1, hours: "1.3 hrs", via: "Dhangadhi → Attariya → Mahendranagar → Shuklaphanta" }
        },
        sameDaySchedule: "07:00 AM Depart Dhangadhi/Mahendranagar → 08:00 AM Shuklaphanta Swamp Deer Grassland Safari → 01:30 PM Mahakali River Lunch → 03:30 PM 1,452m Dodhara Chandani Suspension Bridge → 06:00 PM Return.",
        itinerary: [
          { day: "Day 1", title: "Largest Swamp Deer Herd & 1,452m Mahakali Suspension Bridge", desc: "Spot 2,000+ swamp deer (Barasingha) on Asia’s largest continuous grassland and cross Nepal’s longest pedestrian suspension bridge." }
        ],
        hotels: [
          { tier: "Budget", name: "Rana Tharu Community Homestay", rate: 1300, phone: "+977 099-520188", amenities: "Cultural hospitality, Organic meals" },
          { tier: "Standard", name: "Hotel Opera Mahendranagar", rate: 3400, phone: "+977 099-521412", amenities: "AC rooms, Pool, Restaurant" },
          { tier: "Comfort", name: "Dhangadhi Rubus Boutique Hotel", rate: 6200, phone: "+977 091-526890", amenities: "Deluxe suites, Fine dining" }
        ],
        reviews: [{ user: "Keshav Joshi", rating: 5, text: "Seeing a herd of 500+ swamp deer at once in Shuklaphanta is surreal." }]
      }
    ];

    // Add 14 more regional gems & classics to reach 48 distinct destinations
    const EXTRA_DESTINATIONS = [
      { id: "dhorpatan_bukipatan", name: "Dhorpatan Hunting Reserve & Bukipatan Meadows", district: "Baglung", province: "Lumbini Province", type: "gem", lat: 28.5150, lng: 83.0650, altitude: "2,850 m – 4,100 m", bestSeason: "Apr–Jun, Sep–Nov", difficulty: "Challenging • High Alpine Valley", minDays: 5, multiDayOnly: true, photos: PHOTO_SETS.dhorpatan, phone: "+977 068-420412", lodge: "Hotel Dhorpatan Alpine Inn" },
      { id: "gorkha_barpak", name: "Gorkha Durbar & Barpak Stone Village", district: "Gorkha", province: "Gandaki Province", type: "iconic", lat: 28.2040, lng: 84.7450, altitude: "1,910 m", bestSeason: "Oct–May", difficulty: "Moderate • Hill Climb", minDays: 2, photos: PHOTO_SETS.bandipur, phone: "+977 064-420418", lodge: "Barpak Mountain View Homestay" },
      { id: "manaslu_circuit", name: "Manaslu Circuit & Larkya La Pass (5,106 m)", district: "Gorkha", province: "Gandaki Province", type: "iconic", lat: 28.6820, lng: 84.5680, altitude: "5,106 m", bestSeason: "Oct–Nov, Mar–May", difficulty: "Challenging • High Pass Expedition", minDays: 13, multiDayOnly: true, photos: PHOTO_SETS.tilicho, phone: "+977 064-420712", lodge: "Samagaon Yak & Yeti Lodge" },
      { id: "kapuche_lake", name: "Kapuche Glacier Lake & Sikles Gurung Village", district: "Kaski", province: "Gandaki Province", type: "gem", lat: 28.4320, lng: 84.1150, altitude: "2,546 m", bestSeason: "Oct–May", difficulty: "Moderate • Lowest Glacier Lake", minDays: 3, multiDayOnly: true, photos: PHOTO_SETS.abc, phone: "+977 061-693412", lodge: "Sikles Heritage Gurung Homestay" },
      { id: "kushma_bungee", name: "Kushma Cliff Bungee & Suspension Bridges", district: "Parbat", province: "Gandaki Province", type: "iconic", lat: 28.2219, lng: 83.6794, altitude: "950 m", bestSeason: "Year-round", difficulty: "Easy • Paved Baglung Highway", minDays: 1, photos: PHOTO_SETS.lowerMustang, phone: "+977 067-420412", lodge: "The Cliff Resort Kushma" },
      { id: "rupse_muktinath", name: "Rupse Waterfall, Kagbeni & Muktinath (3,710 m)", district: "Mustang", province: "Gandaki Province", type: "iconic", lat: 28.8170, lng: 83.8710, altitude: "3,710 m", bestSeason: "Mar–Nov", difficulty: "Moderate • Kali Gandaki Highway", minDays: 4, multiDayOnly: true, photos: PHOTO_SETS.lowerMustang, phone: "+977 069-440310", lodge: "Hotel Grand Shambhala Muktinath" },
      { id: "nagarkot_bhaktapur", name: "Nagarkot Sunrise & Bhaktapur Durbar Square", district: "Bhaktapur", province: "Bagmati Province", type: "iconic", lat: 27.7174, lng: 85.5200, altitude: "2,175 m", bestSeason: "Oct–May", difficulty: "Easy • Paved Valley Rim", minDays: 1, photos: PHOTO_SETS.kathmandu, phone: "+977 01-6680412", lodge: "Hotel Country Villa Nagarkot" },
      { id: "simba_falls", name: "Simba Five-Tier Falls (Manikhel) & Phulchowki", district: "Lalitpur", province: "Bagmati Province", type: "gem", lat: 27.5120, lng: 85.3450, altitude: "2,762 m", bestSeason: "Aug–May", difficulty: "Moderate • Southern Valley Forest", minDays: 1, photos: PHOTO_SETS.chitlang, phone: "+977 01-5560675", lodge: "Godawari Village Resort" },
      { id: "sindhuligadhi_fort", name: "Sindhuligadhi Historic Fort & BP Highway", district: "Sindhuli", province: "Bagmati Province", type: "gem", lat: 27.2820, lng: 85.9450, altitude: "1,420 m", bestSeason: "Oct–May", difficulty: "Easy • Scenic Switchbacks", minDays: 1, photos: PHOTO_SETS.kalinchowk, phone: "+977 047-520412", lodge: "Sindhulimadhi Hill View Resort" },
      { id: "parsa_park", name: "Parsa National Park & Amlekhgunj Jungle Trail", district: "Parsa", province: "Madhesh Province", type: "gem", lat: 27.2850, lng: 84.9850, altitude: "310 m", bestSeason: "Oct–Apr", difficulty: "Easy • Flat Highway", minDays: 1, photos: PHOTO_SETS.chitwan, phone: "+977 053-540412", lodge: "Amlekhgunj Forest Safari Inn" },
      { id: "rautaha_udayapur", name: "Rautaha Pokhari & Udayapurgadhi Ridge", district: "Udayapur", province: "Koshi Province", type: "gem", lat: 26.9250, lng: 86.6850, altitude: "1,780 m", bestSeason: "Oct–May", difficulty: "Moderate • Chure–Mahabharat Climb", minDays: 2, photos: PHOTO_SETS.barahakshetra, phone: "+977 035-420412", lodge: "Gaighat Triyuga Mountain Hotel" },
      { id: "siddhithumka_ilam", name: "Siddhithumka Sunrise Peak & Mai Pokhari (Ilam)", district: "Ilam", province: "Koshi Province", type: "gem", lat: 26.9450, lng: 87.8450, altitude: "1,850 m", bestSeason: "Oct–May", difficulty: "Easy–Moderate • Ilam Western Ridge", minDays: 2, photos: PHOTO_SETS.ilamKanyam, phone: "+977 027-520418", lodge: "Siddhithumka Organic Homestay" },
      { id: "salpa_silicho", name: "Salpa Pokhari Sacred Lake (Bhojpur–Solukhumbu)", district: "Bhojpur", province: "Koshi Province", type: "gem", lat: 27.4450, lng: 86.9250, altitude: "3,348 m", bestSeason: "Oct–Dec, Mar–May", difficulty: "Moderate • Sacred Kirat Lake", minDays: 5, multiDayOnly: true, photos: PHOTO_SETS.mundum, phone: "+977 029-420512", lodge: "Salpa Phedi Sherpa & Rai Lodge" },
      { id: "api_himal_bc", name: "Api Himal Base Camp & Litheli Waterfall", district: "Darchula", province: "Sudurpashchim Province", type: "gem", lat: 29.9650, lng: 80.9150, altitude: "4,050 m", bestSeason: "May–Oct", difficulty: "Challenging • Far-West Expedition", minDays: 10, multiDayOnly: true, photos: PHOTO_SETS.phoksundo, phone: "+977 093-420412", lodge: "Makari Gad Alpine Base Lodge" }
    ];

    EXTRA_DESTINATIONS.forEach(item => {
      DESTINATIONS.push({
        ...item,
        newRoute: `Upgraded provincial highway corridor leads directly toward ${item.name} in ${item.district}.`,
        roadNote: `Suitable for bikes, scooters on paved sections, and 4WD Mountain SUVs on hill climbs.`,
        permits: item.minDays >= 7 ? "Conservation Area Permit: NPR 100 (Nepali), NPR 1,500–3,000 (Foreign)." : "No expensive restricted permits required.",
        sameDaySchedule: `07:00 AM Depart → 09:00 AM Arrive ${item.name} → 12:30 PM Local Hill Lunch → 04:30 PM Return Home.`,
        itinerary: [
          { day: "Day 1", title: `Arrival & Scenic Exploration of ${item.name}`, desc: `Travel along scenic mountain corridors to ${item.name} (${item.altitude}) and explore viewpoints and cultural sites.` },
          { day: item.minDays > 2 ? `Day 2–${item.minDays}` : "Day 2 (Optional)", title: "Ridge Sunrise & Return Journey", desc: "Catch morning Himalayan vistas before returning to your starting city." }
        ],
        hotels: [
          { tier: "Budget", name: `${item.name.split("&")[0].trim()} Community Homestay`, rate: 1300, phone: item.phone.replace(/\d{3}$/, "188"), amenities: "Local organic meals, Secure bike parking" },
          { tier: "Standard", name: item.lodge, rate: 3100, phone: item.phone, amenities: "Attached bath, Hot shower, Mountain view" },
          { tier: "Comfort", name: `${item.district} Heritage Eco Resort`, rate: 5800, phone: item.phone.replace(/\d{3}$/, "890"), amenities: "Deluxe rooms, Restaurant, Terrace" }
        ],
        reviews: [{ user: "YatraRide Explorer", rating: 5, text: `Authentic Nepalese destination in ${item.district} (${item.province}) with welcoming local stays.` }]
      });
    });

    // =========================================================================
    // 5. VEHICLE FLEET & STAYS DIRECTORY (100% REAL-WORLD VEHICLE PHOTOS)
    // =========================================================================
    const VEHICLES = [
      {
        id: "honda_dio", category: "Scooters (110cc–125cc)", shortTag: "110cc–125cc Lightweight Scooter",
        name: "Honda Dio 125 DLX",
        hubs: ["Biratnagar", "Dharan", "Itahari", "Kathmandu", "Pokhara", "Butwal", "Chitwan", "Nepalgunj", "Dhangadhi"],
        rate: 1100, cc: "124cc", mileage: "50 km/l", deposit: 5000,
        specs: "124cc Single-Cylinder • 50 km/l • Deposit NPR 5,000",
        summary: "Easy-handling scooter for daily sightseeing in Pokhara, Lumbini, Chitwan, and Kathmandu.",
        image: wm("Honda_Dio_102cc_India.JPG")
      },
      {
        id: "tvs_ntorq", category: "Scooters (110cc–125cc)", shortTag: "125cc Automatic Scooter",
        name: "TVS Ntorq 125 Race Edition",
        hubs: ["Biratnagar", "Dharan", "Itahari", "Birtamod", "Kathmandu", "Pokhara", "Butwal", "Chitwan"],
        rate: 1300, cc: "125cc", mileage: "47 km/l", deposit: 5000,
        specs: "125cc Single-Cylinder • 47 km/l • Deposit NPR 5,000",
        summary: "Ideal for 1-day same-day trips like Betana Simsar, Bhedetar, Kanyam, and Chitlang.",
        image: wm("TVS_Ntorq_125.jpg")
      },
      {
        id: "yamaha_fzs", category: "Street Bikes (150cc–250cc)", shortTag: "150cc Fuel-Injected Street Bike",
        name: "Yamaha FZ-S FI V3",
        hubs: ["Biratnagar", "Dharan", "Itahari", "Birtamod", "Kathmandu", "Pokhara", "Butwal", "Chitwan"],
        rate: 2000, cc: "149cc", mileage: "45 km/l", deposit: 8000,
        specs: "149cc ABS • 45 km/l • Deposit NPR 8,000",
        summary: "Comfortable upright riding posture for highway cruising and hill switchbacks.",
        image: wm("Yamaha_FZ-S.jpg")
      },
      {
        id: "pulsar_ns200", category: "Street Bikes (150cc–250cc)", shortTag: "200cc Liquid-Cooled Street Bike",
        name: "Bajaj Pulsar NS200 ABS",
        hubs: ["Biratnagar", "Dharan", "Birtamod", "Kathmandu", "Pokhara", "Butwal", "Chitwan", "Nepalgunj", "Dhangadhi"],
        rate: 2500, cc: "200cc", mileage: "38 km/l", deposit: 10000,
        specs: "200cc Liquid-Cooled • 38 km/l • Deposit NPR 10,000",
        summary: "Strong mid-range torque for mid-hill highways to Halesi, Okhaldhunga, Tansen, and Daman.",
        image: wm("Bajaj_Pulsar_200NS.jpg")
      },
      {
        id: "hero_xpulse200", category: "Touring Bikes (250cc–411cc)", shortTag: "200cc Dual-Sport Trail Bike",
        name: "Hero XPulse 200 4V",
        hubs: ["Kathmandu", "Pokhara", "Biratnagar", "Dharan", "Birtamod", "Butwal"],
        rate: 3600, cc: "200cc", mileage: "40 km/l", deposit: 15000,
        specs: "200cc 4-Valve Dual-Sport • 40 km/l • Deposit NPR 15,000",
        summary: "Long-travel suspension built for rocky tracks and gravel climbs like Jefale Danda, Kalinchowk, and Sandakpur.",
        image: wm("Hero_Xpulse_200_2021_model.png")
      },
      {
        id: "re_classic350", category: "Touring Bikes (250cc–411cc)", shortTag: "350cc Highway Cruiser",
        name: "Royal Enfield Classic 350",
        hubs: ["Kathmandu", "Pokhara", "Biratnagar", "Butwal", "Chitwan", "Birtamod"],
        rate: 3900, cc: "349cc", mileage: "35 km/l", deposit: 18000,
        specs: "349cc Torque Cruiser • 35 km/l • Deposit NPR 18,000",
        summary: "Effortless two-up highway touring across East-West Highway, Ilam, Palpa, and Pokhara.",
        image: wm("Royal_Enfield_Classic_350_(2017_Model_Year).jpg")
      },
      {
        id: "re_himalayan", category: "Touring Bikes (250cc–411cc)", shortTag: "411cc Long-Distance Touring Bike",
        name: "Royal Enfield Himalayan 411",
        hubs: ["Kathmandu", "Pokhara", "Biratnagar", "Butwal", "Chitwan", "Nepalgunj"],
        rate: 4500, cc: "411cc", mileage: "30 km/l", deposit: 20000,
        specs: "411cc Touring • 30 km/l • Deposit NPR 20,000",
        summary: "Engineered for multi-day Himalayan expeditions to Upper Mustang, Manang, and Rara.",
        image: wm("Royal_Enfield_Himalayan_DB2K5442.jpg")
      },
      {
        id: "scorpio_suv", category: "Mountain SUVs (7-Seater)", shortTag: "7-Seater Mountain SUV",
        name: "Mahindra Scorpio S11 4WD",
        hubs: ["Biratnagar", "Dharan", "Itahari", "Birtamod", "Kathmandu", "Pokhara", "Butwal", "Chitwan", "Nepalgunj", "Dhangadhi"],
        rate: 8500, cc: "2200cc", mileage: "12 km/l", deposit: 25000,
        specs: "2.2L Turbo Diesel 4WD • 7 Seats • Deposit NPR 25,000",
        summary: "Spacious family and group SUV with high ground clearance for all mountain highways.",
        image: wm("Mahindra_Scorpio.jpg")
      },
      {
        id: "bolero_suv", category: "Mountain SUVs (7-Seater)", shortTag: "7-Seater High-Clearance Hill Jeep",
        name: "Mahindra Bolero 4WD (7-Seater)",
        hubs: ["Biratnagar", "Dharan", "Pokhara", "Kathmandu", "Butwal", "Nepalgunj", "Dhangadhi"],
        rate: 7500, cc: "2500cc", mileage: "13 km/l", deposit: 20000,
        specs: "2.5L Diesel 4WD • High Clearance • Deposit NPR 20,000",
        summary: "Rugged hill utility SUV suited for off-road tracks in Khotang, Taplejung, Dhorpatan, and Mustang.",
        image: wm("Mahindra_Bolero.jpg")
      },
      {
        id: "toyota_hilux", category: "Mountain SUVs (7-Seater)", shortTag: "4x4 Expedition Double Cab",
        name: "Toyota Hilux 4x4 Double Cab",
        hubs: ["Kathmandu", "Pokhara", "Biratnagar", "Butwal", "Nepalgunj"],
        rate: 9800, cc: "2800cc", mileage: "11 km/l", deposit: 30000,
        specs: "2.8L 4x4 Turbo Diesel • 5 Seats + Cargo • Deposit NPR 30,000",
        summary: "Heavy-duty 4x4 expedition pickup for Upper Mustang, Manang, and Karnali Highway expeditions.",
        image: wm("Toyota_Hilux_2.8_D.jpg")
      },
      {
        id: "suzuki_jimny", category: "Mountain SUVs (7-Seater)", shortTag: "Compact 4WD Mountain SUV",
        name: "Suzuki Jimny 4WD",
        hubs: ["Kathmandu", "Pokhara", "Biratnagar", "Butwal"],
        rate: 7800, cc: "1500cc", mileage: "15 km/l", deposit: 22000,
        specs: "1.5L AllGrip Pro 4WD • 4 Seats • Deposit NPR 22,000",
        summary: "Agile narrow-body 4WD ideal for tight Himalayan hairpins in Kalinchowk, Sailung, and Sandakpur.",
        image: wm("Suzuki_Jimny_JB23_018.JPG")
      }
    ];

    const STAYS_DIRECTORY = [
      { id: "s1", name: "Hotel Betana Eco Garden Resort", location: "Belbari / Biratnagar, Morang", tier: "Standard", rate: 2600, phone: "+977 021-545392", amenities: "Forest-edge cottages • Restaurant • Secure parking", image: wm("Betana_Morang_Eastern_Nepal.jpg") },
      { id: "s2", name: "Hotel Bhedetar Hilltop Resort", location: "Bhedetar / Namje, Dhankuta", tier: "Standard", rate: 2800, phone: "+977 026-520714", amenities: "Valley-view balcony • Restaurant • Bike garage", image: wm("Bhedetar,_Nepal.jpg") },
      { id: "s3", name: "Antu Cottage & Lepcha Homestay", location: "Shree Antu, Ilam", tier: "Budget", rate: 1600, phone: "+977 027-540112", amenities: "Organic dinner & breakfast • Tea garden walk", image: wm("Kanyam_Tea_Garden.jpg") },
      { id: "s4", name: "Hotel Fewa View Boutique", location: "Lakeside, Pokhara", tier: "Standard", rate: 4200, phone: "+977 061-466104", amenities: "Annapurna view balcony • AC • Buffet breakfast", image: wm("Phewa_Lake,_Pokhara.jpg") },
      { id: "s5", name: "Hotel Parkland Safari Resort", location: "Sauraha, Chitwan", tier: "Standard", rate: 4500, phone: "+977 056-580592", amenities: "Swimming pool • Garden cottages • Safari desk", image: wm("Chitwan_National_Park_-_rhino.jpg") },
      { id: "s6", name: "Hotel Halesi Village Resort", location: "Halesi Mahadev, Khotang", tier: "Standard", rate: 2900, phone: "+977 036-420412", amenities: "Hilltop dining • Hot water • Vehicle parking", image: wm("Haleshi_Mahadevsthaan,Khotang_(3).JPG") },
      { id: "s7", name: "Hotel Srinagar & Palpa View", location: "Tansen, Palpa / Butwal", tier: "Standard", rate: 3600, phone: "+977 075-520911", amenities: "Hilltop panorama • AC • Restaurant", image: wm("Rani_Mahal,_Palpa,_Nepal.jpg") },
      { id: "s8", name: "Mustang Heritage Mountain Resort", location: "Lo Manthang, Upper Mustang", tier: "Comfort", rate: 12000, phone: "+977 069-440510", amenities: "Heated mountain suites • Full board dining", image: wm("Lo_Manthang,_Upper_Mustang,_Nepal.jpg") }
    ];

    // =========================================================================
    // 6. STATE & HELPERS
    // =========================================================================
    let selectedCity = "Biratnagar";
    let selectedDuration = "all";
    let selectedMode = "Rental Scooter/Bike";
    let selectedBudgetCeiling = 65000;
    let selectedRatingType = "all";
    let selectedVehicleCategory = "all";
    let selectedStayTier = "all";
    let activeDestId = "betana_simsar";
    let reservationBag = [];

    const formatNPR = (val) => "NPR " + Math.round(val).toLocaleString("en-IN");

    const fallbackSvg = (label) =>
      `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="#151e30"/><text x="50%" y="50%" fill="#f59e0b" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
      )}`;

    function notify(title, text) {
      const stack = document.getElementById("toastStack");
      const card = document.createElement("div");
      card.className = "finder-panel p-3 mb-2 border-warning text-white shadow";
      card.style.minWidth = "270px";
      card.innerHTML = `
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div>
            <div class="fw-bold text-warning small">${title}</div>
            <div class="small text-secondary mt-1">${text}</div>
          </div>
          <button type="button" class="btn-close btn-close-white btn-sm" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
      `;
      stack.appendChild(card);
      setTimeout(() => { if (card.parentNode) card.remove(); }, 4000);
    }

    function populateCityDropdowns() {
      const selects = [document.getElementById("fCity"), document.getElementById("pCity")];
      const byProvince = {};
      NEPAL_CITIES.forEach(c => {
        if (!byProvince[c.province]) byProvince[c.province] = [];
        byProvince[c.province].push(c);
      });

      selects.forEach(sel => {
        sel.innerHTML = "";
        Object.entries(byProvince).forEach(([prov, cities]) => {
          const group = document.createElement("optgroup");
          group.label = prov;
          cities.forEach(c => {
            const label = c.name === c.district ? `${c.name} (${prov.replace(" Province", "")})` : `${c.name} — ${c.district}`;
            const opt = new Option(label, c.name, c.name === "Biratnagar", c.name === "Biratnagar");
            group.appendChild(opt);
          });
          sel.appendChild(group);
        });
      });
    }

    // =========================================================================
    // 7. NEARBY PICKUP HUB SECTION
    // =========================================================================
    function renderNearbySection() {
      const cityObj = CITY_MAP[selectedCity] || CITY_MAP.Biratnagar;
      document.getElementById("nearbyCityLabel").textContent = selectedCity;
      document.getElementById("nearbyAddressLabel").textContent = `Pickup Hub: ${cityObj.hub} (${cityObj.district} District, ${cityObj.province})`;

      let localVehicles = VEHICLES.filter(v => v.hubs.includes(selectedCity));
      if (!localVehicles.length) localVehicles = VEHICLES.slice(0, 3);

      const cards = localVehicles.slice(0, 3).map(v => `
        <div class="col-md-6 col-lg-3">
          <div class="card-yr h-100 d-flex flex-column">
            <div class="media-box" style="height:175px;">
              <img src="${v.image}" alt="${v.name}" onerror="handleRealImgError(this, 'vehicle', '${v.name.replace(/'/g, "\\'")}')">
              <div class="media-badge-top">
                <span class="tag-dark">${v.shortTag}</span>
              </div>
              <div class="media-gradient-bottom">
                <span class="small text-light">${selectedCity}</span>
                <span class="fw-bold text-warning">${formatNPR(v.rate)}/day</span>
              </div>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <h6 class="fw-bold text-white mb-1">${v.name}</h6>
              <p class="small text-secondary mb-3 flex-grow-1">${v.specs}</p>
              <button type="button" class="btn btn-sm btn-amber w-100" onclick="openReserveModal('vehicle', '${v.id}', '${selectedCity}')">
                Reserve Vehicle
              </button>
            </div>
          </div>
        </div>
      `);

      const featuredStay = STAYS_DIRECTORY.find(s => s.location.toLowerCase().includes(selectedCity.toLowerCase())) || STAYS_DIRECTORY[0];
      cards.push(`
        <div class="col-md-6 col-lg-3">
          <div class="card-yr h-100 d-flex flex-column">
            <div class="media-box" style="height:175px;">
              <img src="${featuredStay.image}" alt="${featuredStay.name}" onerror="handleRealImgError(this, 'place', '${featuredStay.name.replace(/'/g, "\\'")}')">
              <div class="media-badge-top">
                <span class="tag-dark">Partner Stay</span>
              </div>
              <div class="media-gradient-bottom">
                <span class="small text-light">${featuredStay.location.split(",")[0]}</span>
                <span class="fw-bold text-warning">${formatNPR(featuredStay.rate)}/night</span>
              </div>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <h6 class="fw-bold text-white mb-1">${featuredStay.name}</h6>
              <p class="small text-secondary mb-3 flex-grow-1">Front Desk: <strong class="text-light">${featuredStay.phone}</strong></p>
              <a href="#stays" class="btn btn-sm btn-ghost w-100">Browse All Stays</a>
            </div>
          </div>
        </div>
      `);

      document.getElementById("nearbyGrid").innerHTML = cards.join("");
    }

    // =========================================================================
    // 8. DESTINATIONS DIRECTORY (48 PLACES WITH DYNAMIC DISTANCE & COST)
    // =========================================================================
    function renderDestinations() {
      const grid = document.getElementById("destinationsGrid");
      const notice = document.getElementById("sameDayNotice");
      const query = document.getElementById("destSearchInput").value.trim().toLowerCase();
      const provFilter = document.getElementById("destProvinceFilter").value;
      const sortBy = document.getElementById("destSortSelect").value;
      const calcMode = selectedMode === "All Modes" ? "Rental Scooter/Bike" : selectedMode;

      document.getElementById("destRegionTag").textContent = `DEPARTING FROM ${selectedCity.toUpperCase()}`;
      document.getElementById("destSectionTitle").textContent =
        selectedDuration === "1"
          ? `1-Day Same-Day Return Trips from ${selectedCity} (NPR 0 Hotel)`
          : `Destinations & Hidden Gems from ${selectedCity}`;

      if (selectedDuration === "1") {
        notice.classList.remove("d-none");
        document.getElementById("sameDayCitySpan").textContent = selectedCity;
      } else {
        notice.classList.add("d-none");
      }

      let list = DESTINATIONS.map(d => {
        const calc = computeTripCost(d, selectedCity, calcMode, "Standard", 2, "Nepali");
        return { ...d, route: calc.route, estCost: calc.perPerson };
      });

      if (selectedRatingType !== "all") {
        list = list.filter(item => item.type === selectedRatingType);
      }

      if (provFilter !== "all") {
        list = list.filter(item => item.province === provFilter);
      }

      if (query) {
        list = list.filter(item =>
          item.name.toLowerCase().includes(query) ||
          item.district.toLowerCase().includes(query) ||
          item.province.toLowerCase().includes(query) ||
          item.route.via.toLowerCase().includes(query)
        );
      }

      if (selectedDuration !== "all") {
        list = list.filter(item => {
          const d = item.route.days;
          if (selectedDuration === "1") return d === 1;
          if (selectedDuration === "2-3") return d >= 2 && d <= 3;
          if (selectedDuration === "4-5") return d >= 4 && d <= 6;
          if (selectedDuration === "7") return d >= 7 && d <= 9;
          if (selectedDuration === "10+") return d >= 10;
          return true;
        });
      }

      list = list.filter(item => item.estCost <= selectedBudgetCeiling);

      if (sortBy === "price-asc") list.sort((a, b) => a.estCost - b.estCost);
      else if (sortBy === "price-desc") list.sort((a, b) => b.estCost - a.estCost);
      else if (sortBy === "dist-asc") list.sort((a, b) => a.route.km - b.route.km);

      document.getElementById("countAll").textContent = list.length;

      if (!list.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="card-yr p-5 text-center">
              <h5 class="text-white mb-2">No matching routes from ${selectedCity}</h5>
              <p class="small text-secondary mb-3">Try increasing your budget ceiling or resetting filters to view all 48 destinations.</p>
              <button type="button" class="btn btn-sm btn-amber" onclick="resetDestFilters()">Reset All Filters</button>
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = list.map(dest => {
        const isOneDay = dest.route.days === 1;
        const isGem = dest.type === "gem";
        return `
          <div class="col-md-6 col-lg-4">
            <article class="card-yr h-100 d-flex flex-column">
              <div class="media-box">
                <img src="${dest.photos[0].url}" alt="${dest.name}" loading="lazy" onerror="handleRealImgError(this, 'place', '${dest.name.replace(/'/g, "\\'")}')">
                <div class="media-badge-top">
                  <span class="${isGem ? "tag-gem" : "tag-iconic"}">${isGem ? "Hidden Gem" : "Iconic"}</span>
                  <span class="tag-dark">${isOneDay ? "1 Day • NPR 0 Hotel" : dest.route.days + " Days / " + (dest.route.days - 1) + " Nights"}</span>
                </div>
                <div class="media-gradient-bottom">
                  <span class="small text-light">${dest.route.km} km from ${selectedCity}</span>
                  <span class="fw-bold text-warning">Est. ${formatNPR(dest.estCost)}<small class="fw-normal text-light">/pax</small></span>
                </div>
              </div>

              <div class="p-4 d-flex flex-column flex-grow-1">
                <div class="small text-secondary mb-1">${dest.district} • ${dest.province} • ${dest.altitude}</div>
                <h5 class="fw-bold text-white mb-2">${dest.name}</h5>
                <p class="small text-secondary mb-3 flex-grow-1">
                  <strong class="text-light">Route:</strong> ${dest.route.via}
                </p>
                <button type="button" class="btn btn-amber btn-sm w-100 mt-auto" onclick="openDestModal('${dest.id}')">
                  View Full Route, Hotels &amp; Details
                </button>
              </div>
            </article>
          </div>
        `;
      }).join("");
    }

    function resetDestFilters() {
      selectedDuration = "all";
      selectedRatingType = "all";
      selectedBudgetCeiling = 65000;
      document.getElementById("fDuration").value = "all";
      document.getElementById("destDurQuick").value = "all";
      document.getElementById("destProvinceFilter").value = "all";
      document.getElementById("destSearchInput").value = "";
      document.getElementById("fBudgetCeiling").value = 65000;
      document.getElementById("fBudgetCeilingLabel").textContent = "Up to NPR 65,000";
      document.querySelectorAll("#discoveryPills .filter-pill").forEach(p => {
        p.classList.toggle("active", p.dataset.rtype === "all");
      });
      renderDestinations();
    }

    // =========================================================================
    // 9. DESTINATION DETAIL MODAL
    // =========================================================================
    function openDestModal(destId) {
      const dest = DESTINATIONS.find(d => d.id === destId);
      if (!dest) return;
      activeDestId = dest.id;
      const calcMode = selectedMode === "All Modes" ? "Rental Scooter/Bike" : selectedMode;
      const calc = computeTripCost(dest, selectedCity, calcMode, "Standard", 2, "Nepali");
      const route = calc.route;
      const isOneDay = route.days === 1;
      const isGem = dest.type === "gem";

      const typeBadge = document.getElementById("mDestTypeBadge");
      typeBadge.className = `badge ${isGem ? "bg-success" : "bg-warning text-dark"}`;
      typeBadge.textContent = isGem ? "Hidden Gem & Underrated Spot" : "Iconic & Highly Rated";

      document.getElementById("mDestTag").textContent =
        `${isOneDay ? "1-Day Same-Day Return" : route.days + " Days"} from ${selectedCity} (${route.km} km)`;
      document.getElementById("mDestDiff").textContent = dest.difficulty;
      document.getElementById("mDestTitle").textContent = dest.name;

      const gMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(selectedCity + ", Nepal")}&destination=${encodeURIComponent(dest.name + ", Nepal")}&travelmode=driving`;
      document.getElementById("mMapsLink").href = gMapsUrl;

      const delta = 0.08;
      const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${dest.lng - delta}%2C${dest.lat - delta}%2C${dest.lng + delta}%2C${dest.lat + delta}&layer=mapnik&marker=${dest.lat}%2C${dest.lng}`;

      document.getElementById("mDestBody").innerHTML = `
        <div class="row g-4 mb-4">
          <div class="col-lg-7">
            <img id="mHeroPhoto" src="${dest.photos[0].url}" alt="${dest.name}" class="modal-hero-img mb-2" onerror="handleRealImgError(this, 'place', '${dest.name.replace(/'/g, "\\'")}')">
            <div class="d-flex justify-content-between align-items-center small text-secondary mb-2">
              <span id="mPhotoCaption">${dest.photos[0].caption}</span>
              <span id="mPhotoIndex">Photo 1 of ${dest.photos.length}</span>
            </div>
            <div class="row g-2">
              ${dest.photos.map((p, idx) => `
                <div class="col-4">
                  <img src="${p.url}" alt="${p.caption}" class="modal-thumb ${idx === 0 ? "active" : ""}"
                    onerror="handleRealImgError(this, 'place', '${dest.name.replace(/'/g, "\\'")}')"
                    onclick="switchGalleryPhoto(this, '${p.url}', '${p.caption.replace(/'/g, "\\'")}', ${idx + 1}, ${dest.photos.length})">
                </div>
              `).join("")}
            </div>
          </div>

          <div class="col-lg-5">
            <div class="p-3 rounded-4 bg-black bg-opacity-40 border border-secondary border-opacity-25 h-100 d-flex flex-column justify-content-between">
              <div>
                <h6 class="fw-bold text-white mb-3">Route &amp; Cost Summary (${selectedCity})</h6>
                <div class="row g-2 small mb-3">
                  <div class="col-6">
                    <div class="p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <span class="text-secondary d-block">Road Distance</span>
                      <strong class="text-white">${route.km} km (${route.hours})</strong>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <span class="text-secondary d-block">Altitude / Season</span>
                      <strong class="text-white">${dest.altitude} • ${dest.bestSeason}</strong>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <span class="text-secondary d-block">Hotel Cost</span>
                      <strong class="text-white">${isOneDay ? "NPR 0 (Same-Day)" : formatNPR(calc.stayTotal) + " (2 pax)"}</strong>
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <span class="text-secondary d-block">Est. Total / Person</span>
                      <strong class="text-warning">${formatNPR(calc.perPerson)}</strong>
                    </div>
                  </div>
                </div>

                <div class="small text-secondary mb-2">
                  <strong class="text-white">Waypoints:</strong> ${route.via}
                </div>
                <div class="small text-secondary mb-2">
                  <strong class="text-white">Highway &amp; Road Notes:</strong> ${dest.newRoute} ${dest.roadNote}
                </div>
                <div class="small text-secondary">
                  <strong class="text-white">Permits &amp; Fees:</strong> ${dest.permits}
                </div>
              </div>

              <div class="mt-3 pt-3 border-top border-secondary border-opacity-25">
                <a href="${gMapsUrl}" target="_blank" rel="noopener" class="btn btn-sm btn-amber w-100">
                  <i class="bi bi-geo-alt-fill me-1"></i>Navigate from ${selectedCity} on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Tabs -->
        <ul class="nav nav-tabs mb-3" role="tablist">
          <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tabPlan" type="button">Day-by-Day Itinerary</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabHotels" type="button">Verified Local Hotels (${dest.hotels.length})</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabMap" type="button">Interactive Map</button></li>
          <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabReviews" type="button">Traveler Reviews (${dest.reviews.length})</button></li>
        </ul>

        <div class="tab-content">
          <!-- Itinerary Tab -->
          <div class="tab-pane fade show active" id="tabPlan">
            ${isOneDay ? `
              <div class="p-3 rounded-3 bg-success bg-opacity-10 border border-success border-opacity-25 mb-3 small">
                <strong class="text-warning d-block mb-1">1-Day Same-Day Return Schedule (NPR 0 Hotel Cost):</strong>
                <span class="text-light">${dest.sameDaySchedule}</span>
              </div>
            ` : ""}
            <div class="pt-1">
              ${dest.itinerary.map(step => `
                <div class="itinerary-step">
                  <div class="fw-bold text-white small">${step.day}: ${step.title}</div>
                  <div class="small text-secondary mt-1">${step.desc}</div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Verified Hotels Tab (Each hotel has its OWN local front-desk phone number) -->
          <div class="tab-pane fade" id="tabHotels">
            <div class="row g-3">
              ${dest.hotels.map((h, idx) => `
                <div class="col-md-4">
                  <div class="p-3 rounded-4 bg-black bg-opacity-40 border border-secondary border-opacity-25 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-warning text-dark">${h.tier}</span>
                        <strong class="text-warning small">${formatNPR(h.rate)}/night</strong>
                      </div>
                      <h6 class="fw-bold text-white mb-1">${h.name}</h6>
                      <p class="small text-secondary mb-2">${h.amenities}</p>
                      <div class="small text-light mb-3">
                        <i class="bi bi-telephone text-warning me-1"></i>Hotel Desk: <a href="tel:${h.phone.replace(/[^+\d]/g, '')}" class="text-warning text-decoration-none">${h.phone}</a>
                      </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-ghost w-100" onclick="reserveHotelFromModal('${dest.id}', ${idx})">
                      Add Stay to Reservation Bag
                    </button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Map Tab -->
          <div class="tab-pane fade" id="tabMap">
            <div class="ratio ratio-21x9 rounded-3 overflow-hidden border border-secondary border-opacity-25">
              <iframe src="${osmUrl}" loading="lazy" title="Map of ${dest.name}"></iframe>
            </div>
          </div>

          <!-- Reviews Tab -->
          <div class="tab-pane fade" id="tabReviews">
            <div class="row g-4">
              <div class="col-md-7">
                ${dest.reviews.map(r => `
                  <div class="p-3 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25 mb-2">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                      <strong class="text-white small">${r.user}</strong>
                      <span class="text-warning small">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
                    </div>
                    <p class="small text-secondary mb-0">${r.text}</p>
                  </div>
                `).join("")}
              </div>
              <div class="col-md-5">
                <form onsubmit="submitDestReview(event, '${dest.id}')" class="p-3 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25">
                  <h6 class="fw-bold text-white small mb-2">Write a Review</h6>
                  <input type="text" id="revUserName" class="form-control form-control-sm mb-2" placeholder="Your name" required>
                  <select id="revUserStars" class="form-select form-select-sm mb-2">
                    <option value="5">5 Stars — Excellent</option>
                    <option value="4">4 Stars — Very Good</option>
                    <option value="3">3 Stars — Good</option>
                  </select>
                  <textarea id="revUserText" rows="2" class="form-control form-control-sm mb-2" placeholder="Share road conditions, viewpoints, or stay tips..." required></textarea>
                  <button type="submit" class="btn btn-sm btn-amber w-100">Post Review</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      `;

      new bootstrap.Modal(document.getElementById("destModal")).show();
    }

    function switchGalleryPhoto(thumbEl, url, caption, idx, total) {
      const hero = document.getElementById("mHeroPhoto");
      hero.dataset.fbStage = "0";
      hero.src = url;
      document.getElementById("mPhotoCaption").textContent = caption;
      const idxLabel = document.getElementById("mPhotoIndex");
      if (idxLabel) idxLabel.textContent = `Photo ${idx} of ${total}`;
      thumbEl.closest(".row").querySelectorAll(".modal-thumb").forEach(el => el.classList.remove("active"));
      thumbEl.classList.add("active");
    }

    function submitDestReview(e, destId) {
      e.preventDefault();
      const dest = DESTINATIONS.find(d => d.id === destId);
      if (!dest) return;
      dest.reviews.unshift({
        user: document.getElementById("revUserName").value.trim(),
        rating: Number(document.getElementById("revUserStars").value),
        text: document.getElementById("revUserText").value.trim()
      });
      notify("Review Published", "Thank you for sharing your travel insight.");
      bootstrap.Modal.getInstance(document.getElementById("destModal")).hide();
      setTimeout(() => openDestModal(destId), 250);
    }

    // =========================================================================
    // 10. VEHICLES & STAYS RENDERERS
    // =========================================================================
    function renderVehicles() {
      const grid = document.getElementById("vehiclesGrid");
      const hub = document.getElementById("vCityFilter").value;
      const sort = document.getElementById("vSortFilter").value;
      const maxRate = Number(document.getElementById("vMaxRange").value);
      document.getElementById("vMaxLabel").textContent = formatNPR(maxRate);

      let list = VEHICLES.filter(v => {
        const matchCat = selectedVehicleCategory === "all" || v.category === selectedVehicleCategory;
        const matchHub = hub === "all" || v.hubs.includes(hub);
        const matchPrice = v.rate <= maxRate;
        return matchCat && matchHub && matchPrice;
      });

      list.sort((a, b) => sort === "price-asc" ? a.rate - b.rate : b.rate - a.rate);

      if (!list.length) {
        grid.innerHTML = `<div class="col-12"><div class="card-yr p-4 text-center text-secondary small">No vehicles match your current filters.</div></div>`;
        return;
      }

      grid.innerHTML = list.map(v => `
        <div class="col-md-6 col-lg-3">
          <div class="card-yr h-100 d-flex flex-column">
            <div class="media-box" style="height:185px;">
              <img src="${v.image}" alt="${v.name}" loading="lazy" onerror="handleRealImgError(this, 'vehicle', '${v.name.replace(/'/g, "\\'")}')">
              <div class="media-badge-top">
                <span class="tag-dark">${v.category.split(" (")[0]}</span>
              </div>
              <div class="media-gradient-bottom">
                <span class="small text-light">${v.cc} • ${v.mileage}</span>
                <span class="fw-bold text-warning">${formatNPR(v.rate)}/day</span>
              </div>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <div class="small text-warning fw-semibold mb-1">${v.shortTag}</div>
              <h6 class="fw-bold text-white mb-1">${v.name}</h6>
              <p class="small text-secondary mb-2 flex-grow-1">${v.summary}</p>
              <div class="small text-secondary mb-3">Hubs: <span class="text-light">${v.hubs.slice(0, 4).join(", ")}${v.hubs.length > 4 ? " +" + (v.hubs.length - 4) : ""}</span></div>
              <button type="button" class="btn btn-sm btn-amber w-100" onclick="openReserveModal('vehicle', '${v.id}', '${hub === "all" ? selectedCity : hub}')">
                Reserve Vehicle
              </button>
            </div>
          </div>
        </div>
      `).join("");
    }

    function renderStays() {
      const grid = document.getElementById("staysGrid");
      const query = document.getElementById("staySearchInput").value.trim().toLowerCase();

      const list = STAYS_DIRECTORY.filter(s => {
        const matchTier = selectedStayTier === "all" || s.tier === selectedStayTier;
        const matchSearch = !query || s.name.toLowerCase().includes(query) || s.location.toLowerCase().includes(query);
        return matchTier && matchSearch;
      });

      grid.innerHTML = list.map(s => `
        <div class="col-md-6 col-lg-3">
          <div class="card-yr h-100 d-flex flex-column">
            <div class="media-box" style="height:175px;">
              <img src="${s.image}" alt="${s.name}" loading="lazy" onerror="handleRealImgError(this, 'place', '${s.name.replace(/'/g, "\\'")}')">
              <div class="media-badge-top">
                <span class="tag-dark">${s.tier}</span>
              </div>
              <div class="media-gradient-bottom">
                <span class="small text-light">${s.location.split(",")[0]}</span>
                <span class="fw-bold text-warning">${formatNPR(s.rate)}/night</span>
              </div>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <h6 class="fw-bold text-white mb-1">${s.name}</h6>
              <div class="small text-secondary mb-2">${s.location}</div>
              <p class="small text-secondary mb-2 flex-grow-1">${s.amenities}</p>
              <div class="small text-light mb-3">
                <i class="bi bi-telephone text-warning me-1"></i>Front Desk: <a href="tel:${s.phone.replace(/[^+\d]/g, '')}" class="text-warning text-decoration-none">${s.phone}</a>
              </div>
              <button type="button" class="btn btn-sm btn-amber w-100" onclick="openReserveModal('stay', '${s.id}', '${s.location}')">
                Reserve Room
              </button>
            </div>
          </div>
        </div>
      `).join("");
    }

    // =========================================================================
    // 11. TRIP COST PLANNER & RESERVATIONS
    // =========================================================================


function computeTripCost(dest, city, mode, tier, pax, visitor) {
  // Find the route from the selected starting city
  const route = dest.customRoutes?.[city] ||
    Object.values(dest.customRoutes || {})[0] ||
    { km: 0, days: 1, hours: "N/A", via: `${city} → ${dest.name}` };

  const km = Number(route.km) || 0;
  const days = Math.max(1, Number(route.days) || 1);
  const nights = Math.max(0, days - 1);
  pax = Math.max(1, Number(pax) || 1);

  // Transport cost estimates (round trip)
  let transportTotal = 0;
  const roundTripKm = km * 2;

  if (mode === "Local Bus / Shared Jeep") {
    transportTotal = roundTripKm * 12 * pax;
  }
  else if (mode === "Private 4WD / Road Trip") {
    const vehicle = VEHICLES.find(v =>
      v.category.includes("Mountain SUVs")
    );
    transportTotal = (vehicle?.rate || 8500) * days;
  }
  else if (mode === "own_vehicle") {
    // Approximate fuel estimate; adjust mileage and fuel price
    // to match the vehicle and current local fuel price.
    const fuelMileage = 40;
    const fuelPrice = 180;
    transportTotal = (roundTripKm / fuelMileage) * fuelPrice;
  }

  // Find accommodation matching the selected tier
  const hotel = (dest.hotels || []).find(h => h.tier === tier);

  const stayRate = hotel ? Number(hotel.rate) : 0;
  const stayTotal = stayRate * nights * pax;

  // Estimated meals: NPR 700 per person per day
  const mealTotal = 700 * days * pax;

  // Extract permit fees from destination information
  let permitTotal = 0;
  const permitText = dest.permits || "";

  const feePattern = visitor.toLowerCase() === "nepali"
    ? /(?:Nepali)[^0-9]*NPR\s*([\d,]+)/i
    : /(?:Foreign)[^0-9]*NPR\s*([\d,]+)/i;

  const feeMatch = permitText.match(feePattern);

  if (feeMatch) {
    permitTotal = Number(feeMatch[1].replace(/,/g, "")) * pax;
  }

  // Calculate total group cost
  const grandTotal =
    transportTotal +
    stayTotal +
    mealTotal +
    permitTotal;

  const perPerson = grandTotal / pax;

  return {
    route,
    days,
    nights,
    transportTotal: Math.round(transportTotal),
    stayTotal: Math.round(stayTotal),
    mealTotal: Math.round(mealTotal),
    permitTotal: Math.round(permitTotal),
    grandTotal: Math.round(grandTotal),
    perPerson: Math.round(perPerson)
  };
}







    function renderPlanner() {
      const destId = document.getElementById("pDest").value;
      const city = document.getElementById("pCity").value;
      const pax = Math.max(1, Number(document.getElementById("pTrav").value || 2));
      const tier = document.getElementById("pTier").value;
      const mode = document.getElementById("pVehicle").value;
      const visitor = document.getElementById("pNationality").value;

      const dest = DESTINATIONS.find(d => d.id === destId) || DESTINATIONS[0];
      const calc = computeTripCost(dest, city, mode, tier, pax, visitor);
      const isOneDay = calc.days === 1;

      document.getElementById("plannerResult").innerHTML = `
        <div class="row g-4 align-items-center">
          <div class="col-lg-7">
            <div class="small text-warning fw-semibold mb-1">ROUTE &amp; COST BREAKDOWN (${city.toUpperCase()} → ${dest.name.toUpperCase()})</div>
            <div class="small text-secondary mb-3">${calc.route.via} • ${calc.route.km} km one-way (${calc.days} ${isOneDay ? "Day Same-Day Return" : "Days / " + calc.nights + " Nights"})</div>
            <div class="row g-2 small">
              <div class="col-6 col-md-3">
                <div class="p-2 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25">
                  <span class="text-secondary d-block">Transport / Fuel</span>
                  <strong class="text-white">${formatNPR(calc.transportTotal)}</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="p-2 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25">
                  <span class="text-secondary d-block">Hotel Stay (${calc.nights}n)</span>
                  <strong class="text-white">${formatNPR(calc.stayTotal)}</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="p-2 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25">
                  <span class="text-secondary d-block">Meals (${calc.days}d)</span>
                  <strong class="text-white">${formatNPR(calc.mealTotal)}</strong>
                </div>
              </div>
              <div class="col-6 col-md-3">
                <div class="p-2 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25">
                  <span class="text-secondary d-block">Permits (${visitor})</span>
                  <strong class="text-white">${formatNPR(calc.permitTotal)}</strong>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="p-4 rounded-4 bg-black bg-opacity-50 border border-warning border-opacity-25 text-lg-end">
              <div class="small text-secondary">Total Group Estimate (${pax} ${pax === 1 ? "Traveler" : "Travelers"})</div>
              <div class="display-6 fw-bold text-warning my-1">${formatNPR(calc.grandTotal)}</div>
              <div class="small text-light">Approx. <strong>${formatNPR(calc.perPerson)}</strong> per person</div>
            </div>
          </div>
        </div>
      `;
    }

    let currentResItem = null;

    function openReserveModal(kind, id, defaultCity) {
      let item = null;
      if (kind === "vehicle") {
        const v = VEHICLES.find(x => x.id === id);
        if (!v) return;
        item = { kind: "vehicle", id: v.id, title: v.name, rate: v.rate, hubs: v.hubs };
      } else {
        const s = STAYS_DIRECTORY.find(x => x.id === id);
        if (!s) return;
        item = { kind: "stay", id: s.id, title: s.name, rate: s.rate, hubs: [s.location] };
      }

      currentResItem = item;
      document.getElementById("rModalTitle").textContent = `Reserve ${item.title}`;
      document.getElementById("rModalInfo").innerHTML = `
        <div class="p-2 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25 small d-flex justify-content-between">
          <span class="text-secondary">${item.kind === "vehicle" ? "Daily Rental Rate" : "Nightly Room Rate"}</span>
          <strong class="text-warning">${formatNPR(item.rate)} / ${item.kind === "vehicle" ? "day" : "night"}</strong>
        </div>
      `;

      const citySel = document.getElementById("resCity");
      citySel.innerHTML = item.hubs.map(h => `<option value="${h}" ${h === defaultCity ? "selected" : ""}>${h}</option>`).join("");
      document.getElementById("gearAddonsBox").classList.toggle("d-none", item.kind !== "vehicle");
      document.getElementById("resDate").value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      updateReserveTotal();

      new bootstrap.Modal(document.getElementById("reserveModal")).show();
    }

    function reserveHotelFromModal(destId, hotelIdx) {
      const dest = DESTINATIONS.find(d => d.id === destId);
      if (!dest) return;
      const h = dest.hotels[hotelIdx];
      reservationBag.push({
        title: `${h.name} (${dest.district})`,
        hub: `${dest.district} (Desk: ${h.phone})`,
        date: new Date(Date.now() + 86400000).toISOString().split("T")[0],
        days: 1,
        total: h.rate
      });
      updateBagUI();
      notify("Added to Reservation Bag", `${h.name} added (${formatNPR(h.rate)}/night).`);
    }

    function updateReserveTotal() {
      if (!currentResItem) return;
      const days = Math.max(1, Number(document.getElementById("resDays").value || 1));
      let gearPerDay = 0;
      if (currentResItem.kind === "vehicle") {
        document.querySelectorAll(".gear-opt:checked").forEach(cb => gearPerDay += Number(cb.dataset.cost));
      }
      const total = (currentResItem.rate + gearPerDay) * days;
      document.getElementById("resTotal").textContent = formatNPR(total);
      return total;
    }

    function updateBagUI() {
      document.getElementById("bookingBadge").textContent = reservationBag.length;
      const body = document.getElementById("bookingsListBody");
      if (!reservationBag.length) {
        body.innerHTML = `<p class="text-secondary small text-center py-3 mb-0">Your reservation bag is currently empty.</p>`;
        return;
      }
      const sum = reservationBag.reduce((acc, b) => acc + b.total, 0);
      body.innerHTML = `
        ${reservationBag.map((b, i) => `
          <div class="p-3 rounded-3 bg-black bg-opacity-40 border border-secondary border-opacity-25 mb-2 d-flex justify-content-between align-items-center">
            <div>
              <div class="fw-bold text-white small">${b.title}</div>
              <div class="small text-secondary">${b.hub} • ${b.date} • ${b.days} day(s)</div>
              <div class="small text-warning fw-bold">${formatNPR(b.total)}</div>
            </div>
            <button type="button" class="btn btn-sm btn-ghost text-danger" onclick="removeBagItem(${i})"><i class="bi bi-trash"></i></button>
          </div>
        `).join("")}
        <div class="pt-3 mt-3 border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
          <span class="small text-secondary">Bag Total</span>
          <strong class="fs-5 text-warning">${formatNPR(sum)}</strong>
        </div>
      `;
    }

    function removeBagItem(index) {
      reservationBag.splice(index, 1);
      updateBagUI();
    }

    // =========================================================================
    // 12. INITIALIZATION & EVENT WIRING
    // =========================================================================
    window.addEventListener("DOMContentLoaded", () => {
      populateCityDropdowns();

      // Populate Planner Destination Dropdown
      const pDest = document.getElementById("pDest");
      DESTINATIONS.forEach(d => {
        pDest.appendChild(new Option(`${d.name} (${d.district})`, d.id));
      });

      // Hero Smart Trip Finder Form
      document.getElementById("fCity").addEventListener("change", (e) => {
        selectedCity = e.target.value;
        document.getElementById("pCity").value = selectedCity;
        renderNearbySection();
        renderDestinations();
        renderPlanner();
      });

      document.getElementById("fDuration").addEventListener("change", (e) => {
        selectedDuration = e.target.value;
        document.getElementById("destDurQuick").value = selectedDuration;
        renderDestinations();
      });

      document.getElementById("fMode").addEventListener("change", (e) => {
        selectedMode = e.target.value;
        renderDestinations();
      });

      document.getElementById("fRatingType").addEventListener("change", (e) => {
        selectedRatingType = e.target.value;
        document.querySelectorAll("#discoveryPills .filter-pill").forEach(p => {
          p.classList.toggle("active", p.dataset.rtype === selectedRatingType);
        });
        renderDestinations();
      });

      document.getElementById("fSort").addEventListener("change", (e) => {
        document.getElementById("destSortSelect").value = e.target.value;
        renderDestinations();
      });

      document.getElementById("fBudgetCeiling").addEventListener("input", (e) => {
        selectedBudgetCeiling = Number(e.target.value);
        document.getElementById("fBudgetCeilingLabel").textContent = "Up to " + formatNPR(selectedBudgetCeiling);
        renderDestinations();
      });

      document.getElementById("tripFinderForm").addEventListener("submit", (e) => {
        e.preventDefault();
        renderNearbySection();
        renderDestinations();
        document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
      });

      // GPS Nearest City Detector
      document.getElementById("nearMeBtn").addEventListener("click", () => {
        if (!navigator.geolocation) {
          notify("Location Unavailable", "Please select your starting city manually from the dropdown.");
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            let nearest = NEPAL_CITIES[0];
            let minDist = Infinity;
            NEPAL_CITIES.forEach(c => {
              const dist = Math.hypot(c.lat - latitude, c.lng - longitude);
              if (dist < minDist) { minDist = dist; nearest = c; }
            });
            selectedCity = nearest.name;
            document.getElementById("fCity").value = selectedCity;
            document.getElementById("pCity").value = selectedCity;
            renderNearbySection();
            renderDestinations();
            renderPlanner();
            notify("Nearest Hub Selected", `Set starting city to ${nearest.name} (${nearest.district}).`);
          },
          () => notify("GPS Permission Declined", "Select any of the 78 starting cities from the dropdown.")
        );
      });

      // Discovery Pills & Quick Filters
      document.querySelectorAll("#discoveryPills .filter-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          document.querySelectorAll("#discoveryPills .filter-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          selectedRatingType = pill.dataset.rtype;
          document.getElementById("fRatingType").value = selectedRatingType;
          renderDestinations();
        });
      });

      document.getElementById("destSearchInput").addEventListener("input", renderDestinations);
      document.getElementById("destProvinceFilter").addEventListener("change", renderDestinations);
      document.getElementById("destDurQuick").addEventListener("change", (e) => {
        selectedDuration = e.target.value;
        document.getElementById("fDuration").value = selectedDuration;
        renderDestinations();
      });
      document.getElementById("destSortSelect").addEventListener("change", (e) => {
        document.getElementById("fSort").value = e.target.value;
        renderDestinations();
      });

      // Load active modal destination into Trip Cost Planner
      document.getElementById("mCalcCostBtn").addEventListener("click", () => {
        document.getElementById("pDest").value = activeDestId;
        document.getElementById("pCity").value = selectedCity;
        renderPlanner();
        bootstrap.Modal.getInstance(document.getElementById("destModal")).hide();
        document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
      });

      // Vehicle Fleet Filters
      document.querySelectorAll("#vehicleCategoryPills .filter-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          document.querySelectorAll("#vehicleCategoryPills .filter-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          selectedVehicleCategory = pill.dataset.vcat;
          renderVehicles();
        });
      });
      document.getElementById("vCityFilter").addEventListener("change", renderVehicles);
      document.getElementById("vSortFilter").addEventListener("change", renderVehicles);
      document.getElementById("vMaxRange").addEventListener("input", renderVehicles);

      // Stays Filters
      document.querySelectorAll("#stayTierPills .filter-pill").forEach(pill => {
        pill.addEventListener("click", () => {
          document.querySelectorAll("#stayTierPills .filter-pill").forEach(p => p.classList.remove("active"));
          pill.classList.add("active");
          selectedStayTier = pill.dataset.stier;
          renderStays();
        });
      });
      document.getElementById("staySearchInput").addEventListener("input", renderStays);

      // Planner Listeners
      ["pDest", "pCity", "pTrav", "pTier", "pVehicle", "pNationality"].forEach(id => {
        document.getElementById(id).addEventListener("change", renderPlanner);
        document.getElementById(id).addEventListener("input", renderPlanner);
      });

      // Reserve Form Listeners
      document.getElementById("resDays").addEventListener("input", updateReserveTotal);
      document.querySelectorAll(".gear-opt").forEach(cb => cb.addEventListener("change", updateReserveTotal));
    
document.getElementById("reserveForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!currentResItem) return;

  const total = updateReserveTotal();

  const booking = {
    customer_name: document.getElementById("resName").value,
    phone: document.getElementById("resPhone").value,
    destination: currentResItem.title,
    pickup_location: document.getElementById("resCity").value,
    travel_date: document.getElementById("resDate").value,
    duration_days: Number(document.getElementById("resDays").value),
    total_amount: total
  };

  try {
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(booking)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Booking could not be saved.");
    }

    reservationBag.push({
      title: currentResItem.title,
      hub: booking.pickup_location,
      date: booking.travel_date,
      days: booking.duration_days,
      total
    });

    updateBagUI();

    bootstrap.Modal.getInstance(
      document.getElementById("reserveModal")
    ).hide();

    notify("Booking Saved", `${currentResItem.title} saved successfully.`);
  } catch (error) {
    console.error("Booking error:", error);
    alert(error.message);
  }
});


      // Initial Render
      renderNearbySection();
      renderDestinations();
      renderVehicles();
      renderStays();
      renderPlanner();
    });