import { useMemo, useState } from 'react';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ChartView from './components/ChartView';
import Modal from './components/Modal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { formatCurrency } from './utils/formatCurrency';

const createExpenseId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

function App() {
  const [expenses, setExpenses] = useLocalStorage('expenses', []);
  const [editingExpense, setEditingExpense] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleAddExpense = (expenseData) => {
    const newExpense = {
      ...expenseData,
      id: createExpenseId(),
      createdAt: new Date().toISOString(),
    };

    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleEditClick = (expense) => {
    setEditingExpense(expense);
    setIsEditModalOpen(true);
  };

  const handleUpdateExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === updatedExpense.id ? updatedExpense : exp))
    );
    setIsEditModalOpen(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
    if (editingExpense?.id === id) {
      setIsEditModalOpen(false);
      setEditingExpense(null);
    }
  };

  const totalAmount = useMemo(
    () => expenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0),
    [expenses]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-zinc-950 text-slate-100">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Top: Form + Summary */}
        <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4 md:gap-6 items-start">
          <ExpenseForm mode="add" onSubmit={handleAddExpense} />

          <div className="space-y-4">
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 md:p-5 shadow-soft flex flex-col gap-4">
              <div>
                <h2 className="text-sm md:text-base font-semibold mb-1">
                  Summary
                </h2>
                <p className="text-xs md:text-sm text-zinc-400">
                  Simple overview of your spending.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-3 py-3 flex flex-col justify-between">
                  <p className="text-[11px] text-zinc-400 mb-1">
                    Total Expenses
                  </p>
                  <p className="text-lg md:text-xl font-semibold text-mustard">
                    {formatCurrency(totalAmount)}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-3 py-3 flex flex-col justify-between">
                  <p className="text-[11px] text-zinc-400 mb-1">
                    Number of Records
                  </p>
                  <p className="text-lg md:text-xl font-semibold">
                    {expenses.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom: List + Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4 md:gap-6 items-start">
          <section className="border border-zinc-800 rounded-2xl p-4 md:p-5 bg-zinc-950">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div>
                <h2 className="text-sm md:text-base font-semibold">
                  Recent Expenses
                </h2>
                <p className="text-xs md:text-sm text-zinc-400">
                  Manage, edit or delete your expenses.
                </p>
              </div>
            </div>

            <ExpenseList
              expenses={expenses}
              onEdit={handleEditClick}
              onDelete={handleDeleteExpense}
            />
          </section>

          <ChartView expenses={expenses} />
        </section>
      </main>

      {/* Edit Expense Modal */}
      <Modal
        isOpen={isEditModalOpen}
        title="Edit Expense"
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingExpense(null);
        }}
      >
        {editingExpense && (
          <ExpenseForm
            mode="edit"
            initialData={editingExpense}
            onSubmit={handleUpdateExpense}
            onCancel={() => {
              setIsEditModalOpen(false);
              setEditingExpense(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
}

export default App;
