import { TrendingUp, Users, Leaf, ArrowRight } from 'lucide-react';

export default function Impact() {
  const stats = [
    { label: 'Meals Saved', value: '1,248', icon: <Users className="h-6 w-6 text-blue-500" /> },
    { label: 'CO2 Prevented (kg)', value: '840', icon: <Leaf className="h-6 w-6 text-green-500" /> },
    { label: 'Est. Tax Savings', value: '$4,120', icon: <TrendingUp className="h-6 w-6 text-primary-500" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Your Impact</h1>
        <p className="text-gray-500">Track the difference you are making in the community.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-surface-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-surface-50 rounded-lg">
              {stat.icon}
            </div>
            <div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              <div className="text-2xl font-bold text-surface-900">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-xl border border-surface-100 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Tax Incentives Generator</h2>
        <p className="text-gray-600 mb-6 max-w-2xl">
          By donating surplus food, your business qualifies for enhanced tax deductions. Generate a monthly summary to hand off to your accountant.
        </p>
        <button className="flex items-center gap-2 bg-surface-900 hover:bg-black text-white px-6 py-3 rounded-lg font-medium transition-colors">
          Download Monthly Report <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
