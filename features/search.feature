
@smoke
Feature: Search Functionality

  Scenario: Search Valid Movies

    Given User logged into search application

    When User opens search page

    And User searches for "TITANIC"

    Then One movie result should be displayed

    When User clears search box

    And User searches for "LUCA"

    Then One movie result should be displayed


  @regression
  Scenario: Search Invalid Movie

    Given User logged into search application

    When User opens search page

    And User searches for "HIMBGH"

    Then Search error image should be displayed

    And Search error message should be displayed
