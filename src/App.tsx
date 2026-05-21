import { Route, Switch, Link, useLocation } from "wouter";
import { Compass, Bookmark, Activity } from "lucide-react";
import { useStorage } from "./hooks/use-storage";
import { Browse } from "./pages/Browse";
import { Watchlist } from "./pages/Watchlist";

function App() {
  const [location] = useLocation();
  const storage = useStorage();

  const navItems = [
    { path: "/", label: "Browse", icon: Compass },
    { path: "/watchlist", label: "Watchlist", icon: Bookmark },
  ];

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-zinc-100 font-semibold">
            <Activity className="w-5 h-5 text-violet-400" />
            <span>Probability Deck</span>
          </Link>

          <nav className="flex items-center gap-1">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = path === "/" ? location === "/" : location.startsWith(path);
              return (
                <Link
                  key={path}
                  href={path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg transition-colors ${
                    active
                      ? "bg-zinc-800 text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {path === "/watchlist" && storage.savedEvents.length > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 text-xs bg-violet-500/20 text-violet-300 rounded-full">
                      {storage.savedEvents.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Switch>
          <Route path="/">
            <Browse
              categories={storage.categories}
              savedEvents={storage.savedEvents}
              isEventSaved={storage.isEventSaved}
              onSave={storage.saveEvent}
              onUnsave={storage.unsaveEvent}
              onMove={storage.moveEvent}
            />
          </Route>
          <Route path="/watchlist">
            <Watchlist
              categories={storage.categories}
              savedEvents={storage.savedEvents}
              isEventSaved={storage.isEventSaved}
              onSave={storage.saveEvent}
              onUnsave={storage.unsaveEvent}
              onMove={storage.moveEvent}
              onAddCategory={storage.addCategory}
              onRemoveCategory={storage.removeCategory}
              onRenameCategory={storage.renameCategory}
            />
          </Route>
        </Switch>
      </main>
    </div>
  );
}

export default App;
