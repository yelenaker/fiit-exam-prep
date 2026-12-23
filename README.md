<div align="center">

# FIIT Prep

**A trilingual study site for the master's entrance exam at FIIT STU Bratislava**

[**Open the site →**](https://yelenaker.github.io/fiit-exam-prep/)

![HTML](https://img.shields.io/badge/HTML-191919) ![CSS](https://img.shields.io/badge/CSS-191919) ![JavaScript](https://img.shields.io/badge/JavaScript-191919) ![No build step](https://img.shields.io/badge/build%20step-none-6b6b6b) ![Languages](https://img.shields.io/badge/languages-RU%20%C2%B7%20EN%20%C2%B7%20SK-6b6b6b)

<img src="docs/home.png" alt="Home page in English" width="760">

</div>

## About

I am applying for a master's degree in informatics at the Faculty of Informatics and Information Technologies, Slovak University of Technology in Bratislava. This is how I prepare for the entrance exam, and it is also a mini-project of mine.

The faculty publishes the list of exam topics, but I found no sample questions for the master's exam. The site covers that list with theory and with practice questions that change every time. Everything is available in Russian, English and Slovak, so I can learn a topic in a language I know well and pick up the Slovak terminology along the way.

## What it does

- **Theory** for all 21 topics: explanations, diagrams, worked examples, common mistakes and a glossary with Slovak terms
- **New words** explained in plain language where they first appear, plus a list of all abbreviations
- **Runnable code** inside the theory: Python and SQL examples that can be edited and run in the browser
- **Interactive tools**: step-by-step sorting, search trees, page replacement, subnets, candidate keys, critical path and more
- **Practice** by topic and by difficulty, with an explanation for calculated answers and corrections for false statements
- **Mock exam** with a timer and a separate score for each of the three parts
- **Mistakes** are saved and can be repeated until they are answered correctly
- **Language switch** at any moment, even in the middle of a question
- **Works on a phone**, and progress is kept in the browser without an account

<div align="center">
<img src="docs/quiz.png" alt="SQL question with the answer and explanation" width="49%">
<img src="docs/theory.png" alt="Theory page about pipelining in Slovak" width="49%">
</div>

<div align="center">
<img src="docs/live.png" alt="SQL example with its result in the browser" width="49%">
<img src="docs/tool.png" alt="Interactive binary search tree" width="49%">
</div>

### On a phone

<div align="center">
<img src="docs/mobile-home.png" alt="Home page in Slovak on a phone" width="31%">
<img src="docs/mobile-quiz.png" alt="Subnet question in Russian on a phone" width="31%">
<img src="docs/mobile-theory.png" alt="UML theory in English on a phone" width="31%">
</div>

## Topics

| Computer architecture | Data processing | Software development |
|---|---|---|
| Computer concept, Flynn's classes | Algorithms and complexity | Object-oriented programming |
| Data representation, IEEE 754 | Abstract data types | Procedural programming |
| Processor, pipelining | Data structures | UML diagrams |
| Memory, cache, paging | ER model, normalisation | Use cases |
| Input/output, DMA | SQL | Design patterns |
| Interrupts | Transactions, ACID | Development process, testing |
| Multiprocessor systems | NoSQL, CAP | |
| Computer networks | | |

## How the questions work

Questions are not a fixed list. There are two sources:

1. **Generators** create random numbers, code, tables or graphs and compute the right answer. Examples: subnet addresses, page faults with LRU, BST traversals, attribute closures, results of SQL queries, Java output.
2. **Facts** (terms, true statements, false statements with corrections) are combined into single-choice, multiple-choice and true/false questions.

```
index.html, style.css     page and styles
js/lib.js                 content format, question builder
js/content-*.js           theory and facts in three languages
js/gen.js                 question generators
js/diagrams.js            SVG diagrams
js/abbr.js, js/words.js   abbreviations and new words
js/live.js                runnable examples and interactive tools
js/app.js                 interface
test.js                   checks for questions and calculations
```

It is plain HTML, CSS and JavaScript, with no framework and no build step. The Python and SQL examples use [Pyodide](https://pyodide.org) and [sql.js](https://sql.js.org), loaded from a CDN when code is first run.

```bash
python -m http.server   # then open http://localhost:8000
node test.js            # checks thousands of generated questions
```

## Note

This is an unofficial study aid. The questions are for practice and are not taken from the real exam. Topics come from the [official list of FIIT STU](https://www.fiit.stuba.sk/sk/uchadzaci/ako-zacat-studovat/prijimanie-na-studium/prijimacie-konanie-na-inzinierske-studium/tematicke-okruhy-prijimacej-skusky-pre-studijne-programy-inzinierskeho-studia).
