import "./style.css";

const previousPeriodLabels = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month",
};

const activities = await getData();

const dashboard = document.querySelector("main");
const errorMessage = document.querySelector("#error-message");
const checkedInput = document.querySelector('[name="timeframe"]:checked');
const dashboardStatus = document.querySelector("#dashboard-status");
const selectionArr = Array.from(
  document.querySelectorAll('[name="timeframe"]'),
);
const activitiesInfoArr = Array.from(
  document.querySelectorAll(".activity-info"),
);

async function getData() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const activities = await response.json();
    return activities;
  } catch (error) {
    console.error(error);
  }
}

function updateTimeElement(element, hours) {
  element.textContent = hours + (hours === 1 ? "hr" : "hrs");
  element.setAttribute("datetime", `PT${hours}H`);
}

function changeActivityInfo(element, selectedActivity, inputValue) {
  const currentHoursEl = element.querySelector(".current-hours");
  const previousHoursEl = element.querySelector(".previous-info time");
  const currentHours = selectedActivity.current;
  const previousHours = selectedActivity.previous;

  updateTimeElement(currentHoursEl, currentHours);
  updateTimeElement(previousHoursEl, previousHours);
  element.querySelector(".previous-info span").textContent =
    previousPeriodLabels[inputValue];
}

function updateDashboard(timeframe) {
  const selectedActivities = activities.map((e) => e.timeframes[timeframe]);
  activitiesInfoArr.forEach((activityInfo, index) => {
    changeActivityInfo(activityInfo, selectedActivities[index], timeframe);
  });
  dashboardStatus.textContent = `Now displaying ${timeframe} activity data.`;
}

if (Array.isArray(activities)) {
  updateDashboard(checkedInput.value);
  selectionArr.forEach((input) => {
    input.addEventListener("change", () => {
      updateDashboard(input.value);
    });
  });
} else {
  dashboard.hidden = true;
  errorMessage.hidden = false;
}
