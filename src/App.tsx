import { useMemo, useState } from 'react';
import { Container, CssBaseline, Typography } from '@mui/material';
import { TabNavigation, type ActiveTab } from './components/TabNavigation';
import { BoothRegisterForm } from './components/BoothRegisterForm';
import { BoothList } from './components/BoothList';
import { useBooths } from './hooks/useBooths';
import { collectAllTags } from './utils/tagUtils';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('register');
  const { booths, addBooth, updateBooth, deleteBooth, toggleVisited, replaceAll, mergeBooths } =
    useBooths();

  const tagOptions = useMemo(() => collectAllTags(booths), [booths]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <CssBaseline />
      <Typography variant="h4" component="h1" gutterBottom>
        WF ブースメモ
      </Typography>
      <TabNavigation activeTab={activeTab} onChange={setActiveTab} />
      <Container disableGutters sx={{ mt: 3 }}>
        {activeTab === 'register' ? (
          <BoothRegisterForm mode="create" tagOptions={tagOptions} onSubmit={addBooth} />
        ) : (
          <BoothList
            booths={booths}
            onToggleVisited={toggleVisited}
            onDelete={deleteBooth}
            onUpdate={updateBooth}
            onReplaceAll={replaceAll}
            onMerge={mergeBooths}
          />
        )}
      </Container>
    </Container>
  );
}

export default App;
