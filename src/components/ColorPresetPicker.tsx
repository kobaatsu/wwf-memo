import CheckIcon from '@mui/icons-material/Check';
import { Box } from '@mui/material';
import { TAG_COLOR_PRESETS } from '../constants/tagColors';

interface ColorPresetPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPresetPicker({ value, onChange }: ColorPresetPickerProps) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'nowrap', gap: 1, overflowX: 'auto', py: 0.5, px: 0.5 }}>
      {TAG_COLOR_PRESETS.map((color) => (
        <Box
          key={color}
          role="button"
          aria-label={`カラー ${color}`}
          aria-pressed={value === color}
          onClick={() => onChange(color)}
          sx={{
            width: 28,
            height: 28,
            flexShrink: 0,
            borderRadius: '50%',
            backgroundColor: color,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: (theme) =>
              value === color ? `2px solid ${theme.palette.text.primary}` : '2px solid transparent',
            boxSizing: 'content-box',
          }}
        >
          {value === color && <CheckIcon sx={{ fontSize: 16, color: '#fff' }} />}
        </Box>
      ))}
    </Box>
  );
}
