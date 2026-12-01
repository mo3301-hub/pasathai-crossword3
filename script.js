// ขนาดตาราง 15x15 และรายการคำศัพท์ 15 ข้อ พร้อมพิกัดจุดตัดที่ตรงกันทุกช่อง
const GRID_ROWS = 15;
const GRID_COLS = 15;

const WORDS_DATA = [
  // แนวนอน (Across)
  {
    id: 1,
    number: 1,
    direction: "across",
    row: 1,
    col: 2,
    cells: ["อ", "ชา", "ต", "ศั", "ต", "รู"],
    answer: "อชาตศัตรู",
    clue: "1. กษัตริย์ผู้ครองแคว้นมคธ ผู้ปรารถนาจะขยายอำนาจยึดครองแคว้นวัชชี"
  },
  {
    id: 2,
    number: 4,
    direction: "across",
    row: 3,
    col: 4,
    cells: ["วั", "ส", "ส", "กา", "ร"],
    answer: "วัสสการ",
    clue: "4. พราหมณ์ปุโรหิตเจ้าปัญญาผู้รับอาสาทำอุบายยุแหย่ให้ชาววัชชีแตกความสามัคคี"
  },
  {
    id: 3,
    number: 6,
    direction: "across",
    row: 5,
    col: 1,
    cells: ["ชิ", "ต", "บุ", "ร", "ทั", "ต"],
    answer: "ชิตบุรทัต",
    clue: "6. กวีผู้ประพันธ์วรรณคดีเรื่องสามัคคีเภทคำฉันท์"
  },
  {
    id: 4,
    number: 8,
    direction: "across",
    row: 7,
    col: 3,
    cells: ["สา", "มั", "ค", "คี"],
    answer: "สามัคคี",
    clue: "8. คุณธรรมสำคัญที่เป็นพลังอันแข็งแกร่งซึ่งพราหมณ์พยายามทำลายให้แตกแยก"
  },
  {
    id: 5,
    number: 10,
    direction: "across",
    row: 9,
    col: 2,
    cells: ["ลิ", "จ", "ฉ", "วี"],
    answer: "ลิจฉวี",
    clue: "10. เหล่ากษัตริย์ผู้ปกครองแคว้นวัชชีร่วมกันด้วยความปรองดอง"
  },
  {
    id: 6,
    number: 12,
    direction: "across",
    row: 11,
    col: 5,
    cells: ["ธ", "ร", "ร", "ม", "บ", "ท"],
    answer: "ธรรมบท",
    clue: "12. คัมภีร์ทางพระพุทธศาสนาที่เป็นที่มาของเนื้อเรื่องสามัคคีเภทคำฉันท์"
  },
  {
    id: 7,
    number: 14,
    direction: "across",
    row: 13,
    col: 1,
    cells: ["อ", "ป", "ริ", "หา", "นิ", "ย", "ธ", "ร", "ร", "ม"],
    answer: "อปริหานิยธรรม",
    clue: "14. หลักธรรมอันไม่เป็นที่ตั้งแห่งความเสื่อม 7 ประการ ที่ชาววัชชียึดถือปฏิบัติ"
  },
  {
    id: 8,
    number: 15,
    direction: "across",
    row: 14,
    col: 7,
    cells: ["ม", "ค", "ธ"],
    answer: "มคธ",
    clue: "15. แคว้นใหญ่ของพระเจ้าอชาตศัตรู มีเมืองหลวงชื่อราชคฤห์"
  },

  // แนวตั้ง (Down) - ตัดกับแนวนอนแบบตรงตัวอักษรทุกจุด
  {
    id: 9,
    number: 2,
    direction: "down",
    row: 1,
    col: 4,
    cells: ["ต", "ระ", "กู", "ล"],
    answer: "ตระกูล",
    clue: "2. วงศ์วานหรือเผ่าพันธุ์ที่เหล่ากษัตริย์ลิจฉวียึดถือเป็นอันหนึ่งอันเดียวกัน"
  },
  {
    id: 10,
    number: 3,
    direction: "down",
    row: 1,
    col: 7,
    cells: ["รู", "ป", "โฉ", "ม"],
    answer: "รูปโฉม",
    clue: "3. รูปร่างหน้าตาของพราหมณ์ที่ยอมถูกเฆี่ยนตีจนเสียโฉมเพื่อความสมจริงในอุบาย"
  },
  {
    id: 11,
    number: 5,
    direction: "down",
    row: 3,
    col: 4,
    cells: ["วั", "ช", "ชี"],
    answer: "วัชชี",
    clue: "5. แคว้นที่ปกครองด้วยระบอบสามัคคีธรรม มีเมืองหลวงชื่อเวสาลี"
  },
  {
    id: 12,
    number: 7,
    direction: "down",
    row: 5,
    col: 2,
    cells: ["ต", "รั", "ส", "รู้"],
    answer: "ตรัสรู้",
    clue: "7. การบรรลุธรรมอันประเสริฐของพระพุทธเจ้าซึ่งกล่าวถึงในบทประณามพจน์"
  },
  {
    id: 13,
    number: 9,
    direction: "down",
    row: 7,
    col: 6,
    cells: ["คี", "ต", "ศิ", "ล", "ป์"],
    answer: "คีตศิลป์",
    clue: "9. ศิลปะแห่งการขับร้องและดนตรีที่กวีเปรียบเทียบกับความไพเราะของคำฉันท์"
  },
  {
    id: 14,
    number: 11,
    direction: "down",
    row: 9,
    col: 5,
    cells: ["วี", "ร", "ก", "ร", "ร", "ม"],
    answer: "วีรกรรม",
    clue: "11. การกระทำที่กล้าหาญและเสียสละเพื่อปกป้องบ้านเมือง"
  },
  {
    id: 15,
    number: 13,
    direction: "down",
    row: 11,
    col: 8,
    cells: ["ม", "ฉั", "น", "ท"],
    answer: "มฉันท์",
    clue: "13. คำประพันธ์ประเภทฉันท์ที่ปรากฏในวรรณคดีเรื่องสามัคคีเภทคำฉันท์"
  }
];

