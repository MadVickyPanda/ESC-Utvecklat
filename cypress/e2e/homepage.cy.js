describe("ESC homepage", () => {

  it("Webbsidan laddar", () => {
    cy.visit("/")
  })

  it("Visar texten Popular challenges", () => {
    cy.visit("/")
    cy.contains("Popular challenges right now").should("exist")
  })

  it("Logotypen finns", () => {
    cy.visit("/")
    cy.get(".logo").should("exist")
  })

})

