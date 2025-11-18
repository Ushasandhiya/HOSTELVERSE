window.addEventListener("DOMContentLoaded", () => {

  const $ = (id) => document.getElementById(id);
  const sections = document.querySelectorAll("section");

  /* =========================
        PAGE SWITCH
  ========================== */
  window.showSection = function(id) {
    $("loader").style.opacity = 1;

    setTimeout(() => {
      sections.forEach(sec => sec.classList.remove("active"));
      $(id).classList.add("active");
      $("loader").style.opacity = 0;
    }, 350);
  };

  /* =========================
      FLOATING EMOJI THEMES
  ========================== */
  const themes = [
    ["🌸","💮","🌷"],
    ["✨","⭐","🌟"],
    ["💗","💕","💞"],
    ["🫧","💦","🫧"],
    ["🦋","🦋","🦋"]
  ];
  let themeIndex = 0;

  setInterval(() => {
    const s = document.createElement("span");
    const arr = themes[themeIndex];
    s.textContent = arr[Math.floor(Math.random()*arr.length)];
    s.style.left = Math.random()*100 + "vw";
    s.style.animationDuration = (4 + Math.random()*4) + "s";
    $("floating").appendChild(s);
    setTimeout(() => s.remove(), 7000);
  }, 450);

  setInterval(() => {
    themeIndex = (themeIndex + 1) % themes.length;
  }, 5000);

  /* =========================
          MENU LIST
  ========================== */
  const menu = ["Lemon Rice 🌱","Curd 🌱","Egg Curry 🍗","Salad 🌱"];
  menu.forEach(i => $("menu-list").innerHTML += `<li>${i}</li>`);

  /* =========================
          RATING SYSTEM
  ========================== */
  let rating = 0;
  window.rate = (n) => rating = n;

  window.submitRating = () => {
    playSound("ding");
    alert("Feedback Saved 💖");
    $("comment").value = "";
  };

  /* =========================
        REPORT
  ========================== */
  window.submitReport = () => {
    playSound("sparkle");
    alert("Reported to Hostel Team (demo) ⚠️");
  };

  /* =========================
      HYGIENE CHECKLIST
  ========================== */
  const checks = [
    "Gloves worn",
    "Hairnets",
    "Food hot",
    "Water & Soap",
    "Area clean"
  ];

  $("checks").innerHTML = checks
    .map((t,i)=>`<p><input type="checkbox" id="chk${i}"> ${t}</p>`)
    .join("");

  let hygieneScore = 0;

  $("checks").addEventListener("change", e => {
    if (e.target.type === "checkbox") {
      hygieneScore += e.target.checked ? 20 : -20;
      hygieneScore = Math.max(0, Math.min(100, hygieneScore));
      $("hygieneMeter").style.width = hygieneScore + "%";
      updateHygieneBadge();
    }
  });

  function updateHygieneBadge() {
    const b = $("hygieneBadge");

    if (hygieneScore >= 70) b.textContent = "Hygiene: 🟢 Good";
    else if (hygieneScore >= 40) b.textContent = "Hygiene: 🟡 Moderate";
    else b.textContent = "Hygiene: 🔴 Bad";
  }

  /* =========================
        POLLS + MOOD BADGE
  ========================== */
  const poll = { A:23, B:9, C:5 };

  window.vote = (v) => {
    poll[v]++;
    drawPoll();
    updateMoodBadge();
  };

  function drawPoll(){
    $("pollResults").innerHTML =
      `Loved it: ${poll.A}<br>Okay: ${poll.B}<br>Bad: ${poll.C}`;
  }
  drawPoll();

  function updateMoodBadge(){
    const mood = $("moodBadge");
    if (poll.A >= poll.B && poll.A >= poll.C) mood.textContent = "Mess Mood: 😋 Loved";
    else if (poll.B >= poll.A && poll.B >= poll.C) mood.textContent = "Mess Mood: 🙂 Okay";
    else mood.textContent = "Mess Mood: 🤢 Bad";
  }
  updateMoodBadge();

  /* =========================
        HEATMAP + ALERT BADGE
  ========================== */
  const symptoms = {
    "🤢 Nausea":42,
    "🤮 Vomiting":31,
    "💩 Diarrhea":18,
    "🤧 Fever":7
  };

  function drawHeatmap(){
    $("heatmapBars").innerHTML =
      Object.entries(symptoms).map(([k,v]) =>
        `<p>${k} — ${v} students</p>
         <div class="meter"><div class="meter-fill" style="width:${v}%;"></div></div>`
      ).join("");

    updateAlertBadge();
  }
  drawHeatmap();

  function updateAlertBadge(){
    const total = Object.values(symptoms).reduce((a,b)=>a+b,0);
    const badge = $("alertBadge");

    if (total >= 80) badge.textContent = "Alert: 🔴 HIGH";
    else if (total >= 50) badge.textContent = "Alert: 🟡 Moderate";
    else badge.textContent = "Alert: 🟢 Stable";
  }

  /* =========================
        DAILY REVIEW SYSTEM
  ========================== */
  let totalDailyLimit = 10;
  let totalReviews = 0;

  let floorLimits = {
    G: 2,
    1: 2,
    2: 2,
    3: 2,
    4: 2
  };

  let floorCount = {
    G: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0
  };

  let reviewRating = 0;
  window.setReviewRating = (n) => reviewRating = n;

  window.submitMessReview = () => {

    const floor = $("revFloor").value;
    const name = $("revName").value.trim();
    const roll = $("revRoll").value.trim();
    const dept = $("revDept").value.trim();
    const comment = $("revComment").value.trim();

    if (!floor || !name || !roll || !dept || reviewRating === 0) {
      alert("Please fill all details and select rating.");
      return;
    }

    if (totalReviews >= totalDailyLimit) {
      alert("⚠️ Review slots FULL for today!");
      return;
    }

    if (floorCount[floor] >= floorLimits[floor]) {
      const fname =
        floor === "G" ? "Ground Floor" : `${floor}th Floor`;
      alert(`⚠️ ${fname} review limit reached for today!`);
      return;
    }

    totalReviews++;
    floorCount[floor]++;

    $("reviewCountText").textContent =
      `${totalReviews} / ${totalDailyLimit} reviews submitted`;

    $("revFloor").value = "";
    $("revName").value = "";
    $("revRoll").value = "";
    $("revDept").value = "";
    $("revComment").value = "";
    reviewRating = 0;

    playSound("ding");
    alert("Thank you! Your review is submitted 💗");
  };

  /* ======================================================
        SUPER CREATIVE ECO + CARTOON + IMPACT SYSTEM
  ====================================================== */

  // Random 4–10 kg waste
  let waste = Math.floor(Math.random() * 7) + 4;

  $("wasteKg").textContent = waste + " kg";

  // Impact stats
  let mealsLost = waste * 2;
  $("impactText").textContent =
    `${waste} kg wasted = meals for ${mealsLost} students 💔`;

  // Plant growth
  let plantHeight = 100 - (waste * 10);
  $("plantGrow").style.height = plantHeight + "%";

  // Cartoon rice reactions
  if (waste >= 8) {
    $("riceEmoji").src = "https://i.imgur.com/nTimUrd.png"; 
    $("riceMoodText").textContent = "I'm sad... too much waste today 😢🍚";
  } else if (waste >= 5) {
    $("riceEmoji").src = "https://i.imgur.com/1JoUQCi.png"; 
    $("riceMoodText").textContent = "We can do better… don’t waste 🙏";
  } else {
    $("riceEmoji").src = "https://i.imgur.com/lBUQQZB.png"; 
    $("riceMoodText").textContent = "Thank you for saving food 💚🍚";
  }

  // Breakdown items
  const breakdown = [
    ["🍚 Rice", (waste * 0.5).toFixed(1) + " kg"],
    ["🥗 Curry", (waste * 0.3).toFixed(1) + " kg"],
    ["🍛 Sambar", (waste * 0.2).toFixed(1) + " kg"],
    ["🍞 Chapati", Math.floor(waste * 1.5) + " pieces"],
  ];

  $("breakdownList").innerHTML = breakdown
    .map(([item, qty]) =>
      `<div class='break-item'>
         <span>${item}</span><span>${qty}</span>
       </div>`
    ).join("");

  // Falling leaves
  setInterval(() => {
    const leaf = document.createElement("span");
    leaf.textContent = "🍃";
    leaf.style.left = Math.random() * 100 + "vw";
    leaf.style.animationDuration = (5 + Math.random() * 4) + "s";
    $("leafContainer").appendChild(leaf);
    setTimeout(() => leaf.remove(), 9000);
  }, 400);

  // Pledge
  window.takeEcoPledge = () => {
    playSound("ding");
    $("pledgeMsg").textContent =
      "💚 Thank you! You saved one plate today 💚";
  };

  /* =========================
            SOUNDS
  ========================== */
  function playSound(type){
    let url = "";
    if (type==="ding") url="https://cdn.jsdelivr.net/gh/jackyzha0/sfx/ding.mp3";
    if (type==="pop") url="https://cdn.jsdelivr.net/gh/jackyzha0/sfx/click.mp3";
    if (type==="sparkle") url="https://cdn.jsdelivr.net/gh/jackyzha0/sfx/tap.mp3";
    new Audio(url).play();
  }

  /* =========================
          DARK MODE
  ========================== */
  $("modeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    $("modeToggle").textContent =
      document.body.classList.contains("dark")
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";
  });

});
