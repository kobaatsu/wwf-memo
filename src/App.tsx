import { Container, CssBaseline } from '@mui/material';
import { BoothList } from './components/BoothList';
import { useBooths } from './hooks/useBooths';
import { useTags } from './hooks/useTags';

function App() {
  const {
    booths,
    addBooth,
    updateBooth,
    deleteBooth,
    toggleVisited,
    replaceAll,
    mergeBooths,
    removeTagFromAllBooths,
  } = useBooths();
  const { tags, addTag, updateTag, deleteTag, replaceAllTags, mergeTags } =
    useTags(removeTagFromAllBooths);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <CssBaseline />
      <BoothList
        booths={booths}
        tags={tags}
        onToggleVisited={toggleVisited}
        onDelete={deleteBooth}
        onAdd={addBooth}
        onUpdate={updateBooth}
        onReplaceAll={replaceAll}
        onMerge={mergeBooths}
        onAddTag={addTag}
        onUpdateTag={updateTag}
        onDeleteTag={deleteTag}
        onReplaceAllTags={replaceAllTags}
        onMergeTags={mergeTags}
      />
    </Container>
  );
}

export default App;
