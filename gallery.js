document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = [
    {
      image: "assets/images/abah.jpeg",
      caption: "Dasim Adi Somantri"
    },
    {
      image: "assets/images/mamih.jpeg",
      caption: "Siti Rokayah"
    },
    {
      image: "assets/images/eka.jpeg",
      caption: "Eka Widyabakti"
    },
    {
      image: "assets/images/cucu.jpeg",
      caption: "Cucu Umi Kulsum"
    },
    {
      image: "assets/images/ida.jpeg",
      caption: "Ida Widiati"
    },
    {
      image: "assets/images/dadan.jpeg",
      caption: "Dadan Sumardani"
    },
    {
      image: "assets/images/titi.jpeg",
      caption: "Titi Kurniati, S.Pd., M.Pd. Kuningan, 17 Juni 1984. fb/tiktok : Titi Teddy. IG : tititeddy"
    },
    {
      image: "assets/images/teddy.jpeg",
      caption: "Teddy Sukmajayadi, S.T., M.Si. Bandung, 8 februari 1977. fb/tiktok : Teddy Bisma. IG : teddybisma"
    },
    {
      image: "assets/images/dewi.jpg",
      caption: "Dewi Fatmawati"
    },
    {
      image: "assets/images/robby.jpeg",
      caption: "Robby Sudrajat"
    },
    {
      image: "assets/images/azri.jpeg",
      caption: "Muhammad Azri Nurfadhilah"
    },
    {
      image: "assets/images/filya.jpeg",
      caption: "Filya Fathiyyah Rahman"
    },
    {
      image: "assets/images/rafa.jpeg",
      caption: "Rafa Syauqi Amzari"
    },
    {
      image: "assets/images/ayu.jpg",
      caption: "Ayu Ramadanti"
    },
    {
      image: "assets/images/gigin.jpeg",
      caption: "Ginanjar Jaya Raharjo"
    },
    {
      image: "assets/images/ira.jpeg",
      caption: "Namira Ramadina"
    },
    {
      image: "assets/images/azriel.jpg",
      caption: "Muhammad Azriel Azhar Tsary"
    },
    {
      image: "assets/images/azra.jpeg",
      caption: "Azra Rahmanita"
    },
    {
      image: "assets/images/bisma.jpeg",
      caption: "Muhamad Bisma Laudza Daidaban. Kuningan,  2 Juni 2005. IG : bismalaudzaaa"
    },
    {
      image: "assets/images/queen.jpeg",
      caption: "Queenytha Laudza Azkania. Kuningan, 20 Januari 2011. IG : itsqueenchanz"
    },
    {
      image: "assets/images/fillio.jpeg",
      caption: "Fillio Farzana Athariz Calief"
    },
    {
      image: "assets/images/alesha.jpeg",
      caption: "Alesha Farzania Sheza"
    },
    {
      image: "assets/images/momo.jpeg",
      caption: "Mounira Agina Raharjo"
    }
  ];

  let currentIndex = 0;

  const galleryImage = document.getElementById("gallery-image");
  const galleryCaption = document.getElementById("gallery-caption");
  const pageIndicator = document.getElementById("page-indicator");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  function updateGallery() {
    const currentItem = galleryItems[currentIndex];

    galleryImage.src = currentItem.image;
    galleryImage.alt = currentItem.caption;
    galleryCaption.textContent = currentItem.caption;
    pageIndicator.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")}`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.textContent = currentIndex === galleryItems.length - 1 ? "Again" : "Next";
  }

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateGallery();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < galleryItems.length - 1) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateGallery();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && currentIndex > 0) {
      currentIndex--;
      updateGallery();
    }

    if (event.key === "ArrowRight") {
      if (currentIndex < galleryItems.length - 1) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateGallery();
    }
  });

  galleryImage.addEventListener("error", () => {
    galleryCaption.textContent = "Gambar tidak ditemukan. Cek nama file dan path folder assets/images.";
  });

  updateGallery();
});