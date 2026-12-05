#!/usr/bin/env node

"use strict";

const readline = require("readline");

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const PROJECT_TITLE = "PANGRAM MAKER (Not the AI Detector)";
const DESCRIPTION =
  "Pangram - a sentence that uses all letters of the alphabet (eg. The quick brown fox jumps over the lazy dog)";

function normalizeLetters(text) {
  return text.toUpperCase().replace(/[^A-Z]/g, "");
}

function getLetterReport(text) {
  const letters = new Set(normalizeLetters(text));
  const present = ALPHABET.filter((letter) => letters.has(letter));
  const missing = ALPHABET.filter((letter) => !letters.has(letter));

  return {
    isPangram: missing.length === 0,
    present,
    missing,
    uniqueCount: present.length,
    totalLetters: normalizeLetters(text).length
  };
}

function getWords(text) {
  return text
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ""))
    .filter(Boolean);
}

function getAlphabetStartReport(text) {
  const words = getWords(text);
  const checks = words.slice(0, ALPHABET.length).map((word, index) => {
    const expected = ALPHABET[index];
    const actual = word[0] ? word[0].toUpperCase() : "";

    return {
      index: index + 1,
      word,
      expected,
      actual,
      passes: actual === expected
    };
  });

  const firstFailure = checks.find((check) => !check.passes);
  return {
    wordsChecked: checks.length,
    completeSequence: checks.length >= ALPHABET.length && !firstFailure,
    checks,
    firstFailure
  };
}

function getLocalGrammarStatus(text) {
  const trimmed = text.trim();
  const issues = [];

  if (!trimmed) {
    issues.push("No sentence entered.");
  }

  if (trimmed && !/^[A-Z0-9"']/.test(trimmed)) {
    issues.push("Sentence should probably start with a capital letter or number.");
  }

  if (trimmed && !/[.!?]$/.test(trimmed)) {
    issues.push("Sentence should probably end with punctuation.");
  }

  if (/\s{2,}/.test(text)) {
    issues.push("Sentence contains repeated spaces.");
  }

  if (/\b(\w+)\s+\1\b/i.test(text)) {
    issues.push("Sentence contains a repeated word.");
  }

  return {
    source: "Local placeholder",
    summary:
      issues.length === 0
        ? "No obvious local grammar issues found. AI grammar checking is ready to be added when credentials are available."
        : "Local grammar placeholder found possible cleanup items.",
    issues
  };
}

function printHeader() {
  console.clear();
  console.log(PROJECT_TITLE);
  console.log("=".repeat(PROJECT_TITLE.length));
  console.log(DESCRIPTION);
  console.log("");
}

function printLetterReport(report) {
  console.log(report.isPangram ? "Result: PANGRAM" : "Result: Not a pangram yet");
  console.log(`Letters found: ${report.uniqueCount}/26`);
  console.log(`Total A-Z letters typed: ${report.totalLetters}`);
  console.log(`Present: ${report.present.join(" ") || "None"}`);
  console.log(`Missing: ${report.missing.join(" ") || "None"}`);
}

function printAlphabetStartReport(report) {
  console.log("");
  console.log("A-B-C Word Start Mode");
  console.log("---------------------");

  if (report.wordsChecked === 0) {
    console.log("No words to check.");
    return;
  }

  const preview = report.checks
    .slice(0, 26)
    .map((check) => {
      const mark = check.passes ? "OK" : "NO";
      return `${mark} ${check.index}. expected ${check.expected}, got ${check.actual || "-"} (${check.word})`;
    })
    .join("\n");

  console.log(preview);

  if (report.completeSequence) {
    console.log("Mode result: The first 26 words follow A through Z.");
  } else if (report.firstFailure) {
    console.log(
      `Mode result: Breaks at word ${report.firstFailure.index}; expected ${report.firstFailure.expected}.`
    );
  } else {
    console.log(`Mode result: ${report.wordsChecked}/26 words entered so far.`);
  }
}

function printGrammarStatus(status) {
  console.log("");
  console.log("Grammar Status");
  console.log("--------------");
  console.log(`${status.source}: ${status.summary}`);

  if (status.issues.length > 0) {
    status.issues.forEach((issue) => console.log(`- ${issue}`));
  }
}

function analyze(text) {
  printHeader();
  console.log(`Text: ${text || "(empty)"}`);
  console.log("");
  printLetterReport(getLetterReport(text));
  printAlphabetStartReport(getAlphabetStartReport(text));
  printGrammarStatus(getLocalGrammarStatus(text));
  console.log("");
}

function promptLoop() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  printHeader();
  console.log("Type a sentence to check it.");
  console.log("Commands: /demo, /quit");
  console.log("");

  function ask() {
    rl.question("> ", (answer) => {
      const input = answer.trim();

      if (input.toLowerCase() === "/quit") {
        rl.close();
        return;
      }

      if (input.toLowerCase() === "/demo") {
        analyze("The quick brown fox jumps over the lazy dog.");
      } else {
        analyze(answer);
      }

      ask();
    });
  }

  ask();
}

if (process.argv.length > 2) {
  analyze(process.argv.slice(2).join(" "));
} else {
  promptLoop();
}
