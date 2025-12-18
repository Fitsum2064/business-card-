
    function generateCard() {
      let name = document.getElementById("name").value;
      let title = document.getElementById("title").value;
      let phone = document.getElementById("phone").value;
      let email = document.getElementById("email").value;
      let company = document.getElementById("company").value;


      if(name === "" || phone === "" || email === "") {
        alert("Please fill in at least Name, Phone, and Email.");
        return;
      }

      document.getElementById("cardName").innerText = name;
      document.getElementById("cardTitle").innerText = title;
      document.getElementById("cardPhone").innerText = "Phone: " + phone;
      document.getElementById("cardEmail").innerText = "Email: " + email;
      document.getElementById("cardCompany").innerText = company;

      document.getElementById("cardBox").classList.remove("hidden");
    }
 