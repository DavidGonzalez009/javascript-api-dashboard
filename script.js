const dogBtn = document.getElementById("dog-btn");
const dogOutput = document.getElementById("dog-output");

async function getDogImage() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");

    const data = await response.json();

    console.log(data);

    dogOutput.innerHTML = `
      <img src="${data.message}" alt="Random Dog">
    `;
  } catch (error) {
    console.log(error);
  }
}

dogBtn.addEventListener("click", getDogImage);

const catBtn = document.getElementById("cat-btn");
const catOutput = document.getElementById("cat-output");

async function getCatImage() {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");

    const data = await response.json();

    console.log(data);

    catOutput.innerHTML = `
      <img src="${data[0].url}" alt="Random Cat">
    `;
  } catch (error) {
    console.log(error);
  }
}

catBtn.addEventListener("click", getCatImage);

const jokeBtn = document.getElementById("joke-btn");
const jokeOutput = document.getElementById("joke-output");

async function getJoke() {
  try {
    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke",
    );

    const data = await response.json();

    console.log(data);

    jokeOutput.innerHTML = `
      <p><strong>${data.setup}</strong></p>
      <p>${data.punchline}</p>
    `;
  } catch (error) {
    console.log(error);
  }
}

jokeBtn.addEventListener("click", getJoke);

const githubBtn = document.getElementById("github-btn");
const githubInput = document.getElementById("github-input");
const githubOutput = document.getElementById("github-output");

async function getGitHubUser() {
  try {
    const username = githubInput.value;

    const response = await fetch(`https://api.github.com/users/${username}`);

    const data = await response.json();
    if (!username) {
      githubOutput.innerHTML = `
    <p>Please enter a GitHub username.</p>
  `;
      return;
    }

    console.log(data);

    githubOutput.innerHTML = `
      <img src="${data.avatar_url}" alt="${data.login}">
      <h3>${data.name || data.login}</h3>
      <p>Followers: ${data.followers}</p>
      <p>Public Repos: ${data.public_repos}</p>
    `;
  } catch (error) {
    console.log(error);
  }
}

githubBtn.addEventListener("click", getGitHubUser);

const weatherBtn = document.getElementById("weather-btn");
const weatherOutput = document.getElementById("weather-output");

async function getWeather() {
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=41.8781&longitude=-87.6298&current=temperature_2m&temperature_unit=fahrenheit",
    );

    const data = await response.json();

    console.log(data);

    weatherOutput.innerHTML = `
  <h3>${data.current.temperature_2m}°F</h3>
  <p>Current Temperature in Chicago</p>
`;
  } catch (error) {
    console.log(error);
  }
}

weatherBtn.addEventListener("click", getWeather);

const currencyBtn = document.getElementById("currency-btn");
const currencyOutput = document.getElementById("currency-output");

async function getCurrencyRate() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");

    const data = await response.json();

    console.log(data);

    currencyOutput.innerHTML = `
      <h3>1 USD = ${data.rates.MXN.toFixed(2)} MXN</h3>
    `;
  } catch (error) {
    console.log(error);
  }
}

currencyBtn.addEventListener("click", getCurrencyRate);

const countryBtn = document.getElementById("country-btn");
const countryOutput = document.getElementById("country-output");

const worldCupCountries = [
  "Mexico",
  "United States",
  "Argentina",
  "Brazil",
  "Spain",
  "France",
  "Germany",
  "Portugal",
  "Japan",
  "Belgium",
  "Morocco",
  "Croatia",
  "Uruguay",
  "Canada",
  "South Korea",
  "Australia",
  "Switzerland",
  "Denmark",
  "Senegal",
];

async function getCountry() {
  try {
    const randomCountry =
      worldCupCountries[Math.floor(Math.random() * worldCupCountries.length)];

    const response = await fetch(
      `https://restcountries.com/v3.1/name/${randomCountry}`,
    );

    const data = await response.json();
    if (!data[0]) {
      countryOutput.innerHTML = `<p>Team not found. Try again.</p>`;
      return;
    }

    console.log(data);

    countryOutput.innerHTML = `
      <img src="${data[0].flags.png}" alt="${data[0].name.common}">
      <h3>${data[0].name.common}</h3>
      <p>Capital: ${data[0].capital[0]}</p>
      <p>Population: ${data[0].population.toLocaleString()}</p>
    `;
  } catch (error) {
    console.log(error);
  }
}

countryBtn.addEventListener("click", getCountry);

const movieBtn = document.getElementById("movie-btn");
const movieInput = document.getElementById("movie-input");
const movieOutput = document.getElementById("movie-output");

async function getMovie() {
  try {
    const searchTerm = movieInput.value;

    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${searchTerm}`,
    );

    const data = await response.json();

    console.log(data);

    const show = data[0].show;

    movieOutput.innerHTML = `
      <img src="${show.image?.medium}" alt="${show.name}">
      <h3>${show.name}</h3>
      <p>Language: ${show.language}</p>
      <p>Genres: ${show.genres.join(", ")}</p>
      <p>Rating: ${show.rating.average || "N/A"}</p>
    `;
  } catch (error) {
    console.log(error);
    movieOutput.innerHTML = `<p>Movie or show not found.</p>`;
  }
}

movieBtn.addEventListener("click", getMovie);
