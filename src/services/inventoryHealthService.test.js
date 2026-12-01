const createInventoryHealthService = require("./inventoryHealthService");
const inventoryHealthRules = require("./inventoryHealthRules");
const StoreNotFoundError = require("../domain/storeNotFoundError");
const GroceryProduct = require("../domain/groceryProduct");

const buildProduct = (productId, availableStock, threshold = 10) =>
  new GroceryProduct(productId, `Name of ${productId}`, 10.5, 9.99, 0.5, 7, threshold, availableStock, null);

const buildService = ({ storeExists = true, products = [] } = {}) =>
  createInventoryHealthService({
    storeRepository: {
      findStoreById: (storeId) => (storeExists ? { outletId: storeId } : undefined),
      findProductsByStoreId: () => products,
    },
    rules: inventoryHealthRules,
  });

describe("InventoryHealthService", () => {
  it("shouldReportHealthyWhenStoreHasNoProducts", () => {
    const report = buildService().getStoreHealth("store101");

    expect(report).toEqual({ storeId: "store101", status: "HEALTHY", outOfStock: [], lowStock: [] });
  });

  it("shouldReportHealthyWhenEveryProductIsAboveThreshold", () => {
    const service = buildService({ products: [buildProduct("product101", 30)] });

    expect(service.getStoreHealth("store101").status).toBe("HEALTHY");
  });

  it("shouldListLowStockProductsAndWarn", () => {
    const service = buildService({ products: [buildProduct("product101", 8, 10)] });

    const report = service.getStoreHealth("store101");

    expect(report.status).toBe("WARNING");
    expect(report.lowStock).toEqual([{ productId: "product101", productName: "Name of product101", availableStock: 8, threshold: 10 }]);
    expect(report.outOfStock).toEqual([]);
  });

  it("shouldListOutOfStockProductsOnlyOnceAndWarn", () => {
    const service = buildService({ products: [buildProduct("product102", 0, 10)] });

    const report = service.getStoreHealth("store101");

    expect(report.status).toBe("WARNING");
    expect(report.outOfStock.map((summary) => summary.productId)).toEqual(["product102"]);
    expect(report.lowStock).toEqual([]);
  });

  it("shouldThrowStoreNotFoundWhenStoreDoesNotExist", () => {
    const service = buildService({ storeExists: false });

    expect(() => service.getStoreHealth("store999")).toThrow(StoreNotFoundError);
  });
});
