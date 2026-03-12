import { useState } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
};
export default function ShoppingCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddItem = () => {
    setCart((prev) => [
      ...prev,
      { id: Date.now(), name: "Laptop", price: 50000 },
    ]);
  };

  return (
    <div>
      <p>Shopping cart</p>
      <button onClick={handleAddItem}>Add item</button>
      <ul>
        {cart?.map((item) => {
          return (
            <li key={item.id}>
              <p>{item.name}</p>
              <p>{item.price}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
