import { useState } from 'react';
import {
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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import type { Booth } from '../types/booth';
import { getHallLabel } from '../constants/booth';

interface BoothCardProps {
  booth: Booth;
  onToggleVisited: (id: string) => void;
  onEdit: (booth: Booth) => void;
  onDelete: (id: string) => void;
}

export function BoothCard({ booth, onToggleVisited, onEdit, onDelete }: BoothCardProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">
          {getHallLabel(booth.hall)} / スペース{booth.space} / ブース{booth.boothNumber}
        </Typography>
        {booth.xAccount && (
          <Link
            href={`https://x.com/${booth.xAccount}`}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
          >
            @{booth.xAccount}
          </Link>
        )}
        {booth.memo && (
          <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap', mt: 1 }}>
            {booth.memo}
          </Typography>
        )}
        {booth.tags.length > 0 && (
          <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
            {booth.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>
        )}
      </CardContent>
      <CardActions>
        <FormControlLabel
          control={<Checkbox checked={booth.visited} onChange={() => onToggleVisited(booth.id)} />}
          label="訪問済"
        />
        <IconButton aria-label="編集" onClick={() => onEdit(booth)}>
          <EditIcon />
        </IconButton>
        <IconButton aria-label="削除" onClick={() => setDeleteDialogOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </CardActions>
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>ブースを削除しますか？</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {getHallLabel(booth.hall)} / スペース{booth.space} / ブース{booth.boothNumber}
            を削除します。この操作は取り消せません。
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>キャンセル</Button>
          <Button
            color="error"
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
