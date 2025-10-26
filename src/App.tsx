import React, { useState } from 'react';

const App = () => {
  const [isLoggedIn] = useState(false);
  const [points] = useState(10);
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (points <= 0) {
      alert('رصيدك من النقاط غير كافٍ.');
      return;
    }
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      alert('النتائج ستظهر عند ربط الخادم!');
    }, 1500);
  };

  return (
    <div
      style={{
        fontFamily: 'Tajawal, "Segoe UI", Arial, sans-serif',
        direction: 'rtl',
        textAlign: 'right',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '20px',
        boxSizing: 'border-box',
        width: '100%',
        margin: 0
      }}
    >
      {/* شريط التنقل */}
      <nav
        style={{
          backgroundColor: '#0D3B66',
          color: 'white',
          width: '100%',
          maxWidth: '900px',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: '12px 12px 0 0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          boxSizing: 'border-box',
          flexWrap: 'wrap', // ← مهم للجوال
          gap: '10px'     // ← مسافة بين العناصر عند التضييق
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.6rem', fontWeight: 'bold' }}>
          ⚖️ <span>مُحكَم</span>
        </div>

        {isLoggedIn ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.15)',
              padding: '6px 14px',
              borderRadius: '24px',
              fontWeight: 'bold'
            }}>
              رصيدك: <strong>{points}</strong> نقطة
            </div>
            <button
              style={{
                backgroundColor: '#F4D35E',
                color: '#0D3B66',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              شراء نقاط ➕
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              style={{
                color: 'white',
                backgroundColor: 'transparent',
                border: '1px solid white',
                padding: '6px 14px',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              تسجيل الدخول
            </button>
            <button
              style={{
                backgroundColor: '#F4D35E',
                color: '#0D3B66',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              إنشاء حساب
            </button>
          </div>
        )}
      </nav>

      {/* المحتوى الرئيسي */}
      <main
        style={{
          width: '100%',
          maxWidth: '900px',
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '0 0 12px 12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          marginTop: '-1px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}
      >
        <h1 style={{
          textAlign: 'center',
          color: '#0D3B66',
          marginBottom: '1rem',
          fontSize: '1.8rem',
          fontWeight: '700',
          width: '100%'
        }}>
          البحث الذكي في السوابق القضائية السودانية
        </h1>

        <form onSubmit={handleSearch} style={{ width: '100%' }}>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="اكتب وصفاً مفصلاً للقضية التي تبحث عن سوابق لها..."
            style={{
              width: '100%',
              minHeight: '140px',
              padding: '16px',
              fontSize: '16px',
              borderRadius: '12px',
              border: '1px solid #ddd',
              marginBottom: '12px',
              resize: 'vertical',
              fontFamily: 'inherit',
              textAlign: 'right',
              direction: 'rtl',
              boxSizing: 'border-box'
            }}
          />
          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
            <small style={{ color: '#555' }}>
              رصيدك الحالي: <strong>{points}</strong> نقطة. سيتبقى لديك <strong>{Math.max(0, points - 1)}</strong> نقطة بعد البحث.
            </small>
          </div>
          <button
            type="submit"
            disabled={isSearching || points <= 0}
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '18px',
              backgroundColor: points > 0 ? '#F4D35E' : '#cccccc',
              color: points > 0 ? '#0D3B66' : '#666666',
              border: 'none',
              borderRadius: '12px',
              fontWeight: 'bold',
              cursor: isSearching ? 'not-allowed' : 'pointer',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              boxSizing: 'border-box'
            }}
          >
            {isSearching ? (
              <>
                <span>جارٍ البحث...</span>
                <span>⏳</span>
              </>
            ) : (
              '🔍 بحث مُحكَم (تستهلك 1 نقطة)'
            )}
          </button>
        </form>
      </main>
    </div>
  );
};

export default App;