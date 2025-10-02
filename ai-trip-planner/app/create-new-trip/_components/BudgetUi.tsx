import React from 'react';
export const BudgetList = [
  {
    id: 1,
    title: "Low",
    description: "Travel on a tight budget, focusing on affordable options.",
    icon: "💸",
    color: "bg-green-400"
  },
  {
    id: 2,
    title: "Medium",
    description: "A balanced budget for comfort without overspending.",
    icon: "💰",
    color: "bg-yellow-400"
  },
  {
    id: 3,
    title: "High",
    description: "Luxury travel with premium experiences.",
    icon: "💎",
    color: "bg-red-400"
  }
];

function BudgetUi({onSelectedOption}:any) {
  return (
    
    <div className='grid grid-cols-3 gap-3 md:grid-cols-4 items-center justify-items-center p-4'>
        {BudgetList.map((item, index) => (
             <div key={index} className='flex flex-col  items-center p-5 bg-amber-500 border rounded-lg shadow-md m-2 hover:bg-amber-100 transition-colors cursor-pointer text-center justify-center'
             onClick={() =>onSelectedOption(item.title)}>
                <h2 className={`text-3xl p-3 rounded-full ${item.color}`}>{item.icon}</h2>
                <h2 className='text-lg font-semibold'>{item.title}</h2>
                
             </div>
        ))}
    </div>
    
  )
}

export default BudgetUi