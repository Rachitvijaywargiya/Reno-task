"use client";
import { useEffect, useState } from "react";
import SchoolCard from "@/components/SchoolCard";

type School = {
  id: number;
  name: string;
  address: string;
  city: string;
  image: string;
};

export default function ShowSchools() {
  const [schools, setSchools] = useState<School[]>([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/schools");
      const data = await res.json();
      setSchools(Array.isArray(data) ? data : []);
    }
    fetchData();
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 background-cover">
      {schools.map((school) => (
        <SchoolCard key={school.id} school={school} />
      ))}
    </div>
  );
}
