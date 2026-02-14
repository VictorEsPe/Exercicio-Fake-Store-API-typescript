const apiLink: string = "https://fakestoreapi.com/products";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(apiLink);

  if (!response.ok) {
    throw new Error("Erro ao realizar a requisição");
  }

  return await response.json();
};

const showProducts = async (): Promise<void> => {
  try {
    const products = await getProducts();

    products.forEach((product) => {
      console.log(`
            Produto N° ${product.id}:
            ${product.title}
            Preço: $${product.price}
            ------------------------------    
        `);
    });
  } catch (error) {
    console.error("Houve um erro ao buscar os produtos:", error);
  }
};

showProducts();
