import { CalendarIcon, Download, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { TransactionCategory } from '@/types/transaction';

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface FilterBarProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  onExport: () => void;
}

const ALL_CATEGORIES: TransactionCategory[] = [
  'Food',
  'Travel',
  'Bills',
  'Shopping',
  'Entertainment',
  'Health',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const FilterBar = ({
  dateRange,
  onDateRangeChange,
  category,
  onCategoryChange,
  onExport,
}: FilterBarProps) => {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            {dateRange.from ? (
              dateRange.to ? (
                <>
                  {format(dateRange.from, 'LLL dd')} - {format(dateRange.to, 'LLL dd, yyyy')}
                </>
              ) : (
                format(dateRange.from, 'LLL dd, yyyy')
              )
            ) : (
              <span>Filter by date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={{ from: dateRange.from, to: dateRange.to }}
            onSelect={(range) => 
              onDateRangeChange({ 
                from: range?.from, 
                to: range?.to 
              })
            }
            numberOfMonths={2}
            className="pointer-events-auto"
          />
        </PopoverContent>
      </Popover>

      <Select value={category} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-[180px]">
          <Filter className="h-4 w-4 mr-2" />
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {ALL_CATEGORIES.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button variant="outline" onClick={onExport} className="gap-2 ml-auto">
        <Download className="h-4 w-4" />
        Export CSV
      </Button>
    </div>
  );
};
