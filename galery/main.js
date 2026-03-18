import { imageComponentization } from "./image-componentization.js";

const body = document.querySelector("body");


const buttonsSlide = document.querySelectorAll(".carousel__btn");
const bulletsPointsSlide = document.querySelectorAll(
  ".carousel__bullets-points"
);

const showcase = document.querySelector(".showcase"); // ou outro container pai estático
const showcaseField = document.querySelector(".showcase__image-container");
const bannerCarouselField = document.querySelector(".banner__image-wrapper");




let top3 = [
  imageComponentization("4", "carousel"),
  imageComponentization("1", "carousel"),
  imageComponentization("3", "carousel"),
];

let currentPosition = 0;


top3.forEach((img, index) => {
  if (index === 0) {
    img.classList.add("show");
  } else {
    img.classList.add("hidden");
  }
  bannerCarouselField.appendChild(img);
});


[
  imageComponentization("1", "showcase"),
  imageComponentization("2", "showcase"),
  imageComponentization("3", "showcase"),
  imageComponentization("4", "showcase"),
  imageComponentization("5", "showcase"),
  imageComponentization("6", "showcase"),
  imageComponentization("7", "showcase"),
  imageComponentization("8", "showcase"),
  imageComponentization("9", "showcase"),
  imageComponentization("10", "showcase"),
  imageComponentization("11", "showcase"),
  imageComponentization("12", "showcase"),
].forEach((img) => showcaseField.appendChild(img));


const btnsSaveImage = document.querySelectorAll('.save-image')
const btnsLike = document.querySelectorAll('.like')

buttonsSlide[0].addEventListener("click", () => {
  currentPosition = currentPosition > 0 ? currentPosition - 1 : 2;
  renderImg(currentPosition);
});
buttonsSlide[1].addEventListener("click", () => {
  currentPosition = currentPosition < 2 ? currentPosition + 1 : 0;
  renderImg(currentPosition);
});


bulletsPointsSlide.forEach((bulletPoint, index) => {
  bulletPoint.addEventListener("click", () => {
    if (!bulletPoint.classList.contains("bullets-points--selected")) {
      currentPosition = index;
      renderImg(currentPosition);
    }
  });
});

function renderImg(position) {
  const imgs = bannerCarouselField.querySelectorAll("img");

  imgs.forEach((img, index) => {
    if (index === position) {
      img.classList.remove("hidden");
      img.classList.add("show");
    } else {
      img.classList.remove("show");
      img.classList.add("hidden");
    }
  });

  
  bulletsPointsSlide.forEach((bullet, index) => {
    if (index === position) {
      bullet.classList.add("bullets-points--selected");
    } else {
      bullet.classList.remove("bullets-points--selected");
    }
  });
}

btnsSaveImage.forEach(button => {
  button.addEventListener('click', (event)=>{
    event.stopPropagation();
    button.classList.contains("fa-regular")
      ? button.classList.replace("fa-regular", "fa-solid")
      : button.classList.replace("fa-solid", "fa-regular");
  })
})

btnsLike.forEach(button => {
  button.addEventListener('click', (event)=>{
    event.stopPropagation();
    button.classList.contains("fa-regular")
      ? button.classList.replace("fa-regular", "fa-solid")
      : button.classList.replace("fa-solid", "fa-regular");
  })
})

showcase.addEventListener("click", (event) => {
  const seeButton = event.target.closest(".wrapper-btn-image__see");
  const wrapper = event.target.closest(".showcase__image-wrapper");

  
  if (seeButton && wrapper) {
    const id = seeButton.className.match(/id-(\d+)/)?.[1];
    if (id) {
      const lightbox = imageComponentization(id, "lightbox", 2);
      document.body.appendChild(lightbox);
      document.body.classList.add("over-flow-hidden");
    }
    return; 
  }

  
  if (
    wrapper &&
    !event.target.closest(".save-image") &&
    !event.target.closest(".like")
  ) {
    const id = wrapper.className.match(/id-(\d+)/)?.[1];
    if (id) {
      const lightbox = imageComponentization(id, "lightbox", 1);
      document.body.appendChild(lightbox);
      document.body.classList.add("over-flow-hidden");
    }
  }
});

body.addEventListener("click", (event) => {
  const lightbox = event.target.closest(".body__lightbox");
  const btnCloseLightbox = event.target.closest(".lightbox__close");
  const btnSeeMore = event.target.closest(".lightbox__button-see");
  // const btnDownload = event.target.closest(".lightbox__button-download"); elemento meremamente ilustrativo


  if (btnCloseLightbox && lightbox) {
    lightbox.style.visibility='hidden'; 
    setTimeout(() => {
      lightbox.remove();
    }, 1000);
    document.body.classList.remove("over-flow-hidden");
  }

  if (btnSeeMore && lightbox) {
      lightbox.style.visibility = "hidden";
      setTimeout(() => {
        lightbox.remove();
      }, 1000);

      const id = btnSeeMore.className.match(/id-(\d+)/)?.[1];
      if (id) {
        const newLightbox = imageComponentization(id, "lightbox", 2);
        document.body.appendChild(newLightbox);
        document.body.classList.add("over-flow-hidden");
      }
  }
  

});