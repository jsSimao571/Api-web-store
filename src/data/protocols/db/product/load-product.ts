import { Product,ProductModel } from "../../../../domain/models/product/product";


export interface LoadProductRepository {
  getAllProduct(accountId?: number): Promise<ProductModel[]>;
}

export interface LoadProductRepository {
  getOneProduct(
    id: number,
    accountId?: number,
  ): Promise<ProductModel>;
}

/* export interface LoadProductRankingRepository {
  getProductRankingByPeriod(
    filter: DeliveryRankingFilter,
  ): Promise<DeliveryRankingPaginatedModel>;
} */
