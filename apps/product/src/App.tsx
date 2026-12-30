import { initData, useStore } from "@microfront/store";

export default function App() {
  const add = useStore((state) => state.add);
  const list = useStore((state) => state.products);
  console.log("list1", list);
  return (
    <div>
      <h1>This is the product </h1>
      <div>
        {initData?.map((item) => {
          return (
            <div>
              <p>
                {item.id} - {item.name} - {item.quantity}
              </p>
              <button onClick={() => add(item)}>add to cart</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
