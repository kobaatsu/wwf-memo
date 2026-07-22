import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import React, { useRef, useState } from 'react';
import {
  downloadBoothsAsJson,
  parseImportedJson,
  readFileAsText,
} from '../utils/boothExportImport';

import type { MergeResult } from '../hooks/useBooths';
import type { Booth, Tag } from '../types/booth';

interface ExportImportButtonsProps {
  booths: Booth[];
  tags: Tag[];
  onReplaceAll: (booths: Booth[]) => void;
  onMerge: (booths: Booth[]) => MergeResult;
  onReplaceAllTags: (tags: Tag[]) => void;
  onMergeTags: (tags: Tag[]) => void;
}

export function ExportImportButtons({
  booths,
  tags,
  onReplaceAll,
  onMerge,
  onReplaceAllTags,
  onMergeTags,
}: ExportImportButtonsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<{ booths: Booth[]; tags: Tag[] } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  const handleExport = () => {
    downloadBoothsAsJson(booths, tags);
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
    setPendingImport({ booths: result.booths, tags: result.tags });
  };

  const handleReplace = () => {
    if (!pendingImport) return;
    onReplaceAll(pendingImport.booths);
    onReplaceAllTags(pendingImport.tags);
    setResultMessage(`${pendingImport.booths.length}件のデータで置き換えました`);
    setPendingImport(null);
  };

  const handleMerge = () => {
    if (!pendingImport) return;
    const { addedCount, skippedCount } = onMerge(pendingImport.booths);
    onMergeTags(pendingImport.tags);
    setResultMessage(`${addedCount}件追加しました（重複${skippedCount}件はスキップ）`);
    setPendingImport(null);
  };

  const accId = React.useId();

  return (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ArrowDownwardIcon />}
          aria-controls={`${accId}-data-control-content`}
          id={`${accId}-data-control-header`}
        >
          <Typography component="span">データのインポート・エクスポート</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={2}>
            <Button variant="outlined" fullWidth onClick={handleExport}>
              JSONエクスポート
            </Button>
            <Button variant="outlined" fullWidth onClick={() => fileInputRef.current?.click()}>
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
        </AccordionDetails>
      </Accordion>

      <Dialog open={pendingImport !== null} onClose={() => setPendingImport(null)}>
        <DialogTitle>インポート方法を選択</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingImport?.booths.length}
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
