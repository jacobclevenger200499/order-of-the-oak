"use strict";

/* THE ORDER OF THE OAK
   Christmas Eve: December 24, 2026
   Live mission: 4–5 PM Central
*/

const CONFIG = {
  launch: Date.parse("2026-12-24T16:00:00-06:00"),
  duration: 60 * 60 * 1000,
  storageKey: "order-of-the-oak-final-v3",
  keeperPin: "1965",
  physicalBoxCode: "58316"
};

const $ = (id) => document.getElementById(id);

const INITIAL_STATE = {
  stage: 0,
  hints: 0,
  hintLevels: {},
  practiceStart: null,
  finishedAt: null
};

let state = loadState();
let previousPhase = "";
let vaultBusy = false;

/* ---------- SAVED PROGRESS ---------- */

function loadState() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CONFIG.storageKey)
    );

    if (
      saved &&
      Number.isInteger(saved.stage) &&
      saved.stage >= 0 &&
      saved.stage <= 8
    ) {
      return {
        ...INITIAL_STATE,
        ...saved,
        hintLevels: saved.hintLevels || {}
      };
    }
  } catch (error) {
    // Continue when browser storage is unavailable.
  }

  return {
    ...INITIAL_STATE,
    hintLevels: {}
  };
}

function saveState() {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      JSON.stringify(state)
    );
  } catch (error) {
    // The current session can continue without saved progress.
  }
}

/* ---------- STORY CHAPTERS ---------- */

