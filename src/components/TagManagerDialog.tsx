import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { DEFAULT_TAG_COLOR } from '../constants/tagColors';
import { ColorPresetPicker } from './ColorPresetPicker';
import { TagQuickAddForm } from './TagQuickAddForm';

import type { AddTagInput, Tag, TagMutationResult } from '../types/booth';

interface TagManagerDialogProps {
  open: boolean;
  tags: Tag[];
  onClose: () => void;
  onAdd: (input: AddTagInput) => TagMutationResult;
  onUpdate: (id: string, input: AddTagInput) => TagMutationResult;
  onDelete: (id: string) => void;
}

export function TagManagerDialog({
  open,
  tags,
  onClose,
  onAdd,
  onUpdate,
  onDelete,
}: TagManagerDialogProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState<string>(DEFAULT_TAG_COLOR);
  const [editError, setEditError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Tag | null>(null);

  const startEdit = (tag: Tag) => {
    setEditingId(tag.id);
    setEditName(tag.name);
    setEditColor(tag.color);
    setEditError(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditError(null);
  };

  const handleUpdate = () => {
    if (!editingId) return;
    const trimmed = editName.trim();
    if (trimmed === '') {
      setEditError('タグ名を入力してください');
      return;
    }
    const result = onUpdate(editingId, { name: trimmed, color: editColor });
    if (!result.ok) {
      setEditError(result.error);
      return;
    }
    setEditingId(null);
    setEditError(null);
  };

  const handleClose = () => {
    cancelEdit();
    onClose();
  };

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>タグを編集</DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TagQuickAddForm onAdd={onAdd} />

            <Divider />

            <Typography variant="subtitle2">登録済みタグ</Typography>
            {tags.length === 0 ? (
              <Typography color="text.secondary" variant="body2">
                タグがありません
              </Typography>
            ) : (
              <List disablePadding>
                {tags.map((tag) => (
                  <ListItem key={tag.id} disableGutters sx={{ display: 'block', py: 1 }}>
                    {editingId === tag.id ? (
                      <Stack spacing={1.5}>
                        {editError && <Alert severity="error">{editError}</Alert>}
                        <TextField
                          label="タグ名"
                          size="small"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                        />
                        <ColorPresetPicker value={editColor} onChange={setEditColor} />
                        <Stack direction="row" spacing={1}>
                          <Button variant="contained" size="small" onClick={handleUpdate}>
                            保存
                          </Button>
                          <Button size="small" onClick={cancelEdit}>
                            キャンセル
                          </Button>
                        </Stack>
                      </Stack>
                    ) : (
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                        <Box
                          sx={{
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            backgroundColor: tag.color,
                            flexShrink: 0,
                          }}
                        />
                        <Typography sx={{ flexGrow: 1 }}>{tag.name}</Typography>
                        <Button size="small" onClick={() => startEdit(tag)}>
                          <EditIcon />
                        </Button>
                        <IconButton
                          aria-label={`${tag.name}を削除`}
                          size="small"
                          onClick={() => setDeleteTarget(tag)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    )}
                  </ListItem>
                ))}
              </List>
            )}
          </Stack>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteTarget !== null} onClose={() => setDeleteTarget(null)}>
        <DialogTitle>タグを削除しますか？</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {`タグ「${deleteTarget?.name}」を削除します。このタグが設定されているディーラー情報からも削除されます。`}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)}>キャンセル</Button>
          <Button
            color="error"
            onClick={() => {
              if (deleteTarget) onDelete(deleteTarget.id);
              setDeleteTarget(null);
            }}
          >
            削除する
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
