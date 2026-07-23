import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import type {
  AddBoothInput,
  AddTagInput,
  Booth,
  BoothMutationResult,
  Tag,
  TagMutationResult,
} from '../types/booth';
import { BoothRegisterForm } from './BoothRegisterForm';

type BoothFormDialogTarget = { mode: 'create' } | { mode: 'edit'; booth: Booth };

interface BoothFormDialogProps {
  target: BoothFormDialogTarget | null;
  tags: Tag[];
  onClose: () => void;
  onCreate: (input: AddBoothInput) => BoothMutationResult;
  onUpdate: (id: string, input: AddBoothInput) => BoothMutationResult;
  onAddTag: (input: AddTagInput) => TagMutationResult;
}

export function BoothFormDialog({
  target,
  tags,
  onClose,
  onCreate,
  onUpdate,
  onAddTag,
}: BoothFormDialogProps) {
  if (!target) return null;

  return (
    <Dialog open={target !== null} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {target.mode === 'create' ? 'ディーラー情報を登録' : 'ディーラー情報を編集'}
      </DialogTitle>
      <DialogContent>
        {target.mode === 'create' ? (
          <BoothRegisterForm
            mode="create"
            tags={tags}
            onSubmit={onCreate}
            onSubmitted={onClose}
            onCancel={onClose}
            onAddTag={onAddTag}
          />
        ) : (
          <BoothRegisterForm
            mode="edit"
            initialValue={target.booth}
            tags={tags}
            onSubmit={(input) => onUpdate(target.booth.id, input)}
            onSubmitted={onClose}
            onCancel={onClose}
            onAddTag={onAddTag}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
