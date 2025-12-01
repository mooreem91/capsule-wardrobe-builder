
import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import BuilderPage from "@/pages/BuilderPage";
import GeneratorPage from "@/pages/GeneratorPage";
import InventoryPage from "@/pages/InventoryPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BuilderPage} />
      <Route path="/generator" component={GeneratorPage} />
      <Route path="/inventory" component={InventoryPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <>
      <Toaster />
      <Router />
    </>
  );
}

export default App;
