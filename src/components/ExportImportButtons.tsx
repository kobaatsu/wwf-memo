import { useRef, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
  Stack,
} from '@mui/material';
import type { Booth } from '../types/booth';
import {
  downloadBoothsAsJson,
  parseImportedJson,
  readFileAsText,
} from '../utils/boothExportImport';
import type { MergeResult } from '../hooks/useBooths';

interface ExportImportButtonsProps {
  booths: Booth[];
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
}

export function ExportImportButtons({ booths, onReplaceAll, onMerge }: ExportImportButtonsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<Booth[] | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  const handleExport = () => {
    downloadBoothsAsJson(booths);
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const text = await readFileAsText(file);
    const result = parseImportedJson(text);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }
    setPendingImport(result.booths);
  };

  const handleReplace = () => {
    if (!pendingImport) return;
    onReplaceAll(pendingImport);
    setPendingImport(null);
    setResultMessage(`${pendingImport.length}件のデータで置き換えました`);
  };

  const handleMerge = () => {
    if (!pendingImport) return;
    const { addedCount, skippedCount } = onMerge(pendingImport);
    setPendingImport(null);
    setResultMessage(`${addedCount}件追加しました（重複${skippedCount}件はスキップ）`);
  };

  return (
    <>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button variant="outlined" onClick={handleExport}>
          JSONエクスポート
        </Button>
        <Button variant="outlined" onClick={() => fileInputRef.current?.click()}>
          JSONインポート
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          hidden
          onChange={(e) => {
            void handleFileSelected(e);
          }}
        />
      </Stack>

      <Dialog open={pendingImport !== null} onClose={() => setPendingImport(null)}>
        <DialogTitle>インポート方法を選択</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingImport?.length}
            件のブースデータが見つかりました。既存データを全て置き換えるか、既存データに追加するか選択してください。
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingImport(null)}>キャンセル</Button>
          <Button onClick={handleMerge}>追加（重複はスキップ）</Button>
          <Button color="error" onClick={handleReplace}>
            上書き
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={errorMessage !== null}
        autoHideDuration={4000}
        onClose={() => setErrorMessage(null)}
      >
        <Alert severity="error" onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      </Snackbar>

      <Snackbar
        open={resultMessage !== null}
        autoHideDuration={4000}
        onClose={() => setResultMessage(null)}
      >
        <Alert severity="success" onClose={() => setResultMessage(null)}>
          {resultMessage}
        </Alert>
      </Snackbar>
    </>
  );
}
