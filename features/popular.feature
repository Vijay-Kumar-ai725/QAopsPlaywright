
@smoke
Feature: Popular Page Functionality

  Scenario: Verify Popular Movies Displayed

    Given User logged into popular application

    When User opens popular page

    Then Popular movies should be displayed
