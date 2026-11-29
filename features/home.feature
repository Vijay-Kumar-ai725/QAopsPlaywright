
@smoke
Feature: Home Page Functionality

  Scenario: Verify Home Page Headings

    Given User logged into home application
    Then Trending heading should be displayed
    And Originals heading should be displayed

  @regression
  Scenario: Verify Play Button

    Given User logged into home application
    Then Home play button should be visible

  @regression
  Scenario: Verify Contact Section

    Given User logged into home application
    Then Contact Us text should be displayed
