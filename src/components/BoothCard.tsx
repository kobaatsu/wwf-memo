import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControlLabel,
  IconButton,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { ReactSVG } from 'react-svg';
import type { Booth, Tag } from '../types/booth';

interface BoothCardProps {
  booth: Booth;
  tags: Tag[];
  onToggleVisited: (id: string) => void;
  onEdit: (booth: Booth) => void;
  onDelete: (id: string) => void;
}

export function BoothCard({ booth, tags, onToggleVisited, onEdit, onDelete }: BoothCardProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const boothTags = tags.filter((t) => booth.tags.includes(t.id));
  const visited = booth.visitedAt !== null;

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h5" component="div">
            {booth.hall}-{booth.space}-{booth.boothNumber}
          </Typography>
          {booth.xAccount && (
            <Link
              href={`https://x.com/${booth.xAccount}`}
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
            >
              <ReactSVG className="x-logo" src="/x-logo.svg" title={`@${booth.xAccount}`} />
            </Link>
          )}
        </Stack>
        {booth.memo && (
          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap', mt: 1 }}>
            {booth.memo}
          </Typography>
        )}
        {boothTags.length > 0 && (
          <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap', gap: 1 }}>
            {boothTags.map((tag) => (
              <Chip
                key={tag.id}
                label={tag.name}
                size="small"
                sx={{ backgroundColor: tag.color, color: '#fff', m: '0 !important' }}
              />
            ))}
          </Stack>
        )}
      </CardContent>
      <CardActions sx={{ flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1, mr: 1 }}>
          <FormControlLabel
            control={<Checkbox checked={visited} onChange={() => onToggleVisited(booth.id)} />}
            label="訪問済"
          />
          {booth.visitedAt !== null && (
            <Typography variant="caption" color="text.secondary" component="div" sx={{ ml: 1.75 }}>
              {new Date(booth.visitedAt).toLocaleString('ja-JP')}
            </Typography>
          )}
        </Box>
        <IconButton aria-label="編集" onClick={() => onEdit(booth)}>
          <EditIcon />
        </IconButton>
        <IconButton aria-label="削除" onClick={() => setDeleteDialogOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </CardActions>
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>ディーラー情報を削除しますか？</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {booth.hall}-{booth.space}-{booth.boothNumber} を削除します。この操作は取り消せません。
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Button onClick={() => setDeleteDialogOpen(false)}>キャンセル</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              onDelete(booth.id);
              setDeleteDialogOpen(false);
            }}
          >
            削除する
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}
