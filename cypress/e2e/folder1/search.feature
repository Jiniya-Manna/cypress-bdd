Feature: Search functionality

  Scenario: Search Cypress Docs
    Given I am on google
    When I search for Cypress
    Then I can see 'Documentation' option for Cypress
