const images = document.querySelectorAll(".slider img");
    const prevBtn = document.getElementById("prev");
    const nextBtn = document.getElementById("next");
    let current = 0;

    function showImage(index) {
      images.forEach((img, i) => {
        img.classList.remove("active");
        if (i === index) img.classList.add("active");
      });
    }

    nextBtn.addEventListener("click", () => {
      current = (current + 1) % images.length; 
      showImage(current);
    });

    prevBtn.addEventListener("click", () => {
      current = (current - 1 + images.length) % images.length; 
      showImage(current);
    });