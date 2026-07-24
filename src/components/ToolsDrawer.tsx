import CloseIcon from '@mui/icons-material/Close';
import { Button, Divider, Drawer, Stack, Typography } from '@mui/material';
import type { MergeResult } from '../hooks/useBooths';
import type { Booth, Tag } from '../types/booth';
import type { BoothFilterCondition } from '../utils/boothFilter';
import type { BoothSortKey } from '../utils/boothSort';
import { ExportImportButtons } from './ExportImportButtons';
import { FilterBar } from './FilterBar';

interface ToolsDrawerProps {
  open: boolean;
  onClose: () => void;
  condition: BoothFilterCondition;
  onConditionChange: (condition: BoothFilterCondition) => void;
  sortKey: BoothSortKey;
  onSortKeyChange: (key: BoothSortKey) => void;
  tags: Tag[];
  booths: Booth[];
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
  onReplaceAllTags: (tags: Tag[]) => void;
  onMergeTags: (tags: Tag[]) => void;
}

export function ToolsDrawer({
  open,
  onClose,
  condition,
  onConditionChange,
  sortKey,
  onSortKeyChange,
  tags,
  booths,
  onReplaceAll,
  onMerge,
  onReplaceAllTags,
  onMergeTags,
}: ToolsDrawerProps) {
  return (
    <Drawer anchor="bottom" open={open} onClose={onClose}>
      <Stack
        direction="column"
        sx={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}
      >
        <Stack spacing={3} sx={{ p: 2, maxWidth: 600, width: '100%' }}>
          <Button color="inherit" variant="text" onClick={onClose} sx={{ alignSelf: 'flex-end' }}>
            <CloseIcon />
          </Button>
          <FilterBar
            condition={condition}
            onConditionChange={onConditionChange}
            sortKey={sortKey}
            onSortKeyChange={onSortKeyChange}
            tags={tags}
            booths={booths}
          />
          <Divider />
          <ExportImportButtons
            booths={booths}
            tags={tags}
            onReplaceAll={onReplaceAll}
            onMerge={onMerge}
            onReplaceAllTags={onReplaceAllTags}
            onMergeTags={onMergeTags}
          />
          <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
            &copy; AONEKO-SEISAKUSHO.
          </Typography>
        </Stack>
      </Stack>
    </Drawer>
  );
}
