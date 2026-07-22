import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';

interface TermsAgreementDialogProps {
  open: boolean;
  onAgree: () => void;
}

export function TermsAgreementDialog({ open, onAgree }: TermsAgreementDialogProps) {
  return (
    <Dialog open={open} maxWidth="sm" fullWidth>
      <DialogTitle>利用規約</DialogTitle>
      <DialogContent>
        <Typography>
          「転売ヤー絶対許さない」アプリです。営利目的や転売目的での使用は固くお断りします。
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', paddingBottom: 3 }}>
        <Button onClick={onAgree} variant="contained">
          私は転売行為に加担しません
        </Button>
      </DialogActions>
    </Dialog>
  );
}
