
// TESTIMONIAL SLIDER


var testimonialSwiper = new Swiper(".testimonial-slider", {


    slidesPerView:3,


    spaceBetween:30,


    loop:true,


    autoplay:{


        delay:3000,


    },


    pagination:{


        el:".swiper-pagination",

        clickable:true,


    },


    breakpoints:{


        0:{


            slidesPerView:1


        },


        768:{


            slidesPerView:2


        },


        1200:{


            slidesPerView:3


        }


    }


});

// =================================
// PAGE LOADER
// =================================


window.addEventListener("load",()=>{


document.getElementById("loader")
.style.display="none";


});






// =================================
// NAVBAR SCROLL EFFECT
// =================================


window.addEventListener("scroll",()=>{


let navbar=document.querySelector(".navbar");


if(window.scrollY>50){


navbar.classList.add("sticky");


}

else{


navbar.classList.remove("sticky");


}



});







// =================================
// BACK TO TOP
// =================================
// =================================
// BACK TO TOP
// =================================

const back = document.getElementById("backToTop");

if (back) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            back.style.display = "flex";
        } else {
            back.style.display = "none";
        }

    });

    back.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}









// =================================
// DARK MODE
// =================================


let toggle=document.getElementById("themeToggle");



toggle.onclick=()=>{


document.body.classList.toggle("dark");



localStorage.setItem(

"darkMode",

document.body.classList.contains("dark")

);


};





// LOAD DARK MODE


if(localStorage.getItem("darkMode")=="true"){


document.body.classList.add("dark");


}







// =================================
// AOS INIT
// =================================


AOS.init({

duration:1000,

once:true

});

