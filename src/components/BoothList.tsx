import AddIcon from '@mui/icons-material/Add';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import TuneIcon from '@mui/icons-material/Tune';
import { Badge, Button, Grid, Stack, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import type { MergeResult } from '../hooks/useBooths';
import type {
  AddBoothInput,
  AddTagInput,
  Booth,
  BoothMutationResult,
  Tag,
  TagMutationResult,
} from '../types/booth';
import { filterBooths, type BoothFilterCondition } from '../utils/boothFilter';
import { sortBooths, type BoothSortKey } from '../utils/boothSort';
import { BoothCard } from './BoothCard';
import { BoothFormDialog } from './BoothFormDialog';
import { TagManagerDialog } from './TagManagerDialog';
import { ToolsDrawer } from './ToolsDrawer';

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
    hideVisited: false,
  });
  const [sortKey, setSortKey] = useState<BoothSortKey>('location');
  const [formTarget, setFormTarget] = useState<FormDialogTarget | null>(null);
  const [tagManagerOpen, setTagManagerOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  const filtered = useMemo(() => filterBooths(booths, condition), [booths, condition]);
  const sorted = useMemo(() => sortBooths(filtered, sortKey), [filtered, sortKey]);
  const isFilterActive =
    condition.hall !== 'all' || condition.tag !== 'all' || condition.hideVisited;

  return (
    <>
      <Stack direction="column" spacing={2} sx={{ mb: 2, pb: 7 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{
            position: 'sticky',
            top: 0,
            zIndex: (theme) => theme.zIndex.appBar,
            backgroundColor: 'background.paper',
            pt: 1,
            pb: 1,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<LocalOfferIcon />}
            sx={{ flexGrow: 1 }}
            onClick={() => setTagManagerOpen(true)}
          >
            タグを編集
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ flexGrow: 1 }}
            onClick={() => setFormTarget({ mode: 'create' })}
          >
            ブースを登録
          </Button>
        </Stack>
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
      </Stack>
      <Stack
        direction="row"
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          justifyContent: 'center',
          zIndex: (theme) => theme.zIndex.appBar,
        }}
      >
        <Badge color="primary" variant="dot" invisible={!isFilterActive} sx={{ width: '100%' }}>
          <Button
            color="info"
            fullWidth
            variant="contained"
            startIcon={<TuneIcon />}
            sx={{ borderRadius: 0 }}
            onClick={() => setToolsOpen(true)}
          >
            フィルタ・データ管理
          </Button>
        </Badge>
      </Stack>
      <BoothFormDialog
        target={formTarget}
        tags={tags}
        onClose={() => setFormTarget(null)}
        onCreate={onAdd}
        onUpdate={onUpdate}
        onAddTag={onAddTag}
      />
      <TagManagerDialog
        open={tagManagerOpen}
        tags={tags}
        onClose={() => setTagManagerOpen(false)}
        onAdd={onAddTag}
        onUpdate={onUpdateTag}
        onDelete={onDeleteTag}
      />
      <ToolsDrawer
        open={toolsOpen}
        onClose={() => setToolsOpen(false)}
        condition={condition}
        onConditionChange={setCondition}
        sortKey={sortKey}
        onSortKeyChange={setSortKey}
        tags={tags}
        booths={booths}
        onReplaceAll={onReplaceAll}
        onMerge={onMerge}
        onReplaceAllTags={onReplaceAllTags}
        onMergeTags={onMergeTags}
      />
    </>
  );
}
