const StoreNotFoundError = require("../domain/storeNotFoundError");

const toSummary = ({ productId, productName, availableStock, threshold }) => ({
  productId,
  productName,
  availableStock,
  threshold,
});

const createInventoryHealthService = ({ storeRepository, rules }) => ({
  getStoreHealth(storeId) {
    if (!storeRepository.findStoreById(storeId)) {
      throw new StoreNotFoundError(storeId);
    }

    const emptyReport = Object.fromEntries(rules.map(({ category }) => [category, []]));
    const report = storeRepository
      .findProductsByStoreId(storeId)
      .reduce((currentReport, product) => {
        const matchedRule = rules.find((rule) => rule.matches(product));
        if (!matchedRule) return currentReport;
        return {
          ...currentReport,
          [matchedRule.category]: [...currentReport[matchedRule.category], toSummary(product)],
        };
      }, emptyReport);

    const hasIssues = Object.values(report).some((summaries) => summaries.length > 0);
    return { storeId, status: hasIssues ? "WARNING" : "HEALTHY", ...report };
  },
});

module.exports = createInventoryHealthService;