const chapters = [
  {
    title: "The mysterious letter",
    location: "Your Christmas Eve letter",
    label: "RECRUITMENT",
    story: `
      <p>
        Liam and Emma, by now you will have noticed that
        this is no ordinary Christmas delivery.
      </p>
      <p>
        For generations, the Order of the Oak has kept
        its promises quietly. Today, one of those
        promises belongs to you.
      </p>
      <p>
        Your letter is the first piece of a trail left
        across the farm. Follow it together.
      </p>
      <p>
        At four o’clock, your investigation begins.
        By five, the Keeper will be expecting you.
      </p>
    `,
    task: "Where does the letter lead?",
    answer: "TRACTOR",
    hints: [
      "The seven lines at the bottom of your letter hide a destination.",
      "Where things begin matters. Look at the first letter of each line.",
      "Read those first letters from top to bottom."
    ]
  },

  {
    title: "The abandoned investigation",
    location: "The tractor in the big barn",
    label: "FIELD REPORT 01",
    story: `
      <p>
        Before sunrise, someone paused beside this tractor
        with a parcel tucked beneath one arm.
        Your names were written on it.
      </p>
      <p>
        By the time our investigator arrived,
        the stranger was gone.
      </p>
      <p>
        An envelope was left behind.
        Inside are the few details our witness remembers.
      </p>
      <p>
        Somewhere among those records is the person
        you are looking for.
      </p>
    `,
    task: "Enter the suspect’s identification number.",
    answer: "71",
    hints: [
      "Compare the witness statement with the four personnel records.",
      "The hat and boots must match. The object cannot produce light, and the ID must be odd.",
      "The Courier matches the testimony. Check the identification number on that card."
    ]
  },

  {
    title: "The four-legged informant",
    location: "Radar’s station",
    label: "SURVEILLANCE REPORT",
    story: `
      <p>
        The Courier passed the barn believing nobody
        had noticed.
      </p>
      <p>
        But Agent Radar misses very little.
      </p>
      <p>
        His report reached us with six decoder wheels
        and a key. Apparently, our Courier was
        less careful than he thought.
      </p>
      <p>
        Radar’s message names the next stop.
        The key will be useful when you get there.
      </p>
    `,
    task: "Enter the destination hidden in Radar’s report.",
    answer: "MUSTANG",
    hints: [
      "The calibration clue tells you which printed decoder to choose. Think about Radar’s paws.",
      "Radar has four paws, so choose decoder 4. Find each message letter on its outer ring.",
      "Read the letter directly inward from each outer letter. Keep decoder 4 for all seven letters."
    ]
  },

  {
    title: "The getaway vehicle",
    location: "The 1965 Mustang",
    label: "COURIER TRANSPORT FILE",
    story: `
      <p>
        The old Mustang stands silent.
        Somewhere inside is a record of the
        Courier’s Christmas Eve journey.
      </p>
      <p>
        Radar’s recovered key fits the trunk.
      </p>
      <p>
        What remains of the transport file is waiting
        there, scattered into pieces.
      </p>
      <p>
        One brief radio transmission survived:
      </p>
      <blockquote>
        “I left after half past nine, but before the
        midday bell. My cargo was neither equipment
        nor ordinary supplies. No one signed to
        confirm its arrival.”
      </blockquote>
    `,
    task: "Enter the departure time using four digits.",
    answer: "1140",
    hints: [
      "Reassemble the torn transportation log from the trunk.",
      "Compare the radio message with the rows. You need a departure after 9:30 and before noon, with an unconfirmed delivery.",
      "The classified shipment left at 11:40. Enter 1140; its destination is your next stop."
    ]
  },

  {
    title: "The inventor’s machine",
    location: "Grampa’s shop",
    label: "INVENTOR’S ARCHIVE",
    story: `
      <p>
        The transport record ends here.
        Your delivery has already moved on.
      </p>
      <p>
        Among the inventor’s belongings lie four
        unfamiliar pieces and two pages from
        an old notebook.
      </p>
      <p>
        One page holds his calculations.
        The other remembers a traveler’s
        Christmas Eve journey.
      </p>
      <blockquote>
        “A machine remembers what its maker puts into it.
        Mine remembers the way home.”
      </blockquote>
      <p>
        Below the inscription, four empty positions
        wait to be filled.
      </p>
    `,
    task: "Enter the inventor’s four-digit assembly code.",
    answer: "8316",
    hints: [
      "Document A reveals each symbol’s number. Document B reveals the order of the symbols.",
      "Start with the square and triangle values, then calculate the circle and star. Arrange the cards in the order the traveler encounters their matching objects.",
      "The journey goes star, mountain, square window, round wheel. Their values are 8, 3, 1, 6."
    ]
  },

  {
    title: "The Christmas stable register",
    location: "The big oak tree",
    label: "FINAL VAULT AUTHENTICATION",
    story: `
      <p>
        The inventor’s machine stirs.
        A folded journal page slips free.
      </p>
      <blockquote>
        “We chose a guardian whose arms would shelter
        our children, and whose roots would remember
        our footsteps long after we were gone.”
      </blockquote>
      <p>
        Beneath the old oak, a sealed dispatch box
        waits beside an envelope.
      </p>
      <p>
        The envelope bears the final fragment:
        <strong>6</strong>.
      </p>
      <p>
        Inside is a Christmas stable register.
        Across its cover, someone has written:
      </p>
      <blockquote>
        “Every stop mattered. Every number has a place.
        Remember the journey that brought you here.”
      </blockquote>
      <p>
        The secure vault awaits your combination.
      </p>
    `,
    task: "Enter the five-digit vault combination.",
    answer: "65767",
    type: "vault",
    hints: [
      "Your fragments identify stalls. Choose them in the order you visited the tractor, Radar, Mustang, shop, and oak.",
      "Visit stalls 7, 2, 9, 4, 6. Identify each reindeer, then count the letters in its name. Each count supplies one digit.",
      "The names, in order, are Dasher, Vixen, Prancer, Donner, Blitzen. Blitzen is the flash; Donner is the booming reply. Their name lengths give 65767."
    ]
  },

  {
    title: "The Keeper’s dispatch box",
    location: "Beside the oak tree",
    label: "VAULT OPEN",
    story: `
      <p>
        The vault’s heavy door swings open.
        Inside rests a single dispatch.
      </p>
      <blockquote>
        “To the two who followed the trail:
        you have earned the right to break
        the Keeper’s final seal.”
      </blockquote>
      <p>
        Beneath the message are five digits.
        On the physical box beside you,
        five numbered wheels await them.
      </p>
    `,
    type: "dispatch"
  },

  {
    title: "The final delivery",
    location: "The Keeper awaits",
    label: "KEEPER AUTHENTICATION",
    story: `
      <p>
        Inside the box lies a letter addressed
        to you both.
      </p>
      <p>
        At last, the Order’s secret is yours to read.
      </p>
      <p>
        Somewhere nearby, the Keeper has been waiting
        for this moment. Take the letter with you.
        There is one final conversation to have.
      </p>
      <p>
        Return here once your Christmas delivery
        is safely in your hands.
      </p>
    `,
    type: "keeper"
  }
];

