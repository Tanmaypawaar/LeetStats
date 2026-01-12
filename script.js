document.addEventListener("DOMContentLoaded", function () {
  const searchButton = document.querySelector("#search-btn");
  const usernameInput = document.querySelector("#username-input");
  const statsContainer = document.querySelector(".stats-container");
  const easyProgress = document.querySelector(".easy-progress");
  const mediumProgress = document.querySelector(".medium-progress");
  const hardProgress = document.querySelector(".hard-progress");
  const easyLabel = document.querySelector("#easy-label");
  const mediumLabel = document.querySelector("#medium-label");
  const hardLabel = document.querySelector("#hard-label");
  const cardStatsContainer = document.querySelector(".stats-card");
  statsContainer.classList.add("hidden");
  function validateUsername(username) {
    if (username === "") {
      alert("Please enter a username.");
      return false;
    }
    const regex = /^[a-zA-Z0-9_-]{1,15}$/;
    const isMatching = regex.test(username);
    if (!isMatching) {
      alert("Invalid username format. Please enter a valid username.");
    }
    return isMatching;
  }

  async function fetchuserDetails(username) {
    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
    try {
      searchButton.textContent = "Searching...";
      searchButton.disabled = true;
      statsContainer.classList.add("hidden");
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("User not found");
      }
      const parsedData = await response.json();
      console.log(parsedData);

      displayUserData(parsedData);
    } catch (error) {
      alert(error.message);
      statsContainer.innerHTML = `<p>No user found</p>`;
    } finally {
      searchButton.textContent = "Search";
      searchButton.disabled = false;
      statsContainer.classList.remove("hidden");
    }
  }

  function updateProgress(solved, total, label, circle) {
    const percentage = (solved / total) * 100;
    circle.style.setProperty("--progress-degree", `${percentage}%`);
    label.textContent = `${solved} / ${total}`;
  }

  function displayUserData(parsedData) {
    const totalQues = parsedData.totalQuestions;
    const totalEasyQues = parsedData.totalEasy;
    const totalMediumQues = parsedData.totalMedium;
    const totalHardQues = parsedData.totalHard;

    const totalSolvedQues = parsedData.totalSolved;
    const easySolvedQues = parsedData.easySolved;
    const mediumSolvedQues = parsedData.mediumSolved;
    const hardSolvedQues = parsedData.hardSolved;
    const acceptanceRate = parsedData.acceptanceRate;
    const userRank = parsedData.ranking;
    const contributions = parsedData.contributionPoints;
    updateProgress(easySolvedQues, totalEasyQues, easyLabel, easyProgress);
    updateProgress(
      mediumSolvedQues,
      totalMediumQues,
      mediumLabel,
      mediumProgress
    );
    updateProgress(hardSolvedQues, totalHardQues, hardLabel, hardProgress);
    const cardsData = [
      { label: "Total Questions Solved:", value: totalSolvedQues },
      { label: "Acceptance Rate:", value: acceptanceRate + "%" },
      { label: "Rank:", value: userRank },
      { label: "Contribution Points:", value: contributions },
    ];
    cardStatsContainer.innerHTML = cardsData
      .map((data) => {
        return `<div class="stats"><h3>${data.label}</h3><p class="stat-value">${data.value}</p></div>`;
      })
      .join("");
  }

  searchButton.addEventListener("click", function () {
    const username = usernameInput.value.trim();
    if (validateUsername(username)) {
      fetchuserDetails(username);
    }
  });
});
