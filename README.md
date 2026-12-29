# JS Calculator

A clean, responsive calculator built with vanilla HTML, CSS, and JavaScript.

## Features

- Basic arithmetic: addition, subtraction, multiplication, and division
- Correct operator precedence for `*` and `/` before `+` and `-`
- Decimal numbers and negative numbers
- Clear and backspace controls
- Keyboard support for numbers, operators, Enter, Escape, and Backspace
- Responsive layout with clear button states and hover feedback
- Graceful `Error` result for invalid expressions or division problems

## Tech Used

- HTML5
- CSS3
- JavaScript

## How to Run

1. Clone or download this repository.
2. Open `index.html` in a browser.

No build step or dependencies are required.

## Keyboard Controls

| Key | Action |
| --- | --- |
| `0-9` | Enter a number |
| `+ - * /` | Add an operator |
| `.` | Enter a decimal point |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Escape` or `C` | Clear the display |

## What I Learned

- Handling button and keyboard DOM events and keeping their behavior in sync.
- Using tokenisation to separate expressions into numbers and operators.
- Implementing operator precedence with a two-pass evaluation approach.

## Screenshot

![Calculator](screenshot.png)