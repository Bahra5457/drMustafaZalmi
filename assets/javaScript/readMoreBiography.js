       readMoreBtn.addEventListener("click", () => {

    moreBiography.classList.toggle("hidden");

   
    
    
//hier to add less buton

 if (moreBiography.classList.contains("hidden")) {
        readMoreBtn.textContent = i18next.t("readMore");
    } else {
        readMoreBtn.textContent = i18next.t("readLess");
    }


    // if (moreBiography.classList.contains("hidden")) {
    //     readMoreBtn.textContent = "Read More";
    // } else {
    //     readMoreBtn.textContent = "Read Less";
    // }

});
    