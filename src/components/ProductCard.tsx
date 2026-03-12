type ProductCardProps = {
  title: string;
  price: number;
  inStock: boolean;
};

export default function ProductCard(props: ProductCardProps) {
  const { title, price, inStock } = props;
  return (
    <div>
      <h4>Title: {title}</h4>
      <p>Price: ${price}</p>
      <p>{`${inStock ? "Available" : "Out of stock"}`}</p>
    </div>
  );
}
