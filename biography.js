let timelineItems = document.querySelectorAll(".timeline-item");

let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

timelineItems.forEach((item) => {
    observer.observe(item);
});