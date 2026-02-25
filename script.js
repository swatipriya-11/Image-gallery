let filterItem = document.querySelector('.items-links');
let fileImages = document.querySelectorAll('.project-img');

let lightbox = document.getElementById('lightbox');
let lightboxImg = document.getElementById('lightbox-img');
let closeBtn = document.querySelector('.close');
let nextBtn = document.querySelector('.next');
let prevBtn = document.querySelector('.prev');

let currentIndex = 0;
let imagesArray = Array.from(fileImages);

/* FILTER FUNCTION */
filterItem.addEventListener('click', (selectedItem) => {
    if(selectedItem.target.classList.contains('item-link')){

        document.querySelector('.menu-active')
        .classList.remove('menu-active');

        selectedItem.target.classList.add('menu-active');

        let filterName = selectedItem.target.getAttribute('data-name');

        fileImages.forEach((image)=>{
            let imageCategory = image.getAttribute('data-name');

            if(filterName == 'all' || imageCategory == filterName){
                image.style.display = "block";
            } else {
                image.style.display = "none";
            }
        });
    }
});

/* OPEN LIGHTBOX */
fileImages.forEach((image, index)=>{
    image.addEventListener('click', ()=>{
        currentIndex = index;
        showImage();
        lightbox.style.display = "flex";
    });
});

/* SHOW IMAGE */
function showImage(){
    let imgSrc = imagesArray[currentIndex]
                 .querySelector("img").src;
    lightboxImg.src = imgSrc;
}

/* NEXT BUTTON */
nextBtn.addEventListener('click', ()=>{
    currentIndex++;
    if(currentIndex >= imagesArray.length){
        currentIndex = 0;
    }
    showImage();
});

/* PREVIOUS BUTTON */
prevBtn.addEventListener('click', ()=>{
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = imagesArray.length - 1;
    }
    showImage();
});

/* CLOSE */
closeBtn.addEventListener('click', ()=>{
    lightbox.style.display = "none";
});