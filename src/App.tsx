import { Container, CssBaseline } from '@mui/material';
import { BoothList } from './components/BoothList';
import { TermsAgreementDialog } from './components/TermsAgreementDialog';
import { useBooths } from './hooks/useBooths';
import { useTags } from './hooks/useTags';
import { useTermsAgreement } from './hooks/useTermsAgreement';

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
  const { isAgreed, agree } = useTermsAgreement();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <CssBaseline />
      <TermsAgreementDialog open={!isAgreed} onAgree={agree} />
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
