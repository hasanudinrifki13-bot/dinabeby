'use client';

import * as React from 'react';
import { Nav, PeriodControls, useAppMeta, useToasts, ToastContainer, StatusIndicator } from './Layout';
import { PerformaView } from './modules/PerformaView';
import { CairView } from './modules/CairView';
import { KelView } from './modules/KelView';
import { DiagramView } from './modules/DiagramView';
import { KasView } from './modules/KasView';
import { OrderView } from './modules/OrderView';
import { Button } from './ui';

function App() {
  const { meta, saveMeta, loading } = useAppMeta();
  const { toasts, add: addToast, remove } = useToasts();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Memuat…</div>
      </div>
    );
  }

  const handleTabChange = (tab: string) => {
    saveMeta({ activeTab: tab });
  };

  const handlePeriodChange = (year: number, month: number) => {
    saveMeta({ year, month });
  };

  const renderModule = () => {
    switch (meta.activeTab) {
      case 'performa':
        return <PerformaView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      case 'cair':
        return <CairView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      case 'kel':
        return <KelView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      case 'diagram':
        return <DiagramView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      case 'kas':
        return <KasView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      case 'order':
        return <OrderView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
      default:
        return <PerformaView year={meta.year} month={meta.month} onPeriodChange={handlePeriodChange} onToast={addToast} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <HeroHeader />
      <Nav
        activeTab={meta.activeTab}
        onTabChange={handleTabChange}
        userName={meta.userName}
        onSaveMeta={saveMeta}
        year={meta.year}
        month={meta.month}
        onPeriodChange={handlePeriodChange}
      />

      <main className="pt-20 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <PeriodControls
              year={meta.year}
              month={meta.month}
              onPrev={() => {
                const m = meta.month === 1 ? 12 : meta.month - 1;
                const y = meta.month === 1 ? meta.year - 1 : meta.year;
                handlePeriodChange(y, m);
              }}
              onNext={() => {
                const m = meta.month === 12 ? 1 : meta.month + 1;
                const y = meta.month === 12 ? meta.year + 1 : meta.year;
                handlePeriodChange(y, m);
              }}
              onChange={handlePeriodChange}
              label="Periode"
            />
            <StatusIndicator />
          </div>
          {renderModule()}
        </div>
      </main>
      <ToastContainer toasts={toasts} onRemove={remove} />
    </div>
  );
}

export default App;