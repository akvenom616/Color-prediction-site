let countdownTimer;
let timeLeft = 10;
let walletBalance = 1000;
let currentWager = 0;

function getRandomColor() {
  return Math.random() < 0.5 ? 'red' : 'blue';
}

function handleChoice(choice) {
  const customWagerInput = document.getElementById('customWager');
  const redBtn = document.getElementById('redBtn');
  const blueBtn = document.getElementById('blueBtn');
  const warningText = document.getElementById('wagerWarning');

  let amount = parseInt(customWagerInput.value);

  
  warningText.style.display = 'none';
  warningText.textContent = '';


  if (isNaN(amount) || amount <= 0) {
    warningText.textContent = "  Please enter a valid wager amount.";
    warningText.style.display = 'block';
    return;
  }

  if (amount < 10) {
    warningText.textContent = "  Minimum wager is ₹10.";
    warningText.style.display = 'block';
    return;
  }

  if (amount > walletBalance) {
    warningText.textContent = "  Low balance! You don't have enough money.";
    warningText.style.display = 'block';
    return;
  }


  walletBalance -= amount;
  currentWager = amount;

  console.log(`Wagering ₹${amount}. New balance: ₹${walletBalance}`);
  document.getElementById('walletBalance').textContent = walletBalance;

  customWagerInput.disabled = true;
  redBtn.disabled = true;
  blueBtn.disabled = true;
  document.getElementById('doubleBtn').disabled = true;
  document.getElementById('halfBtn').disabled = true;

  timeLeft = 10;
  document.getElementById('timer').textContent = timeLeft;
  clearInterval(countdownTimer);

  countdownTimer = setInterval(function () {
    timeLeft--;
    document.getElementById('timer').textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(countdownTimer);
    }
  }, 1000);

  setTimeout(function () {
    const randomColor = getRandomColor();

    let resultText = '';
    let resultClass = '';
    if (choice === randomColor) {
      resultText = `Correct! The color was ${randomColor.charAt(0).toUpperCase() + randomColor.slice(1)}.`;
      resultClass = 'correct';
      walletBalance += currentWager * 2;
    } else {
      resultText = `Oops! The color was ${randomColor.charAt(0).toUpperCase() + randomColor.slice(1)}.`;
      resultClass = 'incorrect';
    }

    console.log(`New wallet balance after result: ₹${walletBalance}`);

    const resultElement = document.getElementById('result');
    resultElement.innerHTML = `<span class="result-text">${resultText}</span>`;
    resultElement.className = resultClass;

    document.getElementById('walletBalance').textContent = walletBalance;

    updateHistory(choice, resultClass, currentWager);

    customWagerInput.disabled = false;
    redBtn.disabled = false;
    blueBtn.disabled = false;
    document.getElementById('doubleBtn').disabled = false;
    document.getElementById('halfBtn').disabled = false;
  }, 10000);
}

function updateHistory(choice, resultClass, amount) {
  const historyList = document.getElementById('historyList');
  const historyItem = document.createElement('li');
  historyItem.textContent = `You chose ${choice.charAt(0).toUpperCase() + choice.slice(1)} with wager ₹${amount} - ${resultClass === 'correct' ? 'Correct' : 'Incorrect'}`;
  historyItem.className = `history-item ${resultClass}`;
  historyList.appendChild(historyItem);
}

document.getElementById('doubleBtn').addEventListener('click', function () {
  const customWagerInput = document.getElementById('customWager');
  const warningText = document.getElementById('wagerWarning');
  let currentAmount = parseInt(customWagerInput.value);
  if (isNaN(currentAmount) || currentAmount <= 0) {
    warningText.textContent = "Please enter a valid wager amount first.";
    warningText.style.display = 'block';
    return;
  }
  customWagerInput.value = currentAmount * 2;
  warningText.style.display = 'none';
});

document.getElementById('halfBtn').addEventListener('click', function () {
  const customWagerInput = document.getElementById('customWager');
  const warningText = document.getElementById('wagerWarning');
  let currentAmount = parseInt(customWagerInput.value);
  if (isNaN(currentAmount) || currentAmount <= 0) {
    warningText.textContent = "Please enter a valid wager amount first.";
    warningText.style.display = 'block';
    return;
  }
  customWagerInput.value = Math.floor(currentAmount / 2);
  warningText.style.display = 'none';
});

document.getElementById('redBtn').addEventListener('click', function () {
  handleChoice('red');
});

document.getElementById('blueBtn').addEventListener('click', function () {
  handleChoice('blue');
});


const wallet = document.getElementById('wallet');
const popup = document.getElementById('walletPopup');
const popupBalance = document.getElementById('popupBalance');
const closeBtn = document.getElementById('closePopup');


wallet.addEventListener('click', () => {
  popupBalance.textContent = walletBalance;
  popup.classList.add('show');
});


closeBtn.addEventListener('click', () => {
  popup.classList.remove('show');
});


document.addEventListener('click', (e) => {
  if (!popup.contains(e.target) && e.target !== wallet) {
    popup.classList.remove('show');
  }
});