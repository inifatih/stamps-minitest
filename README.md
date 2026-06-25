# Stamps Technical Assessment - Mini Test

This repository contains the solutions for the first-stage interview mini-test at Stamps. The assessment consists of two distinct functional programs built using **Node.js**.

---

## 🛠️ Tasks Overview

### 1. Small Program
A program that generates a list of numbers from 1 to 100 and prints them in **reverse order horizontally** based on the following specific business logic:
* **Prime Numbers:** Completely omitted from the output.
* **Divisible by 3:** Replaced with the text `"Foo"`.
* **Divisible by 5:** Replaced with the text `"Bar"`.
* **Divisible by both 3 and 5:** Replaced with the text `"FooBar"`.

### 2. Weather Forecast API
A program that integrates with the **OpenWeather API** to fetch and display the weather forecast for Jakarta for the next 5 days.
* **Filtering:** Displays exactly one temperature record per day (optimised for mid-day data).
* **Format:** Outputs the data in the structured format of `Day, DD Mon YYYY: [Temperature]°C`.
* **Security:** Follows industry best practices by completely isolating the API Key using environment variables.

---

## 🚀 Getting Started & Local Setup

Follow these instructions to clone, configure, and execute the applications on your local environment.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine (v18 or higher is recommended).

### 2. Installation
Clone this repository and install the required dependencies:
```bash
git clone [https://github.com/inifatih/stamps-minitest.git](https://github.com/inifatih/stamps-minitest.git)
cd stamps-minitest
npm install
