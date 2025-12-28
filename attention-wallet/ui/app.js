let balance = 50;

const appCost = {
  youtube: 5,
  instagram: 4,
  games: 3,
  learning: 1
};

const appUsage = {
  youtube: 0,
  instagram: 0,
  games: 0,
  learning: 0
};

function useApp(app) {
  if (balance <= 0) {
    alert("No tokens left! Take a break.");
    return;
  }

  balance -= appCost[app];
  appUsage[app]++;

  document.getElementById("balance").innerText = balance;

  const log = document.getElementById("log");
  const li = document.createElement("li");
  li.innerText = `${app} used (-${appCost[app]} tokens)`;
  log.appendChild(li);

  showTopStealer();
}

function showTopStealer() {
  let maxApp = "";
  let maxUsage = 0;

  for (let app in appUsage) {
    if (appUsage[app] > maxUsage) {
      maxUsage = appUsage[app];
      maxApp = app;
    }
  }

  document.getElementById("stealer").innerText =
    maxApp ? `${maxApp} steals most attention` : "No usage yet";
}
