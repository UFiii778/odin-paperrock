function getComputerChoice() {
  const random = Math.random();

  if (random < 1 / 3) {
    return "batu";
  } else if (random < 2 / 3) {
    return "kertas";
  } else {
    return "gunting";
  }
}

function getHumanChoice() {
  return prompt("Pilih batu, kertas, atau gunting:");
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase();

    if (human === computerChoice) {
      console.log(`Seri! Keduanya memilih ${human}.`);
      return;
    }

    if (
      (human === "batu" && computerChoice === "gunting") ||
      (human === "kertas" && computerChoice === "batu") ||
      (human === "gunting" && computerChoice === "kertas")
    ) {
      humanScore++;
      console.log(`Kamu menang! ${human} mengalahkan ${computerChoice}.`);
    } else {
      computerScore++;
      console.log(`Kamu kalah! ${computerChoice} mengalahkan ${human}.`);
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  console.log(`Skor Akhir -> Kamu: ${humanScore} | Komputer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("Selamat, kamu menang!");
  } else if (computerScore > humanScore) {
    console.log("Komputer menang!");
  } else {
    console.log("Hasil akhir seri!");
  }
}

playGame();