let currentPlayer = null;
let selectedAvatar = "🦉";
let currentDirection = "across";
let activeWordId = 1;
let activeCell = { row: 1, col: 2 };
let timerSeconds = 0;
let timerInterval = null;
let hintPenalty = 0;
let solvedWordIds = new Set();
let isGameFinished = false;

const STORAGE_KEY = "samakkhiphet_leaderboard_v3";
const cellElements = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));
const cellDataMap = Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));

document.addEventListener("DOMContentLoaded", () => {
  initAvatarSelector();
  initPlayerForm();
  renderLeaderboard();
  buildBoardStructure();
  renderBoardUI();
  renderClueLists();
  bindGameControls();
});

function initAvatarSelector() {
  const buttons = document.querySelectorAll(".avatar-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedAvatar = btn.dataset.avatar;
    });
  });
}

function initPlayerForm() {
  const form = document.getElementById("player-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("player-name").value.trim();
    const classroom = document.getElementById("player-class").value.trim();
    const number = document.getElementById("player-number").value.trim();

    if (!name || !classroom || !number) return;

    currentPlayer = { name, classroom, number, avatar: selectedAvatar };
    document.getElementById("display-avatar").textContent = currentPlayer.avatar;
    document.getElementById("display-name").textContent = currentPlayer.name;
    document.getElementById("display-info").textContent = `ชั้น ${currentPlayer.classroom} เลขที่ ${currentPlayer.number}`;

    switchPage("game-page");
    resetGameSession();
    startTimer();
  });

  document.getElementById("clear-history-btn").addEventListener("click", () => {
    if (confirm("ต้องการล้างข้อมูลสถิติคะแนนทั้งหมดใช่หรือไม่?")) {
      localStorage.removeItem(STORAGE_KEY);
      renderLeaderboard();
    }
  });
}

function switchPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildBoardStructure() {
  WORDS_DATA.forEach((word) => {
    word.cells.forEach((charCluster, index) => {
      const r = word.direction === "across" ? word.row : word.row + index;
      const c = word.direction === "across" ? word.col + index : word.col;

      if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return;

      if (!cellDataMap[r][c]) {
        cellDataMap[r][c] = {
          row: r,
          col: c,
          expected: charCluster,
          number: index === 0 ? word.number : null,
          words: []
        };
      } else if (index === 0 && !cellDataMap[r][c].number) {
        cellDataMap[r][c].number = word.number;
      }

      if (!cellDataMap[r][c].words.includes(word.id)) {
        cellDataMap[r][c].words.push(word.id);
      }
    });
  });
}

