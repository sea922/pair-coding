const SeedData = require("../seedData/seedData");

const seedStoreRepository = {
  findStoreById(storeId) {
    return [SeedData.store101, SeedData.store102].find((store) => store.outletId === storeId);
  },

  findProductsByStoreId(storeId) {
    return SeedData.groceryProducts.filter((product) => product.store.outletId === storeId);
  },
};

module.exports = seedStoreRepository;
