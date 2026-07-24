import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Stack,
  TextField,
} from '@mui/material';
import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import type {
  AddBoothInput,
  AddTagInput,
  Booth,
  BoothMutationResult,
  Tag,
  TagMutationResult,
} from '../types/booth';
import { buildBoothCodeDisplay, formatBoothCodeInput, parseBoothCode } from '../utils/boothCode';
import { parseXAccount } from '../utils/xAccount';
import { TagSelector } from './TagSelector';

interface BoothRegisterFormProps {
  mode: 'create' | 'edit';
  initialValue?: Booth;
  tags: Tag[];
  onSubmit: (input: AddBoothInput) => BoothMutationResult;
  onSubmitted?: () => void;
  onCancel?: () => void;
  onAddTag?: (input: AddTagInput) => TagMutationResult;
}

export function BoothRegisterForm({
  mode,
  initialValue,
  tags,
  onSubmit,
  onSubmitted,
  onCancel,
  onAddTag,
}: BoothRegisterFormProps) {
  const [boothCode, setBoothCode] = useState(
    buildBoothCodeDisplay(
      initialValue?.hall ?? '',
      initialValue?.space ?? '',
      initialValue?.boothNumber ?? '',
    ),
  );
  const [memo, setMemo] = useState(initialValue?.memo ?? '');
  const [xAccount, setXAccount] = useState(initialValue?.xAccount ?? '');
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initialValue?.tags ?? []);
  const [visited, setVisited] = useState((initialValue?.visitedAt ?? null) !== null);
  const [error, setError] = useState<string | null>(null);

  const parsedBoothCode = parseBoothCode(boothCode);
  const isFormValid = parsedBoothCode !== null;

  const resetForm = () => {
    setBoothCode('');
    setMemo('');
    setXAccount('');
    setSelectedTagIds([]);
    setVisited(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (parsedBoothCode === null) {
      setError('「ホール-島番号-卓番号」の形式で入力してください（例: 3-05-11）');
      return;
    }
    const result = onSubmit({
      hall: parsedBoothCode.hall,
      space: parsedBoothCode.space,
      boothNumber: parsedBoothCode.boothNumber,
      memo,
      xAccount: parseXAccount(xAccount),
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
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="ブース番号"
          required
          value={boothCode}
          onChange={(e) => setBoothCode(formatBoothCodeInput(e.target.value))}
          placeholder="例: 3-01-12（30112 と入力）"
          helperText="ホール(2〜6) + 島番号2桁 + 卓番号2桁 を入力すると自動で区切ります"
          slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 7 } }}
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
          placeholder="ユーザー名またはプロフィールURL"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <ReactSVG className="x-logo--input" src="/x-logo.svg" />
                </InputAdornment>
              ),
            },
          }}
        />
        <TagSelector
          selectedTagIds={selectedTagIds}
          tags={tags}
          onChange={setSelectedTagIds}
          onAddTag={onAddTag}
        />
        <FormControlLabel
          control={<Checkbox checked={visited} onChange={(e) => setVisited(e.target.checked)} />}
          label="訪問済"
        />
        <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1 }}>
          {onCancel && (
            <Button type="button" onClick={onCancel}>
              キャンセル
            </Button>
          )}
          <Button type="submit" variant="contained" disabled={!isFormValid}>
            {mode === 'create' ? '登録する' : '更新する'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
