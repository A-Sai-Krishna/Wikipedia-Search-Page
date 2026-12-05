let inputEl = document.getElementById("searchInput");
let searchResultEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");
let submitBtnEl = document.getElementById("submitBtn");

function createAndAppendSearchResult(result) {
    let {
        link,
        title,
        description
    } = result;
    let resultItem = document.createElement("div");
    searchResultEl.appendChild(resultItem);

    let titleEl = document.createElement("a");
    titleEl.textContent = title;
    titleEl.href = link;
    title.target = "_blank";
    titleEl.classList.add("result-title");
    resultItem.appendChild(titleEl);

    let titleBreak = document.createElement("br");
    resultItem.appendChild(titleBreak);

    let linkEl = document.createElement("a");
    linkEl.textContent = link;
    linkEl.href = link;
    linkEl.target = "_blank";
    linkEl.classList.add("result-url");
    resultItem.appendChild(linkEl);

    let linkBreak = document.createElement("br");
    resultItem.appendChild(linkBreak);

    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = description;
    descriptionEl.classList.add("link-description");
    resultItem.appendChild(descriptionEl);
}

function displayResults(search_results) {
    spinnerEl.classList.toggle("d-none");
    for (let result of search_results) {
        createAndAppendSearchResult(result);
    }
}

function searching(event) {
    if (event.key === "Enter" || event.type === "click") {
        spinnerEl.classList.toggle("d-none");
        searchResultEl.textContent = "";
        let inputValue = inputEl.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + inputValue;
        let options = {
            method: "GET"
        };
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                displayResults(search_results);
            });
    }
}
inputEl.addEventListener("keydown", searching);
submitBtnEl.addEventListener("click", searching);