import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { DEFAULT_TAG_COLOR } from '../constants/tagColors';
import type { AddTagInput, TagMutationResult } from '../types/booth';
import { ColorPresetPicker } from './ColorPresetPicker';

interface TagQuickAddFormProps {
  title?: string;
  onAdd: (input: AddTagInput) => TagMutationResult;
  onAdded?: () => void;
}

export function TagQuickAddForm({ title = '新規追加', onAdd, onAdded }: TagQuickAddFormProps) {
  const [name, setName] = useState('');
  const [color, setColor] = useState<string>(DEFAULT_TAG_COLOR);
  const [error, setError] = useState<string | null>(null);

  const handleAdd = () => {
    const trimmed = name.trim();
    if (trimmed === '') {
      setError('タグ名を入力してください');
      return;
    }
    const result = onAdd({ name: trimmed, color });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setName('');
    setColor(DEFAULT_TAG_COLOR);
    setError(null);
    onAdded?.();
  };

  return (
    <Stack spacing={2}>
      {title && <Typography variant="subtitle2">{title}</Typography>}
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        label="タグ名"
        size="small"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <ColorPresetPicker value={color} onChange={setColor} />
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" onClick={handleAdd}>
          タグを新規追加
        </Button>
      </Box>
    </Stack>
  );
}
