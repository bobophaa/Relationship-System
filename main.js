let editIndex = -1;
let loveData = [];

function validateForm() {
  let isValid = true;

  document.getElementById("error-p1").textContent = "";
  document.getElementById("error-p2").textContent = "";
  document.getElementById("error-loveMessage").textContent = "";
  document.getElementById("error-anniversary").textContent = "";
  document.getElementById("error-status").textContent = "";

  if (!document.getElementById("p1").value.trim()) {
    document.getElementById("error-p1").textContent = "Partner 1 is required";
    isValid = false;
  }
  if (!document.getElementById("p2").value.trim()) {
    document.getElementById("error-p2").textContent = "Partner 2 is required";
    isValid = false;
  }
  if (!document.getElementById("loveMessage").value.trim()) {
    document.getElementById("error-loveMessage").textContent =
      "Love message is required";
    isValid = false;
  }
  if (!document.getElementById("anniversary").value) {
    document.getElementById("error-anniversary").textContent =
      "Anniversary date is required";
    isValid = false;
  }
  if (!document.getElementById("status").value) {
    document.getElementById("error-status").textContent = "Status is required";
    isValid = false;
  }

  return isValid;
}

function saveData() {
  if (!validateForm()) return;

  let p1Val = document.getElementById("p1").value;
  let p2Val = document.getElementById("p2").value;
  let loveMsg = document.getElementById("loveMessage").value;
  let anniv = document.getElementById("anniversary").value;
  let stat = document.getElementById("status").value;

  let data = { p1Val, p2Val, loveMsg, anniv, stat };

  if (editIndex === -1) {
    loveData.push(data);
  } else {
    loveData[editIndex] = data;
    editIndex = -1;
  }

  renderTable();
  clearForm();
}

function renderTable() {
  let tb = document.querySelector("#loveTable tbody");
  tb.innerHTML = "";

  loveData.forEach((d, i) => {
    tb.innerHTML += `
                <tr>
                    <td>${d.p1Val}</td>
                    <td>${d.p2Val}</td>
                    <td>${d.loveMsg}</td>
                    <td>${d.anniv}</td>
                    <td>${d.stat}</td>
                    <td>
                        <button class="btn-edit" onclick="editData(${i})">Edit</button>
                        <button class="btn-delete" onclick="deleteData(${i})">Delete</button>
                    </td>
                </tr>
            `;
  });
}

function editData(i) {
  let d = loveData[i];

  document.getElementById("p1").value = d.p1Val;
  document.getElementById("p2").value = d.p2Val;
  document.getElementById("loveMessage").value = d.loveMsg;
  document.getElementById("anniversary").value = d.anniv;
  document.getElementById("status").value = d.stat;

  editIndex = i;
}

function deleteData(i) {
  loveData.splice(i, 1);
  renderTable();
}

function clearForm() {
  document.getElementById("p1").value = "";
  document.getElementById("p2").value = "";
  document.getElementById("loveMessage").value = "";
  document.getElementById("anniversary").value = "";
  document.getElementById("status").value = "";
  editIndex = -1;

  document.getElementById("error-p1").textContent = "";
  document.getElementById("error-p2").textContent = "";
  document.getElementById("error-loveMessage").textContent = "";
  document.getElementById("error-anniversary").textContent = "";
  document.getElementById("error-status").textContent = "";
}
