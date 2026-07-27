function openLetter() {

    const intro = document.getElementById("intro");
    const loading = document.getElementById("loading");
    const letter = document.getElementById("letter");

    intro.style.display = "none";

    loading.style.display = "flex";

    loading.style.opacity = "1";

    const stars = document.querySelectorAll(".stars span");

    stars.forEach(star => {

        star.style.animation = "none";

        star.offsetWidth;

        star.style.animation = "";

    });

    setTimeout(() => {

        loading.style.opacity = "0";

        setTimeout(() => {

            loading.style.display = "none";

            letter.style.display = "block";

            setTimeout(() => {

                letter.classList.add("show");

            }, 50);

        }, 500);

    }, 2500);

}



function goBack() {

    const intro = document.getElementById("intro");
    const letter = document.getElementById("letter");

    letter.classList.remove("show");

    setTimeout(() => {

        letter.style.display = "none";

        intro.style.display = "block";

    }, 1000);

}
