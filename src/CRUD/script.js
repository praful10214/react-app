
    let editId = null; // To track which item is being edited

    // Get data from local storage
    function getData() {
      return JSON.parse(localStorage.getItem("users")) || [];
    }

    // Save data to local storage
    function setData(data) {
      localStorage.setItem("users", 
        JSON.stringify(data));
    }

    // Display data in the table
    function showData() {
      const data = getData();
      const table = document.getElementById("dataTable");
      table.innerHTML = "";

      data.forEach((item, index) => {
        table.innerHTML += `
          <tr>
            <td>${index + 1}</td>
            <td>${item}</td>
            <td>
              <button onclick="editData(${index})">Edit</button>
              <button onclick="deleteData(${index})">Delete</button>
            </td>
          </tr>`;
      });
    }

    // Add or update data
    function saveData() {
      const name = document.getElementById("name").value.trim();
      const msg = document.getElementById("msg");

      if (name === "") {
        msg.style.color = "red";
        msg.innerText = "Please enter a name!";
        return;
      }

      let data = getData();

      if (editId === null) {
        data.push(name); // Add new data
        msg.innerText = "Name added successfully!";
      } else {
        data[editId] = name; // Update existing data
        msg.innerText = "Name updated successfully!";
        editId = null;
      }

      setData(data);
      document.getElementById("name").value = "";
      showData();
    }

    // Edit data
    function editData(id) {
      const data = getData();
      document.getElementById("name").value = data[id];
      editId = id;
    }

    // Delete data
    function deleteData(id) {
      let data = getData();
      data.splice(id, 1);
      setData(data);
      showData();
      document.getElementById("msg").innerText = "Name deleted!";
    }

    // Clear input
    function clearForm() {
      document.getElementById("name").value = "";
      editId = null;
      document.getElementById("msg").innerText = "";
    }

    // Show data on page load
    showData();
  