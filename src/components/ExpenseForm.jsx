import { useEffect, useState } from 'react';
import { CATEGORIES } from '../utils/categories';

const defaultFormState = {
  title: '',
  amount: '',
  date: '',
  category: '',
  notes: '',
};

const ExpenseForm = ({ onSubmit, initialData, mode = 'add', onCancel }) => {
  const [formData, setFormData] = useState(defaultFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title ?? '',
        amount: String(initialData.amount ?? ''),
        date: initialData.date ?? '',
        category: initialData.category ?? '',
        notes: initialData.notes ?? '',
      });
    } else {
      setFormData(defaultFormState);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required.';
    if (!formData.amount) {
      newErrors.amount = 'Amount is required.';
    } else if (Number(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than zero.';
    }
    if (!formData.date) newErrors.date = 'Date is required.';
    if (!formData.category) newErrors.category = 'Category is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const normalizedExpense = {
      ...initialData,
      title: formData.title.trim(),
      amount: Number(formData.amount),
      date: formData.date,
      category: formData.category,
      notes: formData.notes.trim(),
    };

    onSubmit(normalizedExpense);
    if (mode === 'add') {
      setFormData(defaultFormState);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 md:p-5 shadow-soft"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm md:text-base font-semibold">
          {mode === 'add' ? 'Add Expense' : 'Edit Expense'}
        </h2>
        <span className="inline-flex items-center gap-1 text-[10px] md:text-xs text-white">
          <span className="inline-block w-2 h-2 rounded-full bg-mustard" />
          Required fields marked with *
        </span>
      </div>

      {/* Title */}
      <div className="space-y-1">
        <label className="text-xs md:text-sm text-zinc-200" htmlFor="title">
          Title *
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Dinner at restaurant"
          className="w-full text-sm bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 outline-none focus:border-mustard focus:ring-2 focus:ring-mustard/40 placeholder:text-zinc-500"
        />
        {errors.title && (
          <p className="text-[11px] text-red-400">{errors.title}</p>
        )}
      </div>

      {/* Amount & Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs md:text-sm text-zinc-200" htmlFor="amount">
            Amount (₹) *
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            placeholder="e.g. 500"
            className="w-full text-sm bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 outline-none focus:border-mustard focus:ring-2 focus:ring-mustard/40 placeholder:text-zinc-500"
          />
          {errors.amount && (
            <p className="text-[11px] text-red-400">{errors.amount}</p>
          )}
        </div>
        <div className="space-y-1">
          <label className="text-xs md:text-sm text-zinc-200" htmlFor="date">
            Date *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full text-sm bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 outline-none focus:border-mustard focus:ring-2 focus:ring-mustard/40"
          />
          {errors.date && (
            <p className="text-[11px] text-red-400">{errors.date}</p>
          )}
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1">
        <label
          className="text-xs md:text-sm text-zinc-200"
          htmlFor="category"
        >
          Category *
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full text-sm bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 outline-none focus:border-mustard focus:ring-2 focus:ring-mustard/40"
        >
          <option value="">Select a category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-[11px] text-red-400">{errors.category}</p>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-1">
        <label className="text-xs md:text-sm text-zinc-200" htmlFor="notes">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Add any extra details..."
          className="w-full text-sm bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 outline-none focus:border-mustard focus:ring-2 focus:ring-mustard/40 placeholder:text-zinc-500 resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs md:text-sm px-3 py-2 rounded-xl border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="text-xs md:text-sm px-4 py-2.5 rounded-xl bg-mustard text-white font-semibold hover:brightness-110 active:scale-95 transition"
        >
          {mode === 'add' ? 'Add Expense' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

export default ExpenseForm;
