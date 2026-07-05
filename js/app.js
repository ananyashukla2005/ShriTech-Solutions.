document.addEventListener("DOMContentLoaded", function () {

    const openBtn = document.getElementById("openPopup");
    const closeBtn = document.getElementById("closePopup");
    const popup = document.getElementById("contactPopup");

    if(openBtn){
        openBtn.addEventListener("click", function(){
            popup.classList.add("show");
        });
    }

    if(closeBtn){
        closeBtn.addEventListener("click", function(){
            popup.classList.remove("show");
        });
    }

    window.addEventListener("click", function(e){
        if(e.target === popup){
            popup.classList.remove("show");
        }
    });

});

// Dark Mode Toggle

const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    themeBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';
}

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';

    }else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';

    }

});