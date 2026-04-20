const checkbox = document.getElementById("todoCheck");
const status = document.getElementById("status");
const statusControl = document.getElementById("statusControl");

const title = document.getElementById("title");
const descWrapper = document.getElementById("descWrapper");

const expandBtn = document.getElementById("expandBtn");

const editBtn = document.getElementById("editBtn");
const editForm = document.getElementById("editForm");

const editTitle = document.getElementById("editTitle");
const editDesc = document.getElementById("editDesc");
const editPriority = document.getElementById("editPriority");
const editDueDate = document.getElementById("editDueDate");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const timeRemaining = document.getElementById("timeRemaining");
const dueDateEl = document.getElementById("dueDate");
const overdueBadge = document.getElementById("overdueBadge");

let dueDate = new Date("2026-03-01T18:00:00Z");
let currentStatus = "Pending";

/* ---------------- STATUS SYNC ---------------- */
function updateStatus(newStatus) {
  currentStatus = newStatus;
  status.textContent = newStatus;
  statusControl.value = newStatus;
  checkbox.checked = newStatus === "Done";
}

/* ---------------- CHECKBOX ---------------- */
checkbox.addEventListener("change", () => {
  updateStatus(checkbox.checked ? "Done" : "Pending");
});

/* ---------------- STATUS CONTROL ---------------- */
statusControl.addEventListener("change", (e) => {
  updateStatus(e.target.value);
});

/* ---------------- EXPAND / COLLAPSE ---------------- */
let expanded = false;

expandBtn.addEventListener("click", () => {
  expanded = !expanded;

  if (expanded) {
    descWrapper.classList.remove("collapsed");
    expandBtn.textContent = "Show Less";
  } else {
    descWrapper.classList.add("collapsed");
    expandBtn.textContent = "Show More";
  }
});

/* ---------------- TIME LOGIC ---------------- */
function updateTime() {
  if (currentStatus === "Done") {
    timeRemaining.textContent = "Completed";
    overdueBadge.textContent = "";
    return;
  }

  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    const hours = Math.floor(Math.abs(diff) / 3600000);
    timeRemaining.textContent = `Overdue by ${hours} hours`;
    overdueBadge.textContent = "OVERDUE";
  } else {
    const hours = Math.floor(diff / 3600000);
    timeRemaining.textContent = `Due in ${hours} hours`;
    overdueBadge.textContent = "";
  }

  dueDateEl.textContent = "Due " + dueDate.toLocaleString();
}

setInterval(updateTime, 30000);
updateTime();

/* ---------------- EDIT MODE ---------------- */
editBtn.addEventListener("click", () => {
  editForm.classList.remove("hidden");

  editTitle.value = title.textContent;
  editDesc.value = descWrapper.textContent;
});

saveBtn.addEventListener("click", () => {
  title.textContent = editTitle.value;
  descWrapper.textContent = editDesc.value;

  if (editDueDate.value) {
    dueDate = new Date(editDueDate.value);
  }

  editForm.classList.add("hidden");
  updateTime();
});

cancelBtn.addEventListener("click", () => {
  editForm.classList.add("hidden");
});