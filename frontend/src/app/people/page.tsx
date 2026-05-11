import { PeopleTable } from "@/components/PeopleTable";

export const metadata = { title: "People | RegSystem" };

export default function PeoplePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Registered People</h1>
      <PeopleTable />
    </div>
  );
}
