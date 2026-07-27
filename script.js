function openLetter() {

    const intro = document.getElementById("intro");
    const loading = document.getElementById("loading");
    const letter = document.getElementById("letter");
    const envelope = document.querySelector(".envelope");
    const flap = document.querySelector(".flap");
    const openButton = document.getElementById("openButton");

    openButton.disabled = true;

    /* پاکت باز می‌شود */

    flap.style.transition = ".45s ease";
    flap.style.transformOrigin = "top";
    flap.style.transform = "rotateX(180deg)";

    envelope.style.transform =
        "translateY(-4px) rotate(-2deg)";



    setTimeout(() => {

        intro.style.opacity = "0";

        setTimeout(() => {

            intro.style.display = "none";

            loading.style.display = "flex";
            loading.style.opacity = "1";

            /* ریست انیمیشن ستاره‌ها */

            const stars =
                document.querySelectorAll(".stars span");

            stars.forEach(star => {

                star.style.animation = "none";

                star.offsetHeight;

                star.style.animation = "";

            });


            /* بعد از لود */

            setTimeout(() => {

                loading.style.opacity = "0";

                setTimeout(() => {

                    loading.style.display = "none";

                    letter.style.display = "block";

                    requestAnimationFrame(() => {

                        letter.classList.add("show");

                    });

                }, 450);

            }, 2300);

        }, 350);

    }, 450);

}





function goBack() {

    const intro = document.getElementById("intro");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");
    const envelope = document.querySelector(".envelope");
    const openButton = document.getElementById("openButton");

    letter.classList.remove("show");

    setTimeout(() => {

        letter.style.display = "none";

        intro.style.display = "block";

        requestAnimationFrame(() => {

            intro.style.opacity = "1";

        });

        flap.style.transform = "rotateX(0deg)";
        envelope.style.transform = "";

        openButton.disabled = false;

    }, 900);

}
