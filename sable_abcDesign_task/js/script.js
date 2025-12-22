const track = document.querySelector(".logo_track");

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

if (window.innerWidth > 1024) {
	ScrollSmoother.create({
		wrapper: "#smooth_wrapper",
		content: "#smooth_content",
		smooth: 1.2,
		effects: true,
		smoothTouch: false
	});
}

 
  
document.addEventListener("DOMContentLoaded", () => {
  const textEl = document.querySelector(".gsap_text");
  if (!textEl) return;

  const heroWords = textEl.innerHTML
    .replace(/<br\s*\/?>/g, " <br> ")
    .split(" ")
    .map(word => {
      if (word === "<br>") return "<br>";
      return `<span class="heroWords">${word}</span>`;
    })
    .join(" ");

  textEl.innerHTML = heroWords;

  gsap.to(".heroWords", {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15
  });
});


gsap.registerPlugin(ScrollTrigger);
const marqueeTween = gsap.to(track, {
  xPercent: -109,
  duration: 10,
  ease: "linear",
  repeat: -1
});
 
track.addEventListener("mouseenter", () => {
  marqueeTween.pause();
});
 
track.addEventListener("mouseleave", () => {
  marqueeTween.resume();
});


  const countEl = document.querySelector(".acc_count_blue_head");
countEl.innerHTML = countEl.textContent
  .split("")
  .map(letter => `<span>${letter === " " ? "&nbsp;" : letter}</span>`)
  .join("");

/* ---------- WORD SPLIT (MAIN HEADING) ---------- */
const headingEl = document.querySelector(".no_hidden_fees_head");
const wordsHTML = headingEl.innerHTML
  .replace(/<br\s*\/?>/g, " <br> ")
  .split(" ")
  .map(word => {
    if (word === "<br>") return "<br>";
    return `<span class="word">${word}</span>`;
  })
  .join(" ");

headingEl.innerHTML = wordsHTML;

/* ---------- MASTER TIMELINE ---------- */
const sectionTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".acc_count_first_div",
    start: "top 90%",
    end: "bottom 20%",  
  }
});

/* LETTER BY LETTER */
sectionTl.from(".acc_count_blue_head span", {
  opacity: 0,
  y: 30,
  stagger: 0.05,
  ease: "power3.out"
});

/* WORD BY WORD */
sectionTl.from(".no_hidden_fees_head .word", {
  opacity: 0,
  y: 30,
  stagger: 0.12,
  ease: "power3.out"
}, "-=0.3");

/* MOBILE IMAGE SLOW SCROLL */
gsap.fromTo(".sable_mobile_image",
  { y: 250 },
  {
    y: -80,
    scrollTrigger: {
      trigger: ".acc_count_first_div",
      start: "top bottom",
      end: "bottom top",
      scrub: 1.5
    }
  }
);

/* ---------- CARDS ---------- */
document.querySelectorAll(".cards").forEach((card, index) => {
  const fromX = index % 2 === 0 ? -120 : 120;

  const cardTl = gsap.timeline({
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
    }
  });

  cardTl.from(card, {
    x: fromX,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  cardTl.to(card.querySelector(".card_icon_img"), {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power3.out"
  }, "-=0.3");
});


// rotating card div
 
const mm2 = gsap.matchMedia();

/* DESKTOP ONLY */
mm2.add("(min-width: 1025px)", () => {
	gsap.timeline({
		scrollTrigger: {
			trigger: ".section_dark",
			start: "top top",
			end: "+=200%",
			pin: true,
			scrub: true
		}
	})
	.fromTo(".card_dark",
		{
			x: "-60vw",
			rotation: 0
		},
		{
			x: "100vw",
			rotation: 720,
			ease: "none"
		}
	);
});

/* MOBILE & TABLET */
mm2.add("(max-width: 1024px)", () => {
	// No pin
	// No animation
	// Native scroll only
});



// sticky card white section
 

const mm = gsap.matchMedia();

/* DESKTOP ONLY */
mm.add("(min-width: 1025px)", () => {
  gsap.timeline({
    scrollTrigger: {
      trigger: ".section_light",
      start: "top top",
      end: "bottom 10%",
      pin: true,
      scrub: 1.2
    }
  })
  .from(".text_box", {
    y: 600,
    opacity: 0,
    ease: "power1.out"
  });
});

/* MOBILE */
mm.add("(max-width: 1024px)", () => {
  // NO animation
  // NO pin
  // Default browser scroll
});

// benefit section social social ott section nextflix amazon
 
gsap.from(".benefit", {
  scrollTrigger: {
    trigger: ".benefits_section",
    start: "top 60%",
  },
  x: -60,
  opacity: 0,
  duration: 0.8,
  ease: "power1.out",
  stagger: 0.4
});
 
// const iconTrack = document.querySelector(".icon_track");

// gsap.to(iconTrack, {
//   yPercent: -50,
//   duration: 12,
//   ease: "linear",
//   repeat: -1,
//   scrollTrigger: {
//     trigger: ".benefits_section",
//     start: "top bottom",
//   }
// });


// compare section heading

const heading = document.querySelector(".compare_heading");
const words = heading.innerText.split(" ");

heading.innerHTML = words
  .map(word => `<span class="word">${word}</span>`)
  .join(" ");

gsap.from(".word", {
  scrollTrigger: {
    trigger: ".compare_section",
    start: "top 70%"
  },
  y: 10,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.12
});


 
const table_timeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".compare_container",
    start: "top 70%",
    end: "bottom 40%", 
    scrub: 1, 
    
  }
});



// compare section table

document.querySelectorAll(".compare_row").forEach(row => {
  const text = row.querySelector(".row_text");
  const checks = row.querySelectorAll(".row_check");

  table_timeline
    .to(text, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out"
    })
    .to(checks[0], {
      opacity: 1,
      duration: 0.6
    }, "-=0.2")
    .to(checks[1], {
      opacity: 1,
      duration: 0.7
    }, "-=0.2");
});


// testimonial slide top counter
const counter = { value: 0 };

gsap.to(counter, {
  value: 4.8,
  duration: 2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".review_section",
    start: "top 70%",
    once: true
  },
  onUpdate: () => {
    document.querySelector(".counter_value").innerText =
      counter.value.toFixed(1);
  }
});

// testimonial slide
 
const swiper = new Swiper(".review_swiper", {
    loop: true,
    centeredSlides: true,
    spaceBetween: 40,
    grabCursor: true,
    speed: 800,
 
    autoplay:false,
    // autoplay: {
    //   delay: 2000,
    //   disableOnInteraction: false
    // },

    breakpoints: {
      0: {
        slidesPerView: 1.1,
        centeredSlides: true
      },
      768: {
        slidesPerView: 1.2,
        centeredSlides: true
      },
      1024: {
        slidesPerView: 2.8,
        centeredSlides: false
      }
    }                                 
  });
 
  const swiperEl = document.querySelector(".review_swiper");

  swiperEl.addEventListener("mouseenter", () => {
    swiper.autoplay.stop();
  });

  swiperEl.addEventListener("mouseleave", () => {
    swiper.autoplay.start();
  });


