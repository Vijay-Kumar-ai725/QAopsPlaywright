
@regression
Feature: Movie Details Functionality

  Scenario: Verify Dune Movie Details

    Given User logged into movie details application

    When User opens Dune movie details

    Then Movie title should be Dune

    And Movie duration should be 2h 35m

    And Movie rating should be U/A

    And Movie release year should be 2021

    And Movie details play button should be visible

    And Genre heading should be displayed

    And Audio heading should be displayed

    And Rating heading should be displayed
