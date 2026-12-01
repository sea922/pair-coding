const GroceryProduct = require("./groceryProduct");

const buildProduct = (availableStock, threshold = 10) =>
  new GroceryProduct("product101", "Wheat Bread", 10.5, 9.99, 0.5, 7, threshold, availableStock, null);

describe("GroceryProduct", () => {
  describe("isOutOfStock", () => {
    it("shouldBeOutOfStockWhenNoStockIsAvailable", () => {
      expect(buildProduct(0).isOutOfStock()).toBe(true);
    });

    it("shouldNotBeOutOfStockWhenAtLeastOneUnitIsAvailable", () => {
      expect(buildProduct(1).isOutOfStock()).toBe(false);
    });
  });

  describe("isLowStock", () => {
    it("shouldBeLowStockWhenStockIsBelowThreshold", () => {
      expect(buildProduct(9, 10).isLowStock()).toBe(true);
    });

    it("shouldBeLowStockWhenStockEqualsThreshold", () => {
      expect(buildProduct(10, 10).isLowStock()).toBe(true);
    });

    it("shouldNotBeLowStockWhenStockIsAboveThreshold", () => {
      expect(buildProduct(11, 10).isLowStock()).toBe(false);
    });

    it("shouldNotBeLowStockWhenOutOfStock", () => {
      expect(buildProduct(0, 10).isLowStock()).toBe(false);
    });
  });
});
