# Workflow repo for the CA
My Project

This is a basic project that sets up a workflow with some tools to help with coding and testing. It's got some scripts and a couple of tests so you can try out things like linting and running tests.

Getting Started

Install everything:
Just run npm install in the project folder. That will get all the needed packages.

Run the dev script:
If you want to see things live, you can run npm run dev. This will watch for changes and rebuild the CSS.

Running Tests
Unit Tests

We use Vitest for unit testing. To run them, just do:

npm test


This will check the JavaScript functions to make sure they work as expected.

End-to-End Tests

We also set up Playwright for end-to-end tests. Make sure your app is running locally on http://localhost:3000 before running them. Then just run:

npx playwright test


This will test the login and navigation.

Environment Variables

You need a .env file with some variables for the login test. We made a .env.example file to show you what to put in there. Just copy it and fill in your own email and password.

Linting and Formatting

We use ESLint and Prettier to keep the code neat. There's also a Husky hook so that every time you commit, it checks and formats the code for you.

Thank you 