import { Review } from '../types';

export const reviews: { [productId: string]: Review[] } = {
  '1': [
    {
      id: '1',
      userName: 'John Smith',
      rating: 5,
      comment: 'Amazing phone! The camera quality is outstanding and the titanium build feels premium.',
      date: '2024-01-15'
    },
    {
      id: '2',
      userName: 'Sarah Johnson',
      rating: 4,
      comment: 'Great performance but the price is quite high. Overall satisfied with the purchase.',
      date: '2024-01-10'
    }
  ],
  '2': [
    {
      id: '3',
      userName: 'Mike Wilson',
      rating: 5,
      comment: 'Perfect for professional work. The M3 chip is incredibly fast for video editing.',
      date: '2024-01-12'
    }
  ],
  '3': [
    {
      id: '4',
      userName: 'Emma Davis',
      rating: 5,
      comment: 'The noise cancellation is incredible. Perfect for commuting and work calls.',
      date: '2024-01-08'
    },
    {
      id: '5',
      userName: 'David Brown',
      rating: 4,
      comment: 'Great sound quality but the case is a bit bulky compared to the previous generation.',
      date: '2024-01-05'
    }
  ]
};