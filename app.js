// Create an array of emojis (pairs)
const emojiValues = ['🍎', '🍌', '🍍', '🍓', '🍇', '🍉', '🍊', '🍒'];
const cards = [...emojiValues, ...emojiValues]; // Double the array to make pairs
let flippedCards = [];
let matchedCards = [];
let moves = 0;
let score = 100; // Starting score
let gameWon = false; // Flag to check if the game is won

// Get game board and status elements
const gameBoard = document.getElementById('gameBoard');
const gameStatus = document.getElementById('game-status');

// Shuffle cards randomly
function shuffleCards() {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
}

// Create card elements
function createCards() {
  shuffleCards();
  cards.forEach((value, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.setAttribute('data-id', index);
    card.dataset.value = value;
    card.innerHTML = ''; // Hide card value initially
    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  });
}

// Flip card logic
function flipCard(event) {
  const card = event.target;

  if (gameWon || flippedCards.length === 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
    return;
  }

  card.classList.add('flipped');
  card.innerHTML = card.dataset.value;
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

// Check if flipped cards match
function checkForMatch() {
  const [firstCard, secondCard] = flippedCards;

  if (firstCard.dataset.value === secondCard.dataset.value) {
    // Cards match
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    matchedCards.push(firstCard, secondCard);
    flippedCards = [];
    moves++;

    // Update score
    score -= 10; // Decrease score for each pair matched

    // Check if all cards are matched
    if (matchedCards.length === cards.length) {
      gameWon = true; // Set the game as won
      gameStatus.innerHTML = `You won! 🎉 Your score is ${getEmojiForScore(score)} (${score} points)`;
    }
  } else {
    // Cards don't match
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      firstCard.innerHTML = '';
      secondCard.innerHTML = '';
      flippedCards = [];
      moves++;

      // Update score for incorrect matches
      score -= 5; // Decrease score for each wrong attempt
    }, 1000);
  }

  updateGameStatus();
}

// Convert score to emojis
function getEmojiForScore(score) {
  if (score >= 80) return "🌟🌟🌟";
  else if (score >= 60) return "🌟🌟";
  else if (score >= 40) return "🌟";
  else return "💩"; // Lower score means worse result
}

// Update the game status (number of moves and score)
function updateGameStatus() {
  gameStatus.innerHTML = `Moves: ${moves} | Score: ${score} points`;
}

// Initialize the game
createCards();