function renderBoardUI() {
  const gridEl = document.getElementById("crossword-grid");
  gridEl.style.gridTemplateColumns = `repeat(${GRID_COLS}, var(--cell-size))`;
  gridEl.innerHTML = "";

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const cellDiv = document.createElement("div");
      const info = cellDataMap[r][c];

      if (!info) {
        cellDiv.className = "cell block";
        gridEl.appendChild(cellDiv);
        continue;
      }

      cellDiv.className = "cell active-cell";
      if (info.number) {
        const numSpan = document.createElement("span");
        numSpan.className = "cell-num";
        numSpan.textContent = info.number;
        cellDiv.appendChild(numSpan);
      }

      const input = document.createElement("input");
      input.type = "text";
      input.className = "cell-input";
      input.maxLength = 4;
      input.dataset.row = r;
      input.dataset.col = c;
      input.setAttribute("aria-label", `แถว ${r + 1} คอลัมน์ ${c + 1}`);

      input.addEventListener("focus", () => handleCellFocus(r, c));
      input.addEventListener("click", () => handleCellClick(r, c));
      input.addEventListener("input", (e) => handleCellInput(e, r, c));
      input.addEventListener("keydown", (e) => handleCellKeydown(e, r, c));

      cellDiv.appendChild(input);
      gridEl.appendChild(cellDiv);
      cellElements[r][c] = { wrapper: cellDiv, input };
    }
  }
}

function renderClueLists() {
  const acrossList = document.getElementById("across-clues");
  const downList = document.getElementById("down-clues");
  acrossList.innerHTML = "";
  downList.innerHTML = "";

  WORDS_DATA.forEach((word) => {
    const li = document.createElement("li");
    li.className = "clue-item";
    li.id = `clue-item-${word.id}`;
    li.textContent = word.clue;

    li.addEventListener("click", () => {
      activeWordId = word.id;
      currentDirection = word.direction;
      focusCell(word.row, word.col);
      highlightCurrentWord();
    });

    if (word.direction === "across") {
      acrossList.appendChild(li);
    } else {
      downList.appendChild(li);
    }
  });
}

function handleCellFocus(r, c) {
  activeCell = { row: r, col: c };
  const info = cellDataMap[r][c];
  if (!info) return;

  let matched = info.words.find((wId) => {
    const w = WORDS_DATA.find((item) => item.id === wId);
    return w && w.direction === currentDirection;
  });

  if (!matched) {
    matched = info.words[0];
    const w = WORDS_DATA.find((item) => item.id === matched);
    if (w) currentDirection = w.direction;
  }

  activeWordId = matched;
  highlightCurrentWord();
}

function handleCellClick(r, c) {
  if (activeCell.row === r && activeCell.col === c) {
    const info = cellDataMap[r][c];
    if (info && info.words.length > 1) {
      const otherWordId = info.words.find((id) => id !== activeWordId);
      if (otherWordId) {
        activeWordId = otherWordId;
        const w = WORDS_DATA.find((item) => item.id === otherWordId);
        if (w) currentDirection = w.direction;
        highlightCurrentWord();
      }
    }
  }
}

function handleCellInput(e, r, c) {
  const input = e.target;
  const val = input.value.replace(/\s+/g, "");
  input.value = val;

  const cellObj = cellElements[r][c];
  cellObj.wrapper.classList.remove("wrong", "correct");

  if (!val) return;

  const clusters = splitThaiClusters(val);
  if (clusters.length > 1) {
    input.value = clusters[0];
    const nextPos = getNextCellInWord(r, c);
    if (nextPos) {
      const nextInput = cellElements[nextPos.row][nextPos.col].input;
      nextInput.value = clusters[1];
      nextInput.focus();
    }
  } else {
    const expected = cellDataMap[r][c].expected;
    if (val === expected) {
      const nextPos = getNextCellInWord(r, c);
      if (nextPos) {
        cellElements[nextPos.row][nextPos.col].input.focus();
      }
    }
  }

  evaluateProgress(false);
}

function splitThaiClusters(str) {
  const combiningMarks = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;
  const result = [];
  for (const ch of str) {
    if (combiningMarks.test(ch) && result.length > 0) {
      result[result.length - 1] += ch;
    } else {
      result.push(ch);
    }
  }
  return result;
}

function handleCellKeydown(e, r, c) {
  if (e.key === "ArrowRight") {
    e.preventDefault();
    moveFocus(r, c, 0, 1);
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    moveFocus(r, c, 0, -1);
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    moveFocus(r, c, 1, 0);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    moveFocus(r, c, -1, 0);
  } else if (e.key === "Backspace" && e.target.value === "") {
    e.preventDefault();
    const prevPos = getPrevCellInWord(r, c);
    if (prevPos) {
      cellElements[prevPos.row][prevPos.col].input.focus();
    }
  }
}

function moveFocus(r, c, dr, dc) {
  let nr = r + dr;
  let nc = c + dc;
  while (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS) {
    if (cellElements[nr][nc]) {
      cellElements[nr][nc].input.focus();
      return;
    }
    nr += dr;
    nc += dc;
  }
}

