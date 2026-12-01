const FoodProduct = require("./foodProduct");
const Product = require("./product");

describe("FoodProduct", () => {
    test("should create a FoodProduct", () => {
        const foodProduct = new FoodProduct("1", "Pizza", 12.99);
        expect(foodProduct).toBeInstanceOf(FoodProduct);
        expect(foodProduct).toBeInstanceOf(Product);
        expect(foodProduct.productId).toBe("1");
        expect(foodProduct.productName).toBe("Pizza");
        expect(foodProduct.mrp).toBe(12.99);
    });
});