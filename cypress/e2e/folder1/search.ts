import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";

Given("I am on google", () => {
  cy.visit("https://www.google.com/");
});

When("I search for Cypress", () => {
  cy.get("[aria-label='Search']").type("Cypress").type("{enter}");
});

Then("I can see 'Documentation' option for Cypress", () => {
  // cy.location("pathname").should('match', /\/board\/\d/);
  cy.get("[href='https://docs.cypress.io/guides/overview/why-cypress']").should(
    "contain.text",
    "Documentation"
  );
});