function getNextCellInWord(r, c) {
  const word = WORDS_DATA.find((w) => w.id === activeWordId);
  if (!word) return null;
  for (let i = 0; i < word.cells.length - 1; i++) {
    const cr = word.direction === "across" ? word.row : word.row + i;
    const cc = word.direction === "across" ? word.col + i : word.col;
    if (cr === r && cc === c) {
      return {
        row: word.direction === "across" ? word.row : word.row + i + 1,
        col: word.direction === "across" ? word.col + i + 1 : word.col
      };
    }
  }
  return null;
}

function getPrevCellInWord(r, c) {
  const word = WORDS_DATA.find((w) => w.id === activeWordId);
  if (!word) return null;
  for (let i = 1; i < word.cells.length; i++) {
    const cr = word.direction === "across" ? word.row : word.row + i;
    const cc = word.direction === "across" ? word.col + i : word.col;
    if (cr === r && cc === c) {
      return {
        row: word.direction === "across" ? word.row : word.row + i - 1,
        col: word.direction === "across" ? word.col + i - 1 : word.col
      };
    }
  }
  return null;
}

function focusCell(r, c) {
  if (cellElements[r] && cellElements[r][c]) {
    cellElements[r][c].input.focus();
  }
}

function highlightCurrentWord() {
  document.querySelectorAll(".cell").forEach((el) => el.classList.remove("word-highlight"));
  document.querySelectorAll(".clue-item").forEach((el) => el.classList.remove("active"));

  const word = WORDS_DATA.find((w) => w.id === activeWordId);
  if (!word) return;

  for (let i = 0; i < word.cells.length; i++) {
    const r = word.direction === "across" ? word.row : word.row + i;
    const c = word.direction === "across" ? word.col + i : word.col;
    if (cellElements[r][c]) {
      cellElements[r][c].wrapper.classList.add("word-highlight");
    }
  }

  const clueEl = document.getElementById(`clue-item-${word.id}`);
  if (clueEl) {
    clueEl.classList.add("active");
    clueEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  document.getElementById("active-dir-badge").textContent =
    word.direction === "across" ? "แนวนอน" : "แนวตั้ง";
  document.getElementById("active-clue-text").textContent = word.clue;
}

function bindGameControls() {
  document.getElementById("back-home-btn").addEventListener("click", () => {
    stopTimer();
    renderLeaderboard();
    switchPage("home-page");
  });

  document.getElementById("toggle-dir-btn").addEventListener("click", () => {
    currentDirection = currentDirection === "across" ? "down" : "across";
    handleCellFocus(activeCell.row, activeCell.col);
  });

  document.getElementById("hint-btn").addEventListener("click", () => {
    const { row, col } = activeCell;
    const info = cellDataMap[row][col];
    if (!info) return;

    const input = cellElements[row][col].input;
    if (input.value !== info.expected) {
      input.value = info.expected;
      hintPenalty += 2;
      cellElements[row][col].wrapper.classList.remove("wrong");
      cellElements[row][col].wrapper.classList.add("correct");
      evaluateProgress(false);
    }
  });

  document.getElementById("check-btn").addEventListener("click", () => {
    evaluateProgress(true);
  });

  document.getElementById("reveal-btn").addEventListener("click", () => {
    if (!confirm("ต้องการแสดงเฉลยคำศัพท์ทั้งหมดใช่หรือไม่? (คะแนนจะถูกคำนวณตามข้อที่ตอบถูกก่อนหน้า)")) {
      return;
    }
    const currentScore = calculateScore();
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (cellDataMap[r][c]) {
          cellElements[r][c].input.value = cellDataMap[r][c].expected;
          cellElements[r][c].wrapper.classList.remove("wrong");
          cellElements[r][c].wrapper.classList.add("correct");
        }
      }
    }
    finishGame(currentScore, "แสดงเฉลยครบทั้ง 15 ข้อแล้ว");
  });

  document.getElementById("reset-board-btn").addEventListener("click", () => {
    if (confirm("ต้องการล้างคำตอบบนกระดานและเริ่มจับเวลาใหม่ใช่หรือไม่?")) {
      resetGameSession();
      startTimer();
    }
  });

  document.getElementById("modal-close-btn").addEventListener("click", () => {
    document.getElementById("result-modal").classList.add("hidden");
  });

  document.getElementById("modal-home-btn").addEventListener("click", () => {
    document.getElementById("result-modal").classList.add("hidden");
    renderLeaderboard();
    switchPage("home-page");
  });
}

