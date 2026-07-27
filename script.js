function openLetter() {

    const intro = document.getElementById("intro");
    const loading = document.getElementById("loading");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");
    const openButton = document.getElementById("openButton");

    openButton.disabled = true;

    /* باز شدن پاکت */

    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {

        intro.style.display = "none";

        loading.style.display = "flex";
        loading.style.opacity = "1";

        /* ⭐ ستاره‌ها کامل پر می‌شوند */

        setTimeout(() => {

            /* ⏸ مکث کوتاه */

            setTimeout(() => {

                /* 🌫 محو شدن صفحه لود */

                loading.style.opacity = "0";

                setTimeout(() => {

                    loading.style.display = "none";

                    /* 📜 ظاهر شدن نامه */

                    letter.style.display = "block";

                    requestAnimationFrame(() => {

                        letter.classList.add("show");

                    });

                }, 800);

            }, 500);

        }, 3500);

    }, 500);

}



function goBack() {

    const intro = document.getElementById("intro");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");
    const openButton = document.getElementById("openButton");

    letter.classList.remove("show");

    setTimeout(() => {

        letter.style.display = "none";

        intro.style.display = "block";

        flap.style.transform = "rotateX(0deg)";

        openButton.disabled = false;

    }, 1200);

}
