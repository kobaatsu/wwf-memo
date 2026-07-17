import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import type { AddBoothInput, Booth, BoothMutationResult } from '../types/booth';
import { BoothRegisterForm } from './BoothRegisterForm';

interface BoothEditDialogProps {
  booth: Booth | null;
  tagOptions: string[];
  onClose: () => void;
  onSubmit: (id: string, input: AddBoothInput) => BoothMutationResult;
}

export function BoothEditDialog({ booth, tagOptions, onClose, onSubmit }: BoothEditDialogProps) {
  if (!booth) return null;

  return (
    <Dialog open={booth !== null} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>ブースを編集</DialogTitle>
      <DialogContent>
        <BoothRegisterForm
          mode="edit"
          initialValue={booth}
          tagOptions={tagOptions}
          onSubmit={(input) => onSubmit(booth.id, input)}
          onSubmitted={onClose}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}
