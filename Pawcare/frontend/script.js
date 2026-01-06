window.addEventListener("load", () => {
  const hero = document.querySelector(".hero-content");

  hero.animate(
    [
      { opacity: 0, transform: "translateY(40px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    {
      duration: 900,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards"
    }
  );
});
window.addEventListener("load", () => {
  document.querySelectorAll(".stack-img").forEach(img => {
    img.classList.add("loaded");
  });
});

const login = document.querySelector(".nav-login");

gsap.set(login, { position: "relative" });

const underline = document.createElement("span");
underline.style.cssText = `
  position:absolute;
  left:0;
  bottom:-4px;
  width:0;
  height:2px;
  background:#e07000;
`;
login.appendChild(underline);

login.addEventListener("mouseenter", () => {
  gsap.to(login, { color: "#e07000", duration: 0.2 });
  gsap.to(underline, { width: "100%", duration: 0.25, ease: "power2.out" });
});

login.addEventListener("mouseleave", () => {
  gsap.to(login, { color: "#5a2a00", duration: 0.2 });
  gsap.to(underline, { width: 0, duration: 0.25 });
});

const signup = document.querySelector(".nav-signup");

signup.addEventListener("mouseenter", () => {
  gsap.to(signup, {
    y: -2,
    boxShadow: "0 12px 30px rgba(224,112,0,0.45)",
    duration: 0.25,
    ease: "power2.out"
  });
});

signup.addEventListener("mouseleave", () => {
  gsap.to(signup, {
    y: 0,
    boxShadow: "0 6px 18px rgba(224,112,0,0.35)",
    duration: 0.25
  });
});

signup.addEventListener("mousedown", () => {
  gsap.to(signup, { y: 0, scale: 0.97, duration: 0.1 });
});

signup.addEventListener("mouseup", () => {
  gsap.to(signup, { scale: 1, duration: 0.15 });
});




 gsap.registerPlugin(ScrollTrigger);

  // Title animation
  gsap.to(".stats-title", {
    opacity: 1,
    y: -10,
    duration: 0.6,
    scrollTrigger: {
      trigger: ".stats",
      start: "top 80%",
      once: true
    }
  });

  // Cards animation
  gsap.to(".stat-card", {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".stats",
      start: "top 75%",
      once: true
    }
  });

  // Number counter animation (ON SCROLL)
  document.querySelectorAll(".stat-card h3").forEach(el => {
    const endValue = el.getAttribute("data-count");
    const suffix = el.innerText.includes("%") ? "%" : "+";

    gsap.fromTo(el,
      { innerText: 0 },
      {
        innerText: endValue,
        duration: 2,
        ease: "power1.out",
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true
        },
        onUpdate() {
          el.innerText = Math.floor(el.innerText) + suffix;
        }
      }
    );
  });



  document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".float-card");

  // DEBUG check
  console.log("Cards found:", cards.length);

  cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

      cards.forEach(c => {
        if (c !== card) {
          gsap.to(c, {
            opacity: 0.4,
            scale: 0.95,
            duration: 0.25,
            ease: "power2.out"
          });
        }
      });

      gsap.to(card, {
        rotate: 0,
        scale: 1.08,
        zIndex: 10,
        duration: 0.35,
        ease: "power3.out"
      });

    });

    card.addEventListener("mouseleave", () => {

      cards.forEach(c => {
        gsap.to(c, {
          opacity: 1,
          scale: 1,
          rotate: c.classList.contains("left")
            ? -30
            : c.classList.contains("right")
            ? 60
            : 0,
          zIndex: c.classList.contains("center") ? 3 : 1,
          duration: 0.35,
          ease: "power3.out"
        });
      });

    });

  });

});



// Chat toggle
const chatToggle = document.getElementById("chat-toggle");
const chatbox = document.querySelector(".chatbox");
const closeChat = document.getElementById("close-chat");

chatToggle.onclick = () => {
  chatbox.style.display = "flex";
  chatToggle.style.display = "none";
};

closeChat.onclick = () => {
  chatbox.style.display = "none";
  chatToggle.style.display = "flex";
};

// Chat logic
function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, "user-msg");
  input.value = "";

  setTimeout(() => {
    botReply(msg.toLowerCase());
  }, 600);
}

function addMessage(text, className) {
  const msgBox = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = className;
  div.innerText = text;
  msgBox.appendChild(div);
  msgBox.scrollTop = msgBox.scrollHeight;
}

function botReply(msg) {
  let reply = "Sorry 😕 I didn’t understand. Try asking about adoption, report, or features.";

  if (msg.includes("pawcare")) {
    reply = "PawCare helps rescue, adopt, and protect stray animals 🐶🐱";
  }
  else if (msg.includes(" How to adopt pet ")) {
    reply = "You can adopt rescued animals from the Adoption section and give them a loving home ❤️";
  }
  else if (msg.includes(" How to report a stray")) {
    reply = "Use the 'Report a Stray' section to inform us about injured or abandoned animals 🚨";
  }
  else if (msg.includes("what are the features")) {
    reply = "PawCare features include stray reporting, pet adoption, rescue coordination, and user dashboards.";
  }
  else if (msg.includes(" How to login")) {
    reply = "Login lets you track reports, manage adoptions, and access your dashboard securely 🔐";
  }
  else if (msg.includes("how to signup")) {
    reply = "Sign up to become a PawCare member and help animals in need 🐾";
  }
  else if (msg.includes("how to contact")) {
    reply = "You can contact PawCare through the Contact section for help or support 📞";
  }

  addMessage(reply, "bot-msg");
}
function quickReply(type) {
  let question = "";
  let answer = "";

  if (type === "why") {
    question = "Why should I choose PawCare?";
    answer =
      "PawCare connects compassionate people with stray animals. You can rescue, adopt, report strays, and truly make a difference 🐾❤️";
  }

  if (type === "report") {
    question = "How can I report a stray?";
    answer =
      "Go to the 'Report a Stray' section, enter the location and details, and submit. Our team will take action quickly 🚨🐶";
  }

  if (type === "donate") {
    question = "How can I donate?";
    answer =
      "You can donate through PawCare to support rescues, food, and medical care. Every contribution helps save lives 💖";
  }

  if (type === "start") {
    question = "How do I start my PawCare journey?";
    answer =
      "Simply sign up, explore features, report strays or adopt a pet. Your journey with PawCare starts instantly 🐾✨";
  }

  addMessage(question, "user-msg");

  setTimeout(() => {
    addMessage(answer, "bot-msg");
  }, 500);
}