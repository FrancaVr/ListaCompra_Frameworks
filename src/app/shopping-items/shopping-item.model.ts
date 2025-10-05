export interface ShoppingItem {
  id: string;
  nome: string;
  quantidade: number;
  unidade: string;
  categoria: string;
  comprado: boolean;
}

export interface NewShoppingItemData {
  nome: string;
  quantidade: number;
  unidade: string;
  categoria: string;
}