function evaluateProgress(showFeedbackColors) {
  solvedWordIds.clear();

  WORDS_DATA.forEach((word) => {
    let isWordCorrect = true;
    for (let i = 0; i < word.cells.length; i++) {
      const r = word.direction === "across" ? word.row : word.row + i;
      const c = word.direction === "across" ? word.col + i : word.col;
      const userVal = cellElements[r][c].input.value.trim();
      const expected = word.cells[i];

      if (userVal !== expected) {
        isWordCorrect = false;
      }

      if (showFeedbackColors && userVal !== "") {
        cellElements[r][c].wrapper.classList.remove("correct", "wrong");
        cellElements[r][c].wrapper.classList.add(userVal === expected ? "correct" : "wrong");
      }
    }

    const clueEl = document.getElementById(`clue-item-${word.id}`);
    if (isWordCorrect) {
      solvedWordIds.add(word.id);
      if (clueEl) clueEl.classList.add("solved");
    } else {
      if (clueEl) clueEl.classList.remove("solved");
    }
  });

  const score = calculateScore();
  document.getElementById("score-display").textContent = `${score} / 150`;
  document.getElementById("solved-display").textContent = `${solvedWordIds.size} / 15 ข้อ`;

  if (solvedWordIds.size === WORDS_DATA.length && !isGameFinished) {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (cellElements[r][c]) {
          cellElements[r][c].wrapper.classList.remove("wrong");
          cellElements[r][c].wrapper.classList.add("correct");
        }
      }
    }
    finishGame(score, "ยอดเยี่ยมมาก! คุณตอบถูกครบทั้ง 15 ข้อ");
  }
}

function calculateScore() {
  const raw = solvedWordIds.size * 10 - hintPenalty;
  return Math.max(0, raw);
}

function finishGame(finalScore, subtitleText) {
  isGameFinished = true;
  stopTimer();

  const timeFormatted = formatTime(timerSeconds);
  saveScoreRecord({
    name: currentPlayer.name,
    classroom: currentPlayer.classroom,
    number: currentPlayer.number,
    avatar: currentPlayer.avatar,
    score: finalScore,
    seconds: timerSeconds,
    timeText: timeFormatted
  });

  document.getElementById("modal-subtitle").textContent = subtitleText;
  document.getElementById("res-player").textContent = `${currentPlayer.avatar} ${currentPlayer.name} (${currentPlayer.classroom})`;
  document.getElementById("res-score").textContent = `${finalScore} / 150 คะแนน`;
  document.getElementById("res-time").textContent = timeFormatted;
  document.getElementById("result-modal").classList.remove("hidden");
}

function resetGameSession() {
  isGameFinished = false;
  hintPenalty = 0;
  solvedWordIds.clear();
  timerSeconds = 0;
  document.getElementById("timer-display").textContent = "00:00";
  document.getElementById("score-display").textContent = "0 / 150";
  document.getElementById("solved-display").textContent = "0 / 15 ข้อ";

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      if (cellElements[r][c]) {
        cellElements[r][c].input.value = "";
        cellElements[r][c].wrapper.classList.remove("correct", "wrong", "word-highlight");
      }
    }
  }

  document.querySelectorAll(".clue-item").forEach((el) => el.classList.remove("solved", "active"));
  activeWordId = 1;
  currentDirection = "across";
  focusCell(1, 2);
  highlightCurrentWord();
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    timerSeconds++;
    document.getElementById("timer-display").textContent = formatTime(timerSeconds);
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function formatTime(totalSec) {
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function saveScoreRecord(record) {
  const list = getLeaderboardData();
  list.push(record);
  list.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.seconds - b.seconds;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
}

function getLeaderboardData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function renderLeaderboard() {
  const tbody = document.getElementById("leaderboard-body");
  const list = getLeaderboardData();

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; padding: 28px; color: #64748b;">
          ยังไม่มีข้อมูลผู้เข้าทดสอบ กรุณาลงทะเบียนด้านซ้ายเพื่อเริ่มเล่นเกม
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list
    .map((item, idx) => {
      const rankClass = idx === 0 ? "rank-1" : idx === 1 ? "rank-2" : idx === 2 ? "rank-3" : "";
      return `
        <tr>
          <td><span class="rank-badge ${rankClass}">${idx + 1}</span></td>
          <td><strong>${item.avatar} ${escapeHtml(item.name)}</strong></td>
          <td>${escapeHtml(item.classroom)} (เลขที่ ${escapeHtml(item.number)})</td>
          <td><strong style="color:#ff6b35;">${item.score} / 150</strong></td>
          <td>${item.timeText}</td>
        </tr>
      `;
    })
    .join("");
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}