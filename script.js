const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const intro = document.getElementById("intro");
const memory = document.getElementById("memoryPage");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// Moving Not Yet Button
noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 80 + "%";
});

// PAGE 1 -> PAGE 2 (PRANK PAGE)
yesBtn.addEventListener("click", () => {

    intro.style.display = "none";

    document.getElementById("prankPage").style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    setTimeout(() => {
        document.getElementById("prankText").innerHTML =
            "Just Kidding... 😏";
    }, 1500);

    setTimeout(() => {
        document.getElementById("prankText").innerHTML =
            "Go Study 📚😤";
    }, 3000);

    // Show button after 10 seconds
    setTimeout(() => {

        const btn = document.getElementById("openRealSurprise");

        btn.style.display = "inline-block";

        btn.style.opacity = "0";

        btn.style.transform = "translateY(30px)";

        setTimeout(() => {
            btn.style.transition = "all 1s ease";
            btn.style.opacity = "1";
            btn.style.transform = "translateY(0)";
        }, 100);

    }, 10000);

});

// PAGE 2 -> PAGE 3 (REAL SURPRISE)
document.getElementById("openRealSurprise")
.addEventListener("click", () => {

    document.getElementById("prankPage").style.display = "none";

    memory.style.display = "block";

    music.play().catch(() => {});

    document.getElementById("typewriter").innerHTML = "";

    startTyping();

    heartBurst();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Music Control
musicBtn.onclick = () => {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
};

// Letter Text
const text = `Hey Resh,

20 ah!!!!??? How is that even possible? You're growing up way too fast. My support pillar, many more happy returns of the day!

For this birthday, I thought of getting you a gift with my own money, but it didn't happen this time. But I'm sure it'll happen in the celebrations to come.

I get jealous when my position or priority gets taken by someone else in your life. Enaku theriyum idhu konjam cringe ah irukalam, but still, I wanted to say it.

The way you always take a stand for me makes me feel over the moon. At the same time, I feel really bad that sometimes I didn't do the same for you. I get mad at myself for not reacting or speaking up when I should have.

Whatever the situation is, be bold and strong. Don't ever let your innocence and childish nature fade away. Those are some of the most beautiful things about you.

You are one of the most precious gifts life has ever given me.

Thank you for every laugh, every memory, every silly fight, and every moment of support—both in the past and in the future.

No matter where life takes us, you will always have a special place in my heart.

This little surprise is just a reminder of how much you mean to me.

With love,

Your Forever Partner in Crime 💕`


function startTyping() {

    let i = 0;

    const target = document.getElementById("typewriter");

    const timer = setInterval(() => {

        target.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {
            clearInterval(timer);
        }

    }, 35);
}

// Heart Burst
function heartBurst() {

    for (let i = 0; i < 40; i++) {

        let h = document.createElement("div");

        h.innerHTML = "💖";

        h.className = "heart";

        h.style.left = Math.random() * 100 + "vw";

        h.style.fontSize = (20 + Math.random() * 30) + "px";

        document.body.appendChild(h);

        setTimeout(() => {
            h.remove();
        }, 6000);
    }
}

// Floating Hearts
setInterval(() => {

    let h = document.createElement("div");

    h.innerHTML = Math.random() > 0.5 ? "💖" : "✨";

    h.className = "heart";

    h.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(h);

    setTimeout(() => {
        h.remove();
    }, 6000);

}, 500);

// Video Modal
const modal = document.getElementById("videoModal");

document.getElementById("watchVideo").onclick = () => {

    modal.style.display = "flex";

    const video = modal.querySelector("video");

    video.currentTime = 0;

    video.play();

};

document.getElementById("closeModal").onclick = () => {

    const video = modal.querySelector("video");

    video.pause();

    modal.style.display = "none";

};

// Read Again Button
document.getElementById("readAgain").onclick = () => {

    document.querySelector(".letter").scrollIntoView({
        behavior: "smooth"
    });

};