const fragments = [
  { location: "Tractor", digit: "7", unlockedAt: 2 },
  { location: "Radar", digit: "2", unlockedAt: 3 },
  { location: "Mustang", digit: "9", unlockedAt: 4 },
  { location: "Shop", digit: "4", unlockedAt: 5 },
  { location: "Oak", digit: "6", unlockedAt: 5 }
];

/* ---------- PAGE COMPATIBILITY ---------- */

function preparePage() {
  // Creates the top-left timer if using the older HTML.
  let timerPanel = $("timerPanel");

  if (!timerPanel) {
    timerPanel = document.createElement("div");
    timerPanel.id = "timerPanel";

    const label = document.createElement("small");
    label.id = "timerLabel";
    timerPanel.appendChild(label);

    let clock = $("clock");

    if (!clock) {
      clock = document.createElement("div");
      clock.id = "clock";
    }

    timerPanel.appendChild(clock);
    document.querySelector("header").prepend(timerPanel);
  }

  if (!$("timerLabel")) {
    const label = document.createElement("small");
    label.id = "timerLabel";
    timerPanel.prepend(label);
  }

  if (!$("clock")) {
    const clock = document.createElement("div");
    clock.id = "clock";
    timerPanel.appendChild(clock);
  }

  // Removes the old deadline caption if it still exists.
  const oldCaption = $("status").querySelector(":scope > small");

  if (oldCaption && oldCaption.id !== "progressText") {
    oldCaption.remove();
  }

  // This edition uses visual feedback.
  if ($("sound")) {
    $("sound").hidden = true;
  }

  const styles = document.createElement("style");

  styles.textContent = `
    header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #14221b;
      padding: 10px 14px;
      gap: 12px;
    }

    #timerPanel {
      flex-shrink: 0;
      padding: 8px 10px;
      border: 1px solid #647052;
      border-radius: 6px;
      background: #101a15;
    }

    #timerLabel {
      display: block;
      font-size: 9px;
      letter-spacing: .5px;
    }

    #clock {
      font: bold clamp(20px, 4vw, 30px) monospace;
      color: #d7bd83;
      text-align: left;
      letter-spacing: 1px;
      white-space: nowrap;
    }

    #timerPanel.urgent #clock {
      color: #ff9380;
    }

    .mission-notice {
      padding: 12px;
      margin-bottom: 18px;
      border-left: 3px solid #d7bd83;
      background: #101a15;
      color: #e9e4d4;
    }

    .mission-notice small {
      display: block;
      margin-bottom: 5px;
    }

    blockquote {
      margin: 18px 0;
      padding: 8px 16px;
      border-left: 2px solid #a28c5e;
      color: #d8d5c6;
      font-style: italic;
    }

    .lock-code {
      font: bold clamp(30px, 8vw, 48px) monospace;
      letter-spacing: 8px;
      text-align: center;
      padding: 20px 10px;
      margin: 20px 0;
      color: #d7bd83;
      border: 2px solid #a28c5e;
      border-radius: 8px;
    }

    .full-width {
      width: 100%;
    }

    #answer {
      text-transform: uppercase;
    }

    #control {
      max-height: 85vh;
      overflow-y: auto;
    }

    #control p {
      font-size: 15px;
    }

    @media (max-width: 480px) {
      header .crest {
        display: none;
      }

      header {
        font-size: 11px;
        letter-spacing: .5px;
      }

      header small {
        font-size: 8px;
      }
    }
  `;

  document.head.appendChild(styles);

  $("control").innerHTML = `
    <h2>Keeper controls</h2>
    <p>
      Practice mode starts a separate one-hour timer.
      Reset to live mode when you finish testing.
    </p>
    <button id="startPractice">Start / restart practice</button>
    <button id="skipChapter">Advance one chapter</button>
    <button id="resetLive">Reset to live Christmas Eve mission</button>
    <button id="closeControl">Close</button>
  `;

  $("admin").onclick = () => {
    if (prompt("Keeper PIN") === CONFIG.keeperPin) {
      $("control").showModal();
    }
  };

  $("closeControl").onclick = () => {
    $("control").close();
  };

  $("startPractice").onclick = () => {
    if (!confirm("Start a fresh practice mission?")) return;

    state = {
      ...INITIAL_STATE,
      hintLevels: {},
      practiceStart: Date.now()
    };

    saveState();
    $("control").close();
    render();
  };

  $("skipChapter").onclick = () => {
    if (missionPhase() === "waiting") {
      alert("Start practice mode to test before 4 PM.");
      return;
    }

    $("control").close();
    advance();
  };

  $("resetLive").onclick = () => {
    if (!confirm("Clear this browser’s progress and return to the live mission?")) {
      return;
    }

    state = {
      ...INITIAL_STATE,
      hintLevels: {}
    };

    saveState();
    $("control").close();
    render();
  };
}

