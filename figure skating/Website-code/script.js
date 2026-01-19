            /* ⋆｡ﾟ☁︎｡⋆｡ ﾟ☾ﾟ｡⋆ defining the variables ⋆｡ﾟ☁︎｡⋆｡ ﾟ☾ﾟ｡⋆ */
const container = document.getElementById("scrollContainer");
const yearDisplay = document.getElementById("year");
const sections = document.querySelectorAll(".section");

const section1 = document.querySelector(".section.s1");
const section2 = document.querySelector(".section.s2");
const section4 = document.querySelector(".section.s4");
const section5 = document.querySelector(".section.s5");
const section7 = document.querySelector(".section.s7");

const skater = section4.querySelector(".parallax-layer");
const axel = section1.querySelector(".Axel-parallax");
const MadgeSyers = section2.querySelector(".MadgeSyers"); 
const Dickbutton = section5.querySelector(".Dickbutton");
const Tonya = section7.querySelector(".Tonya");
const Nancy = section7.querySelector(".NancyKerrigan");


/* Code for later?
const skater = section4.querySelector(".parallax-layer");
const axel = section1.querySelector(".Axel-parallax");
const section2 = document.querySelector(".section.s2");
const section3 = document.querySelector(".section.s3");
const section4 = document.querySelector(".section.s4");
const section6 = document.querySelector(".section.s6");
const section7 = document.querySelector(".section.s7");
const section8 = document.querySelector(".section.s8");
const section9 = document.querySelector(".section.s9");
const section10 = document.querySelector(".section.s10");
const section11 = document.querySelector(".section.s11");
const Dick = section5.querySelector(".Dickbutton"); */

/* Dev notes:

    const Axel = section1.querySelector(".Axel-parallax")
const section1 = document.querySelector(".section.s1")
I-> connects css+html to javascript
 I-> const: java name = name. querySelector(".css name")


*/


            /* Wheel → horizontal scroll */
window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    container.scrollLeft += e.deltaY * 5;
  },
  { passive: false }
);

            /* ❆ MAIN SCROLL LOGIC ❆ */
container.addEventListener("scroll", () => {
    
            /* ── YEAR UPDATE ── */
  const index = Math.round(container.scrollLeft / window.innerWidth);
  yearDisplay.textContent = sections[index]?.dataset.year || "";

  
  
            /* ── SECTION 4 IMAGE PARALLAX (Sonja Henie) ── */
  const sectionStart = section4.offsetLeft; // Starting position of Section 4
  const sectionEnd = sectionStart + section4.offsetWidth; // Ending position of Section 4
  const scroll = container.scrollLeft; // Current scroll position

  // Only apply parallax effect when Section 4 is in view
  if (scroll >= sectionStart && scroll <= sectionEnd) {
    // Calculate progress as a percentage of how far the user has scrolled through Section 4
    const progress4 = (scroll - sectionStart) / section4.offsetWidth;

    // Limit the movement (glide distance) to a specific max, e.g., 200px
    const maxGlideDistance = 450;  // You can adjust this value
    
    const glideDistance = Math.min(progress4 * maxGlideDistance * 2, maxGlideDistance);

    // Apply the parallax effect with the glide distance
    skater.style.transform = `translateX(${glideDistance}px)`;

  }

            /* ========= SECTION 1 (Axel Paulsen) ========= */

  const section1Start = section1.offsetLeft;
  const section1End = section1Start + section1.offsetWidth;

  if (scroll >= section1Start && scroll <= section1End) {
    const progress1 = (scroll - section1Start) / section1.offsetWidth;
    const maxAxelMove = 300;

    const axelMove = Math.min(
      progress1 * maxAxelMove,
      maxAxelMove
    );

    axel.style.transform = `translateX(${axelMove}px)`;

  }

            /* ========= SECTION 2 (Madge Syers) ========= */

const section2Start = section2.offsetLeft;
  const section2End = section2Start + section2.offsetWidth;

  if (scroll >= section2Start && scroll <= section2End) {
    const progress2 = (scroll - section2Start) / section2.offsetWidth;
    const maxMadgeMove = 150;

    const madgeMove = progress2 * maxMadgeMove;

  MadgeSyers.style.transform = `translateX(${madgeMove * 4}px)`;

    MadgeSyers.style.transform = `translateX(${madgeMove}px) translateY(${progress*10}px)`;

    const glideDistance = Math.min(progress4 * maxGlideDistance * 3, maxGlideDistance);

  }


            /* ========= SECTION 5 (Dick button) ========= */

const section5Start = section5.offsetLeft;
  const section5End = section5Start + section5.offsetWidth;

  if (scroll >= section5Start && scroll <= section5End) {
    const progress5 = (scroll - section5Start) / section5.offsetWidth;
    const maxDickMove = 40;

    const DickMove = progress5 * maxDickMove;

  Dickbutton.style.transform = `translateX(${DickMove * 11}px)`;

    Dickbutton.style.transform = `translateX(${DickMove}px) translateY(${progress*10}px)`;

    const glideDistance = Math.min(progress5 * maxGlideDistance * 3, maxGlideDistance);

    const maxNancyMove = 50; // for example
const NancyMove = progress7 * maxNancyMove;
NancyKerrigan.style.transform = `translateX(${NancyMove}px) translateY(${progress7 * 5}px)`;


  }



/* FIX ME !!!!!!!!!!!!!!!!!!!! ----> */

            /* ========= SECTION 7 (Tonya,Nancy) ========= */

const section7Start = section7.offsetLeft;
  const section7End = section7Start + section7.offsetWidth;

  if (scroll >= section7Start && scroll <= section7End) {
    const progress7 = (scroll - section7Start) / section7.offsetWidth;
    const maxTonyaMove = 60;

    const TonyaMove = progress7 * maxTonyaMove;

  Tonya.style.transform = `translateX(${TonyaMove * 11}px)`;

    Tonya.style.transform = `translateX(${TonyaMove}px) translateY(${progress7*10}px)`;

    const glideDistance = Math.min(progress7 * maxGlideDistance * 3, maxGlideDistance);

  }




            /* ── ✨ GLOBAL TEXT PARALLAX ✨ ── */

  sections.forEach((section) => {
    const sectionLeft = section.offsetLeft;
    const distance = scroll - sectionLeft;

    const textParallax = distance * 0.15; // adjust strength here

    section.querySelectorAll("h1").forEach((h) => {
      h.style.transform = `translateX(${textParallax * 0.15}px)`;
    });
  });
});

// P paragraph parallax 
section.querySelectorAll("p").forEach((p) => {
  p.style.transform = `translateX(${textParallax}px)`;
}); //




// ₊˚｡⋆❆⋆｡˚₊ Snow effect ₊˚｡⋆❆⋆｡˚₊ //

const snow = document.getElementById("snow");

for (let i = 0; i < 120; i++) {
  const flake = document.createElement("div");
  flake.className = "snowflake";

  flake.style.left = Math.random() * 200 + "vw";
  flake.style.top = Math.random() * 100 + "vh";
  flake.style.opacity = Math.random();
  flake.style.animation = `
    fall ${10 + Math.random() * 20}s linear infinite
  `;

  snow.appendChild(flake);
}





  
  

