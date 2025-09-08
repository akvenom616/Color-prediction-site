function checkCode() {
    const code = document.getElementById("codeInput").value.trim();
    const errorMsg = document.getElementById("errorMsg");
  
    if (code === "ABC1234") {
      // Change path depending on your actual folder structure
      window.location.href = "3rd.html";
    } else {
      errorMsg.textContent = "Invalid access code. Try again.";
    }
  }