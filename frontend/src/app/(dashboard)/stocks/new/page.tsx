import StockForm from '@/components/StockForm';

export default function NewStockPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Add New Stock</h1>
      <StockForm />
    </div>
  );
}
