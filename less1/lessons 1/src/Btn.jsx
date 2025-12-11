export default function Btn({ num, setNum }) {
  return (
    <div className="flex gap-4 mt-4">
      <button
        className="px-4 py-2 rounded-lg bg-gray-800 text-white text-xl"
        onClick={() => setNum(num + 1)}
      >
        +
      </button>

      <button
        className="px-4 py-2 rounded-lg bg-gray-800 text-white text-xl"
        onClick={() => setNum(num - 1)}
      >
        -
      </button>

      <button
        className="px-4 py-2 rounded-lg bg-gray-800 text-white text-xl"
        onClick={() => setNum(0)}
      >
        reset
      </button>
    </div>
  );
}
