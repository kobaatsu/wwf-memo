import {
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  TextField,
} from '@mui/material';
import { HALL_OPTIONS, getHallLabel } from '../constants/booth';
import type { Booth, Tag } from '../types/booth';
import type { BoothFilterCondition } from '../utils/boothFilter';
import type { BoothSortKey } from '../utils/boothSort';

interface FilterBarProps {
  condition: BoothFilterCondition;
  onConditionChange: (condition: BoothFilterCondition) => void;
  sortKey: BoothSortKey;
  onSortKeyChange: (key: BoothSortKey) => void;
  tags: Tag[];
  booths: Booth[];
}

export function FilterBar({
  condition,
  onConditionChange,
  sortKey,
  onSortKeyChange,
  tags,
  booths,
}: FilterBarProps) {
  const registeredHalls = new Set(booths.map((b) => b.hall));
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
        <MenuItem value="location">ホール・島番号・卓番号順</MenuItem>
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
      <Stack>
        <FormLabel sx={{ typography: 'caption' }}>ホール</FormLabel>
        <RadioGroup
          row
          value={String(condition.hall)}
          onChange={(e) =>
            onConditionChange({
              ...condition,
              hall: e.target.value === 'all' ? 'all' : Number(e.target.value),
            })
          }
        >
          <Grid container spacing={1}>
            <Grid size={12}>
              <FormControlLabel value="all" control={<Radio />} label="すべて" />
            </Grid>
            {HALL_OPTIONS.map((h) => (
              <Grid size={4} key={h}>
                <FormControlLabel
                  value={String(h)}
                  control={<Radio />}
                  disabled={!registeredHalls.has(h)}
                  label={getHallLabel(h)}
                />
              </Grid>
            ))}
          </Grid>
        </RadioGroup>
      </Stack>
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
