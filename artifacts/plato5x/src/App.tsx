import { lazy, Suspense } from 'react';
import { Route, Switch } from 'wouter';
import Home from '@/pages/Home';
import NotFound from '@/pages/not-found';

const LegacyBlueprintPage = lazy(() => import('@/legacy/LegacyBlueprintPage'));

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/blueprint">
        {() => (
          <Suspense fallback={<div style={{ minHeight: '100vh', background: '#07111F' }} />}>
            <LegacyBlueprintPage />
          </Suspense>
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

export default App;
