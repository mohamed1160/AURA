import { PRODUCT_CATALOG, toShopProduct } from "./productCatalog";

// Curated demo catalog used when the API is unavailable.
export const MOCK_PRODUCTS = PRODUCT_CATALOG.map(toShopProduct);
