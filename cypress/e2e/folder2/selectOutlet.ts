import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
import { LoginPageFeatures } from "../componenets/splogin";

Given("I am logged in", () => {
  cy.visit(Cypress.env('baseUrl'));
  cy.get("h3").should("contain.text", "Login to your account");
  cy.viewport(1920, 1080)
  LoginPageFeatures.login();
  cy.get(".Toastify").should("contain.text", "Welcome Admin");
});

When("I open the dropdown", () => {
cy.get('button.ant-dropdown-trigger').click();
cy.get('[title="Switch to outlet Go Healthy"] span').click();
// cy.xpath('//*[@id="root"]/nav/div[1]/div[2]/div[1]/div/button/span[1]')
cy.xpath('//button[text()="Click me"]').click();

});

Then("I select the own outlet", () => {
  
});
