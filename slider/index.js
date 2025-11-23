document.addEventListener('DOMContentLoaded', () => {
    const slides = [
      {
        city: 'Rostov-on-Don LCD admiral',
        apartment: '81 m2',
        time: '3.5 months',
        cost: 'Upon request',
        imageSrc: 'png/rostovadm.png'
      },
      {
        city: 'Sochi Thieves',
        apartment: '105 m2',
        time: '4 months',
        cost: 'Upon request',
        imageSrc: 'png/sochi.png'
      },
      {
        city: 'Rostov-ON-DON Patriotic',
        apartment: '93 m2',
        time: '3 months',
        cost: 'Upon request',
        imageSrc: 'png/rostovpat.png'
      }
    ];

    let currentSlideIndex = 0;

    
    const cityEl = document.getElementById('city');
    const apartmentEl = document.getElementById('apartment');
    const timeEl = document.getElementById('time');
    const costEl = document.getElementById('cost');
    const imageEl = document.getElementById('slide-image');

    
    const leftArrow = document.querySelector('.arrow.left');
    const rightArrow = document.querySelector('.arrow.right');

    
    function updateSlide(index) {
      const slide = slides[index];
      cityEl.textContent = slide.city;
      apartmentEl.textContent = slide.apartment;
      timeEl.textContent = slide.time;
      costEl.textContent = slide.cost;
      imageEl.src = slide.imageSrc;
    }

    
    leftArrow.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
      updateSlide(currentSlideIndex);
    });

    rightArrow.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
      updateSlide(currentSlideIndex);
    });

   
    updateSlide(currentSlideIndex);
  });