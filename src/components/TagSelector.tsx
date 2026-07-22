import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type { Tag } from '../types/booth';

interface TagSelectorProps {
  selectedTagIds: string[];
  tags: Tag[];
  onChange: (tagIds: string[]) => void;
}

export function TagSelector({ selectedTagIds, tags, onChange }: TagSelectorProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const selectedTags = tags.filter((t) => selectedTagIds.includes(t.id));

  const toggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      onChange(selectedTagIds.filter((id) => id !== tagId));
    } else {
      onChange([...selectedTagIds, tagId]);
    }
  };

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
        タグ
      </Typography>
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
        {selectedTags.map((tag) => (
          <Chip
            key={tag.id}
            label={tag.name}
            size="small"
            onDelete={() => toggleTag(tag.id)}
            sx={{ backgroundColor: tag.color, color: '#fff' }}
          />
        ))}
        <IconButton aria-label="タグを選択" size="small" onClick={() => setDialogOpen(true)}>
          <AddIcon fontSize="small" />
        </IconButton>
      </Stack>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>タグを選択</DialogTitle>
        <DialogContent>
          {tags.length === 0 ? (
            <Typography color="text.secondary" variant="body2">
              タグがありません。先に「タグを編集」から作成してください。
            </Typography>
          ) : (
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              {tags.map((tag) => {
                const selected = selectedTagIds.includes(tag.id);
                return (
                  <Chip
                    key={tag.id}
                    label={tag.name}
                    onClick={() => toggleTag(tag.id)}
                    sx={{
                      backgroundColor: selected ? tag.color : undefined,
                      color: selected ? '#fff' : undefined,
                      borderColor: tag.color,
                    }}
                    variant={selected ? 'filled' : 'outlined'}
                  />
                );
              })}
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>閉じる</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
