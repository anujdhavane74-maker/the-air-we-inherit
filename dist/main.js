(() => {
  'use strict';
  const photos = [
    {
      src: 'delhi-hero.webp',
      small: 'delhi-hero-small.webp',
      label: 'Delhi, India · 2006',
      alt: 'The setting sun above Connaught Place’s hazy skyline in November 2006.'
    },
    {
      src: 'beijing.webp',
      label: 'Beijing, China · 2021',
      alt: 'Beijing’s central business district in September 2021.'
    },
    {
      src: 'london.webp',
      label: 'London, UK · 2014',
      alt: 'Westminster and the Thames in London in 2014.'
    }
  ];
  let coverIndex = 0;
  const picture = document.getElementById('cover-photo');
  const caption = document.getElementById('cover-caption');
  function changePhoto(delta) {
    coverIndex = (coverIndex + delta + photos.length) % photos.length;
    const photo = photos[coverIndex];
    picture.querySelector('source').srcset = 'assets/photos/' + (photo.small || photo.src);
    const image = picture.querySelector('img');
    image.src = 'assets/photos/' + photo.src;
    image.alt = photo.alt;
    caption.textContent = photo.label;
    document.getElementById('slide-count').textContent = String(coverIndex + 1).padStart(2, '0');
  }
  document.getElementById('next-slide').addEventListener('click', () => changePhoto(1));
  document.getElementById('prev-slide').addEventListener('click', () => changePhoto(-1));
})();
