const createInventoryController = require("./inventoryController");
const StoreNotFoundError = require("../domain/storeNotFoundError");

describe("InventoryController", () => {
  let mockReq;
  let mockRes;
  let inventoryHealthService;
  let inventoryController;

  beforeEach(() => {
    mockReq = { query: {} };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    inventoryHealthService = { getStoreHealth: jest.fn() };
    inventoryController = createInventoryController({ inventoryHealthService });
  });

  describe("fetchStoreInventoryHealth", () => {
    it("shouldReturnTheHealthOfTheStore", () => {
      const health = { storeId: "store101", status: "HEALTHY", outOfStock: [], lowStock: [] };
      mockReq.query = { storeId: "store101" };
      inventoryHealthService.getStoreHealth.mockReturnValue(health);

      inventoryController.fetchStoreInventoryHealth(mockReq, mockRes);

      expect(inventoryHealthService.getStoreHealth).toHaveBeenCalledWith("store101");
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(health);
    });

    it("shouldRespondBadRequestWhenStoreIdIsMissing", () => {
      inventoryController.fetchStoreInventoryHealth(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({ message: "storeId is required" });
      expect(inventoryHealthService.getStoreHealth).not.toHaveBeenCalled();
    });

    it("shouldRespondNotFoundWhenStoreDoesNotExist", () => {
      mockReq.query = { storeId: "store999" };
      inventoryHealthService.getStoreHealth.mockImplementation(() => {
        throw new StoreNotFoundError("store999");
      });

      inventoryController.fetchStoreInventoryHealth(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({ message: "Store store999 not found" });
    });

    it("shouldRethrowUnexpectedErrors", () => {
      mockReq.query = { storeId: "store101" };
      inventoryHealthService.getStoreHealth.mockImplementation(() => {
        throw new Error("boom");
      });

      expect(() => inventoryController.fetchStoreInventoryHealth(mockReq, mockRes)).toThrow("boom");
    });
  });
});
