type ProductApi = {
  id: string;
  title: string;
  description: string;
  category: {
    name: string;
  };
};

type Product = {
  id: string;
  title: string;
  description: string;
  categoryName: string;
};

export type { ProductApi, Product };
