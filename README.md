# Wikipedia Search Page

A simple, responsive web application that allows users to search Wikipedia articles in real time by typing a keyword and pressing **Enter** or clicking the **Submit** button.

## Features
- **Instant Search:** Fetches matching Wikipedia articles dynamically using the `https://ccbp.in` API.
- **Flexible Triggers:** Supports searching via both the **Enter** key and the **Submit** button.
- **Loading Indicator:** Displays a Bootstrap loading spinner while results are being fetched.
- **Direct Links:** Renders clickable article titles, URLs, and short descriptions that open in a new tab.

## Technologies Used
- **HTML5**
- **CSS3** & **Bootstrap 4.5.2**
- **JavaScript (ES6+)** (`fetch` API & DOM manipulation)

## Project Structure

Wikipidea-Search-Page/
├── index.html       # Main HTML structure and search input UI
├── style.css        # Custom styling and typography
├── wikipedia.js     # API fetch logic and dynamic result rendering
└── README.md        # Project documentation

## How to Run Locally
1. Clone or download this repository to your local machine.
2. Open the project folder in **VS Code**.
3. Right-click `index.html` and select **Open with Live Server** (or double-click `index.html` to open it directly in your browser).
4. Type any keyword into the search bar and press **Enter** or click **Submit**.
