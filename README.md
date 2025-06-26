
### `README.md`

```markdown
# JavaScript Capstone Project

## Project Overview
This repository contains unit test cases for the JavaScript Capstone Project. Candidates are required to create HTML, CSS, and JavaScript files that pass these test cases.

## Instructions

### 1. Clone the Repository
Clone this repository to get the unit test cases.
```bash
git clone https://autocode.git.epam.com/epm-cmps-in/dep/javascript/js-capstone-project.git
```

### 2. Install Dependencies
Navigate into the cloned repository and install the required dependencies.
```bash
npm install
```

### 3. Create the Required Files and Implement Your Solution
Create the required files and implement your solution to pass the provided test cases. Your project should be structured as follows:
```
js-capstone-project/
├── src/
│   ├── css/
│   │   └── styles.css
│   ├── index.html
│   └── js/
│       └── scripts.js
```

### 4. Ensure Proper IDs and Class Names
The test cases rely on specific IDs and class names in the HTML and JavaScript files. Make sure your implementation adheres to the following requirements:

#### HTML Requirements
- **Semantic Tags**: Your HTML should include the following semantic tags:
  - `header`
  - `nav`
  - `main`
  - `footer`
  - `section`
  - `article`
  
- **Subscribe Form**: The subscribe form should have:
  - A form element with the ID `subscribeForm`
  - An input field for the email with the ID `email`
  - A submit button
  - A div for displaying messages with the ID `subscribeMessage`
  
- **Chat Box**: The chat box should have:
  - A div element with the ID `chatBox`
  - An input field for the query with the ID `chatInput`
  - A submit button with the ID `chatSubmit`
  - A div for displaying responses with the ID `chatResponse`

#### JavaScript Requirements
- **Event Listener Setup**: Ensure that you add event listeners to the subscribe form and chat box as per the following:
  - Subscribe form submit event should call a function to handle form submission.
  - Chat submit button click event should call a function to handle chat queries.

### 5. Run the Tests
Run the tests to check if your implementation meets the requirements.
```bash
npm test
```

## Directory Structure for Solution
You need to create the following structure in their solutions:
```
ts-capstone-project/
├── dist/                     # Compiled JavaScript files (generated)
├── src/                      # Source files in TypeScript
│   ├── assets/               # Static files like images, fonts, etc.
│   ├── css/                  # Stylesheets
│   │   └── styles.css
│   ├── index.html            # Main HTML file
│   ├── ts/                   # TypeScript logic
│   │   ├── main.ts           # Main entry point for TypeScript
│   │   ├── events.ts         # Event handler logic
│   │   ├── formHandler.ts    # Handles subscription form logic
│   │   ├── chatHandler.ts    # Handles chat box logic
│   │   └── utils.ts          # Utility helpers and reusable logic
└── package.json              # NPM configuration