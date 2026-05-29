export interface Ingredient {
  id: string;
  name: string;
  unit: string;
  stockActual: number;
  stockMinimo: number;
  category: 'verdura' | 'almacen' | 'limpieza' | 'carne';
  preferredSupplier: string;
}

export interface SupplierPrice {
  supplierName: string;
  pricePerUnit: number;
  deliveryDays: string;
  minOrder: number;
  rating: number;
}

export interface ComparisonItem {
  id: string;
  name: string;
  needed: number;
  unit: string;
  prices: SupplierPrice[];
}
