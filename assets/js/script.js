const choices = ["paper", "rock", "scissors"];
const choiceLabels = {
	paper: "feuille",
	rock: "pierre",
	scissors: "ciseaux",
};
const winningChoices = {
	paper: "rock",
	rock: "scissors",
	scissors: "paper",
};
const roundsToWin = 3;

const playerScoreElement = document.querySelector("#player-score");
const aiScoreElement = document.querySelector("#ai-score");
const roundMessageElement = document.querySelector("#round-message");
const roundDetailElement = document.querySelector("#round-detail");
const choiceButtons = document.querySelectorAll(".game-choice");
const resetButton = document.querySelector("#reset-game");
const playerNameInput = document.querySelector("#player-name");
const playerNamePreview = document.querySelector("#profile-name-preview");
const playerAvatarPreview = document.querySelector("#profile-avatar-preview");
const avatarOptions = document.querySelectorAll('input[name="profile-avatar"]');

let playerScore = 0;
let aiScore = 0;
let playerName = playerNameInput.value.trim() || "Joueur";

function setChoicesDisabled(disabled) {
	choiceButtons.forEach((button) => {
		button.disabled = disabled;
	});
}

function updatePlayerProfile() {
	playerName = playerNameInput.value.trim() || "Joueur";
	playerNamePreview.textContent = playerName;

	const selectedAvatar = document.querySelector('input[name="profile-avatar"]:checked');
	if (selectedAvatar) {
		playerAvatarPreview.src = selectedAvatar.value;
		playerAvatarPreview.alt = `Photo de profil de ${playerName}`;
	}
}

function playRound(playerChoice) {
	if (!choiceLabels[playerChoice]) {
		return;
	}

	const computerChoice = choices[Math.floor(Math.random() * choices.length)];
	const choicesPlayed = `${playerName} a joué ${choiceLabels[playerChoice]} ; l'ordinateur a joué ${choiceLabels[computerChoice]}.`;

	if (playerChoice === computerChoice) {
		roundMessageElement.textContent = "Égalité !";
		roundDetailElement.textContent = choicesPlayed;
		return;
	}

	if (winningChoices[playerChoice] === computerChoice) {
		playerScore += 1;
		playerScoreElement.textContent = playerScore;
	} else {
		aiScore += 1;
		aiScoreElement.textContent = aiScore;
	}

	if (playerScore === roundsToWin) {
		roundMessageElement.textContent = "Bravo, tu as gagné la partie !";
		roundDetailElement.textContent = `${choicesPlayed} Score final : ${playerScore} à ${aiScore}.`;
		setChoicesDisabled(true);
	} else if (aiScore === roundsToWin) {
		roundMessageElement.textContent = "L'ordinateur a gagné la partie.";
		roundDetailElement.textContent = `${choicesPlayed} Score final : ${playerScore} à ${aiScore}.`;
		setChoicesDisabled(true);
	} else if (winningChoices[playerChoice] === computerChoice) {
		roundMessageElement.textContent = "Tu remportes la manche !";
		roundDetailElement.textContent = choicesPlayed;
	} else {
		roundMessageElement.textContent = "L'ordinateur remporte la manche.";
		roundDetailElement.textContent = choicesPlayed;
	}
}

choiceButtons.forEach((button) => {
	button.addEventListener("click", () => {
		playRound(button.dataset.choice);
	});
});

playerNameInput.addEventListener("input", updatePlayerProfile);
avatarOptions.forEach((avatarOption) => {
	avatarOption.addEventListener("change", updatePlayerProfile);
});

resetButton.addEventListener("click", () => {
	playerScore = 0;
	aiScore = 0;
	playerScoreElement.textContent = playerScore;
	aiScoreElement.textContent = aiScore;
	roundMessageElement.textContent = "À toi de jouer !";
	roundDetailElement.textContent = "Choisis pierre, feuille ou ciseaux.";
	setChoicesDisabled(false);
});