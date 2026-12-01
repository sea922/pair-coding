const seedStoreRepository = require("./seedStoreRepository");

describe("SeedStoreRepository", () => {
  it("shouldFindAnExistingStoreById", () => {
    expect(seedStoreRepository.findStoreById("store101").outletId).toBe("store101");
  });

  it("shouldReturnUndefinedForAnUnknownStore", () => {
    expect(seedStoreRepository.findStoreById("store999")).toBeUndefined();
  });

  it("shouldReturnOnlyTheProductsSoldByTheStore", () => {
    const products = seedStoreRepository.findProductsByStoreId("store101");

    expect(products.map((product) => product.productId)).toEqual(["product101", "product102", "product103"]);
  });

  it("shouldReturnNoProductsForAStoreWithoutInventory", () => {
    expect(seedStoreRepository.findProductsByStoreId("store102")).toEqual([]);
  });
});
