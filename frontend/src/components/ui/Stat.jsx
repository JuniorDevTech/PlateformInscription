export default function Stat({ value, label }) {
  return (
    <div>
      <p className="text-2xl font-bold text-blue-600"> {value} </p>
      <p className="text-sm text-gray-500"> {label} </p>
    </div>
  );
}
