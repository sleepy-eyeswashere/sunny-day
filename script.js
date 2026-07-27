function openLetter() {

    const intro = document.getElementById("intro");
    const loading = document.getElementById("loading");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");
    const openButton = document.getElementById("openButton");


    openButton.disabled = true;


    // Open envelope

    flap.style.transform = "rotateX(180deg)";



    setTimeout(() => {


        intro.style.display = "none";


        loading.style.display = "flex";


        setTimeout(() => {


            loading.style.opacity = "0";



            setTimeout(() => {


                loading.style.display = "none";


                letter.style.display = "block";


                requestAnimationFrame(() => {

                    letter.classList.add("show");

                });


            }, 800);



        }, 4000);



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



    },1200);


}
