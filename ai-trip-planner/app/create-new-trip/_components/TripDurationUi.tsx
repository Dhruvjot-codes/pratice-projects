import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

// 🔹 Reusable counter component
export const TripDayCounter = ({
  value,
  onIncrement,
  onDecrement,
}: {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
}) => {
  return (
    <div className="flex items-center gap-4 bg-gray-100 rounded-lg p-3 shadow-md">
      <button
        onClick={onDecrement}
        className="bg-red-500 text-black rounded-full p-2 hover:bg-red-600"
        title="Decrease days"
      >
        <Minus size={20} />
      </button>
      <span className="text-2xl font-bold w-10 text-black text-center">{value}</span>
      <button
        onClick={onIncrement}
        className="bg-green-500 text-black rounded-full p-2 hover:bg-green-600"
        title="Increase days"
      >
        <Plus size={20} />
      </button>
    </div>
  );
};

// 🔹 Main Trip Duration UI
export default function TripDurationUi({
  onSelectedOption,
}: {
  onSelectedOption: (value: string) => void;
}) {
  const [days, setDays] = useState<number>(1);

  const handleMinus = () => {
    if (days > 1) setDays((prev) => prev - 1);
  };

  const handlePlus = () => {
    setDays((prev) => prev + 1);
  };
// Remove misplaced code related to message and showTripDurationCounter
// Define handleConfirm inside the component, with access to days state

  const handleConfirm = () => {
    onSelectedOption(`${days} days`);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-6">
      <h2 className="text-lg font-semibold">How many days is your trip?</h2>

      {/* Counter component */}
      <TripDayCounter
        value={days}
        onIncrement={handlePlus}
        onDecrement={handleMinus}
      />

      <button
        onClick={handleConfirm}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Confirm
      </button>
    </div>
  );
}
function onSelectedOption(arg0: string) {
    throw new Error("Function not implemented.");
}

// Remove this redundant function definition, as onSelectedOption is passed as a prop.
