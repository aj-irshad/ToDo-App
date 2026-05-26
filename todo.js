const time = document.getElementById("time");
const toDoInput = document.getElementById("toDoInput");
const listAddButton = document.getElementById("listAddButton");
const listContainer = document.getElementById("listContainer");

/* SET TIME */
function setTime() {
  let date = new Date();
  const hour = date.getHours().toString().padStart(2, "0");
  const minute = date.getMinutes().toString().padStart(2, "0");
  time.textContent = `${hour}:${minute}`;
}

setTime();

/* UPDATE TIME */
setInterval(setTime, 10000);

/* ADD ITEMS HANDLER */
function handleAddItems() {
  getItem();
  showList();
}

/* CLICK EVENT - ADD BUTTON */
listAddButton.addEventListener("click", handleAddItems);

/* KEYDOWN EVENT - ENTER KEY */
toDoInput.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    handleAddItems();
  }
});

/* GET INPUT ITEM */
function getItem() {
  const newItem = toDoInput.value;

  if (newItem.trim() === "") {
    return;
  }

  localSave(newItem);

  toDoInput.value = "";
}

/* SAVE ITEM TO LOCAL STORAGE */
function localSave(data) {
  const newToDo = JSON.parse(localStorage.getItem("toDoItems")) || [];
  newToDo.unshift(data);
  localStorage.setItem("toDoItems", JSON.stringify(newToDo));
}

/* DELETE ITEM FROM LIST */
function deleteItem(index) {
  const toDoItems = JSON.parse(localStorage.getItem("toDoItems")) || [];
  toDoItems.splice(index, 1);

  localStorage.setItem("toDoItems", JSON.stringify(toDoItems));

  showList();
}

/* RENDER TODO LIST */
function showList() {
  const toDoItems = JSON.parse(localStorage.getItem("toDoItems")) || [];
  listContainer.innerHTML = "";

  if (toDoItems.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No tasks! List is empty";
    emptyMsg.classList.add("emptyWarning");
    listContainer.appendChild(emptyMsg);
    return;
  }

  if (toDoItems) {
    toDoItems.forEach((item, index) => {
      const newList = document.createElement("li");
      const deleteButton = document.createElement("img");

      newList.textContent = item;
      deleteButton.src = "./img/dustbin.png";
      deleteButton.classList.add("deleteButton");

      deleteButton.addEventListener("click", () => {
        deleteItem(index);
      });

      newList.appendChild(deleteButton);
      listContainer.appendChild(newList);
    });
  }
}
showList();
