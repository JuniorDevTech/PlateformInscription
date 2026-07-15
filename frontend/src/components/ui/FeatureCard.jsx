export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow hover:shadow-md transition text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
        ✓
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
