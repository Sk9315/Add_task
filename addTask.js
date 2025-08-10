const btn = document.querySelector(".fancy-btn");
const taskContent = document.querySelector("#taskContent");

const randomBg = () => {
  const color = '1234567890ABCDEF';
  let getColor = '#';
  for (let i = 0; i < 6; ++i) {
    getColor += color[Math.floor(Math.random() * color.length)];
  }
  return getColor;
};

btn.addEventListener("click", ()=> {
  const taskAdded = taskContent.value.trim();

  if (taskAdded === "") {
    alert("Please enter a task!");
    return;
  }

  const divCreate = document.createElement("div");
  divCreate.className = "p-2 mt-2 rounded shadow-sm taskAdded d-flex flex-column";
  divCreate.style.backgroundColor = randomBg();


  const taskText = document.createElement("span");
  taskText.textContent = taskAdded;
  taskText.className = "fw-bold";

  const now = new Date();
  const date = now.toLocaleDateString();      
  const time = now.toLocaleTimeString();

  const timeDate = document.createElement("div");
  timeDate.textContent = `🕒 ${date} ${time}`;
  timeDate.style.color = "#888";

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="bi bi-trash"></i> Delete';
  deleteBtn.className = "delete-btn btn btn-danger";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.onclick = function () {
    divCreate.remove();
  };

  const bottomRow = document.createElement("div");
  bottomRow.className = "d-flex justify-content-between align-items-center mt-2";
  bottomRow.appendChild(timeDate);
  bottomRow.appendChild(deleteBtn);

  divCreate.appendChild(taskText);
  divCreate.appendChild(bottomRow);

  document.body.appendChild(divCreate);

  taskContent.value = "";

}, false);
