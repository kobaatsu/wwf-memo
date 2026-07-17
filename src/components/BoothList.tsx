import { useMemo, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import type { AddBoothInput, Booth, BoothMutationResult } from '../types/booth';
import type { MergeResult } from '../hooks/useBooths';
import { filterBooths, type BoothFilterCondition } from '../utils/boothFilter';
import { sortBooths, type BoothSortKey } from '../utils/boothSort';
import { collectAllTags } from '../utils/tagUtils';
import { FilterBar } from './FilterBar';
import { BoothCard } from './BoothCard';
import { BoothEditDialog } from './BoothEditDialog';
import { ExportImportButtons } from './ExportImportButtons';

interface BoothListProps {
  booths: Booth[];
  onToggleVisited: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, input: AddBoothInput) => BoothMutationResult;
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
}

export function BoothList({
  booths,
  onToggleVisited,
  onDelete,
  onUpdate,
  onReplaceAll,
  onMerge,
}: BoothListProps) {
  const [condition, setCondition] = useState<BoothFilterCondition>({
    hall: 'all',
    tag: 'all',
    visited: 'all',
  });
  const [sortKey, setSortKey] = useState<BoothSortKey>('location');
  const [editingBooth, setEditingBooth] = useState<Booth | null>(null);

  const tagOptions = useMemo(() => collectAllTags(booths), [booths]);
  const filtered = useMemo(() => filterBooths(booths, condition), [booths, condition]);
  const sorted = useMemo(() => sortBooths(filtered, sortKey), [filtered, sortKey]);

  return (
    <>
      <ExportImportButtons booths={booths} onReplaceAll={onReplaceAll} onMerge={onMerge} />
      <FilterBar
        condition={condition}
        onConditionChange={setCondition}
        sortKey={sortKey}
        onSortKeyChange={setSortKey}
        tagOptions={tagOptions}
      />
      {sorted.length === 0 ? (
        <Typography color="text.secondary">該当するブースがありません</Typography>
      ) : (
        <Grid container spacing={2}>
          {sorted.map((booth) => (
            <Grid key={booth.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <BoothCard
                booth={booth}
                onToggleVisited={onToggleVisited}
                onEdit={setEditingBooth}
                onDelete={onDelete}
              />
            </Grid>
          ))}
        </Grid>
      )}
      <BoothEditDialog
        booth={editingBooth}
        tagOptions={tagOptions}
        onClose={() => setEditingBooth(null)}
        onSubmit={onUpdate}
      />
    </>
  );
}
