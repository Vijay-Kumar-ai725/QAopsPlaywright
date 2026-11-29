@regression
Feature: Login Functionality

  Scenario Outline: Login Validation

    Given User navigates to login page

    When User enters username "<username>"

    And User enters password "<password>"

    And User clicks login button

    Then Login result should be "<result>"

    Examples:
      | username | password   | result  |
      | rahul     | rahul@2021 | success |
      | rahul     | wrong      | failure |
      | wrong     | rahul@2021 | failure |
