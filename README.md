# FIIT Prep

Study site for the master's (Ing.) entrance exam at FIIT STU Bratislava, in Russian, English and Slovak.

- 21 topics from the [official list](https://www.fiit.stuba.sk/sk/uchadzaci/ako-zacat-studovat/prijimanie-na-studium/prijimacie-konanie-na-inzinierske-studium/tematicke-okruhy-prijimacej-skusky-pre-studijne-programy-inzinierskeho-studia): computer architecture, data processing, software development
- theory with diagrams, key facts, common mistakes and a glossary
- practice by topic and difficulty, mock exam, repetition of mistakes
- questions are generated in the browser, progress stays in the browser

Unofficial. The questions are for practice and do not come from the real exam.

No build step: open `index.html`, or run `python -m http.server`. Check the questions with `node test.js`.
Content is in `js/content-*.js` (format described in `js/lib.js`), generators in `js/gen.js`.
