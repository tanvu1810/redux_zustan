import { useReducer } from "react";

type State = { value: number };
type Action = {
  type: "Increment" | "Decrement" | "Reset";
};
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "Increment":
      return { value: state.value + 1 };
    case "Decrement":
      return { value: state.value - 1 };
    case "Reset":
      return { value: 0 };
    default:
      return state;
  }
};

export function Apps() {
  const initialize = { value: 0 };
  const [count, dispatch] = useReducer(reducer, initialize);
  return (
    <>
      <div className="flex flex-col justify-center items-center min-h-screen bg-linear-to-br from-blue-100 to-purple-200">
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center w-80">
          <h1 className="text-2xl font-bold mb-6 text-gray-700">
            🎯 useReducer Counter
          </h1>

          <p className="text-4xl font-extrabold text-indigo-600 mb-8">
            {count.value}
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => dispatch({ type: "Increment" })}
              className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
            >
              ➕ Increment
            </button>

            <button
              onClick={() => dispatch({ type: "Decrement" })}
              className="px-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
            >
              ➖ Decrement
            </button>
          </div>

          <button
            onClick={() => dispatch({ type: "Reset" })}
            className="mt-6 px-5 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </>
  );
}
