import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      'app.title': 'Financial Dashboard',
      'app.subtitle': 'Track your income and expenses',
      
      // Summary Cards
      'summary.income': 'Income',
      'summary.expenses': 'Expenses',
      'summary.balance': 'Balance',
      'summary.transactions': 'Transactions',
      
      // Transaction Form
      'transaction.new': 'New Transaction',
      'transaction.type': 'Transaction Type',
      'transaction.amount': 'Amount',
      'transaction.description': 'Description',
      'transaction.date': 'Date',
      'transaction.category': 'Category',
      'transaction.add': 'Add Transaction',
      'transaction.income': 'Income',
      'transaction.expense': 'Expense',
      
      // Filter Bar
      'filter.all': 'All',
      'filter.income': 'Income',
      'filter.expenses': 'Expenses',
      'filter.date': 'Date',
      'filter.category': 'Category',
      
      // Chart
      'chart.monthly': 'Monthly Overview',
      'chart.income': 'Income',
      'chart.expenses': 'Expenses',
    },
  },
  th: {
    translation: {
      // Common
      'app.title': 'แดชบอร์ดการเงิน',
      'app.subtitle': 'ติดตามรายรับและรายจ่ายของคุณ',
      
      // Summary Cards
      'summary.income': 'รายรับ',
      'summary.expenses': 'รายจ่าย',
      'summary.balance': 'ยอดคงเหลือ',
      'summary.transactions': 'รายการ',
      
      // Transaction Form
      'transaction.new': 'รายการใหม่',
      'transaction.type': 'ประเภทรายการ',
      'transaction.amount': 'จำนวนเงิน',
      'transaction.description': 'รายละเอียด',
      'transaction.date': 'วันที่',
      'transaction.category': 'หมวดหมู่',
      'transaction.add': 'เพิ่มรายการ',
      'transaction.income': 'รายรับ',
      'transaction.expense': 'รายจ่าย',
      
      // Filter Bar
      'filter.all': 'ทั้งหมด',
      'filter.income': 'รายรับ',
      'filter.expenses': 'รายจ่าย',
      'filter.date': 'วันที่',
      'filter.category': 'หมวดหมู่',
      
      // Chart
      'chart.monthly': 'ภาพรวมรายเดือน',
      'chart.income': 'รายรับ',
      'chart.expenses': 'รายจ่าย',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;