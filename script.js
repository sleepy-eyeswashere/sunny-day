function openLetter() {

    const intro = document.getElementById("intro");
    const loading = document.getElementById("loading");
    const envelope = document.querySelector(".envelope");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");
    const openButton = document.getElementById("openButton");
    
      openButton.disabled = true;

    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {

        intro.style.display = "none";

        loading.style.display = "flex";

        setTimeout(() => {

            loading.style.display = "none";

            letter.style.display = "block";

            setTimeout(() => {

                letter.classList.add("show");

            }, 30);

        }, 2300);

    }, 400);

}



function goBack() {

    const intro = document.getElementById("intro");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");

    letter.classList.remove("show");

    setTimeout(() => {

        letter.style.display = "none";

        intro.style.display = "block";

        flap.style.transform = "rotateX(0deg)";

    }, 1000);

}