/* ---------- TIMER ---------- */

function missionStart() {
  return state.practiceStart ?? CONFIG.launch;
}

function missionEnd() {
  return missionStart() + CONFIG.duration;
}

function missionPhase() {
  if (state.finishedAt !== null) return "complete";
  if (Date.now() < missionStart()) return "waiting";
  if (Date.now() >= missionEnd()) return "expired";
  return "active";
}

function formatTime(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));

  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

function updateTimer() {
  const phase = missionPhase();
  const now = state.finishedAt ?? Date.now();
  const target = phase === "waiting" ? missionStart() : missionEnd();

  $("clock").textContent = formatTime(target - now);

  const practiceLabel = state.practiceStart !== null ? "PRACTICE · " : "";

  const labels = {
    waiting: "MISSION BEGINS IN",
    active: "MISSION TIME LEFT",
    expired: "TIME EXPIRED · EXTENSION",
    complete: "MISSION COMPLETE"
  };

  $("timerLabel").textContent = practiceLabel + labels[phase];

  $("timerPanel").classList.toggle(
    "urgent",
    state.finishedAt === null &&
      phase !== "waiting" &&
      missionEnd() - Date.now() <= 5 * 60 * 1000
  );

  return phase;
}

/* ---------- INVENTORY ---------- */

function updateInventory() {
  const recovered = fragments.filter(
    (fragment) => state.stage >= fragment.unlockedAt
  );

  $("status").hidden = state.stage === 0;
  $("journal").hidden = recovered.length === 0;

  $("progress").style.width = `${(state.stage / 8) * 100}%`;

  $("progressText").textContent =
    `${recovered.length} / 5 fragments recovered`;

  $("fragments").innerHTML = fragments
    .map((fragment) => {
      const found = state.stage >= fragment.unlockedAt;

      return `
        <div class="fragment">
          ${found ? fragment.digit : "?"}
          <small>${found ? fragment.location : "Undiscovered"}</small>
        </div>
      `;
    })
    .join("");

  $("records").innerHTML = `
    <p>Fragments are listed in the order of your journey.</p>
    ${recovered
      .map(
        (fragment) => `
          <p>
            <strong>${fragment.location}</strong>:
            ${fragment.digit}
          </p>
        `
      )
      .join("")}
  `;
}

function recoveredNotice() {
  const previousFragment = {
    2: fragments[0],
    3: fragments[1],
    4: fragments[2],
    5: fragments[3]
  }[state.stage];

  if (!previousFragment) return "";

  return `
    <div class="mission-notice" role="status">
      <small>PREVIOUS EVIDENCE VERIFIED</small>
      Vault fragment recovered:
      <strong>${previousFragment.digit}</strong>
      · Origin: <strong>${previousFragment.location}</strong>
    </div>
  `;
}

/* ---------- VAULT GRAPHIC ---------- */

