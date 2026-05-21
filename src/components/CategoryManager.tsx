import { Plus, X, Pencil, Check } from "lucide-react";
import { useState } from "react";
import type { Category } from "../types";

interface Props {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelect: (id: string | null) => void;
  onAdd: (name: string) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, name: string) => void;
}

export function CategoryManager({
  categories,
  selectedCategoryId,
  onSelect,
  onAdd,
  onRemove,
  onRename,
}: Props) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  function handleAdd() {
    const trimmed = newName.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setNewName("");
    setAdding(false);
  }

  function startEdit(cat: Category) {
    setEditingId(cat.id);
    setEditName(cat.name);
  }

  function commitEdit() {
    if (editingId && editName.trim()) {
      onRename(editingId, editName.trim());
    }
    setEditingId(null);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
          selectedCategoryId === null
            ? "border-violet-500 bg-violet-500/10 text-violet-300"
            : "border-zinc-800 text-zinc-400 hover:border-zinc-700"
        }`}
      >
        All
      </button>

      {categories.map((cat) => (
        <div key={cat.id} className="flex items-center gap-0.5 group">
          {editingId === cat.id ? (
            <div className="flex items-center gap-1">
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && commitEdit()}
                autoFocus
                className="w-24 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200 outline-none"
              />
              <button onClick={commitEdit} className="p-0.5">
                <Check className="w-3 h-3 text-emerald-400" />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => onSelect(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                  selectedCategoryId === cat.id
                    ? "border-violet-500 bg-violet-500/10 text-violet-300"
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-700"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${cat.color}`} />
                {cat.name}
              </button>
              <button
                onClick={() => startEdit(cat)}
                className="p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Pencil className="w-3 h-3 text-zinc-600 hover:text-zinc-400" />
              </button>
              <button
                onClick={() => onRemove(cat.id)}
                className="p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3 text-zinc-600 hover:text-zinc-400" />
              </button>
            </>
          )}
        </div>
      ))}

      {adding ? (
        <div className="flex items-center gap-1">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Category name"
            autoFocus
            className="w-28 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-zinc-200 outline-none placeholder:text-zinc-600"
          />
          <button onClick={handleAdd} className="p-0.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          </button>
          <button onClick={() => setAdding(false)} className="p-0.5">
            <X className="w-3.5 h-3.5 text-zinc-500" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg border border-dashed border-zinc-700 text-zinc-500 hover:border-zinc-600 hover:text-zinc-400 transition-colors"
        >
          <Plus className="w-3 h-3" />
          Add
        </button>
      )}
    </div>
  );
}
