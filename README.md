# Fresh Start Cleaning Co.

A three-page website for Fresh Start, a fictional home and office cleaning company in Toronto. The
customer quotes on the site are made up too.

**Live:** https://ishorbastolabiz.github.io/cleaning-site/

## Who it's for

People comparing cleaning services who want to see starting prices and ask for a quote.

## Features

- Home, services and quote pages
- Six services with starting prices. Each one links to the quote form with that service already chosen
- Quote form with a clear message next to each field that needs fixing
- A hidden form field that catches simple spam bots
- Phone menu that also closes with the Escape key

## How it's built

Plain HTML, CSS and JavaScript, with no build step. Formspree handles the quote form, and GitHub Pages hosts the site.

## Run it

There is nothing to install. Download the repository and open `index.html` in a browser.

## Data and privacy

- Quote requests, including name, email and phone number, are sent to [Formspree](https://formspree.io), which passes them on to the site owner.
  This repository stores no messages.
- To use the form on your own copy, change the form's `action` in `quote.html` to your own Formspree form.
- Fonts load from Google Fonts, so Google receives a request when the page opens.
