import { Link } from 'react-router-dom';
import type { ArchivePreview } from '@stockroom/contracts';

export function ArchiveBlockers({ preview }: { preview: ArchivePreview }) {
  if (preview.alreadyArchived) return <p role="status">This record is already archived.</p>;
  if (preview.eligible)
    return (
      <p role="status">
        No current archive blockers were found. Eligibility is checked again when submitted.
      </p>
    );
  return (
    <div role="alert">
      <p>This record cannot be archived yet.</p>
      <ul>
        {preview.blockers.map((group) => (
          <li key={group.category}>
            {group.category.replace(/([A-Z])/g, ' $1')}: {group.count}
            <ul>
              {group.examples.map((example) => {
                const family = {
                  product: 'products',
                  supplier: 'suppliers',
                  customer: 'customers',
                  warehouse: 'warehouses',
                  purchaseOrder: 'purchase-orders',
                  receipt: 'receipts',
                  salesOrder: 'sales-orders',
                  shipment: 'shipments',
                  transfer: 'transfers',
                  stockCount: 'counts',
                }[example.kind as 'product' | 'supplier' | 'customer' | 'warehouse'];
                const path = family
                  ? `/app/${family}/${example.id}`
                  : example.kind === 'bin' && example.parentId
                    ? `/app/warehouses/${example.parentId}/bins/${example.id}`
                    : null;
                return (
                  <li key={`${example.kind}:${example.id}`}>
                    {path ? <Link to={path}>{example.reference}</Link> : example.reference}
                  </li>
                );
              })}
            </ul>
            {group.truncated && <p>Showing examples; the total includes all matching blockers.</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
