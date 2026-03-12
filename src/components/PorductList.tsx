type Product = {
  id: number;
  name: string;
  price: number;
};
const DATA: Product[] = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 30000 },
];

export default function ProductList() {
  return (
    <div>
      {DATA.map((item) => {
        return <p key={item.id}>{item.name}</p>;
      })}
    </div>
  );
}
