# Lecture Notes Bot

This bot helps generate lecture notes by providing the prompt needed for an AI tool.

It gathers the context by:

1. Parsing the given Panopto video transcript
2. Parsing the lecture slides
3. Adding the learning outcomes

## How to use

### Initial setup
If using **for the first time**, ensure your environment is setup.

1. Clone this repository to your local machine. (You'll need to have Git installed.)
2. Install [NVM](https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating)
3. Use NVM to install Node.

```bash
nvm install 20
nvm use 20
```

Open the `lecture-notes-bot` folder in your terminal.

1. Run `npm install` (first-use only)

### Using the program

For every other use:

1. Run `node src/index.js` in the terminal.
2. Enter Panopto video URL.
3. Copy path to the lecture slides in your file system and paste it.
4. Provide the learning outcomes, each separated by a new line. Enter once more to signal the program that all outcomes have been provided.
5. When the browser opens with the Panopto page, login to Panopto (first-use only). Once logged in, press Enter in the terminal.

The program will continue from there and finish when the prompt has been created.

You can either open the prompt by navigating to the `lecture-notes-bot` folder and opening the `lecture_prompt.txt` file, or if you're using MacOS terminal:

```bash
open lecture_prompt.txt
```

Copy the entire file using `CMD/CTRL + A` and paste it into your AI tool to generate the lecture notes.

Happy note-taking!
