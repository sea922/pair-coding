class StoreNotFoundError extends Error {
  constructor(storeId) {
    super(`Store ${storeId} not found`);
    this.name = "StoreNotFoundError";
  }
}

module.exports = StoreNotFoundError;
