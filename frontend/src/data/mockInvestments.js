import { differenceInMonths } from 'date-fns';

export const mockInvestments = [
  {
    id: '1',
    name: 'Apple Stock (AAPL)',
    investmentDate: '2025-01-01',
    initialAmount: 1000,
    type: 'stocks',
    transactions: [
      {
        id: 't1',
        type: 'deposit',
        amount: 200,
        date: '2025-02-01',
        description: 'Additional investment'
      },
      {
        id: 't2',
        type: 'withdrawal',
        amount: 150,
        date: '2025-03-15',
        description: 'Partial withdrawal'
      }
    ],
    interestGenerated: 1000 * 0.05 * differenceInMonths(new Date(), new Date('2025-01-01')),
    monthlyProfit: 50
  },
  {
    id: '2',
    name: 'Tesla Stock (TSLA)',
    investmentDate: '2024-12-15',
    initialAmount: 2500,
    type: 'stocks',
    transactions: [
      {
        id: 't3',
        type: 'deposit',
        amount: 500,
        date: '2025-01-15',
        description: 'Monthly contribution'
      }
    ],
    interestGenerated: 2500 * 0.05 * differenceInMonths(new Date(), new Date('2024-12-15')),
    monthlyProfit: 125
  },
  {
    id: '3',
    name: 'S&P 500 ETF',
    investmentDate: '2024-11-01',
    initialAmount: 1500,
    type: 'etf',
    transactions: [
      {
        id: 't4',
        type: 'deposit',
        amount: 300,
        date: '2024-12-01',
        description: 'Monthly DCA'
      },
      {
        id: 't5',
        type: 'deposit',
        amount: 300,
        date: '2025-01-01',
        description: 'Monthly DCA'
      }
    ],
    interestGenerated: 1500 * 0.05 * differenceInMonths(new Date(), new Date('2024-11-01')),
    monthlyProfit: 75
  },
  {
    id: '4',
    name: 'Bitcoin Investment',
    investmentDate: '2024-10-01',
    initialAmount: 3000,
    type: 'crypto',
    transactions: [
      {
        id: 't6',
        type: 'withdrawal',
        amount: 500,
        date: '2024-12-20',
        description: 'Profit taking'
      }
    ],
    interestGenerated: 3000 * 0.05 * differenceInMonths(new Date(), new Date('2024-10-01')),
    monthlyProfit: 150
  },
  {
    id: '5',
    name: 'Real Estate REIT',
    investmentDate: '2024-09-01',
    initialAmount: 2000,
    type: 'real_estate',
    transactions: [
      {
        id: 't7',
        type: 'deposit',
        amount: 400,
        date: '2024-11-01',
        description: 'Quarterly investment'
      },
      {
        id: 't8',
        type: 'deposit',
        amount: 400,
        date: '2025-02-01',
        description: 'Quarterly investment'
      }
    ],
    interestGenerated: 2000 * 0.05 * differenceInMonths(new Date(), new Date('2024-09-01')),
    monthlyProfit: 100
  }
];