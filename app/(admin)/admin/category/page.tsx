import Link from "next/link";

const Category = () => {
  const category = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
  ];
  return (
    <div>
      {category.map((item) => (
        <div key={item.id}>
          <Link href={`/admin/category/${item.id}`}>
            {item.name}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Category;
