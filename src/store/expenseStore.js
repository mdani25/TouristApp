import { create } from 'zustand';

export const useExpenseStore = create((set, get) => ({
  expenses: [],
  loading: false,

  // Fetch all expenses
  fetchExpenses: async () => {
    set({ loading: true });
    try {
      // Mock API call - replace with actual API
      const mockExpenses = [
        {
          id: '1',
          title: 'Hotel Paris',
          amount: 150.00,
          category: 'accommodation',
          date: '2024-01-15T00:00:00Z',
          notes: 'One night stay',
          createdAt: '2024-01-15T10:00:00Z',
        },
        {
          id: '2',
          title: 'Lunch at Cafe',
          amount: 25.50,
          category: 'food',
          date: '2024-01-15T00:00:00Z',
          notes: 'Great croissants',
          createdAt: '2024-01-15T12:30:00Z',
        },
      ];
      
      set({ expenses: mockExpenses, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Add new expense
  addExpense: async (expenseData) => {
    set({ loading: true });
    try {
      const newExpense = {
        id: Date.now().toString(),
        ...expenseData,
      };
      
      const { expenses } = get();
      set({ 
        expenses: [newExpense, ...expenses], 
        loading: false 
      });
      
      return newExpense;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Update expense
  updateExpense: async (id, updateData) => {
    set({ loading: true });
    try {
      const { expenses } = get();
      const updatedExpenses = expenses.map(expense =>
        expense.id === id ? { ...expense, ...updateData } : expense
      );
      
      set({ expenses: updatedExpenses, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Delete expense
  deleteExpense: async (id) => {
    set({ loading: true });
    try {
      const { expenses } = get();
      const filteredExpenses = expenses.filter(expense => expense.id !== id);
      
      set({ expenses: filteredExpenses, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // Get total expenses
  getTotalExpenses: (category = null) => {
    const { expenses } = get();
    const filteredExpenses = category 
      ? expenses.filter(expense => expense.category === category)
      : expenses;
    
    return filteredExpenses.reduce((total, expense) => total + expense.amount, 0);
  },

  // Get expenses by category
  getExpensesByCategory: () => {
    const { expenses } = get();
    const categories = {};
    
    expenses.forEach(expense => {
      if (categories[expense.category]) {
        categories[expense.category] += expense.amount;
      } else {
        categories[expense.category] = expense.amount;
      }
    });
    
    return categories;
  },

  // Get expenses for date range
  getExpensesByDateRange: (startDate, endDate) => {
    const { expenses } = get();
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= new Date(startDate) && expenseDate <= new Date(endDate);
    });
  },
}));
