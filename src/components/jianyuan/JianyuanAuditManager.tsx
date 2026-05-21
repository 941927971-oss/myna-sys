import React, { useState } from 'react';
import ContentAuditList from './ContentAuditList';
import AuditDetailView from './AuditDetailView';

export default function JianyuanAuditManager() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (selectedId) {
    return (
      <AuditDetailView onBack={() => setSelectedId(null)} />
    );
  }

  // Passing a mock handler since we don't have it in props yet,
  // I should update ContentAuditList to take onSelect.
  return (
    <ContentAuditList onSelect={setSelectedId} />
  );
}
