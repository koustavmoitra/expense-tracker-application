import ExpenseCard from './ExpenseCard';
import EmptyState from './EmptyState';

const ExpenseList = ({ expenses, onEdit, onDelete }) => {
  if (!expenses.length) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-3 max-h-[430px] overflow-y-auto pr-1">
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ExpenseList;
