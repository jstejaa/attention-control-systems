let screenTime = 5;     // baseline
let target = 3;        // user target

function addUsage() {
  screenTime += 0.5;
  logProgress("Used screen for 30 mins");
  updateUI();
}

function focusSession() {
  screenTime -= 0.5;
  if (screenTime < 0) screenTime = 0;
  logProgress("Completed focus session 🎯");
  updateUI();
}

function updateUI() {
  document.getElementById("today").innerText = screenTime;

  const status = document.getElementById("status");

  if (screenTime <= target) {
    status.innerText = "🎉 Target achieved! Great discipline.";
    status.style.color = "green";
  } else {
    status.innerText = "⚠ Reduce usage to hit your target.";
    status.style.color = "red";
  }
}

function logProgress(message) {
  const ul = document.getElementById("progressLog");
  const li = document.createElement("li");
  li.innerText = message;
  ul.appendChild(li);
}
