Feature: Login functionality

  Scenario: Login Spoon Admin
    Given I am on spoon
    When I Login into Admin account
    Then I can see Welcome text
