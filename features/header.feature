
@smoke
Feature: Header Section Functionality

  Scenario: Verify Header Elements Visibility

    Given User logged into header application

    Then Movies logo should be visible

    And Home menu should be visible

    And Popular menu should be visible

    And Search button should be visible

    And Avatar should be visible


  @regression
  Scenario: Verify Header Navigation

    Given User logged into header application

    When User clicks Home menu

    And User clicks Popular menu

    And User clicks Search button

    And User clicks Profile avatar

    Then Header navigation should work successfully
