import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
import { LoginPageFeatures } from "../componenets/splogin";

Given("I am on spoon", () => {
  cy.visit(Cypress.env('baseUrl'));
  cy.get("h3").should("contain.text", "Login to your account");
  cy.viewport(1920, 1080)
});

When("I Login into Admin account", () => {
  LoginPageFeatures.login()
});

Then("I can see Welcome text", () => {
  // cy.location("pathname").should('match', /\/board\/\d/);
  cy.get("p.color-deep-grey").should(
    "contain.text",
    "Hello Admin, Welcome to Spoon"
  );
  cy.get(".Toastify").should("contain.text", "Welcome Admin");
});
