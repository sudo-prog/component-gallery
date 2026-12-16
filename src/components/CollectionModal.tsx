import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ComponentCollection, slugify } from '../types/component';

interface CollectionModalProps {
  initial?: ComponentCollection | null;
  onSave: (name: string, description: string) => Promise<void> | void;
  onClose: () => void;
}

export const CollectionModal: React.FC<CollectionModalProps> = ({
  initial,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await onSave(name.trim(), description.trim());
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--inset-divider)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            {initial ? 'Edit Category' : 'New Category'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
              Category Name
            </label>
            <input
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Shaders & Canvas"
              className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
            />
            {name.trim() && (
              <p className="mt-1 text-xs font-mono text-[var(--text-dimmed)]">
                /{slugify(name)}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              maxLength={240}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional summary of components in this folder"
              className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)] resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-[10px] text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="px-4 py-2 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-body)] text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {saving ? 'Saving...' : initial ? 'Save Changes' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
