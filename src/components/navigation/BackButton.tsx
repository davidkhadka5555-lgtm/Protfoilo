'use client';

import { ArrowLeft } from 'lucide-react';

export function BackButton() {
  return (
    <button type="button" className="btn btn-ghost" onClick={() => window.history.back()}>
      <ArrowLeft size={16} aria-hidden="true" />
      Go back
    </button>
  );
}
