import { Autocomplete, TextField } from '@mui/material';

interface TagInputProps {
  value: string[];
  options: string[];
  onChange: (tags: string[]) => void;
}

export function TagInput({ value, options, onChange }: TagInputProps) {
  return (
    <Autocomplete
      multiple
      freeSolo
      options={options}
      value={value}
      onChange={(_event, newValue) => onChange(newValue)}
      renderInput={(params) => (
        <TextField {...params} label="タグ" placeholder="タグを入力してEnter" />
      )}
    />
  );
}
