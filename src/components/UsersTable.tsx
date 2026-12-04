export default function UsersTable() {
  return (
    <div className="overflow-x-auto rounded border border-zinc-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-100">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Name
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Email
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={3} className="px-4 py-6 text-center text-zinc-500">
              No users to display.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