function vaultMarkup() {
  return `
    <svg
      id="vaultGraphic"
      class="vault"
      viewBox="0 0 320 240"
      role="img"
      aria-label="The Order’s sealed vault"
    >
      <rect
        x="35" y="5" width="250" height="230" rx="12"
        fill="#303d37" stroke="#a1a99b" stroke-width="3"
      />
      <circle cx="160" cy="120" r="96" fill="#080e0b"/>
      <rect x="120" y="90" width="80" height="60" fill="#d7bd83"/>
      <path
        d="M120 90l40 35 40-35"
        fill="none" stroke="#705a38"
      />
      <g class="door">
        <circle
          cx="160" cy="120" r="94"
          fill="#46544e" stroke="#b5bdb1" stroke-width="5"
        />
        <circle
          cx="160" cy="120" r="70"
          fill="none" stroke="#89968c" stroke-width="2"
        />
        <circle
          cx="160" cy="120" r="34"
          fill="#202b25" stroke="#a1a99b" stroke-width="5"
        />
        <path
          d="M160 87v66M131 137l58-34M131 103l58 34"
          stroke="#a1a99b" stroke-width="7"
        />
      </g>
    </svg>
    <div id="keypad" class="keypad"></div>
  `;
}

/* ---------- RENDER THE CURRENT CHAPTER ---------- */

function render() {
  vaultBusy = false;
  previousPhase = updateTimer();
  updateInventory();

  if (state.stage === 8) {
    renderCompletion();
    return;
  }

  const chapter = chapters[state.stage];
  const waiting = previousPhase === "waiting";

  let html = `
    ${recoveredNotice()}
    <div class="eyebrow">
      ${chapter.label} · SECURE TRANSMISSION
    </div>
    <h1>${chapter.title}</h1>
    <p class="location">⌖ ${chapter.location}</p>
    ${chapter.story}
  `;

  if (waiting) {
    html += `
      <div class="mission-notice">
        <strong>Awaiting activation</strong>
        <p>
          Keep your letter safe. Your first challenge
          unlocks at 4:00 PM Central on Christmas Eve.
        </p>
      </div>
    `;

    $("chapter").innerHTML = html;
    return;
  }

  if (chapter.type === "dispatch") {
    html += `
      <p>Set the physical box’s five-digit lock to:</p>
      <div class="lock-code">${CONFIG.physicalBoxCode}</div>
      <p>
        Open the box together. Read its letter before
        leaving the oak.
      </p>
      <button id="boxOpened" class="full-width">
        We opened the box and found the letter
      </button>
    `;

    $("chapter").innerHTML = html;
    $("boxOpened").onclick = advance;
    return;
  }

  if (chapter.type === "keeper") {
    html += `
      <button id="packageRecovered" class="full-width">
        Package recovered
      </button>
    `;

    $("chapter").innerHTML = html;

    $("packageRecovered").onclick = () => {
      if (confirm("Has the Keeper handed you your Christmas delivery?")) {
        advance();
      }
    };

    return;
  }

  const numeric = /^\d+$/.test(chapter.answer);
  const hintLevel = state.hintLevels[state.stage] || 0;

  html += `<p><strong>${chapter.task}</strong></p>`;

  if (chapter.type === "vault") {
    html += vaultMarkup();
  }

  html += `
    <form id="answerForm">
      <label for="answer">
        ${chapter.type === "vault" ? "Vault combination" : "Your answer"}
      </label>

      <input
        id="answer"
        type="text"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        ${numeric ? 'inputmode="numeric"' : ""}
        ${chapter.type === "vault" ? 'maxlength="5"' : ""}
        required
      />

      <button id="submit" type="submit">
        ${chapter.type === "vault"
          ? "Authenticate combination"
          : "Submit intelligence"}
      </button>
    </form>

    <div id="feedback" class="feedback" role="status"></div>

    <button
      id="hint"
      class="secondary"
      ${hintLevel >= chapter.hints.length ? "disabled" : ""}
    >
      Request a hint
    </button>

    <p id="hintText" class="hint" role="status">
      ${hintLevel > 0 ? chapter.hints[hintLevel - 1] : ""}
    </p>
  `;

  $("chapter").innerHTML = html;

  $("answerForm").onsubmit = (event) => {
    event.preventDefault();
    checkAnswer($("answer").value);
  };

  $("hint").onclick = () => {
    const level = state.hintLevels[state.stage] || 0;

    if (level >= chapter.hints.length) return;

    $("hintText").textContent = chapter.hints[level];

    state.hintLevels[state.stage] = level + 1;
    state.hints += 1;
    saveState();

    if (level + 1 >= chapter.hints.length) {
      $("hint").disabled = true;
    }
  };

  if (chapter.type === "vault") {
    createKeypad();
  }
}

