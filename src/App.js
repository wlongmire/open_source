import { Redirect, Route } from 'react-router-dom';

import Source from './utils/Source';

import BirdDiz from './BirdDiz';
import OpenSource from './OpenSource';

import data from './data';

import './App.css';

import { Container } from './styles';

// One deployment serves both projects, and the address decides which one shows:
// birddiz.alongmirewriter.com is Bird/Diz, and everything else is Open Source.
// The old alongmirewriter.com paths are redirected in vercel.json.
const isBirdDiz = window.location.hostname.startsWith('birddiz.');

function App() {
  if (isBirdDiz) {
    return <BirdDiz />;
  }

  const sources = data.map(src => {
    return (new Source(src));
  });

  return (<Container>
    <Route exact path="/">
      <Redirect to="/footnote/1" />
    </Route>

    {
      sources.map(src => <Route key={src.id} path={src.getRoute()} render={
        () => {
          if (src.isGrid) {
            return(<OpenSource src={src}/>);
          } else {
            window.location.href = `${src.getURL()}`
          }
        }
      } />)
    }
  </Container>);
}

export default App;
