
    function generateCard() {
      const name = document.getElementById("name").value;
      const id = document.getElementById("id").value;
      const department = document.getElementById("department").value;
      const photo = document.getElementById("photo").files[0];

      if (!name || !id || !department) {
        alert("Please fill all fields!");
        return;
      }

      document.getElementById("cardName").textContent = name;
      document.getElementById("cardId").textContent = id;
      document.getElementById("cardDepartment").textContent = department;

      if (photo) {
        const reader = new FileReader();
        reader.onload = function(e) {
          document.getElementById("cardPhoto").src = e.target.result;
        }
        reader.readAsDataURL(photo);
      }

      document.getElementById("idCard").style.display = "block";
    }
  