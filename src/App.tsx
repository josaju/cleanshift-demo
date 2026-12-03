import { employees } from "./data/employees";
import { shifts } from "./data/shifts";
import { useState } from "react";
function App() {
const [allShifts, setAllShifts] = useState(shifts);
const [allEmployees, setAllEmployees] =
  useState(employees);

const [successMessage, setSuccessMessage] =
  useState("");

const [selectedShift, setSelectedShift] =
  useState(allShifts[0]);
const assignedEmployee = allEmployees.find(
  (employee) => employee.id === selectedShift.employeeId
);
const replacements = allEmployees.filter(
  (employee) =>
    employee.id !== selectedShift.employeeId &&
    employee.available &&
    employee.skills.includes(
      selectedShift.requiredSkill
    )
);
const [showReplacements, setShowReplacements] =
  useState(false);
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800">
          CleanShift
        </h1>

        <p className="mt-1 text-slate-500">
          Poissaolojen hallinta ja vuorojen uudelleenjärjestely
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-3 text-xl font-semibold">
            Työntekijät
          </h2>

          {allEmployees.map((employee) => (
            <div
              key={employee.id}
              className="mb-2 rounded border p-2"
            >
            <div className="flex justify-between">
              <span>{employee.name}</span>

              <span
                className={`rounded-full px-2 py-1 text-xs ${
                  employee.available
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {employee.available ? "Saatavilla" : "Poissa"}
              </span>
            </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-3 text-xl font-semibold">
            Vuorot
          </h2>

          {allShifts.map((shift) => (
            <div
              key={shift.id}
              onClick={() => {
                setSelectedShift(shift);
                setShowReplacements(false);
                setSuccessMessage("");
              }}
              className={`mb-3 cursor-pointer rounded-lg border p-3 transition-all hover:border-blue-400 hover:bg-blue-50 ${
                selectedShift.id === shift.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-slate-200"
              }`}
            >
              <div className="font-medium">
                {shift.site}
              </div>

              <div className="text-sm text-gray-600">
                {shift.date}
              </div>

              <div className="text-sm text-gray-500">
              {shift.start} - {shift.end}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-3 text-xl font-semibold">
            Vuoron tiedot
          </h2>

          <p>
            <strong>Kohde:</strong>
            {" "}
            {selectedShift.site}
          </p>

          <p>
            <strong>Päivämäärä:</strong>
            {" "}
            {selectedShift.date}
          </p>

          <p>
            <strong>Aika:</strong>
            {" "}
            {selectedShift.start}
            {" - "}
            {selectedShift.end}
          </p>

          <p>
            <strong>Vaadittu osaaminen:</strong>
            {" "}
            {selectedShift.requiredSkill}
          </p>

          <p>
            <strong>Työntekijä:</strong>{" "}
            {assignedEmployee?.name}
          </p>

          <button
            onClick={() => {
              setSuccessMessage("");

              setAllEmployees(
                allEmployees.map((employee) =>
                  employee.id === selectedShift.employeeId
                    ? {
                        ...employee,
                        available: false,
                      }
                    : employee
                )
              );

              setShowReplacements(true);
            }}
            className="mt-5 w-full rounded-lg bg-red-600 px-4 py-3 font-medium text-white transition hover:bg-red-700"
          >
            
            Merkitse sairaaksi
          </button>
          {successMessage && (
            <div className="mt-3 rounded-lg border border-green-300 bg-green-50 p-3 text-green-700">
              ✅ {successMessage}
            </div>
          )}

          {showReplacements && (
            <div className="mt-4">
              <h3 className="font-semibold">
                Mahdolliset korvaajat
              </h3>

              {replacements.length === 0 && (
                <div className="mt-2 rounded bg-red-100 p-3 text-red-700">
                  Ei sopivia korvaajia löydetty.
                  Vuoro vaatii manuaalista käsittelyä.
                </div>
              )}

              {replacements.map((employee) => (
                <div
                  key={employee.id}
                  onClick={() => {
                    const updatedShifts = allShifts.map((shift) =>
                      shift.id === selectedShift.id
                        ? {
                            ...shift,
                            employeeId: employee.id,
                          }
                        : shift
                    );

                    setAllShifts(updatedShifts);

                    setSelectedShift({
                      ...selectedShift,
                      employeeId: employee.id,
                    });
                    setSuccessMessage(
                      `Vuoro siirretty onnistuneesti ${employee.name}`
                    );

                    setShowReplacements(false);
                  }}
                  className="mt-2 cursor-pointer rounded border p-2 hover:bg-green-100"
                >
                  {employee.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;