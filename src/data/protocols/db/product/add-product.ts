import { Product } from "../../../../domain/models/product/product";
import {  AddProductModel} from "../../../../domain/usescase/product/add-product/add-product";

export interface AddProductRepository {
  addProduct(
    orderProduct: AddProductModel,
  ): Promise<Product>;
}
