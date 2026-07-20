export interface DeleteProductByIdRepository {
  deleteById(id: number, accountId?: number): Promise<string>;
}
