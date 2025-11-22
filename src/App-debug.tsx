
// Простая версия App для отладки
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          🎯 Habbit - Трекер привычек
        </h1>
        
        <div className="glass-effect p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            ✅ Приложение запущено!
          </h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-800">🚀 Статус: Работает</h3>
              <p className="text-green-600">Приложение успешно загружено</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800">🔧 Отладка</h3>
              <p className="text-blue-600">Проверьте консоль браузера (F12) на наличие ошибок</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-800">📱 Функции</h3>
              <p className="text-purple-600">AI-анализ, геймификация, Telegram интеграция</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              🔄 Перезагрузить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