function createKeypad() {
  const keys = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "CLR", "0", "⌫"
  ];

  keys.forEach((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = key;

    if (key === "⌫") {
      button.setAttribute("aria-label", "Delete last digit");
    }

    button.onclick = () => {
      if (vaultBusy) return;

      const input = $("answer");

      if (key === "CLR") {
        input.value = "";
      } else if (key === "⌫") {
        input.value = input.value.slice(0, -1);
      } else {
        input.value = (input.value + key).slice(0, 5);
      }
    };

    $("keypad").appendChild(button);
  });
}

/* ---------- ANSWERS AND PROGRESSION ---------- */

function normalizeAnswer(value) {
  return value
    .trim()
    .toUpperCase()
    .replace(/[\s:]/g, "");
}

function checkAnswer(value) {
  if (missionPhase() === "waiting" || vaultBusy) return;

  const chapter = chapters[state.stage];

  if (!chapter || !chapter.answer) return;

  if (normalizeAnswer(value) !== chapter.answer) {
    $("feedback").textContent =
      "Not verified yet. Compare your answer with the evidence and try again.";
    return;
  }

  if (chapter.type === "vault") {
    vaultBusy = true;

    $("feedback").textContent = "Access granted. Opening the vault…";
    $("submit").disabled = true;
    $("answer").disabled = true;

    $("keypad")
      .querySelectorAll("button")
      .forEach((button) => {
        button.disabled = true;
      });

    $("vaultGraphic").classList.add("unlocked");

    const stageAtUnlock = state.stage;

    window.setTimeout(() => {
      if (state.stage === stageAtUnlock && vaultBusy) {
        advance();
      }
    }, 1100);

    return;
  }

  advance();
}

function advance() {
  if (missionPhase() === "waiting" || state.stage >= 8) return;

  state.stage += 1;

  if (state.stage === 8) {
    state.finishedAt = Date.now();
  }

  saveState();
  render();

  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"
  });
}

/* ---------- COMPLETION ---------- */

function renderCompletion() {
  const elapsed = Math.max(
    0,
    (state.finishedAt ?? Date.now()) - missionStart()
  );

  const finishedInTime =
    state.finishedAt !== null &&
    state.finishedAt <= missionEnd();

  $("chapter").innerHTML = `
    <div class="eyebrow">MISSION COMPLETE</div>
    <h1>Welcome to the Order</h1>

    <p>
      Liam and Emma, you followed the evidence, helped
      each other, and recovered the Order’s Christmas delivery.
    </p>

    <p>
      Your names now belong among the Keepers of the Oak.
    </p>

    <div class="secret">Merry Christmas, Agents!</div>

    <p>
      <strong>Mission time:</strong> ${formatTime(elapsed)}
      <br>
      <strong>Hints requested:</strong> ${state.hints}
      <br>
      <strong>Status:</strong>
      ${finishedInTime
        ? "Delivery recovered before the deadline."
        : "Delivery recovered during the emergency extension."}
    </p>

    ${state.practiceStart !== null
      ? "<p>Practice complete. Use Keeper controls to reset to the live mission.</p>"
      : ""}
  `;
}

/* ---------- START ---------- */

preparePage();
render();

window.setInterval(() => {
  const phase = updateTimer();

  // Automatically unlock the first challenge at 4 PM,
  // including when returning to a background browser tab.
  if (phase !== previousPhase) {
    previousPhase = phase;
    render();
  }
}, 1000);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    const phase = updateTimer();

    if (phase !== previousPhase) {
      render();
    }
  }
});