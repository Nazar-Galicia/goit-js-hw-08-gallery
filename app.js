const galleryItems = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];

const galleryList = document.querySelector('.js-gallery');
const modalGallery = document.querySelector('.js-lightbox');
const modalImage = document.querySelector('.lightbox__image');
const closeModalGallery = document.querySelector('[data-action="close-lightbox"]');

const renderGalleryItems = (items) => {
  items.forEach(({preview, original, description}) => {
    const galleryItem = document.createElement('li');
    galleryItem.classList.add('gallery__item');

    galleryItem.innerHTML = `
      <a
        class="gallery__link"
        href="${original}"
      >
        <img
          class="gallery__image"
          src="${preview}"
          data-source="${original}"
          data-description="${description}"
          alt="${description}"
        />
      </a>
    `;

    galleryList.append(galleryItem);
  })
}

const closeImage = () => {
  modalImage.src = '';
  modalImage.alt = '';
  modalGallery.classList.remove('is-open');

  galleryList.addEventListener('click', openImage);
  galleryList.removeEventListener('keydown', handleKeyboard);
  closeModalGallery.removeEventListener('click', closeImage);
}

const openImage = (event) => {
  event.preventDefault();

  const galleryItem = event.target.closest('.gallery__item');

  if (galleryItem) {
    const galleryImage = galleryItem.querySelector('.gallery__image');

    modalImage.src = galleryImage.dataset.source;
    modalImage.alt = galleryImage.dataset.description;
    modalGallery.classList.add('is-open');

    closeModalGallery.addEventListener('click', closeImage)
    galleryList.addEventListener('keydown', handleKeyboard);
    galleryList.removeEventListener('click', openImage);
  }
}
const handleKeyboard = (event) => {
  const keyCode = event.code;

  const currentImageData = galleryItems.find(item => item.original === modalImage.src);
  let currentImageIndex = galleryItems.indexOf(currentImageData)

  switch (keyCode) {
    case 'Escape': {
      closeImage()
      break;
    }
    case 'ArrowRight': {
      currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
      break;
    }
    case 'ArrowLeft': {
      currentImageIndex = (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
      break;
    }
  }

  modalImage.src = galleryItems[currentImageIndex].original;
}

galleryList.addEventListener('click', openImage)
galleryList.addEventListener('keydown', handleKeyboard);

renderGalleryItems(galleryItems);