export default function Loading() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Loading Transactions...
      </h1>

      <div className="animate-pulse space-y-4">
        <div className="h-10 bg-gray-300 rounded" />

        <div className="h-10 bg-gray-300 rounded" />

        <div className="h-10 bg-gray-300 rounded" />
      </div>
    </div>
  );
}