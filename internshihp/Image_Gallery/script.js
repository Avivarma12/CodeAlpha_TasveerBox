const galleryImages =
document.querySelectorAll(".gallery-item img");


const galleryItems =
document.querySelectorAll(".gallery-item");


const lightbox =
document.querySelector(".lightbox");


const lightboxImg =
document.querySelector(".lightbox-img");


const closeBtn =
document.querySelector(".close");


const nextBtn =
document.querySelector(".next");


const prevBtn =
document.querySelector(".prev");


const filterButtons =
document.querySelectorAll(".filter-buttons button");


const themeToggle =
document.getElementById("theme-toggle");


const imageCount =
document.getElementById("imageCount");


let currentIndex = 0;

imageCount.textContent =
galleryItems.length;


galleryImages.forEach((img,index)=>{


    img.addEventListener("click",()=>{


        currentIndex = index;


        showImage();


        lightbox.classList.add("active");


        document.body.style.overflow =
        "hidden";


    });


});


function showImage(){


    lightboxImg.src =
    galleryImages[currentIndex].src;


}

function closeLightbox(){


    lightbox.classList.remove("active");


    document.body.style.overflow =
    "auto";


}


closeBtn.addEventListener(
    "click",
    closeLightbox
);

nextBtn.addEventListener("click",()=>{


    currentIndex++;


    if(currentIndex >= galleryImages.length){


        currentIndex = 0;


    }


    showImage();


});



prevBtn.addEventListener("click",()=>{


    currentIndex--;


    if(currentIndex < 0){


        currentIndex =
        galleryImages.length - 1;


    }


    showImage();


});



lightbox.addEventListener("click",(e)=>{


    if(e.target === lightbox){


        closeLightbox();


    }


});


document.addEventListener(
"keydown",
(e)=>{


    if(
        !lightbox.classList.contains(
        "active"
        )
    ) return;


    if(e.key === "ArrowRight"){


        nextBtn.click();


    }


    if(e.key === "ArrowLeft"){


        prevBtn.click();


    }


    if(e.key === "Escape"){


        closeLightbox();


    }


});





filterButtons.forEach(button=>{


    button.addEventListener(
    "click",
    ()=>{


        filterButtons.forEach(btn=>{


            btn.classList.remove(
            "active"
            );


        });


        button.classList.add(
        "active"
        );


        const filter =
        button.dataset.filter;


        let visibleCount = 0;


        galleryItems.forEach(item=>{


            if(


                filter === "all" ||


                item.classList.contains(
                filter
                )


            ){


                item.style.display =
                "block";


                visibleCount++;


            }


            else{


                item.style.display =
                "none";


            }


        });


        imageCount.textContent =
        visibleCount;


    });


});




if(
localStorage.getItem("theme")
=== "light"
){


    document.body.classList.add(
    "light-mode"
    );


    themeToggle.textContent =
    "☀️";


}


themeToggle.addEventListener(
"click",
()=>{


    document.body.classList.toggle(
    "light-mode"
    );


    if(
        document.body.classList.contains(
        "light-mode"
        )
    ){


        themeToggle.textContent =
        "☀️";


        localStorage.setItem(
        "theme",
        "light"
        );


    }


    else{


        themeToggle.textContent =
        "🌙";


        localStorage.setItem(
        "theme",
        "dark"
        );


    }


});
galleryImages.forEach(img=>{


    const preload =
    new Image();


    preload.src =
    img.src;


});

console.log(
"TasveerBox Loaded Successfully"
);
