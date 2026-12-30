const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteButton = document.getElementById("quote-btn");
const copyButton = document.getElementById("copy-btn");
const statusMessage = document.getElementById("status-message");

const QUOTE_API = "https://quoteslate.vercel.app/api/quotes/random";
let currentQuote = "";
let currentAuthor = "";

function setLoading(isLoading) {
  quoteButton.disabled = isLoading;
  quoteButton.textContent = isLoading ? "Loading..." : "Get a new quote";
  quoteButton.setAttribute("aria-busy", String(isLoading));
}

function showQuote(quote, author) {
  currentQuote = quote;
  currentAuthor = author || "Unknown author";
  quoteText.textContent = quote;
  quoteAuthor.textContent = `— ${currentAuthor}`;
  copyButton.disabled = false;
}

async function fetchQuote() {
  setLoading(true);
  statusMessage.textContent = "Finding a little inspiration...";

  try {
    const response = await fetch(QUOTE_API, {
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`The quote service returned status ${response.status}.`);
    }

    const data = await response.json();
    const quote = typeof data.quote === "string" ? data.quote.trim() : "";
    const author = typeof data.author === "string" ? data.author.trim() : "";

    if (!quote) {
      throw new Error("The quote service returned an unexpected response.");
    }

    showQuote(quote, author);
    statusMessage.textContent = "Here's your quote.";
  } catch (error) {
    console.error("Unable to load a quote:", error);
    statusMessage.textContent = "Couldn't load a quote. Check your connection and try again.";
  } finally {
    setLoading(false);
  }
}

async function copyQuote() {
  if (!currentQuote) return;

  const textToCopy = `"${currentQuote}" — ${currentAuthor}`;
  try {
    await navigator.clipboard.writeText(textToCopy);
    statusMessage.textContent = "Quote copied to clipboard.";
  } catch (error) {
    console.error("Unable to copy quote:", error);
    statusMessage.textContent = "Copy isn't available in this browser. You can select the quote and copy it manually.";
  }
}

quoteButton.addEventListener("click", fetchQuote);
copyButton.addEventListener("click", copyQuote);

// Load an initial quote when the page opens.
fetchQuote();
