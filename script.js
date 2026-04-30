// Grabbing the HTML elements we'll use to display country info
const countryName = document.getElementById("country-name")         // element that will show the country name
const countryFlag = document.getElementById("country-flag")         // element that will show the country flag
const countryDescription = document.getElementById("country-description") // element that will show country details
const inputBox = document.getElementById("input-box")
// Listening for any key press on the page
document.addEventListener("keydown", (event) => {
    // Only do something if the key pressed was Enter
    if (event.key === "Enter") {
        requestCountryInfo(inputBox.value)
    }
})
// this async funtion is  going to fetch a request to the URL wair for that info to come back, convert that in json and log the info 

async function requestCountryInfo(countryName) {
    const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`)
    const countries = await response.json()

    let correctCountry = countries[0] // we declare it here so we can use it outside {}

    for (let i = 0; i < countries.length; i++) {
        console.log(countries[i])
        if (countries[i].name.common === countryName) {
            correctCountry = countries[i]
        }
    }

    addInformationToPage(correctCountry)
}

const addInformationToPage = (country) => {
    window.country = country
    countryName.innerText = country.name.common
    countryFlag.src = country.flags.svg
    countryFlag.alt = country.flags.alt
    countryDescription.innerText = `${country.name.official} is a country in ${country.subregion} with a population of ${country.population.toLocaleString()}.The capital of ${country.name.common} is ${country.capital}.`
}