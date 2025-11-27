import { formatCurrency } from '../utils/formatCurrency';

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const { id, title, amount, date, category, notes } = expense;

  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  return (
    <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-950 border border-zinc-800 rounded-2xl px-3 py-3 md:px-4 md:py-3">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-sm md:text-[15px] font-medium truncate">
            {title}
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-400 capitalize">
            {category || 'Uncategorized'}
          </span>
        </div>
        <p className="text-xs text-zinc-400 mb-1">{formattedDate}</p>
        {notes && (
          <p className="text-xs text-zinc-400 line-clamp-2">{notes}</p>
        )}
      </div>

      <div className="flex flex-col items-end justify-between gap-2">
        <p className="text-sm md:text-base font-semibold text-mustard">
          {formatCurrency(amount)}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(expense)}
            className="text-[11px] px-2.5 py-1 rounded-full border border-zinc-700 text-zinc-200 hover:bg-zinc-800 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(id)}
            className="text-[11px] px-2.5 py-1 rounded-full border border-red-500/60 text-red-400 hover:bg-red-500/10 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default ExpenseCard;
