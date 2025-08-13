**🧑‍🎓 Student Buddy - AI Coding Assistant Chrome Extension**

**Student Buddy** is an extension that provides AI-powered coding assistance for students, helping them with coding problems on platforms like LeetCode. It uses the AI model (e.g., GPT-3.5 Mistral AI model) to generate code solutions and explanations.

## 🚀 Features

- 🔹 AI-powered hints and approaches for coding challenges.
- 🔹 Supports **LeetCode**, **HackerRank**, and **CodeChef**.
- 🔹 Switch between AI models (e.g., GPT-3.5 Turbo).
- 🔹 Enable/disable specific platforms via settings.
- 🔹 Saves preferences using Chrome storage.

## 🛠 Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Chrome APIs**: `chrome.storage.sync`, `chrome.runtime`
- **Backend AI**: OpenAI API (GPT-3.5 Turbo)
- **AI Model**: Mistral AI model (mistralai/mistral-7b-instruct)

## 📦 Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Prachii1111/student-buddy-extension.git

   ```

2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode**(top right corner)
4. Click on **Load unpacked** and select the `StudenBuddyExtension` directory
5. Extension is now installed and ready to use!

## 📸 Screenshots

### Popup UI

![Popup Screenshot](./Images/Basic.png)

![Model Selection Screenshot](./Images/models.png)

### Hint Display

![Hint Screenshot](./Images/hints.png)

## 🎥 Demo

![Extension Demo](./Images/Animation2.gif)

## ⚙️ Usage

1. Navigate to a coding challenge on LeetCode, HackerRank, or CodeChef.
2. Click on the **Student Buddy** icon in the Chrome toolbar.
3. Select your AI model and get hints instantly.

## 📂 Project Structure

student-buddy-extension/
│── manifest.json
│── popup.html
│── popup.js
│── content.js
│── styles.css
│── icons/
│── README.md

## 🔮 Future Improvements

- Add support for more coding platforms.
- Offline hint caching.
- Text-to-Speech for hints.
