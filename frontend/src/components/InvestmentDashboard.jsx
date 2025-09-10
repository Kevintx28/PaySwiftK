import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { toast } from '../hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Plus, 
  TrendingUp, 
  Download, 
  DollarSign, 
  Calendar as CalendarIcon,
  ArrowUpCircle,
  ArrowDownCircle,
  Wallet
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { format, addMonths, differenceInMonths } from 'date-fns';
import { cn } from '../lib/utils';
import { mockInvestments } from '../data/mockInvestments';

const InvestmentDashboard = () => {
  const [investments, setInvestments] = useState(mockInvestments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newInvestment, setNewInvestment] = useState({
    name: '',
    initialAmount: '',
    type: 'stocks'
  });

  // Calculate total portfolio value and profits
  const portfolioSummary = useMemo(() => {
    const totalInvested = investments.reduce((sum, inv) => sum + inv.initialAmount, 0);
    const totalDeposits = investments.reduce((sum, inv) => 
      sum + inv.transactions.filter(t => t.type === 'deposit').reduce((depSum, dep) => depSum + dep.amount, 0), 0);
    const totalWithdrawals = investments.reduce((sum, inv) => 
      sum + inv.transactions.filter(t => t.type === 'withdrawal').reduce((wSum, w) => wSum + w.amount, 0), 0);
    const totalInterest = investments.reduce((sum, inv) => sum + inv.interestGenerated, 0);
    const totalProfit = investments.reduce((sum, inv) => sum + inv.monthlyProfit, 0);
    const currentValue = totalInvested + totalDeposits - totalWithdrawals + totalInterest;

    return {
      totalInvested,
      totalDeposits,
      totalWithdrawals,
      totalInterest,
      totalProfit,
      currentValue,
      totalReturn: ((currentValue - totalInvested) / totalInvested * 100).toFixed(2)
    };
  }, [investments]);

  // Generate chart data for monthly profits
  const chartData = useMemo(() => {
    const monthlyData = {};
    
    investments.forEach(investment => {
      const startDate = new Date(investment.investmentDate);
      const monthsActive = differenceInMonths(new Date(), startDate);
      
      for (let i = 0; i <= monthsActive; i++) {
        const month = format(addMonths(startDate, i), 'MMM yyyy');
        if (!monthlyData[month]) {
          monthlyData[month] = { month, profit: 0, cumulative: 0 };
        }
        monthlyData[month].profit += investment.monthlyProfit;
      }
    });

    const sortedData = Object.values(monthlyData).sort((a, b) => 
      new Date(a.month) - new Date(b.month)
    );

    let cumulative = 0;
    return sortedData.map(item => {
      cumulative += item.profit;
      return { ...item, cumulative };
    });
  }, [investments]);

  const pieData = [
    { name: 'Stocks', value: 45, color: '#10b981' },
    { name: 'Bonds', value: 25, color: '#3b82f6' },
    { name: 'Real Estate', value: 20, color: '#f59e0b' },
    { name: 'Crypto', value: 10, color: '#ef4444' }
  ];

  const handleAddInvestment = () => {
    if (!newInvestment.name || !newInvestment.initialAmount) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const investment = {
      id: Date.now().toString(),
      name: newInvestment.name,
      investmentDate: selectedDate.toISOString().split('T')[0],
      initialAmount: parseFloat(newInvestment.initialAmount),
      type: newInvestment.type,
      transactions: [],
      interestGenerated: parseFloat(newInvestment.initialAmount) * 0.05 * differenceInMonths(new Date(), selectedDate),
      monthlyProfit: parseFloat(newInvestment.initialAmount) * 0.05
    };

    setInvestments([...investments, investment]);
    setNewInvestment({ name: '', initialAmount: '', type: 'stocks' });
    setIsAddDialogOpen(false);
    
    toast({
      title: "Investment Added",
      description: `${newInvestment.name} has been added to your portfolio.`,
    });
  };

  const handleExport = (format) => {
    toast({
      title: "Export Started",
      description: `Exporting portfolio data as ${format.toUpperCase()}...`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">Investment Portfolio</h1>
            <p className="text-slate-600">Track and manage your investments</p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => handleExport('csv')}
              className="hover:bg-slate-100 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            <Button 
              variant="outline" 
              onClick={() => handleExport('pdf')}
              className="hover:bg-slate-100 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Investment
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Investment</DialogTitle>
                  <DialogDescription>
                    Create a new investment entry in your portfolio.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="investment-name">Investment Name</Label>
                    <Input
                      id="investment-name"
                      value={newInvestment.name}
                      onChange={(e) => setNewInvestment({...newInvestment, name: e.target.value})}
                      placeholder="e.g., Apple Stock, Bitcoin"
                    />
                  </div>
                  <div>
                    <Label htmlFor="initial-amount">Initial Amount ($)</Label>
                    <Input
                      id="initial-amount"
                      type="number"
                      value={newInvestment.initialAmount}
                      onChange={(e) => setNewInvestment({...newInvestment, initialAmount: e.target.value})}
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <Label>Investment Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !selectedDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, 'PPP') : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <Button onClick={handleAddInvestment} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    Add Investment
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Portfolio Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-emerald-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Portfolio</CardTitle>
              <Wallet className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">${portfolioSummary.currentValue.toLocaleString()}</div>
              <p className="text-xs text-emerald-600 font-medium">
                +{portfolioSummary.totalReturn}% return
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Invested</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">${portfolioSummary.totalInvested.toLocaleString()}</div>
              <p className="text-xs text-slate-500">
                Principal amount
              </p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Interest Generated</CardTitle>
              <TrendingUp className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">${portfolioSummary.totalInterest.toLocaleString()}</div>
              <p className="text-xs text-amber-600 font-medium">
                5% monthly rate
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Monthly Profit</CardTitle>
              <ArrowUpCircle className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">${portfolioSummary.totalProfit.toLocaleString()}</div>
              <p className="text-xs text-purple-600 font-medium">
                Current month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 shadow-lg">
            <CardHeader>
              <CardTitle className="text-slate-800">Monthly Profit Trends</CardTitle>
              <CardDescription>Track your monthly returns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="profit" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cumulative" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-slate-800">Asset Allocation</CardTitle>
              <CardDescription>Portfolio distribution by type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Investments Table */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-slate-800">Investment Details</CardTitle>
            <CardDescription>Complete overview of all your investments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Investment</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Initial Amount</TableHead>
                    <TableHead>Deposits</TableHead>
                    <TableHead>Withdrawals</TableHead>
                    <TableHead>Interest</TableHead>
                    <TableHead>Monthly Profit</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {investments.map((investment) => {
                    const totalDeposits = investment.transactions
                      .filter(t => t.type === 'deposit')
                      .reduce((sum, t) => sum + t.amount, 0);
                    const totalWithdrawals = investment.transactions
                      .filter(t => t.type === 'withdrawal')
                      .reduce((sum, t) => sum + t.amount, 0);

                    return (
                      <TableRow key={investment.id} className="hover:bg-slate-50 transition-colors">
                        <TableCell className="font-medium">{investment.name}</TableCell>
                        <TableCell>{format(new Date(investment.investmentDate), 'MMM dd, yyyy')}</TableCell>
                        <TableCell>${investment.initialAmount.toLocaleString()}</TableCell>
                        <TableCell className="text-emerald-600">
                          {totalDeposits > 0 ? `+$${totalDeposits.toLocaleString()}` : '$0'}
                        </TableCell>
                        <TableCell className="text-red-600">
                          {totalWithdrawals > 0 ? `-$${totalWithdrawals.toLocaleString()}` : '$0'}
                        </TableCell>
                        <TableCell className="text-amber-600">${investment.interestGenerated.toLocaleString()}</TableCell>
                        <TableCell className="text-emerald-600 font-medium">${investment.monthlyProfit.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InvestmentDashboard;