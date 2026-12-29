# FLUX

A simple, minimal currency converter built with HTML, CSS and JavaScript.

## Features

- Converts between a list of world currencies using rates from the Frankfurter API
- Swaps the two currencies with one click
- Shows a flag for each selected currency
- Shows the exchange rate and its date
- Switches between dark and light themes

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Layout, colours and themes |
| `script.js` | Conversion, swap and theme logic |
| `bg-dark.png` | Dark theme background |
| `bg-light.png` | Light theme background |

## How to run

1. Download or clone the project.
2. Keep all the files in the same folder.
3. Open `index.html` in a web browser.

There is nothing to install. An internet connection is needed for exchange rates, flags and the font.

## How to use

1. Enter an amount.
2. Choose the currency to convert from and the currency to convert to.
3. The result updates automatically. You can also press **Convert**.
4. Press the round button to swap currencies.
5. Use the button in the top-right corner to change the theme.

## Built with

- HTML, CSS and JavaScript
- [Frankfurter API](https://frankfurter.dev) for exchange rates
- [Flagcdn](https://flagcdn.com) for flag images
- [Geist](https://fonts.google.com/specimen/Geist) font

## Limitations

- The theme resets to dark when the page is reloaded.
- Exchange rates are for information only and may differ from what a bank charges.