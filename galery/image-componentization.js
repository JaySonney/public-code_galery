import { data } from "./fake-database.js";

export function imageComponentization(idImage, destination, type = 1) {
  
  const currentImage = data().find((element) => element.id === idImage);

  if (destination === "carousel") {
    const imageCarousel = document.createElement("img");

    imageCarousel.classList.add('banner__image')
    imageCarousel.id = currentImage.id;
    imageCarousel.src = currentImage.addresses.imageForWeb;
    imageCarousel.srcset=`
      ${currentImage.addresses.imageForWeb} 1280w,
      ${currentImage.addresses.responsiveImages[0]} 500w
    `;
    imageCarousel.sizes = '100vw';
    imageCarousel.alt = currentImage.alt;
    
    
    return imageCarousel;
  } else if (destination === "showcase") {
    const imageShowcase = document.createElement("div");
    imageShowcase.classList.add("showcase__image-wrapper");
    imageShowcase.classList.add(`id-${currentImage.id}`);

    imageShowcase.innerHTML = /*html*/ `
                <div class="showcase__wrapper-btn-image showcase__wrapper-btn-image--top">
                    <div class="wrapper-btn-image__container">
                        <i class="fa-regular fa-bookmark save-image"></i>
                        <i class="fa-regular fa-heart like"></i>
                    </div>
                    <p class="wrapper-btn-image__ranking just-visual"><span>Top </span><span class="wrapper-btn-image__placing">${currentImage.ranking}</span></p>
                </div>
                <img  id="${currentImage.id}" src="${currentImage.addresses.responsiveImages[0]}" alt="${currentImage.alt}" loading="lazy">
                <div class="showcase__wrapper-btn-image showcase__wrapper-btn-image--bottom ">
                    <p class="wrapper-btn-image__title just-visual">${currentImage.name}</p>
                    <button class="wrapper-btn-image__see standard-interactive-button id-${currentImage.id}">Visualizar em outras versões</button>
                </div>                
               `;
    return imageShowcase;
  
  } else if ( destination === 'lightbox') {
    
    const lightBox = document.createElement("div");
    lightBox.classList.add("body__lightbox");
    lightBox.style.visibility = "visible";
    
    
    if (type === 1) {
      lightBox.innerHTML = /*html*/ `

      <div class="lightbox__top">
          <button class="lightbox__close">
            <p>✗</p>
          </button>
      </div>

      <div class="lightbox__content">
          
        <div class="lightbox__images-container">
          
        
          <div class="lightbox__wrapper-image">
              <div class="lightbox__image-box">
                <img class="lightbox__image-download" src="${currentImage.addresses.originImage}" alt="${currentImage.alt}">
              </div>
              <p class="lightbox__infos">Qualidade máxima!</p>
          </div>  
           
          
        </div>
      </div>

    <div class="lightbox__bottom">
        
        <button class="lightbox__button-see standard-interactive-button id-${currentImage.id}">Visualizar em outras versões</button>
        <button class="lightbox__button-download standard-interactive-button">
            Download
            <i class="fa-solid fa-download"></i>
        </button>
    </div>`;

    } else if (type === 2) {
      lightBox.innerHTML = /*html*/ `

      <div class="lightbox__top">
          <button class="lightbox__close">
            <p>✗</p>
          </button>
      </div>

      <div class="lightbox__content">
          
        <div class="lightbox__images-container">
          
          <div class="lightbox__wrapper-image">
              <div class="lightbox__image-box">
                <img class="lightbox__image-optimized" src="${currentImage.addresses.imageForWeb}" alt="${currentImage.alt}">
              </div>
              <p class="lightbox__infos">Otimizada para web (conteúdo de vitrine)</p>
          </div>  
          <div class="lightbox__wrapper-image">
              <div class="lightbox__image-box">
                <img class="lightbox__image-download" src="${currentImage.addresses.originImage}" alt="${currentImage.alt}">
              </div>
              <p class="lightbox__infos">Qualidade máxima!</p>
          </div>  
          <div class="lightbox__wrapper-image">
              <div class="lightbox__image-box">
                <img class="lightbox__image-watermark" src="${currentImage.addresses.responsiveImages[0]}" alt="${currentImage.alt}">
              </div>
              <p class="lightbox__infos">Otimizada para web (versão responsiva)</p>
          </div>  
          
        </div>
      </div>

    <div class="lightbox__bottom">
        
        
        <button class="lightbox__button-download standard-interactive-button">
            Download
            <i class="fa-solid fa-download"></i>
        </button>
    </div>`;
    }

    return lightBox;
  }
}
