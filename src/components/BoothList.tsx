import { useMemo, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { Button, Grid, Stack, Typography } from '@mui/material';
import type { AddBoothInput, Booth, BoothMutationResult } from '../types/booth';
import type { MergeResult } from '../hooks/useBooths';
import { filterBooths, type BoothFilterCondition } from '../utils/boothFilter';
import { sortBooths, type BoothSortKey } from '../utils/boothSort';
import { collectAllTags } from '../utils/tagUtils';
import { FilterBar } from './FilterBar';
import { BoothCard } from './BoothCard';
import { BoothFormDialog } from './BoothFormDialog';
import { ExportImportButtons } from './ExportImportButtons';

interface BoothListProps {
  booths: Booth[];
  onToggleVisited: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (input: AddBoothInput) => BoothMutationResult;
  onUpdate: (id: string, input: AddBoothInput) => BoothMutationResult;
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
}

type FormDialogTarget = { mode: 'create' } | { mode: 'edit'; booth: Booth };

export function BoothList({
  booths,
  onToggleVisited,
  onDelete,
  onAdd,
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
  const [formTarget, setFormTarget] = useState<FormDialogTarget | null>(null);

  const tagOptions = useMemo(() => collectAllTags(booths), [booths]);
  const filtered = useMemo(() => filterBooths(booths, condition), [booths, condition]);
  const sorted = useMemo(() => sortBooths(filtered, sortKey), [filtered, sortKey]);

  return (
    <>
      <Stack direction="row" sx={{ justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setFormTarget({ mode: 'create' })}
        >
          ブースを登録
        </Button>
      </Stack>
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
                onEdit={(target) => setFormTarget({ mode: 'edit', booth: target })}
                onDelete={onDelete}
              />
            </Grid>
          ))}
        </Grid>
      )}
      <BoothFormDialog
        target={formTarget}
        tagOptions={tagOptions}
        onClose={() => setFormTarget(null)}
        onCreate={onAdd}
        onUpdate={onUpdate}
      />
    </>
  );
}
