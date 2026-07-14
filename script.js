// 1. Grab the HTML elements we need to talk to
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('quote-btn');

// 2. The function that calls the internet to get data
async function fetchQuote() {
    try {
        // Change button text while loading so user knows it's working
        quoteBtn.textContent = "Loading...";
        quoteBtn.disabled = true;

        // Fetch data from a free, open-source quote API
        const response = await fetch('https://quoteslate.vercel.app/api/quotes/random');
        
        // Convert the raw data stream into a readable JSON object (like a Python dict)
        const data = await response.json();

        // Update the HTML text elements with the new data
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `- ${data.author}`;

    } catch (error) {
        // Fallback text if the internet goes down or the API fails
        quoteText.textContent = "Oops! Failed to load a new quote. Check your internet connection.";
        quoteAuthor.textContent = "- Error";
        console.error("Error fetching quote:", error);
    } finally {
        // Reset the button back to normal
        quoteBtn.textContent = "Next Quote";
        quoteBtn.disabled = false;
    }
}

// 3. Listen for a click on the button, then trigger our function
quoteBtn.addEventListener('click', fetchQuote);

// 4. Run the function once when the page first loads so it isn't blank
fetchQuote();