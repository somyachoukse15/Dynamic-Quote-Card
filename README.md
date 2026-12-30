# Dynamic Quote Card

A responsive browser-based quote card that requests a random quote from an external API and displays it with the author's name.

## Features

- Loads a quote when the page opens
- Fetches a new quote when the user clicks the button
- Shows loading and error messages
- Checks the HTTP response and validates the returned quote
- Copies the current quote using the browser Clipboard API
- Responsive layout with keyboard focus styles
- Built with separate HTML, CSS and JavaScript files

## Tech stack

- HTML5
- CSS3
- JavaScript (Fetch API, async/await and Clipboard API)

## Run locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser.
4. Make sure you have an internet connection to load quotes.

You can also use the Live Server extension in Visual Studio Code for local development.

## API

The project currently requests data from:

`https://quoteslate.vercel.app/api/quotes/random`

The page expects a JSON response containing a non-empty `quote` string and an optional `author` string. Because this is an external service, availability and response format may change.

## Project structure

```text
Dynamic-Quote-Card/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Learning outcomes

This project demonstrates DOM selection and updates, asynchronous JavaScript, HTTP response checks, JSON validation, error handling and browser clipboard access.

## Possible next improvements

- Add a favourites list using local storage
- Add category-based quote selection
- Add automated tests for response handling
- Publish and verify a GitHub Pages demo
