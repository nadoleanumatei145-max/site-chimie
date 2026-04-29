document.addEventListener("DOMContentLoaded", (event) => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.to("nav", {
        duration: 1,
        y: "10px",
        width: "90%",
        border_radius: "15px"
    })
});
