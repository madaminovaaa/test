document.getElementById("checkBtn").addEventListener("click", function() {
  const userNum = parseInt(document.getElementById("userNumber").value);
  const robotNum = Math.floor(Math.random() * 10) + 1;

  const resultBox = document.getElementById("resultBox");
  const natija = document.getElementById("natija");
  const sizSon = document.getElementById("sizSon");
  const robotSon = document.getElementById("robotSon");

  if (isNaN(userNum) || userNum < 1 || userNum > 10) {
      resultBox.className = "lose";
      resultBox.style.display = "block";
      natija.textContent = "Iltimos, 1 dan 10 gacha son kiriting!";
      sizSon.textContent = "";
      robotSon.textContent = "";
      return;
  }

  resultBox.classList.remove("hidden");

  if (userNum === robotNum) {
      resultBox.className = "win";
      natija.textContent = "Natija: Yutdingiz";
  } else {
      resultBox.className = "lose";
      natija.textContent = "Natija: Yutqazdingiz";
  }

  sizSon.textContent = "Siz o‘ylagan son: " + userNum;
  robotSon.textContent = "Robot o‘ylagan son: " + robotNum;
});