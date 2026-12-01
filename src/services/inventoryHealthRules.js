const inventoryHealthRules = [
  { category: "outOfStock", matches: (product) => product.isOutOfStock() },
  { category: "lowStock", matches: (product) => product.isLowStock() },
];

module.exports = inventoryHealthRules;
