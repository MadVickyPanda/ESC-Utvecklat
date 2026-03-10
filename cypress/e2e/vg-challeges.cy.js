/// <reference types="cypress" />

describe("ESC Hacker Escape Room - VG Challenges page tests", () => {

  beforeEach(() => {
    // Besök challenges-sidan (Cypress använder baseUrl från config)
    cy.visit("/features.html")
  });

  // --- Test 1: Filter-element finns och kan interageras med ---
  it("Visar filter-element och knappar", () => {
    // Filter-knappen ska finnas
    cy.get(".filterBtn").should("exist").click()

    // Checkboxes finns
    cy.get("#online").should("exist")
    cy.get("#onsite").should("exist")

    // Tag-knappar finns
    cy.get("#web").should("exist")
    cy.get("#linux").should("exist")
    cy.get("#javascript").should("exist")

    // Rating reset-knapp finns
    cy.get("#resetRating").should("exist")
  });

  // --- Test 2: Navigering mellan startsidan och challenges ---
  it("Navigerar från startsidan till challenges-sidan", () => {
    cy.visit("/")
    cy.contains("Online challenges").click()

    // Kontrollera att vi hamnar på rätt URL
    cy.url().should("include", "features.html")

    // Kontrollera att 'Our Challenges' finns
    cy.contains("Our Challenges").should("exist")
  });

  // --- Test 3: Sökning med keyword som kan ge rätt/fel ---
  it("Sökning på keyword fungerar", () => {
    // Öppna filterpanelen först
    cy.get(".filterBtn").click()

    // Skriv ett keyword som finns
    cy.get("#typing").clear().type("Web{enter}")

    // Kontrollera att minst ett kort visas
    cy.get("#cards-container").children().should("exist")

    // Skriv ett keyword som inte finns
    cy.get("#typing").clear().type("abcxyz{enter}")

    // Kontrollera att info-meddelande visas
    cy.get("#info").should("contain.text", "No match found")
  });

  // --- Test 4: Klicka på taggar filtrerar korrekt ---
  it("Tag-filter fungerar", () => {
    cy.get(".filterBtn").click()

    cy.get("#web").click()
    cy.get("#cards-container").children().should("exist")

    cy.get("#ssh").click()
    // Kan ge 0 resultat beroende på data → info ska visas
    cy.get("#info").should("exist")
  });

  // --- Test 5: Checkbox Online/On-site filter ---
  it("Online / On-site filter fungerar", () => {
    cy.get(".filterBtn").click()

    cy.get("#online").check()
    cy.get("#cards-container").children().should("exist")

    cy.get("#onsite").check()
    cy.get("#cards-container").children().should("exist")

    // Avmarkera båda → alla kort ska visas
    cy.get("#online").uncheck()
    cy.get("#onsite").uncheck()
    cy.get("#cards-container").children().should("exist")
  });

});