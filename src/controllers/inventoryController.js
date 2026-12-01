const StoreNotFoundError = require("../domain/storeNotFoundError");

const createInventoryController = ({ inventoryHealthService }) => ({
  fetchStoreInventoryHealth(req, res) {
    const { storeId } = req.query;
    if (!storeId) {
      return res.status(400).json({ message: "storeId is required" });
    }

    try {
      return res.status(200).json(inventoryHealthService.getStoreHealth(storeId));
    } catch (error) {
      if (error instanceof StoreNotFoundError) {
        return res.status(404).json({ message: error.message });
      }
      throw error;
    }
  },
});

module.exports = createInventoryController;
