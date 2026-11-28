# Niv AI

A starter Hebrew chat website with:
- Responsive ChatGPT-inspired interface
- Text chat through a private server endpoint
- Browser speech-to-text (availability depends on browser/device)
- Conversation history stored locally in the browser

## What you need
- Node.js 20 or newer
- An OpenAI API key, configured by a parent/guardian if payment or account setup is needed

## Run locally
1. Extract this ZIP.
2. Open a terminal in the `niv-ai` folder.
3. Run `npm install`.
4. Copy `.env.example` to a new file named `.env`.
5. Put the API key in `.env` after `OPENAI_API_KEY=`.
6. Run `npm start`.
7. Open `http://localhost:3000`.

Never share your `.env` file or publish your API key. Do not put the key in files inside `public`.

## Notes
- API usage may cost money. Set a spending limit where available and ask a parent/guardian to handle account and billing setup.
- Voice input uses the browser's Web Speech API and is not supported in every browser.
- Voice output can be added next with the browser's speech synthesis API.
- Chat history is saved only in the current browser on this device. It is not synced between devices.
