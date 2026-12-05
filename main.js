import "./style.css";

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

let activities = await getData();

const selectionArr = Array.from(
  document.querySelectorAll('[name="timeframe"]'),
);
const activitiesInfoArr = Array.from(
  document.querySelectorAll(".activity-info"),
);

if (Array.isArray(activities)) {
  selectionArr.forEach((input) => {
    input.addEventListener("change", () => {
      const selectedActivities = activities.map(
        (e) => e.timeframes[input.value],
      );
      activitiesInfoArr.forEach((activityInfo, index) => {
        activityInfo.querySelector(".current-hours").textContent =
          selectedActivities[index].current +
          (selectedActivities[index].current === 1 ? "hr" : "hrs");
        activityInfo
          .querySelector(".current-hours")
          .setAttribute("datetime", `PT${selectedActivities[index].current}H`);
        activityInfo.querySelector(".previous-info time").textContent =
          selectedActivities[index].previous +
          (selectedActivities[index].previous === 1 ? "hr" : "hrs");
        activityInfo
          .querySelector(".previous-info time")
          .setAttribute("datetime", `PT${selectedActivities[index].previous}H`);
        activityInfo.querySelector(".previous-info span").textContent =
          input.value === "daily"
            ? "Yesterday"
            : input.value === "monthly"
              ? "Last Month"
              : "Last Week";
      });
    });
  });
}
