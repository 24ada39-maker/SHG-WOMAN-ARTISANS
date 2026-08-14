import React from 'react';
import { 
  Home, 
  PlusCircle, 
  IndianRupee, 
  ImagePlus, 
  Store, 
  BarChart3, 
  Bot
} from 'lucide-react';

function App() {
  const menuItems = [
    { id: 'home', label: 'முகப்பு', icon: Home, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'add', label: 'பொருளைச் சேர்', icon: PlusCircle, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'price', label: 'சரியான விலை', icon: IndianRupee, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { id: 'photo', label: 'புகைப்படம் மேம்படுத்து', icon: ImagePlus, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'market', label: 'சந்தை', icon: Store, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'sales', label: 'எனது விற்பனை', icon: BarChart3, color: 'text-teal-500', bg: 'bg-teal-50' },
  ];

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto bg-brand-light shadow-2xl relative">
      {/* Header */}
      <header className="bg-brand-primary text-white p-6 rounded-b-3xl shadow-md">
        <h1 className="text-3xl font-bold mb-2">KaiPunn AI</h1>
        <p className="text-white opacity-90 text-sm">உங்கள் தொழில் நண்பன் (Your Business Assistant)</p>
      </header>

      {/* Main Grid */}
      <main className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} className="btn-large group">
                <div className={`p-4 rounded-full ${item.bg} mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className={item.color} />
                </div>
                <span className="text-center font-medium text-gray-800 leading-tight">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </main>

      {/* AI Assistant Floating Button */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-full max-w-md px-6">
        <button className="w-full bg-brand-secondary text-white rounded-2xl p-4 flex items-center justify-center space-x-3 shadow-lg active:scale-95 transition-all">
          <Bot size={28} />
          <span className="text-lg font-bold">AI உதவியாளர் (AI Assistant)</span>
        </button>
      </div>
    </div>
  );
}

export default App;
