import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import type { AddBoothInput, Booth, BoothMutationResult } from '../types/booth';
import { BoothRegisterForm } from './BoothRegisterForm';

type BoothFormDialogTarget = { mode: 'create' } | { mode: 'edit'; booth: Booth };

interface BoothFormDialogProps {
  target: BoothFormDialogTarget | null;
  tagOptions: string[];
  onClose: () => void;
  onCreate: (input: AddBoothInput) => BoothMutationResult;
  onUpdate: (id: string, input: AddBoothInput) => BoothMutationResult;
}

export function BoothFormDialog({
  target,
  tagOptions,
  onClose,
  onCreate,
  onUpdate,
}: BoothFormDialogProps) {
  if (!target) return null;

  return (
    <Dialog open={target !== null} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{target.mode === 'create' ? 'ブースを登録' : 'ブースを編集'}</DialogTitle>
      <DialogContent>
        {target.mode === 'create' ? (
          <BoothRegisterForm
            mode="create"
            tagOptions={tagOptions}
            onSubmit={onCreate}
            onSubmitted={onClose}
            onCancel={onClose}
          />
        ) : (
          <BoothRegisterForm
            mode="edit"
            initialValue={target.booth}
            tagOptions={tagOptions}
            onSubmit={(input) => onUpdate(target.booth.id, input)}
            onSubmitted={onClose}
            onCancel={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
