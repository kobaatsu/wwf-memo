import {
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import { HALL_OPTIONS, getHallLabel } from '../constants/booth';
import type { Tag } from '../types/booth';
import type { BoothFilterCondition } from '../utils/boothFilter';
import type { BoothSortKey } from '../utils/boothSort';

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
    <Stack spacing={2}>
      <TextField
        select
        label="ソート"
        size="small"
        fullWidth
        value={sortKey}
        onChange={(e) => onSortKeyChange(e.target.value as BoothSortKey)}
      >
        <MenuItem value="location">ホール・スペース・ブース番号順</MenuItem>
        <MenuItem value="visited">未訪問を優先</MenuItem>
      </TextField>
      <Divider />
      <FormControlLabel
        control={
          <Checkbox
            checked={condition.hideVisited}
            onChange={(e) => onConditionChange({ ...condition, hideVisited: e.target.checked })}
          />
        }
        label="「訪問済」を非表示"
      />
      <TextField
        select
        label="ホール"
        size="small"
        fullWidth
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
        fullWidth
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
      <Button
        color="inherit"
        disabled={condition.hall === 'all' && condition.tag === 'all' && !condition.hideVisited}
        variant="outlined"
        onClick={() =>
          onConditionChange({
            hall: 'all',
            tag: 'all',
            hideVisited: false,
          })
        }
      >
        すべての表示フィルタを解除
      </Button>
    </Stack>
  );
}
