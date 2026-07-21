import { Container, CssBaseline } from '@mui/material';
import { BoothList } from './components/BoothList';
import { useBooths } from './hooks/useBooths';

function App() {
  const { booths, addBooth, updateBooth, deleteBooth, toggleVisited, replaceAll, mergeBooths } =
    useBooths();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <CssBaseline />
      <BoothList
        booths={booths}
        onToggleVisited={toggleVisited}
        onDelete={deleteBooth}
        onAdd={addBooth}
        onUpdate={updateBooth}
        onReplaceAll={replaceAll}
        onMerge={mergeBooths}
      />
    </Container>
  );
}

export default App;
