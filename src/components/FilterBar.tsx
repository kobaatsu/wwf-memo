import { MenuItem, Stack, TextField } from '@mui/material';
import type { BoothFilterCondition } from '../utils/boothFilter';
import type { BoothSortKey } from '../utils/boothSort';
import type { Tag } from '../types/booth';
import { HALL_OPTIONS, getHallLabel } from '../constants/booth';

interface FilterBarProps {
  condition: BoothFilterCondition;
  onConditionChange: (condition: BoothFilterCondition) => void;
  sortKey: BoothSortKey;
  onSortKeyChange: (key: BoothSortKey) => void;
  tags: Tag[];
}

export function FilterBar({
  condition,
  onConditionChange,
  sortKey,
  onSortKeyChange,
  tags,
}: FilterBarProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
      <TextField
        select
        label="ホール"
        size="small"
        sx={{ minWidth: 140 }}
        value={condition.hall}
        onChange={(e) =>
          onConditionChange({
            ...condition,
            hall: e.target.value === 'all' ? 'all' : Number(e.target.value),
          })
        }
      >
        <MenuItem value="all">すべて</MenuItem>
        {HALL_OPTIONS.map((h) => (
          <MenuItem key={h} value={h}>
            {getHallLabel(h)}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label="タグ"
        size="small"
        sx={{ minWidth: 140 }}
        value={condition.tag}
        onChange={(e) => onConditionChange({ ...condition, tag: e.target.value })}
      >
        <MenuItem value="all">すべて</MenuItem>
        {tags.map((tag) => (
          <MenuItem key={tag.id} value={tag.id}>
            {tag.name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label="訪問状態"
        size="small"
        sx={{ minWidth: 140 }}
        value={condition.visited}
        onChange={(e) =>
          onConditionChange({
            ...condition,
            visited: e.target.value as BoothFilterCondition['visited'],
          })
        }
      >
        <MenuItem value="all">すべて</MenuItem>
        <MenuItem value="visited">訪問済</MenuItem>
        <MenuItem value="unvisited">未訪問</MenuItem>
      </TextField>
      <TextField
        select
        label="並び替え"
        size="small"
        sx={{ minWidth: 160 }}
        value={sortKey}
        onChange={(e) => onSortKeyChange(e.target.value as BoothSortKey)}
      >
        <MenuItem value="location">ホール・スペース・ブース番号順</MenuItem>
        <MenuItem value="visited">未訪問を優先</MenuItem>
      </TextField>
    </Stack>
  );
}
