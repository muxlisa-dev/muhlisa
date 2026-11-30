document.addEventListener("DOMContentLoaded", () => {
  const destinationGrid = document.getElementById("destinationGrid");
  const cityFilters = document.getElementById("cityFilters");
  const regionList = document.getElementById("regionList");
  const regionDetail = document.getElementById("regionDetail");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const toast = document.getElementById("toast");

  // TOAST XABAR
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  // SAYYOHLIK MANZILLARI
  const destinations = [
    {
      name: "Samarqand",
      category: "Tarixiy",
      tag: "TARIXIY MEROS",
      description: "Registon maydoni, Shohi Zinda, Go‘ri Amir va betakror moviy gumbazlar shahri.",
      image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Buxoro",
      category: "Tarixiy",
      tag: "QADIMIY SHAHAR",
      description: "Ark qal’asi, Minorai Kalon va tarixiy madrasalari bilan mashhur qadimiy shahar.",
      image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Xiva",
      category: "Tarixiy",
      tag: "QADIMIY XORAZM",
      description: "Ichan qal’a, Kalta Minor va qadimiy Xorazm me’morchiligi bilan tanishing.",
      image: "https://images.unsplash.com/photo-1580746738099-5b7c5c8a9f7b?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Toshkent",
      category: "Madaniyat",
      tag: "ZAMONAVIY POYTAXT",
      description: "Zamonaviy binolar, tarixiy obidalar, go‘zal metro va rang-barang bozorlar.",
      image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Shahrisabz",
      category: "Tarixiy",
      tag: "BUYUK TARIX",
      description: "Amir Temur vatani. Oqsaroy majmuasi va tarixiy me’moriy obidalar maskani.",
      image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Andijon",
      category: "Madaniyat",
      tag: "FARG‘ONA VODIYSI",
      description: "Bobur tug‘ilgan zamin. Bog‘lar, hunarmandchilik va vodiy madaniyati.",
      image: "https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Namangan",
      category: "Madaniyat",
      tag: "GULLAR SHAHRI",
      description: "Gul bayramlari, bog‘lar, tarixiy maskanlar va vodiy mehmondo‘stligi.",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Farg‘ona",
      category: "Madaniyat",
      tag: "HUNARMANDCHILIK",
      description: "Marg‘ilon atlasi, Rishton kulolchilik san’ati va milliy hunarmandchilik.",
      image: "https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Navoiy",
      category: "Tabiat",
      tag: "SAHRO VA TABIAT",
      description: "Qizilqum sahrosi, Sarmishsoy qoyatosh suratlari va Nurota tog‘lari.",
      image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Termiz",
      category: "Tarixiy",
      tag: "QADIMIY MEROS",
      description: "Surxondaryodagi qadimiy shahar. Fayoztepa va buddaviylik yodgorliklari.",
      image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Qoraqalpog‘iston",
      category: "Tarixiy",
      tag: "QADIMIY XORAZM",
      description: "Mizdaxkan, qadimiy qal’alar va Orolbo‘yi tarixiy manzaralari.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Chorvoq",
      category: "Tabiat",
      tag: "DAM OLISH MASKANI",
      description: "Moviy suv, tog‘ manzaralari va oilaviy hordiq uchun go‘zal maskan.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Chimyon",
      category: "Tabiat",
      tag: "TOG‘LAR OLAMI",
      description: "Tog‘ sayohatlari, toza havo, chang‘i va tabiat qo‘ynidagi sarguzashtlar.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Zaamin",
      category: "Tabiat",
      tag: "EKO SAYOHAT",
      description: "Archazorlar, tog‘ havosi, yam-yashil tabiat va osoyishta dam olish.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85"
    },
    {
      name: "Jizzax",
      category: "Tabiat",
      tag: "GO‘ZAL MANZARALAR",
      description: "Aydarko‘l, tog‘li hududlar va tabiat qo‘ynidagi sayohatlar.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
    }
  ];

  // MANZIL KARTALARINI CHIQARISH
  function renderDestinations(category = "all") {
    const filtered = category === "all"
      ? destinations
      : destinations.filter(place => place.category === category);

    destinationGrid.replaceChildren();

    filtered.forEach((place, index) => {
      const card = document.createElement("article");
      card.className = "destination-card";
      card.style.animationDelay = `${index * 0.05}s`;

      const imageBox = document.createElement("div");
      imageBox.className = "destination-image";

      const img = document.createElement("img");
      img.src = place.image;
      img.alt = place.name;
      img.loading = "lazy";

      img.addEventListener("error", () => {
        img.src = "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=900&q=80";
      }, { once: true });

      const tag = document.createElement("span");
      tag.className = "destination-tag";
      tag.textContent = place.tag;

      imageBox.append(img, tag);

      const info = document.createElement("div");
      info.className = "destination-info";

      const title = document.createElement("h3");
      title.textContent = place.name;

      const description = document.createElement("p");
      description.textContent = place.description;

      const link = document.createElement("a");
      link.href = "https://uzbekistan.travel/";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "destination-link";
      link.textContent = "KO‘PROQ MA’LUMOT ↗";

      info.append(title, description, link);
      card.append(imageBox, info);
      destinationGrid.appendChild(card);
    });

    if (filtered.length === 0) {
      const message = document.createElement("p");
      message.textContent = "Bu bo‘limda hozircha manzillar mavjud emas.";
      destinationGrid.appendChild(message);
    }
  }

  // KATEGORIYA TUGMALARI
  cityFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-city]");

    if (!button) return;

    document.querySelectorAll(".city-filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderDestinations(button.dataset.city);

    showToast(
      button.dataset.city === "all"
        ? "Barcha sayohat manzillari ko‘rsatildi"
        : `${button.textContent} bo‘limi tanlandi`
    );
  });

  // VILOYATLAR MA'LUMOTLARI
  const regions = {
    tashkent: {
      name: "Toshkent",
      label: "O‘ZBEKISTON POYTAXTI",
      text: "O‘zbekistonning siyosiy, iqtisodiy va madaniy markazi. Toshkent zamonaviy binolari, tarixiy obidalari, muzeylari, bog‘lari va mashhur metro bekatlari bilan tanilgan.",
      highlights: "Hazrati Imom majmuasi · Chorsu bozori · Toshkent metrosi"
    },

    samarkand: {
      name: "Samarqand",
      label: "BUYUK TARIX SHAHRI",
      text: "Dunyoning eng qadimiy shaharlaridan biri. Buyuk Ipak yo‘lining muhim markazi bo‘lgan Samarqand Amir Temur davrida yirik siyosiy va madaniy markazga aylangan.",
      highlights: "Registon · Shohi Zinda · Go‘ri Amir"
    },

    bukhara: {
      name: "Buxoro",
      label: "QADIMIY ILM VA MADANIYAT",
      text: "Asrlar davomida ilm-fan, savdo va islom madaniyatining muhim markazi bo‘lgan. Tarixiy markazi qadimiy masjid va madrasalari bilan mashhur.",
      highlights: "Ark qal’asi · Minorai Kalon · Labi Hovuz"
    },

    khorezm: {
      name: "Xorazm",
      label: "QADIMIY XORAZM VOHASI",
      text: "Xorazm qadimiy sivilizatsiyalar, ilm-fan va me’morchilik rivojlangan tarixiy hududlardan biridir. Xiva shahri uning eng mashhur sayyohlik maskanidir.",
      highlights: "Ichan qal’a · Kalta Minor · Tosh hovli"
    },

    andijan: {
      name: "Andijon",
      label: "FARG‘ONA VODIYSI",
      text: "Farg‘ona vodiysining qadimiy shaharlaridan biri. Zahiriddin Muhammad Bobur shu hududda tug‘ilgan. Andijon bog‘lari, bozorlari va boy madaniyati bilan tanilgan.",
      highlights: "Bobur bog‘i · Jome majmuasi · Andijon bozorlari"
    },

    namangan: {
      name: "Namangan",
      label: "GULLAR SHAHRI",
      text: "Namangan o‘zining gullari, bog‘lari va hunarmandchiligi bilan mashhur. Shaharda an’anaviy gul bayramlari va madaniy tadbirlar o‘tkaziladi.",
      highlights: "Bobur bog‘i · Mulla Qirg‘iz madrasasi · Gul bayrami"
    },

    fergana: {
      name: "Farg‘ona",
      label: "HUNARMANDCHILIK VA ATLAS",
      text: "Farg‘ona vodiysining go‘zal hududi. Marg‘ilon ipak va atlas matolari, Rishton esa o‘zining rang-barang kulolchilik buyumlari bilan mashhur.",
      highlights: "Marg‘ilon · Rishton · Qo‘qon tarixiy obidalari"
    },

    navoi: {
      name: "Navoiy",
      label: "SAHRO VA TARIX",
      text: "Navoiy viloyati Qizilqum sahrosi, Nurota tog‘lari va qadimiy qoyatosh suratlari bilan ajralib turadi. Tabiat va tarixni sevuvchilar uchun qiziqarli hudud.",
      highlights: "Sarmishsoy · Nurota · Qizilqum"
    },

    kashkadarya: {
      name: "Qashqadaryo",
      label: "AMIR TEMUR VATANI",
      text: "Qashqadaryo tarixiy Shahrisabz shahri, tog‘li hududlari va milliy an’analari bilan mashhur. Shahrisabz Amir Temur tavallud topgan shahar sifatida tanilgan.",
      highlights: "Oqsaroy · Dorut Tilovat · Hisor tog‘lari"
    },

    surkhandarya: {
      name: "Surxondaryo",
      label: "JANUBNING QADIMIY TARIXI",
      text: "O‘zbekistonning janubiy hududi. Termiz atrofida qadimiy arxeologik yodgorliklar va buddaviylik davriga oid tarixiy obidalar mavjud.",
      highlights: "Fayoztepa · Qirq qiz qal’asi · Hakim at-Termiziy majmuasi"
    },

    jizzakh: {
      name: "Jizzax",
      label: "TOG‘LAR VA TABIAT",
      text: "Jizzax viloyati o‘zining go‘zal tog‘lari, Zomin milliy tabiat bog‘i va Aydarko‘l hududi bilan tanilgan. Ekoturizm uchun qiziqarli maskanlar ko‘p.",
      highlights: "Zomin · Aydarko‘l · Forish"
    },

    sirdarya: {
      name: "Sirdaryo",
      label: "MIRZACHO‘L VOHASI",
      text: "Sirdaryo viloyati Mirzacho‘l hududida joylashgan. Viloyat qishloq xo‘jaligi, Sirdaryo daryosi va tinch tabiat manzaralari bilan ajralib turadi.",
      highlights: "Sirdaryo daryosi · Guliston · Mirzacho‘l"
    },

    karakalpakstan: {
      name: "Qoraqalpog‘iston",
      label: "O‘ZIGA XOS MADANIYAT",
      text: "O‘zbekiston tarkibidagi respublika. Qadimiy qal’alar, Orolbo‘yi tarixi, Savitskiy muzeyi va qoraqalpoq xalqining boy madaniyati bilan mashhur.",
      highlights: "Nukus · Savitskiy muzeyi · Mizdaxkan · Ayazqal’a"
    }
  };

  // VILOYAT MA'LUMOTINI CHIQARISH
  function renderRegion(regionId) {
    const region = regions[regionId];

    if (!region) return;

    regionDetail.replaceChildren();

    const label = document.createElement("span");
    label.className = "region-label";
    label.textContent = region.label;

    const title = document.createElement("h3");
    title.textContent = region.name;

    const paragraph = document.createElement("p");
    paragraph.textContent = region.text;

    const highlights = document.createElement("div");
    highlights.className = "region-highlight";
    highlights.textContent = "TAVSIYA ETILADIGAN JOYLAR: " + region.highlights;

    regionDetail.append(label, title, paragraph, highlights);
  }

  // VILOYAT TUGMALARI
  regionList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-region]");

    if (!button) return;

    document.querySelectorAll(".region-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderRegion(button.dataset.region);

    showToast(`${regions[button.dataset.region].name} tanlandi`);
  });

  // MOBIL MENYU
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // MENYU HAVOLASINI BOSGANDA YOPISH
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // KIRISH ANIMATSIYALARI
  const revealElements = document.querySelectorAll(
    ".about-grid, .about-images, .fact-strip, .history-item, .reason, .culture-card, .nature-card, .unesco-content"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // BOSHLANG'ICH HOLAT
  renderDestinations("all");
  renderRegion("tashkent");

  console.log("UZBEKISTAN sayti muvaffaqiyatli ishga tushdi!");
});