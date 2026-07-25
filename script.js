/* ==========================================
   NITCHESSZIAN PREMIUM SIDEBAR
   SCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       Fade In Cards
    ========================== */

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition =
            "all .7s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";

        }, index * 180);

    });

    /* ==========================
       Warrior Counter
    ========================== */

    const counter =
    document.getElementById("warriors");

    let value = 0;

    const target = 1000;

    const speed = 4;

    function updateCounter(){

        if(value < target){

            value += speed;

            counter.innerHTML =
            value + "+";

            requestAnimationFrame(updateCounter);

        }else{

            counter.innerHTML =
            "1000+";

        }

    }

    updateCounter();

    /* ==========================
       Progress Bar
    ========================== */

    const fill =
    document.querySelector(".fill");

    fill.style.width = "0%";

    setTimeout(()=>{

        fill.style.transition =
        "2.5s ease";

        fill.style.width="50%";

    },500);

    /* ==========================
       Button Glow
    ========================== */

    document.querySelectorAll(".social,.button")
    .forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            button.style.transform =
            "translateY(-3px) scale(1.02)";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform =
            "translateY(0px) scale(1)";

        });

    });

    /* ==========================
       Logo Glow Pulse
    ========================== */

    const logo =
    document.querySelector(".logo-glow");

    setInterval(()=>{

        logo.animate([

            {
                transform:"scale(1)"
            },

            {
                transform:"scale(1.04)"
            },

            {
                transform:"scale(1)"
            }

        ],{

            duration:2500

        });

    },2600);

});
