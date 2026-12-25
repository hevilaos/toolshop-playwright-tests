Feature: Shopping cart

  @CART-001
  Scenario: An added product appears in the cart
    Given the product details page for "Combination Pliers" is displayed
    When the product is added to the cart
    Then "Combination Pliers" should appear in the cart

