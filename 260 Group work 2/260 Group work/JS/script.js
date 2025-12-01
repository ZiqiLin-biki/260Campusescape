function goTo(page) {
    window.location.href = page;
}

function goBack() {
    window.history.back();
}

document.addEventListener("click", function (event) {
    const target = event.target;

    if (target.matches("[data-go]")) {
        const page = target.getAttribute("data-go");
        goTo(page);
    }

    if (target.matches("[data-action='back']")) {
        goBack();
    }
});

document.addEventListener("mousedown", function (event) {
    const t = event.target;
    if (t.classList.contains("choice-card")) {
        t.classList.add("pressed");
    }
});

document.addEventListener("mouseup", function () {
    document.querySelectorAll(".pressed").forEach(function (btn) {
        btn.classList.remove("pressed");
    });
});

document.addEventListener("DOMContentLoaded", function () {
    var zoomImages = document.querySelectorAll(".campus-img, .Ending-img");

    zoomImages.forEach(function (img) {
        img.addEventListener("mouseenter", function () {
            img.classList.add("zoomed");
        });

        img.addEventListener("mouseleave", function () {
            img.classList.remove("zoomed");
        });
    });

    var bgMusic =
        document.getElementById("ending-music") ||
        document.getElementById("process-music");

    if (!bgMusic) {
        return;
    }

    bgMusic.volume = 1.0;

    if (bgMusic.id === "process-music") {
        var savedTime = localStorage.getItem("bgmTime");

        if (savedTime) {
            var t = parseFloat(savedTime);

            if (!isNaN(t)) {
                function seekToSavedTime() {
                    try {
                        bgMusic.currentTime = t;
                    } catch (e) {
                        console.log("set currentTime fail:", e);
                    }
                }

                if (bgMusic.readyState > 0) {
                    seekToSavedTime();
                } else {
                    bgMusic.addEventListener("loadedmetadata", seekToSavedTime);
                }
            }
        }
    }

    function tryPlay() {
        if (!bgMusic.paused) {
            return;
        }
        bgMusic.play().catch(function (err) {
            console.log("music play fail:", err);
        });
    }

    tryPlay();

    function onFirstClick() {
        tryPlay();

        if (!bgMusic.paused) {
            document.removeEventListener("click", onFirstClick);
        }
    }

    document.addEventListener("click", onFirstClick);

    window.addEventListener("beforeunload", function () {
        if (bgMusic && bgMusic.id === "process-music") {
            try {
                localStorage.setItem("bgmTime", bgMusic.currentTime.toString());
            } catch (e) {
                console.log("save bgm time fail:", e);
            }
        }
    });
});
