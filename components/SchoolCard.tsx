type School = {
  id: number;
  name: string;
  address: string;
  city: string;
  image: string;
};

export default function SchoolCard({ school }: { school: School }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <img
        src={school.image || "/default.png"}
        alt={school.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-2">{school.name}</h2>
        <p className="text-sm text-gray-600">{school.address}, {school.city}</p>
      </div>
    </div>
  );
}