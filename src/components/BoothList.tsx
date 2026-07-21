import { useMemo, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { Button, Grid, Stack, Typography } from '@mui/material';
import type {
  AddBoothInput,
  AddTagInput,
  Booth,
  BoothMutationResult,
  Tag,
  TagMutationResult,
} from '../types/booth';
import type { MergeResult } from '../hooks/useBooths';
import { filterBooths, type BoothFilterCondition } from '../utils/boothFilter';
import { sortBooths, type BoothSortKey } from '../utils/boothSort';
import { FilterBar } from './FilterBar';
import { BoothCard } from './BoothCard';
import { BoothFormDialog } from './BoothFormDialog';
import { ExportImportButtons } from './ExportImportButtons';
import { TagManagerDialog } from './TagManagerDialog';

interface BoothListProps {
  booths: Booth[];
  tags: Tag[];
  onToggleVisited: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (input: AddBoothInput) => BoothMutationResult;
  onUpdate: (id: string, input: AddBoothInput) => BoothMutationResult;
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
  onAddTag: (input: AddTagInput) => TagMutationResult;
  onUpdateTag: (id: string, input: AddTagInput) => TagMutationResult;
  onDeleteTag: (id: string) => void;
  onReplaceAllTags: (tags: Tag[]) => void;
  onMergeTags: (tags: Tag[]) => void;
}

type FormDialogTarget = { mode: 'create' } | { mode: 'edit'; booth: Booth };

export function BoothList({
  booths,
  tags,
  onToggleVisited,
  onDelete,
  onAdd,
  onUpdate,
  onReplaceAll,
  onMerge,
  onAddTag,
  onUpdateTag,
  onDeleteTag,
  onReplaceAllTags,
  onMergeTags,
}: BoothListProps) {
  const [condition, setCondition] = useState<BoothFilterCondition>({
    hall: 'all',
    tag: 'all',
    visited: 'all',
  });
  const [sortKey, setSortKey] = useState<BoothSortKey>('location');
  const [formTarget, setFormTarget] = useState<FormDialogTarget | null>(null);
  const [tagManagerOpen, setTagManagerOpen] = useState(false);

  const filtered = useMemo(() => filterBooths(booths, condition), [booths, condition]);
  const sorted = useMemo(() => sortBooths(filtered, sortKey), [filtered, sortKey]);

  return (
    <>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end', mb: 2 }}>
        <Button
          variant="outlined"
          startIcon={<LocalOfferIcon />}
          onClick={() => setTagManagerOpen(true)}
        >
          タグを編集
        </Button>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setFormTarget({ mode: 'create' })}
        >
          ブースを登録
        </Button>
      </Stack>
      <ExportImportButtons
        booths={booths}
        tags={tags}
        onReplaceAll={onReplaceAll}
        onMerge={onMerge}
        onReplaceAllTags={onReplaceAllTags}
        onMergeTags={onMergeTags}
      />
      <FilterBar
        condition={condition}
        onConditionChange={setCondition}
        sortKey={sortKey}
        onSortKeyChange={setSortKey}
        tags={tags}
      />
      {sorted.length === 0 ? (
        <Typography color="text.secondary">該当するブースがありません</Typography>
      ) : (
        <Grid container spacing={2}>
          {sorted.map((booth) => (
            <Grid key={booth.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <BoothCard
                booth={booth}
                tags={tags}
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
        tags={tags}
        onClose={() => setFormTarget(null)}
        onCreate={onAdd}
        onUpdate={onUpdate}
      />
      <TagManagerDialog
        open={tagManagerOpen}
        tags={tags}
        onClose={() => setTagManagerOpen(false)}
        onAdd={onAddTag}
        onUpdate={onUpdateTag}
        onDelete={onDeleteTag}
      />
    </>
  );
}
