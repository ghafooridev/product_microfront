import { useStore } from "@microfront/store";

export default function App() {
  const list = useStore((state) => state.products);
  console.log("list", list);

  return (
    <div>
      <h1>This is the cart </h1>
      <div style={{ backgroundColor: "gray", width: 300, height: 300 }}>
        {list.map((item) => {
          return <p>{item.name}</p>;
        })}
      </div>
    </div>
  );
}
