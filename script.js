let step = 0;

/* music fix */
document.body.addEventListener("click", () => {
    document.getElementById("bgMusic").play();
}, { once: true });

const title = document.getElementById("title");
const text = document.getElementById("text");
const buttons = document.getElementById("buttons");

function typeEffect(el, str) {
    el.innerHTML = "";
    let i = 0;
    function t() {
        if (i < str.length) {
            el.innerHTML += str[i++];
            setTimeout(t, 20);
        }
    }
    t();
}

function next() { step++; load(); }

function load() {
    buttons.innerHTML = "";

    // 🌞 GOOD MORNING
    if (step === 0) {
        title.innerText = "Good Morning 🌞";
        typeEffect(text,
            "Good morning Pihu baccha 🌞\nWhat's up?\nHow are you?\nYou are fine right 😊");

        const yes = addBtn("Yes 😊", next);
        const no = addBtn("No 😒");

        let c = 0;
        no.onclick = () => {
            c++;
            swap(no);

            const msgs = [
                "Still no? 😭",
                "Again no?? 😤",
                "Pihu behave 😂",
                "Don't do this 😭",
                "Say yes na 🥺",
                "Last warning 😤"
            ];

            typeEffect(text, msgs[c % 6]);

            if (c > 5) {
                typeEffect(text, "Okay fine 😭 moving ahead...");
                setTimeout(next, 1000);
            }
        };
    }

    // ❤️ LOVE
    else if (step === 1) {
        title.innerText = "Something ❤️";
        typeEffect(text,
            "I love you so much bacchu 🥰😘🤗\n\nI am missing you...\nand I want to kiss you 💝💕");

        addBtn("Next 💖", next);
    }

    // 😤 HONEST
    else if (step === 2) {
        title.innerText = "Be Honest 😤";
        typeEffect(text,
            "Are you angry? 😤\nOr sad? 🥺\nOr both? 😭");

        addBtn("Okay 😒", next);
    }

    // 🍽️ BREAKFAST
    else if (step === 3) {
        title.innerText = "Breakfast 🍽️";
        typeEffect(text,
            "Did you had something in breakfast?\nOr just surviving with air again 😭");

        const yes = addBtn("Yes 😇");
        const no = addBtn("No 😤");

        yes.onclick = () => {
            typeEffect(text, "Good girl 🥰 I'm proud of you ❤️");
            setTimeout(next, 1200);
        };

        let c = 0;
        no.onclick = () => {
            c++;
            swap(no);

            const msgs = [
                "Go eat something 😤",
                "Pihu behave 😂",
                "Don't skip food 😭",
                "Health important 😤",
                "Eat now 😭"
            ];

            typeEffect(text, msgs[c % 5]);

            if (c > 5) {
                typeEffect(text, "Now go eat first 😤 then continue 😂");
                setTimeout(next, 1200);
            }
        };
    }

    // 😴 SLEEP
    else if (step === 4) {
        title.innerText = "Sleep 😴";
        typeEffect(text,
            "Did you sleep on time?\nOr using phone till late night again 😭");

        addBtn("Next 😴", next);
    }

    // 🥺 SORRY (LONG)
    else if (step === 5) {
        title.innerText = "I'm Sorry 🥺";
        typeEffect(text,
            "I'm really really sorry 🥺\n\nI know I annoy you...\nI act dumb...\nI say random things...\n\nBut trust me...\nI never want to hurt you ❤️\n\nSeeing you upset hurts me deeply...\nPlease forgive me na 🥺");

        addBtn("Continue 😭", next);
    }

    // 😈 FINAL QUESTION
    else if (step === 6) {
        title.innerText = "Final Question 😈";
        typeEffect(text, "Will you forgive me? 🥺");

        const yes = addBtn("Yes ❤️", next);
        const no = addBtn("No 😤");

        let c = 0;
        no.onclick = () => {
            c++;
            swap(no);

            const msgs = [
                "Still no? 😭",
                "Again no?? 😤",
                "Pihu behave 😂",
                "Don't do this 😭",
                "Say yes na 🥺"
            ];

            typeEffect(text, msgs[c % 5]);
        };
    }

    // 😭 FINALLY (LONG)
    else if (step === 7) {
        title.innerText = "Finally 😭❤️";
        typeEffect(text,
            "Thank you so much for forgiving me ❤️ I was really worried and missing you a lot. You are very special to me and I never want to lose you. Seeing you smile again makes me feel peaceful and happy. Please stay like this always with me.");

        addBtn("Next 💖", next);
    }

    // 📚 STUDY
    else if (step === 8) {
        title.innerText = "Study 📚";
        typeEffect(text,
            "Are you studying properly and focusing well or just wasting time and pretending to study honestly tell me now 😭");

        const yes = addBtn("Yes 😇");
        const no = addBtn("No 😤");

        yes.onclick = () => {
            typeEffect(text, "Good girl 😍 proud of you ❤️");
            setTimeout(next, 1200);
        };

        let c = 0;
        no.onclick = () => {
            c++;
            swap(no);

            const msgs = [
                "Go study 😤",
                "No laziness 😭",
                "Focus now 😂",
                "Study properly 😤"
            ];

            typeEffect(text, msgs[c % 4]);
        };
    }

    // 🌸 MOTIVATION
    else if (step === 9) {
        title.innerText = "Motivation 🌸";
        typeEffect(text,
            "I know you are trying your best and working hard every day. Just stay focused and confident, you will definitely achieve everything you want in life ❤️");

        addBtn("Next 💖", next);
    }

    // 🥺 EMOTIONAL
    else if (step === 10) {
        title.innerText = "Emotional 🥺";
        typeEffect(text,
            "Thank you for always being with me and supporting me in every situation. Your care, your love, and your presence means everything to me. I feel lucky to have you in my life and I never want to lose you. You are truly special to me always.");

        addBtn("Next 💖", next);
    }

    // 💖 FINAL
    else if (step === 11) {
        title.innerText = "I LOVE YOU ❤️";
        typeEffect(text,
            "I love you so much bacchu 🥰💝\n\nI am very lucky to have partner like you ❤️\n\nStay with me forever ♾️\n\nYou are mine and I am yours forever 💕\n\nNo matter what situation is 💝");

        addBtn("Secret 🎁", () => {
            alert("Pihu baccha smiled again 🥰💕");
        });
    }
}

/* controlled swap */
function swap(btn) {
    btn.style.position = "relative";
    btn.style.left = (btn.style.left === "120px" ? "0px" : "120px");
}

/* button */
function addBtn(txt, fn) {
    const b = document.createElement("button");
    b.innerText = txt;
    if (fn) b.onclick = fn;
    buttons.appendChild(b);
    return b;
}

/* ❤️ hearts */
function heart() {
    const h = document.createElement("div");
    h.innerHTML = "❤️";
    h.className = "heart";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = (15 + Math.random() * 30) + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 6000);
}

setInterval(heart, 200);

load();