import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { Transaction } from '@/types/transaction';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MonthlyChartProps {
  transactions: Transaction[];
  currentMonth: Date;
}

export const MonthlyChart = ({ transactions, currentMonth }: MonthlyChartProps) => {
  const chartData = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const dailyData = days.map(day => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const dayTransactions = transactions.filter(t => 
        t.date.startsWith(dayStr)
      );

      const income = dayTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      const expenses = dayTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        date: format(day, 'MMM dd'),
        Income: Number(income.toFixed(2)),
        Expenses: Number(expenses.toFixed(2)),
      };
    });

    // Group by week for cleaner visualization
    const weeklyData: { date: string; Income: number; Expenses: number }[] = [];
    for (let i = 0; i < dailyData.length; i += 7) {
      const week = dailyData.slice(i, i + 7);
      const weekIncome = week.reduce((sum, d) => sum + d.Income, 0);
      const weekExpenses = week.reduce((sum, d) => sum + d.Expenses, 0);
      
      weeklyData.push({
        date: `${week[0].date} - ${week[week.length - 1].date}`,
        Income: Number(weekIncome.toFixed(2)),
        Expenses: Number(weekExpenses.toFixed(2)),
      });
    }

    return weeklyData;
  }, [transactions, currentMonth]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Overview - {format(currentMonth, 'MMMM yyyy')}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis 
              dataKey="date" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
            />
            <Legend />
            <Bar dataKey="Income" fill="hsl(var(--income))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="hsl(var(--expense))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
