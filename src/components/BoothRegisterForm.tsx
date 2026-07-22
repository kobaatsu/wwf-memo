import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import type { AddBoothInput, Booth, BoothMutationResult, Tag } from '../types/booth';
import { HALL_OPTIONS, getHallLabel } from '../constants/booth';
import { TagSelector } from './TagSelector';

interface BoothRegisterFormProps {
  mode: 'create' | 'edit';
  initialValue?: Booth;
  tags: Tag[];
  onSubmit: (input: AddBoothInput) => BoothMutationResult;
  onSubmitted?: () => void;
  onCancel?: () => void;
}

export function BoothRegisterForm({
  mode,
  initialValue,
  tags,
  onSubmit,
  onSubmitted,
  onCancel,
}: BoothRegisterFormProps) {
  const [hall, setHall] = useState<number | ''>(initialValue?.hall ?? '');
  const [space, setSpace] = useState(initialValue?.space ?? '');
  const [boothNumber, setBoothNumber] = useState(initialValue?.boothNumber ?? '');
  const [memo, setMemo] = useState(initialValue?.memo ?? '');
  const [xAccount, setXAccount] = useState(initialValue?.xAccount ?? '');
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initialValue?.tags ?? []);
  const [visited, setVisited] = useState((initialValue?.visitedAt ?? null) !== null);
  const [error, setError] = useState<string | null>(null);

  const isFormValid = hall !== '' && space.trim() !== '' && boothNumber.trim() !== '';

  const resetForm = () => {
    setHall('');
    setSpace('');
    setBoothNumber('');
    setMemo('');
    setXAccount('');
    setSelectedTagIds([]);
    setVisited(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (hall === '' || space.trim() === '' || boothNumber.trim() === '') {
      setError('ホール・スペース・ブース番号は必須です');
      return;
    }
    const result = onSubmit({
      hall,
      space: space.trim(),
      boothNumber: boothNumber.trim(),
      memo,
      xAccount: xAccount.replace(/^@/, '').trim(),
      tags: selectedTagIds,
      visited,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    if (mode === 'create') {
      resetForm();
    }
    onSubmitted?.();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          select
          label="ホール"
          required
          value={hall}
          onChange={(e) => setHall(e.target.value === '' ? '' : Number(e.target.value))}
        >
          {HALL_OPTIONS.map((h) => (
            <MenuItem key={h} value={h}>
              {getHallLabel(h)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="スペース"
          required
          value={space}
          onChange={(e) => setSpace(e.target.value)}
          placeholder="例: 01"
        />
        <TextField
          label="ブース番号"
          required
          value={boothNumber}
          onChange={(e) => setBoothNumber(e.target.value)}
          placeholder="例: 01"
        />
        <TextField
          label="メモ"
          multiline
          minRows={3}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
        <TextField
          label="Xアカウント"
          value={xAccount}
          onChange={(e) => setXAccount(e.target.value)}
          placeholder="@なしのユーザー名"
        />
        <TagSelector selectedTagIds={selectedTagIds} tags={tags} onChange={setSelectedTagIds} />
        <FormControlLabel
          control={<Checkbox checked={visited} onChange={(e) => setVisited(e.target.checked)} />}
          label="訪問済"
        />
        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained" disabled={!isFormValid}>
            {mode === 'create' ? '登録する' : '更新する'}
          </Button>
          {onCancel && (
            <Button type="button" onClick={onCancel}>
              キャンセル
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
