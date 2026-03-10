const { defineConfig } = require("cypress");

const environments = {
  local: "http://localhost:3000",
  github: "https://madvickypanda.github.io/ESC-Utvecklat/"
};

const env = process.env.TEST_ENV || "local";

module.exports = defineConfig({
  e2e: {
    baseUrl: environments[env],

    setupNodeEvents(on, config) {
      console.log("Running tests against:", environments[env]);
    },
  },
});