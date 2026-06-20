const UPGRADE_THRESHOLD = 0.30;

function avgDailyBurn(dailyUsage) {
  const sum = dailyUsage.reduce((a, b) => a + b, 0);
  return sum / dailyUsage.length;
}

function daysUntilExpiry(billingCycleEnd) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(billingCycleEnd);
  end.setHours(0, 0, 0, 0);
  return Math.max(0, Math.ceil((end - today) / (1000 * 60 * 60 * 24)));
}

function daysUntilEmpty(balance, burnRate) {
  if (burnRate <= 0) return Infinity;
  return Math.floor(balance / burnRate);
}

function percentRemaining(balance, allotment) {
  return balance / allotment;
}

function renderScenario(scenarioKey) {
  const data = SCENARIOS[scenarioKey];
  const burn = avgDailyBurn(data.dailyUsage);
  const daysLeft = daysUntilExpiry(data.billingCycleEnd);
  const daysToEmpty = daysUntilEmpty(data.currentBalance, burn);
  const pct = percentRemaining(data.currentBalance, data.monthlyAllotment);
  const showUpgradeCTA = pct <= UPGRADE_THRESHOLD;

  const userName = document.getElementById("user-name");
  const planBadge = document.getElementById("plan-badge");
  const balanceNum = document.getElementById("balance-num");
  const allotmentNum = document.getElementById("allotment-num");
  const progressBar = document.getElementById("progress-bar");
  const burnRate = document.getElementById("burn-rate");
  const expiryDays = document.getElementById("expiry-days");
  const projection = document.getElementById("projection");
  const projectionBox = document.getElementById("projection-box");
  const ctaBox = document.getElementById("upgrade-cta");
  const usedPct = document.getElementById("used-pct");

  userName.textContent = data.name;
  planBadge.textContent = data.plan;
  balanceNum.textContent = data.currentBalance.toLocaleString();
  allotmentNum.textContent = data.monthlyAllotment.toLocaleString();
  usedPct.textContent = `${Math.round(pct * 100)}% remaining`;

  const barWidth = Math.max(2, Math.round(pct * 100));
  progressBar.style.width = `${barWidth}%`;
  progressBar.className = "progress-fill";
  if (pct <= 0.05) {
    progressBar.classList.add("critical");
  } else if (pct <= UPGRADE_THRESHOLD) {
    progressBar.classList.add("warning");
  } else {
    progressBar.classList.add("healthy");
  }

  burnRate.textContent = `~${Math.round(burn)} credits/day`;
  expiryDays.textContent = `${daysLeft} day${daysLeft !== 1 ? "s" : ""}`;

  if (daysToEmpty < daysLeft) {
    projection.textContent = `At this rate, credits run out in ${daysToEmpty} day${daysToEmpty !== 1 ? "s" : ""} — ${daysLeft - daysToEmpty} day${daysLeft - daysToEmpty !== 1 ? "s" : ""} before your billing cycle ends.`;
    projectionBox.className = "projection-box warn";
  } else {
    projection.textContent = `At this rate, credits last through your full billing cycle.`;
    projectionBox.className = "projection-box ok";
  }

  ctaBox.style.display = showUpgradeCTA ? "flex" : "none";

  renderChart(data.dailyUsage);
}

function renderChart(dailyUsage) {
  const canvas = document.getElementById("burn-chart");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;

  canvas.width = canvas.offsetWidth * dpr;
  canvas.height = canvas.offsetHeight * dpr;
  ctx.scale(dpr, dpr);

  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;
  const padding = { top: 16, right: 16, bottom: 28, left: 40 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;

  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...dailyUsage) * 1.2;
  const barW = chartW / dailyUsage.length;
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const startDayIndex = (new Date().getDay() + 7 - dailyUsage.length) % 7;

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(w - padding.right, y);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.font = "10px Inter, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(Math.round(max - (max / 4) * i), padding.left - 6, y + 4);
  }

  dailyUsage.forEach((val, i) => {
    const barH = (val / max) * chartH;
    const x = padding.left + i * barW + barW * 0.15;
    const y = padding.top + chartH - barH;

    const grad = ctx.createLinearGradient(0, y, 0, y + barH);
    grad.addColorStop(0, "#a855f7");
    grad.addColorStop(1, "rgba(168,85,247,0.3)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW * 0.7, barH, 3);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "10px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(days[(startDayIndex + i) % 7], padding.left + i * barW + barW / 2, h - 6);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const btns = document.querySelectorAll(".scenario-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderScenario(btn.dataset.scenario);
    });
  });

  renderScenario("healthy");

  window.addEventListener("resize", () => {
    const active = document.querySelector(".scenario-btn.active");
    if (active) renderScenario(active.dataset.scenario);
  });
});
