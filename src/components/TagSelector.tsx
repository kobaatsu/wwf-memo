import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { TagQuickAddForm } from './TagQuickAddForm';

import type { AddTagInput, Tag, TagMutationResult } from '../types/booth';

interface TagSelectorProps {
  selectedTagIds: string[];
  tags: Tag[];
  onChange: (tagIds: string[]) => void;
  onAddTag?: (input: AddTagInput) => TagMutationResult;
}

export function TagSelector({ selectedTagIds, tags, onChange, onAddTag }: TagSelectorProps) {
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
      <Typography variant="subtitle1" component="div" color="text.secondary" sx={{ mb: 0.5 }}>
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
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<AddIcon fontSize="small" />}
          onClick={() => setDialogOpen(true)}
        >
          タグを追加
        </Button>
      </Stack>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>タグの追加・選択</DialogTitle>
        <IconButton
          aria-label="close"
          onClick={() => setDialogOpen(false)}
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
          <Stack spacing={2}>
            {onAddTag && (
              <>
                <TagQuickAddForm onAdd={onAddTag} />
                <Divider />
              </>
            )}
            {tags.length === 0 ? (
              <Typography color="text.secondary" variant="body2">
                現在タグがありません。
              </Typography>
            ) : (
              <>
                <Typography variant="subtitle2">タグの選択</Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                  {tags.map((tag) => {
                    const selected = selectedTagIds.includes(tag.id);
                    return (
                      <Chip
                        className="tag-chip-selector"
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
              </>
            )}
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
