"use client";
import type { Encounter } from "../../types/encounters";

export default function Results({ encounters }: { encounters: Encounter[] }) {
  return (
    <>
      <div className="justify-items-center mt-3">
        <h2 className="text-2xl font-bold text-black mb-4 font-['Poppins']">
          Pokémon Encounter Locations
        </h2>
        <table className="w-full table-fixed border-collapse border border-gray-200 text-left text-sm">
          <thead className="text-gray-700">
            <tr className="bg-black text-yellow-400 font-['Poppins']">
              <th className="border border-gray-200 px-4 py-2">ID</th>
              <th className="border border-gray-200 px-4 py-2">Location</th>
              <th className="border border-gray-200 px-4 py-2">Version</th>
              <th className="border border-gray-200 px-4 py-2">Chance</th>
            </tr>
          </thead>
          <tbody>
            {encounters.length > 0 ? (
              encounters.map((encounter, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-yellow-50 transition font-['Poppins']`}
                >
                  <td className="border border-gray-200 px-4 py-2">
                    {index + 1}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {encounter.location_area.name}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {encounter.version_details.map((versionDetail, idx) => (
                      <div key={idx} className="text-left">
                        {versionDetail.version.name}
                      </div>
                    ))}
                  </td>
                  <td className="border border-gray-200 px-4 py-2">
                    {encounter.version_details.map((versionDetail, idx) => (
                      <div key={idx} className="text-left">
                        {versionDetail.max_chance}
                      </div>
                    ))}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500 font-medium italic"
                >
                  No location results found 🚫
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
